# `2digits/prefer-direct-effect-combinators`

A chain of Effect calls has a one-step equivalent, such as `Str.hasNonWhitespace` for `Str.trim` followed by
`Str.isNonEmpty`. Use the combinator the message names. **Autofix.**

The String combinators need `effect` 4.2.0, like `prefer-data-first-call`. Upgrade `effect` before applying the fix.

## Fails

```ts fails
import * as Str from 'effect/String';

interface Post {
  readonly title: string;
}

export function hasTitle(post: Post): boolean {
  return Str.isNonEmpty(Str.trim(post.title));
}
```

## Fix

```ts passes
import * as Str from 'effect/String';

interface Post {
  readonly title: string;
}

export function hasTitle(post: Post): boolean {
  return Str.hasNonWhitespace(post.title);
}
```

A fixed `Str.isEmpty` check becomes `!Str.hasNonWhitespace(value) ? a : b`. Swap the branches to satisfy
`no-negated-condition`: `Str.hasNonWhitespace(value) ? b : a`.
