# `no-promise-executor-return`

A value returned from a `Promise` executor is ignored. It is usually an accident of an expression-bodied arrow.

## Fails

```ts fails
export async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
```

## Fix

Give the executor a block body, or use `setTimeout` from `node:timers/promises`.

```ts passes
export async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}
```
