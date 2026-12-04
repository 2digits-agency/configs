# `2digits/no-cause-blind-catch`

A `catchCause` or `matchCause` handler never reads its Cause. It recovers from defects and interruptions as if they
were expected failures, and the cause is lost.

## Fails

```ts fails
import * as Effect from 'effect/Effect';

export function withDefault(setting: Effect.Effect<string, Error>): Effect.Effect<string> {
  return setting.pipe(Effect.catchCause(() => Effect.succeed('default')));
}
```

## Fix

When only expected (typed) failures should fall back, use `Effect.catch`. Defects then propagate, which is the point.

```ts passes
import * as Effect from 'effect/Effect';

export function withDefault(setting: Effect.Effect<string, Error>): Effect.Effect<string> {
  return setting.pipe(Effect.catch(() => Effect.succeed('default')));
}
```

When every failure must be handled, read the Cause: log it, or select causes with `Effect.catchCauseIf`.

```ts passes
import * as Effect from 'effect/Effect';

export function withDefault(setting: Effect.Effect<string, Error>): Effect.Effect<string> {
  return setting.pipe(
    Effect.catchCause((cause) =>
      Effect.gen(function* () {
        yield* Effect.logWarning('Falling back to the default setting', cause);

        return 'default';
      }),
    ),
  );
}
```

Not a fix: naming the parameter without reading it.
