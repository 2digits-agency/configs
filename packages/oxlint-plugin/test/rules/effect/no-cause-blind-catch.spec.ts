import { describe, it } from '@effect/vitest';
import { RuleTester } from 'oxlint/plugins-dev';

import { noCauseBlindCatch } from '../../../src/rules/effect/no-cause-blind-catch';

RuleTester.describe = describe;

RuleTester.it = it;

const tester = new RuleTester({ languageOptions: { parserOptions: { lang: 'ts' }, sourceType: 'module' } });

const fx = `import * as Effect from 'effect/Effect';`;

function suggested(code: string, api: string, typed: string, output: string) {
  return {
    code,
    errors: [
      { messageId: 'blind', data: { api, typed }, suggestions: [{ messageId: 'replace', data: { typed }, output }] },
    ],
  };
}

tester.run('no-cause-blind-catch', noCauseBlindCatch, {
  valid: [
    // The handler reads the Cause.
    `${fx} send.pipe(Effect.catchCause((cause) => Effect.logError('send failed', cause)))`,
    `${fx} import * as Cause from 'effect/Cause'; Effect.catchCause(send, (cause) => Cause.hasDies(cause) ? Effect.die(cause) : Effect.void)`,
    `${fx} send.pipe(Effect.catchCause(({ reasons }) => Effect.log(reasons.length)))`,
    `${fx} send.pipe(Effect.catchCause(Effect.logError))`,
    `${fx} Effect.matchCause(send, { onFailure: (cause) => String(cause), onSuccess: () => 'ok' })`,
    // Recovery that only sees typed failures, or that already selects causes.
    `${fx} send.pipe(Effect.catch(() => Effect.void))`,
    `${fx} import * as Cause from 'effect/Cause'; send.pipe(Effect.catchCauseIf(Cause.hasFails, () => Effect.void))`,
    `${fx} send.pipe(Effect.tapCause(() => Effect.log('failed')))`,
    // The Cause was logged right before the recovery.
    `${fx} send.pipe(Effect.tapCause((cause) => Effect.logError('send failed', cause)), Effect.catchCause(() => Effect.void))`,
    `${fx} import { pipe } from 'effect/Function'; pipe(send, Effect.tapCause(Effect.logError), Effect.catchCause(() => Effect.void))`,
    `${fx} Effect.catchCause(Effect.tapCause(send, Effect.logError), () => Effect.void)`,
    // Tests recover from failing code on purpose.
    { code: `${fx} send.pipe(Effect.catchCause(() => Effect.succeed(200)))`, filename: 'boundary.spec.ts' },
    // Other modules, and files without Effect.
    `${fx} import * as Layer from 'effect/Layer'; live.pipe(Layer.catchCause(() => fallback))`,
    `import * as Effect from './effect'; send.pipe(Effect.catchCause(() => Effect.void))`,
  ],
  invalid: [
    suggested(
      `${fx} send.pipe(Effect.catchCause(() => Effect.logError('send failed')))`,
      'catchCause',
      'catch',
      `${fx} send.pipe(Effect.catch(() => Effect.logError('send failed')))`,
    ),
    suggested(
      `${fx} Effect.catchCause(send, (_cause) => Effect.succeed(fallback))`,
      'catchCause',
      'catch',
      `${fx} Effect.catch(send, (_cause) => Effect.succeed(fallback))`,
    ),
    // A parameter the body never reads.
    suggested(
      `${fx} send.pipe(Effect.catchCause(function (cause) { return Effect.void }))`,
      'catchCause',
      'catch',
      `${fx} send.pipe(Effect.catch(function (cause) { return Effect.void }))`,
    ),
    suggested(
      `${fx} Effect.matchCause(send, { onFailure: () => 'failed', onSuccess: () => 'ok' })`,
      'matchCause',
      'match',
      `${fx} Effect.match(send, { onFailure: () => 'failed', onSuccess: () => 'ok' })`,
    ),
    suggested(
      `${fx} send.pipe(Effect.matchCauseEffect({ onSuccess: Effect.succeed, onFailure: () => Effect.log('failed') }))`,
      'matchCauseEffect',
      'matchEffect',
      `${fx} send.pipe(Effect.matchEffect({ onSuccess: Effect.succeed, onFailure: () => Effect.log('failed') }))`,
    ),
    suggested(
      `import { Effect as Fx } from 'effect'; Fx.catchCause(send, () => Fx.void)`,
      'catchCause',
      'catch',
      `import { Effect as Fx } from 'effect'; Fx.catch(send, () => Fx.void)`,
    ),
    // In the pipeable arguments of Effect.fn.
    suggested(
      `${fx} const run = Effect.fn('run')(function* () {}, Effect.catchCause(() => Effect.void))`,
      'catchCause',
      'catch',
      `${fx} const run = Effect.fn('run')(function* () {}, Effect.catch(() => Effect.void))`,
    ),
    // A tap earlier in the pipe, with a step in between that can fail on its own.
    suggested(
      `${fx} send.pipe(Effect.tapCause(Effect.logError), Effect.flatMap(parse), Effect.catchCause(() => Effect.void))`,
      'catchCause',
      'catch',
      `${fx} send.pipe(Effect.tapCause(Effect.logError), Effect.flatMap(parse), Effect.catch(() => Effect.void))`,
    ),
    // A named import has no member to rename, and matchCauseEffectEager has no typed counterpart.
    {
      code: `import { catchCause } from 'effect/Effect'; send.pipe(catchCause(() => fallback))`,
      errors: [{ messageId: 'blind', suggestions: [] }],
    },
    {
      code: `${fx} Effect.matchCauseEffectEager(send, { onFailure: () => Effect.void, onSuccess: Effect.succeed })`,
      errors: [{ messageId: 'blindWithoutTyped' }],
    },
  ],
});
