# `curly`

Every `if`, `else`, `for` and `while` body gets braces, so adding a second statement can't silently fall outside it.
**Autofix.**

## Fails

```ts fails
export function greet(name: string): string {
  if (name === '') return 'Hello';

  return `Hello, ${name}`;
}
```

## Fix

```ts passes
export function greet(name: string): string {
  if (name === '') {
    return 'Hello';
  }

  return `Hello, ${name}`;
}
```
