# `2digits/prefer-effect-match`

A chained ternary compares one value against literals. In files that import Effect, a `switch` or an `else if` chain
over literals is reported too. These branches are not checked for exhaustiveness: a new case falls into the last
branch.

## Fails

```ts fails
type Status = 'archived' | 'draft' | 'published';

export function label(status: Status): string {
  return status === 'draft' ? 'Draft' : status === 'published' ? 'Live' : 'Archived';
}
```

## Fix

In code that does not use Effect, use a typed lookup object. A missing key is then a type error.

```ts passes
type Status = 'archived' | 'draft' | 'published';

const labels: Record<Status, string> = {
  archived: 'Archived',
  draft: 'Draft',
  published: 'Live',
};

export function label(status: Status): string {
  return labels[status];
}
```

In Effect code, use `Match` with `Match.exhaustive`.

```ts passes
import * as Match from 'effect/Match';

type Status = 'archived' | 'draft' | 'published';

export const label = Match.type<Status>().pipe(
  Match.when('draft', () => 'Draft'),
  Match.when('published', () => 'Live'),
  Match.when('archived', () => 'Archived'),
  Match.exhaustive,
);
```
