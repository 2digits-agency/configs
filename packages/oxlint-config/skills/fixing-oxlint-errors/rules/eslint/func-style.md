# `func-style`

Functions are declared with `function`, which hoists, names the function in stack traces, and reads the same
everywhere.

## Fails

```ts fails
export const double = (value: number): number => value * 2;
```

## Fix

```ts passes
export function double(value: number): number {
  return value * 2;
}
```

An arrow assigned to a variable with a type annotation stays allowed, because the type is the point:
`const handler: Handler = (event) => …`.
