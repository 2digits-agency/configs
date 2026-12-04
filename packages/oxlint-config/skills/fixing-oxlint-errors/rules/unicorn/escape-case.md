# `unicorn/escape-case`

Escape sequences use uppercase hexadecimal digits, so `\u001B` can't be misread. **Autofix.**

## Fails

```ts fails
export const escape = '\u001b';
```

## Fix

```ts passes
export const escape = '\u001B';
```
