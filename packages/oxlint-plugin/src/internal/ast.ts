import { AST, type ESTree, type Ranged } from 'effect-oxlint';
import * as Arr from 'effect/Array';
import * as Equivalence from 'effect/Equivalence';
import * as Fn from 'effect/Function';
import * as Match from 'effect/Match';
import * as Opt from 'effect/Option';
import * as P from 'effect/Predicate';
import * as R from 'effect/Record';
import * as Schema from 'effect/Schema';
import * as Str from 'effect/String';

import { EqualityOperator, FunctionNodeType, WrapperExpressionType } from '../schemas/ast';

// eslint-disable-next-line unicorn/no-null -- Oxlint represents absent AST children and scopes with null.
export type Nullable<T> = T | null;

export type FunctionNode = ESTree.ArrowFunctionExpression | ESTree.Function;

export type WrapperExpression =
  | ESTree.ParenthesizedExpression
  | ESTree.TSAsExpression
  | ESTree.TSNonNullExpression
  | ESTree.TSSatisfiesExpression
  | ESTree.TSTypeAssertion;

export const isWrapperExpressionType = Schema.is(WrapperExpressionType);

export const isEqualityOperator = Schema.is(EqualityOperator);

const isFunctionNodeType = Schema.is(FunctionNodeType);

export const moduleExportName = Match.type<ESTree.ModuleExportName>().pipe(
  Match.discriminatorsExhaustive('type')({
    Identifier: ({ name }) => name,
    Literal: ({ value }) => value,
  }),
);

/**
 * The static name of a member: `a.name` or `a['name']`.
 *
 * @param node Member expression.
 */
export const staticPropertyName = Match.type<ESTree.MemberExpression>().pipe(
  Match.when({ computed: false, property: { type: 'Identifier' } }, ({ property }) => Opt.some(property.name)),
  Match.when({ computed: true, property: { type: 'Literal', value: Str.isString } }, ({ property }) =>
    Opt.some(property.value),
  ),
  Match.orElse(() => Opt.none<string>()),
);

/**
 * The identifier path of a static member chain, such as `['Effect', 'map']` for `Effect.map` or `Effect?.['map']`.
 *
 * @param node Expression.
 */
export function staticPath(node: ESTree.Node): Opt.Option<Arr.NonEmptyReadonlyArray<string>> {
  const target = node.type === 'ChainExpression' ? node.expression : node;

  if (target.type === 'Identifier') {
    return Opt.some(Arr.of(target.name));
  }

  return target.type === 'MemberExpression'
    ? Opt.zipWith(staticPath(target.object), staticPropertyName(target), (path, name) => Arr.append(path, name))
    : Opt.none();
}

/**
 * The member a two-part module path names in `namespace`, such as `map` for `['Effect', 'map']`.
 *
 * @param path Module path.
 * @param namespace Module namespace, such as `Effect`.
 */
export const namespaceMember = Fn.dual<
  (namespace: string) => (path: ReadonlyArray<string>) => Opt.Option<string>,
  (path: ReadonlyArray<string>, namespace: string) => Opt.Option<string>
>(2, (path, namespace) =>
  path.length === 2 && Opt.contains(Arr.head(path), namespace) ? Arr.get(path, 1) : Opt.none(),
);

/**
 * The static name of an object literal or type literal key: `name: …`, `'name': …` or a shorthand property.
 *
 * @param property Object literal property or type member.
 */
export const propertyName = Match.type<ESTree.ObjectProperty | ESTree.TSPropertySignature>().pipe(
  Match.when({ computed: false, key: { type: 'Identifier' } }, ({ key }) => Opt.some(key.name)),
  Match.when({ key: { type: 'Literal', value: Str.isString } }, ({ key }) => Opt.some(key.value)),
  Match.orElse(() => Opt.none<string>()),
);

const dataProperty = Match.type<ESTree.ObjectExpression['properties'][number]>().pipe(
  Match.when({ type: 'Property', method: false, kind: 'init' }, Opt.some<ESTree.ObjectProperty>),
  Match.orElse(() => Opt.none<ESTree.ObjectProperty>()),
);

/**
 * A `key: value` or shorthand property, including computed keys; spreads, methods and accessors are none.
 *
 * @param property Object literal member.
 */
export function isDataProperty(
  property: ESTree.ObjectExpression['properties'][number],
): property is ESTree.ObjectProperty {
  return Opt.isSome(dataProperty(property));
}

/**
 * A `key: value` or shorthand property; spreads, methods, accessors and computed keys are none.
 *
 * @param property Object literal member.
 */
export const plainProperty = Match.type<ESTree.ObjectExpression['properties'][number]>().pipe(
  Match.when({ type: 'Property', computed: false, method: false, kind: 'init' }, Opt.some<ESTree.ObjectProperty>),
  Match.orElse(() => Opt.none<ESTree.ObjectProperty>()),
);

