# `2digits/ban-error-string`

`String(error)` keeps only the message and throws away the stack, the error type and its cause chain.

## Fails

```ts fails
export function pullFailed(error: unknown): Error {
  return new Error(String(error));
}
```

## Fix

Wrap the error as the cause of a new one, or pass the error itself to the logger: `console.error('Pull failed',
error)`.

```ts passes
export function pullFailed(error: unknown): Error {
  return new Error('Pull failed', { cause: error });
}
```
