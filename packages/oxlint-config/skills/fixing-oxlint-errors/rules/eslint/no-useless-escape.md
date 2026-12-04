# `no-useless-escape`

A backslash that escapes nothing suggests the author expected it to mean something.

## Fails

```ts fails
export function isHashtag(text: string): boolean {
  return /^\#\w+$/.test(text);
}
```

## Fix

Drop the backslash.

```ts passes
export function isHashtag(text: string): boolean {
  return /^#\w+$/.test(text);
}
```
