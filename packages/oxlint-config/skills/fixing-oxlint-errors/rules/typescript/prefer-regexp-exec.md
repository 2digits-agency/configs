# `typescript/prefer-regexp-exec`

`String#match` without the `g` flag does the same as `RegExp#exec`, which says more clearly that it returns one match.
**Autofix.**

## Fails

```ts fails
export function pixels(value: string): string | undefined {
  return value.match(/(\d+)px/u)?.[1];
}
```

## Fix

```ts passes
export function pixels(value: string): string | undefined {
  return /(\d+)px/u.exec(value)?.[1];
}
```
