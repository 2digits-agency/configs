# `arrow-body-style`

An arrow function that only returns a value returns it directly. **Autofix.**

## Fails

```ts fails
export function doubleAll(values: ReadonlyArray<number>): Array<number> {
  return values.map((value) => {
    return value * 2;
  });
}
```

## Fix

```ts passes
export function doubleAll(values: ReadonlyArray<number>): Array<number> {
  return values.map((value) => value * 2);
}
```
