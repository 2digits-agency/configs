# `unicorn/consistent-existence-index-check`

`indexOf` returns `-1` for "not found"; compare with exactly that. **Autofix.**

## Fails

```ts fails
export function hasTag(tags: ReadonlyArray<string>, tag: string): boolean {
  const index = tags.indexOf(tag);

  return index >= 0;
}
```

## Fix

```ts passes
export function hasTag(tags: ReadonlyArray<string>, tag: string): boolean {
  const index = tags.indexOf(tag);

  return index !== -1;
}
```

When only presence matters, `tags.includes(tag)` is clearer still.
