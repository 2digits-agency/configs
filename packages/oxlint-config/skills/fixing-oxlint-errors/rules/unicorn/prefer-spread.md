# `unicorn/prefer-spread`

`[...iterable]` copies an iterable into an array; `Array.from` is for when you also map. **Autofix.**

## Fails

```ts fails
export function uniqueTags(tags: ReadonlyArray<string>): Array<string> {
  return Array.from(new Set(tags));
}
```

## Fix

```ts passes
export function uniqueTags(tags: ReadonlyArray<string>): Array<string> {
  return [...new Set(tags)];
}
```
