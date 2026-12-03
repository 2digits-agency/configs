# `unicorn/explicit-length-check`

Length checks compare explicitly, so they read as "is empty" or "has items". **Autofix.**

## Fails

```ts fails
export function summary(items: ReadonlyArray<string>): string {
  return items.length ? items.join(', ') : 'Nothing';
}
```

## Fix

```ts passes
export function summary(items: ReadonlyArray<string>): string {
  return items.length > 0 ? items.join(', ') : 'Nothing';
}
```
