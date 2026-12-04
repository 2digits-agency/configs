# `unicorn/prefer-type-error`

An error thrown because a value has the wrong type is a `TypeError`. **Autofix.**

## Fails

```ts fails
export function port(value: unknown): number {
  if (typeof value !== 'number') {
    throw new Error('Expected the port as a number');
  }

  return value;
}
```

## Fix

```ts passes
export function port(value: unknown): number {
  if (typeof value !== 'number') {
    throw new TypeError('Expected the port as a number');
  }

  return value;
}
```
