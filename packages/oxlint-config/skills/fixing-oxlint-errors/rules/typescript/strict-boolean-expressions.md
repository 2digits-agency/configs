# `typescript/strict-boolean-expressions`

A condition relies on the truthiness of a number, or of a union whose members are falsy in different ways. `0` and
`NaN` are falsy, so `if (count)` treats "zero items" like "no count". Strings and nullable objects may be used as
conditions; numbers may not.

## Fails

```ts fails
export function label(count: number): string {
  return count ? `${count} items` : 'Empty';
}
```

## Fix

Write the comparison you mean.

```ts passes
export function label(count: number): string {
  return count > 0 ? `${count} items` : 'Empty';
}
```

For a nullable number, compare with `undefined` (`price !== undefined`) and handle zero on purpose. Not a fix:
`!!count` or `Boolean(count)`, which keep the ambiguity.