export const objectProperty = Fn.dual<
  (name: string) => (node: ESTree.ObjectExpression) => Opt.Option<ESTree.ObjectProperty>,
  (node: ESTree.ObjectExpression, name: string) => Opt.Option<ESTree.ObjectProperty>
>(2, (node, name) =>
  Arr.findFirst(
    node.properties,
    (property): property is ESTree.ObjectProperty =>
      isDataProperty(property) && Opt.contains(propertyName(property), name),
  ),
);

/**
 * The argument at `index`, unless it is missing or spread.
 *
 * @param node Call or construction.
 * @param index Argument position.
 */
export function argumentAt(
  node: ESTree.CallExpression | ESTree.NewExpression,
  index: number,
): Opt.Option<ESTree.Expression> {
  return Opt.filter(
    Arr.get(node.arguments, index),
    (argument): argument is ESTree.Expression => argument.type !== 'SpreadElement',
  );
}

/**
 * The first object literal argument of a call.
 *
 * @param node Call.
 */
export function objectArgument(node: ESTree.CallExpression): Opt.Option<ESTree.ObjectExpression> {
  return Arr.findFirst(
    node.arguments,
    (argument): argument is ESTree.ObjectExpression => argument.type === 'ObjectExpression',
  );
}

function isWrapperExpression(node: ESTree.Expression): node is WrapperExpression {
  return isWrapperExpressionType(node.type);
}

export function unwrapExpression(node: ESTree.Expression): ESTree.Expression {
  return isWrapperExpression(node) ? unwrapExpression(node.expression) : node;
}

const nonChildKeys: ReadonlySet<string> = new Set(['loc', 'parent', 'range']);

function childValues(value: object): ReadonlyArray<unknown> {
  return Arr.isArray(value)
    ? (value as ReadonlyArray<unknown>)
    : Arr.map(
        Arr.filter(R.toEntries(value), ([key]) => !nonChildKeys.has(key)),
        ([, child]) => child,
      );
}

function isNode(value: object): value is ESTree.Node {
  return P.hasProperty(value, 'type') && P.isString(value.type);
}

/**
 * Depth-first search of the syntax tree under `root`, stopping at the first node `visit` accepts.
 *
 * @param root Subtree root, included.
 * @param visit Stop condition.
 */
export function walkNodes(root: ESTree.Node, visit: (node: ESTree.Node) => boolean): boolean {
  const pending: Array<unknown> = [root];

  const seen = new WeakSet<object>();

  while (Arr.isArrayNonEmpty(pending)) {
    const value = pending.pop();

    if (!P.isObjectOrArray(value) || seen.has(value)) {
      continue;
    }

    seen.add(value);

    if (isNode(value) && visit(value)) {
      return true;
    }

    pending.push(...childValues(value));
  }

  return false;
}

export function containsIdentifier(root: ESTree.Node, name: string): boolean {
  return walkNodes(root, (node) => node.type === 'Identifier' && node.name === name);
}

export function isFunctionNode(node: Nullable<ESTree.Node> | undefined): node is FunctionNode {
  return P.isNotNullish(node) && isFunctionNodeType(node.type);
}

export const isConstDeclaration = Match.type<Nullable<ESTree.Node> | undefined>().pipe(
  Match.when({ type: 'VariableDeclaration', kind: 'const' }, Fn.constTrue),
  Match.orElse(Fn.constFalse),
);

export function firstIdentifierParameter(node: FunctionNode): Opt.Option<ESTree.BindingIdentifier> {
  return Opt.filter(
    Arr.head(node.params),
    (parameter): parameter is ESTree.BindingIdentifier => parameter.type === 'Identifier',
  );
}

export function functionUsesFirstParameter(node: FunctionNode): boolean {
  return Opt.exists(
    firstIdentifierParameter(node),
    (parameter) =>
      P.isNotNullish(node.body) &&
      !Str.startsWith(parameter.name, '_') &&
      containsIdentifier(node.body, parameter.name),
  );
}

/**
 * The parent of a node, when it has one.
 *
 * @param node Child.
 */
export function parentOf(node: ESTree.Node): Opt.Option<ESTree.Node> {
  return Opt.fromNullishOr(node.parent as Nullable<ESTree.Node> | undefined);
}

/**
 * The parent of a node, when it has the given `type`.
 *
 * @param node Child.
 * @param type Expected parent type.
 */
export function parentOfType<TType extends ESTree.Node['type']>(
  node: ESTree.Node,
  type: TType,
): Opt.Option<Extract<ESTree.Node, { readonly type: TType }>> {
  return Opt.filter(parentOf(node), (parent): parent is Extract<ESTree.Node, { readonly type: TType }> =>
    Opt.isSome(AST.narrow(parent, type)),
  );
}

