# `no-control-regex`

Control characters (`\x00` to `\x1f`) in a regex literal are usually a mistake, and hard to read when they are not.

## Fails

```ts fails
export function hasControlCharacters(text: string): boolean {
  return /[\u0000-\u001F]/u.test(text);
}
```

## Fix

Match them by their Unicode property instead.

```ts passes
export function hasControlCharacters(text: string): boolean {
  return /\p{Cc}/u.test(text);
}
```
