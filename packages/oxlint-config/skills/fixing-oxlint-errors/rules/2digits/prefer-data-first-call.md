# `2digits/prefer-data-first-call`

Building a data-last String function and calling it at once, `Str.startsWith('x')(post.title)`, is the data-first call
written backwards. **Autofix.**

Data-first String calls exist from `effect` 4.2.0 on. Upgrade `effect` before applying the fix; on 4.1 the fixed code
does not compile.

## Fails

```ts fails
import * as Str from 'effect/String';

interface Post {
  readonly title: string;
}

export function isDraft(post: Post): boolean {
  return Str.startsWith('Draft:')(post.title);
}
```

## Fix

```ts passes
import * as Str from 'effect/String';

interface Post {
  readonly title: string;
}

export function isDraft(post: Post): boolean {
  return Str.startsWith(post.title, 'Draft:');
}
```

The data-last form stays right inside a pipeline:

```ts passes
import * as Arr from 'effect/Array';
import * as Str from 'effect/String';

export function drafts(titles: ReadonlyArray<string>): Array<string> {
  return Arr.filter(titles, Str.startsWith('Draft:'));
}
```