/**
 * The nearest ancestor that passes `refinement`, walking up from the parent of `node`.
 *
 * @param node Start node, not tested itself.
 * @param refinement Ancestor test.
 */
export function findAncestor<TNode extends ESTree.Node>(
  node: ESTree.Node,
  refinement: P.Refinement<ESTree.Node, TNode>,
): Opt.Option<TNode> {
  return Opt.flatMap(parentOf(node), (parent) =>
    refinement(parent) ? Opt.some(parent) : findAncestor(parent, refinement),
  );
}

export function enclosingFunction(node: ESTree.Node): Opt.Option<FunctionNode> {
  return findAncestor(node, isFunctionNode);
}

/**
 * The call that receives `node` as a direct argument.
 *
 * @param node Callback.
 */
export function callbackCall(node: FunctionNode): Opt.Option<ESTree.CallExpression> {
  return Opt.filter(parentOfType(node, 'CallExpression'), (call) => containsSame<ESTree.Node>(call.arguments, node));
}

/**
 * Whether `inner` lies inside the source range of `outer`, inclusive.
 *
 * @param outer Enclosing node.
 * @param inner Node, comment or token.
 */
export function containsRange(outer: Ranged, inner: Ranged): boolean {
  return outer.range[0] <= inner.range[0] && inner.range[1] <= outer.range[1];
}

/**
 * The method a call invokes on a receiver, such as `split` for `header.split(';')`.
 *
 * @param node Call.
 */
export function calledMethod(node: ESTree.CallExpression): Opt.Option<string> {
  return node.callee.type === 'MemberExpression' ? staticPropertyName(node.callee) : Opt.none();
}

/**
 * The receiver of a method call, such as `header` for `header.split(';')`.
 *
 * @param node Call.
 */
export function callReceiver(node: ESTree.CallExpression): Opt.Option<ESTree.Expression> {
  return node.callee.type === 'MemberExpression' && node.callee.object.type !== 'Super'
    ? Opt.some(node.callee.object)
    : Opt.none();
}

/**
 * The expression raw header text comes from, through `?.`, `??`, `||`, type assertions and `String(…)`.
 *
 * @param node Expression.
 */
export function headerTextSource(node: ESTree.Expression): ESTree.Expression {
  const target = unwrapExpression(node);

  const inner: Opt.Option<ESTree.Expression> =
    target.type === 'ChainExpression'
      ? Opt.some(target.expression)
      : target.type === 'LogicalExpression'
        ? Opt.some(target.left)
        : target.type === 'CallExpression' && target.callee.type === 'Identifier' && target.callee.name === 'String'
          ? argumentAt(target, 0)
          : Opt.none();

  return Opt.match(inner, { onNone: () => target, onSome: headerTextSource });
}

export function isStringLiteral(node: ESTree.Node): node is ESTree.StringLiteral {
  return node.type === 'Literal' && Str.isString(node.value);
}

export const isLiteral = Fn.dual<
  (value: string | number | boolean) => (node: ESTree.Node) => boolean,
  (node: ESTree.Node, value: string | number | boolean) => boolean
>(2, (node, value) => node.type === 'Literal' && node.value === value);

/**
 * Whether the value of an expression is thrown away: an expression statement, `void x`, or a non-final sequence item.
 *
 * @param node Expression.
 */
export function isDiscarded(node: ESTree.Node): boolean {
  return Opt.exists(
    parentOf(node),
    (parent) =>
      parent.type === 'ExpressionStatement' ||
      (parent.type === 'UnaryExpression' && parent.operator === 'void') ||
      (parent.type === 'SequenceExpression' && Opt.exists(Arr.last(parent.expressions), (last) => last !== node)),
  );
}

/**
 * Whether a construction calls a class whose name ends in `Error`, such as `new TypeError()` or `new
 * errors.HttpError()`.
 *
 * @param node Construction.
 */
export function isErrorConstructor(node: ESTree.NewExpression): boolean {
  return staticPath(node.callee).pipe(Opt.map(Arr.lastNonEmpty), Opt.exists(Str.endsWith('Error')));
}

/**
 * Whether `items` holds `item` itself. `Array.contains` compares plain objects such as syntax nodes and scope variables
 * structurally, which walks whole subtrees through their `parent` links.
 *
 * @param items Candidates.
 * @param item Object to look for.
 */
export function containsSame<T>(items: Iterable<T>, item: T): boolean {
  return Arr.containsWith(Equivalence.strictEqual<T>())(items, item);
}

/**
 * Whether an option holds `item` itself; see `containsSame`.
 *
 * @param option Option to inspect.
 * @param item Object to look for.
 */
export function isSomeSame<T>(option: Opt.Option<T>, item: T): boolean {
  return Opt.containsWith(Equivalence.strictEqual<T>())(option, item);
}
