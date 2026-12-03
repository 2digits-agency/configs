# `boolean/no-negated-conjunction`

`!(a && b)` makes the reader apply De Morgan's law in their head. **Autofix.**

## Fails

```ts fails
export function isBlocked(isAdmin: boolean, isActive: boolean): boolean {
  return !(isAdmin && isActive);
}
```

## Fix

```ts passes
export function isBlocked(isAdmin: boolean, isActive: boolean): boolean {
  return !isAdmin || !isActive;
}
```
