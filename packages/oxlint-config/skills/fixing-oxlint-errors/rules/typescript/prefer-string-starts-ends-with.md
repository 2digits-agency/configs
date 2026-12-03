# `typescript/prefer-string-starts-ends-with`

Index checks and anchored regexes hide that the code tests a prefix or suffix. **Autofix.**

## Fails

```ts fails
export function isSecure(url: string): boolean {
  return url.indexOf('https://') === 0;
}
```

## Fix

```ts passes
export function isSecure(url: string): boolean {
  return url.startsWith('https://');
}
```
