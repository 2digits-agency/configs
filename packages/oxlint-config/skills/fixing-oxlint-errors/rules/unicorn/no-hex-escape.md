# `unicorn/no-hex-escape`

Characters are escaped one way: as Unicode escapes, not as `\x` hexadecimal escapes.

## Fails

```ts fails
export const escape = '\x1B';
```

## Fix

```ts passes
export const escape = '\u001B';
```
