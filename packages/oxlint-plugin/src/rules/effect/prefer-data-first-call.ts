import { Diagnostic, Rule, RuleContext, Visitor, type ESTree } from 'effect-oxlint';
import * as Arr from 'effect/Array';
import * as Effect from 'effect/Effect';
import * as Match from 'effect/Match';
import * as Num from 'effect/Number';
import * as Opt from 'effect/Option';
import * as P from 'effect/Predicate';
import * as R from 'effect/Record';
import type * as Str from 'effect/String';

import { containsRange, unwrapExpression } from '../../internal/ast';
import { argumentText } from '../../internal/fixes';
import { importBindings } from '../../internal/imports';
import { ruleMeta } from '../../internal/meta';

/**
 * String APIs that also take the string first since Effect 4.2.0, with how many arguments their data-last form takes.
 */
type ArgumentCount = readonly [min: number, max: number];

const dataFirstStrings: Readonly<Record<string, ArgumentCount>> = {
  endsWith: [1, 2],
  includes: [1, 2],
  indexOf: [1, 2],
  lastIndexOf: [1, 2],
  localeCompare: [1, 3],
  match: [1, 1],
  matchAll: [1, 1],
  padEnd: [1, 2],
  padStart: [1, 2],
  repeat: [1, 1],
  replace: [2, 2],
  replaceAll: [2, 2],
  slice: [0, 2],
  startsWith: [1, 2],
  substring: [0, 2],
} satisfies Partial<Record<keyof typeof Str, ArgumentCount>>;

function plainArguments(node: ESTree.CallExpression): Opt.Option<ReadonlyArray<ESTree.Expression>> {
  return node.optional ||
    P.isNotNullish(node.typeArguments) ||
    Arr.some(node.arguments, (argument) => argument.type === 'SpreadElement')
    ? Opt.none()
    : Opt.some(node.arguments as ReadonlyArray<ESTree.Expression>);
}

const isOrderInsensitiveNode: (node: ESTree.Expression) => boolean = Match.type<ESTree.Expression>().pipe(
  Match.when({ type: Match.is('Literal', 'Identifier') }, () => true),
  Match.when({ type: 'TemplateLiteral' }, (node) => Arr.isReadonlyArrayEmpty(node.expressions)),
  Match.when({ type: 'UnaryExpression', operator: '-' }, (node) => isOrderInsensitive(node.argument)),
  Match.when(
    { type: 'MemberExpression' },
    (node) =>
      node.object.type !== 'Super' &&
      isOrderInsensitive(node.object) &&
      (!node.computed || isOrderInsensitive(node.property as ESTree.Expression)),
  ),
  Match.orElse(() => false),
);

/**
 * Whether evaluating an expression earlier or later cannot change what it or its neighbours evaluate to: a literal, an
 * identifier, a member chain of those, or a template literal without substitutions.
 *
 * @param node Expression.
 */
function isOrderInsensitive(node: ESTree.Expression): boolean {
  return isOrderInsensitiveNode(unwrapExpression(node));
}

export const preferDataFirstCall = Rule.define({
  name: 'prefer-data-first-call',
  meta: ruleMeta({
    type: 'suggestion',
    description:
      'Prefer the data-first form of an Effect String API over building its data-last form and calling it at once.',
    messages: {
      dataFirst:
        'Call {{api}} data-first, as {{api}}(self, …), instead of building {{api}}(…) and calling it with self.',
      replace: 'Call {{api}} data-first.',
    },
    url: 'https://www.effect.website/docs/v4/api/effect/String',
    fixable: 'code',
    hasSuggestions: true,
  }),
  *create() {
    const ctx = yield* RuleContext;

    const imports = yield* importBindings;

    if (!imports.hasEffectImport) {
      return {};
    }

    const { sourceCode } = ctx;

    function hasComments(node: ESTree.Node) {
      return Arr.some(sourceCode.getAllComments(), (comment) => containsRange(node, comment));
    }

    // `Str.includes('x')(text)` → `Str.includes(text, 'x')`.
    return Visitor.on('CallExpression', (node) => {
      const inner = node.callee;

      if (inner.type !== 'CallExpression') {
        return Effect.void;
      }

      const counts = Opt.flatMap(imports.member(inner.callee, 'String'), (name) => R.get(dataFirstStrings, name));

      const subjectArgument = Opt.flatMap(plainArguments(node), (args) =>
        args.length === 1 ? Arr.head(args) : Opt.none(),
      );

      const found = Opt.product(plainArguments(inner), subjectArgument).pipe(
        Opt.filter(([args]) =>
          Opt.exists(counts, ([minimum, maximum]) => Num.between(args.length, { minimum, maximum })),
        ),
      );

      if (Opt.isNone(found)) {
        return Effect.void;
      }

      const [args, subject] = found.value;

      const api = sourceCode.getText(inner.callee);

      const diagnostic = Diagnostic.fromId({ node, messageId: 'dataFirst', data: { api } });

      if (hasComments(node)) {
        return ctx.report(diagnostic);
      }

      const text = `${api}(${Arr.join(
        Arr.map([subject, ...args], (argument) => argumentText(sourceCode, argument)),
        ', ',
      )})`;

      const fix = Diagnostic.replaceText(node, text);

      // `self` now evaluates before the other arguments, which only matters when both sides can run code.
      return ctx.report(
        isOrderInsensitive(subject) || Arr.every(args, isOrderInsensitive)
          ? Diagnostic.withFix(diagnostic, fix)
          : Diagnostic.withSuggestions(diagnostic, [{ messageId: 'replace', data: { api }, fix }]),
      );
    });
  },
});
