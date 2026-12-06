import { Diagnostic, Rule, RuleContext, Visitor, type ESTree } from 'effect-oxlint';
import * as Arr from 'effect/Array';
import * as Effect from 'effect/Effect';
import * as Opt from 'effect/Option';
import * as R from 'effect/Record';
import * as Str from 'effect/String';
import * as Struct from 'effect/Struct';

import {
  argumentAt,
  functionUsesFirstParameter,
  isFunctionNode,
  objectProperty,
  parentOfType,
  staticPropertyName,
  type FunctionNode,
} from '../../internal/ast';
import { isTestFilename } from '../../internal/files';
import { importBindings } from '../../internal/imports';
import { ruleMeta } from '../../internal/meta';
import type { ImportBindings } from '../../schemas/imports';

/**
 * Cause handlers that recover from every failure, with the typed-failure API that only recovers from `Fail`, when one
 * takes the same handlers.
 */
const causeHandlers: Readonly<Record<string, Opt.Option<string>>> = {
  catchCause: Opt.some('catch'),
  matchCause: Opt.some('match'),
  matchCauseEager: Opt.some('matchEager'),
  matchCauseEffect: Opt.some('matchEffect'),
  matchCauseEffectEager: Opt.none(),
} satisfies Partial<Record<keyof typeof Effect, Opt.Option<keyof typeof Effect>>>;

/**
 * Whether a handler ignores the Cause it receives: no parameter, an `_`-prefixed one, or one its body never reads.
 * Destructured and rest parameters read the Cause.
 *
 * @param handler Handler.
 */
function ignoresCause(handler: FunctionNode) {
  return Opt.match(Arr.head(handler.params), {
    onNone: () => true,
    onSome: (parameter) => parameter.type === 'Identifier' && !functionUsesFirstParameter(handler),
  });
}

/**
 * The handler a cause API runs on failure: the last argument of `catchCause`, or `onFailure` of a `matchCause*` options
 * object.
 *
 * @param api Effect member.
 * @param node Call.
 */
function failureHandler(api: string, node: ESTree.CallExpression) {
  const last = Arr.last(node.arguments);

  const handler =
    api === 'catchCause'
      ? last
      : last.pipe(
          Opt.filter((argument): argument is ESTree.ObjectExpression => argument.type === 'ObjectExpression'),
          Opt.flatMap((options) => Opt.map(objectProperty(options, 'onFailure'), Struct.get('value'))),
        );

  return Opt.filter(handler, (candidate): candidate is FunctionNode => isFunctionNode(candidate));
}

const causeTaps = ['tapCause', 'tapCauseIf', 'tapCauseFilter'] satisfies ReadonlyArray<keyof typeof Effect>;

function isCauseTap(candidate: ESTree.Node, imports: ImportBindings) {
  return candidate.type === 'CallExpression' && imports.isApi(candidate.callee, 'Effect', causeTaps);
}

/**
 * Whether the Cause was tapped right before the handler: `Effect.tapCause(…)` is the step before it in the same pipe,
 * or the `self` of a data-first call. Code that logs the Cause and then recovers keeps its diagnostics.
 *
 * @param node Cause API call.
 * @param imports Import bindings of the file.
 */
function isTappedBefore(node: ESTree.CallExpression, imports: ImportBindings) {
  // `Effect.catchCause(Effect.tapCause(self, log), handler)`.
  if (node.arguments.length === 2 && Opt.exists(argumentAt(node, 0), (self) => isCauseTap(self, imports))) {
    return true;
  }

  // `self.pipe(Effect.tapCause(log), Effect.catchCause(handler))`, also in `pipe(…)` and `Effect.fn(…)(body, …)`.
  return Opt.exists(parentOfType(node, 'CallExpression'), (step) => {
    const index = step.arguments.indexOf(node);

    return index > 0 && Opt.exists(argumentAt(step, index - 1), (previous) => isCauseTap(previous, imports));
  });
}

export const noCauseBlindCatch = Rule.define({
  name: 'no-cause-blind-catch',
  meta: ruleMeta({
    type: 'problem',
    description: 'Disallow Effect cause handlers that recover from every failure without reading the Cause.',
    messages: {
      blind:
        'This Effect.{{api}} handler ignores its Cause, so it also turns defects and interruptions in the cause into the same recovery, and the cause is lost. Use Effect.{{typed}} to recover from typed failures only, or read the Cause: log it, or check it with Cause.hasDies and Cause.hasInterrupts (Effect.catchCauseIf).',
      blindWithoutTyped:
        'This Effect.{{api}} handler ignores its Cause, so it also turns defects and interruptions in the cause into the same recovery, and the cause is lost. Read the Cause: log it, or check it with Cause.hasDies and Cause.hasInterrupts.',
      replace: 'Recover from typed failures only with Effect.{{typed}}.',
    },
    url: 'https://www.effect.website/docs/v4/api/effect/Effect/catchCause',
    hasSuggestions: true,
  }),
  *create() {
    const ctx = yield* RuleContext;

    const imports = yield* importBindings;

    // Tests recover from hostile or failing code on purpose.
    if (!imports.hasEffectImport || isTestFilename(Str.replaceAll(ctx.filename, '\\', '/'))) {
      return {};
    }

    return Visitor.on('CallExpression', (node) => {
      const found = Opt.flatMap(imports.member(node.callee, 'Effect'), (api) =>
        Opt.map(R.get(causeHandlers, api), (typed) => ({ api, typed })),
      ).pipe(
        Opt.flatMap((match) =>
          Opt.map(failureHandler(match.api, node), (handler) => Struct.assign(match, { handler })),
        ),
        Opt.filter(({ handler }) => ignoresCause(handler) && !isTappedBefore(node, imports)),
      );

      if (Opt.isNone(found)) {
        return Effect.void;
      }

      const { api, typed, handler } = found.value;

      const { callee } = node;

      return Opt.match(typed, {
        onNone: () => ctx.report(Diagnostic.fromId({ node: handler, messageId: 'blindWithoutTyped', data: { api } })),
        onSome: (typedApi) => {
          const diagnostic = Diagnostic.fromId({ node: handler, messageId: 'blind', data: { api, typed: typedApi } });

          // `Effect.catchCause` → `Effect.catch`; a named import such as `catchCause` has no member to rename.
          const property =
            callee.type === 'MemberExpression' && Opt.contains(staticPropertyName(callee), api) && !callee.computed
              ? Opt.some(callee.property)
              : Opt.none();

          return ctx.report(
            Opt.match(property, {
              onNone: () => diagnostic,
              onSome: (name) =>
                Diagnostic.withSuggestions(diagnostic, [
                  { messageId: 'replace', data: { typed: typedApi }, fix: Diagnostic.replaceText(name, typedApi) },
                ]),
            }),
          );
        },
      });
    });
  },
});
