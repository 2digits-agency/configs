# `unicorn/prefer-global-this`

`window`, `self` and `global` only exist in some environments; `globalThis` exists in all of them.

## Fails

```ts fails
export function currentPath(): string {
  return window.location.pathname;
}
```

## Fix

```ts passes
export function currentPath(): string {
  return globalThis.location.pathname;
}
```
