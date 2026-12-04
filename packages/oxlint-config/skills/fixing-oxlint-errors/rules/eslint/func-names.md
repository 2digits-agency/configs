# `func-names`

A `function` expression without a name shows up as `anonymous` in stack traces. Arrow functions are not affected.

## Fails

```ts fails
export function later(task: () => void): void {
  setTimeout(function () {
    task();
  }, 0);
}
```

## Fix

Use an arrow function for a callback, or give the function expression a name.

```ts passes
export function later(task: () => void): void {
  setTimeout(() => {
    task();
  }, 0);
}
```
