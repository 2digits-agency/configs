# `typescript/array-type`

Array types are written as `Array<T>` and `ReadonlyArray<T>`, not `T[]`. **Autofix.**

## Fails

```ts fails
export function total(values: readonly number[]): number {
  return Math.max(...values);
}
```

## Fix

```ts passes
export function total(values: ReadonlyArray<number>): number {
  return Math.max(...values);
}
```
