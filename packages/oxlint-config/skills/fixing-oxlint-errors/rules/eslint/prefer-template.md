# `prefer-template`

String concatenation with `+` is harder to read than a template literal. **Autofix.**

## Fails

```ts fails
export function greet(name: string): string {
  return 'Hello, ' + name + '!';
}
```

## Fix

```ts passes
export function greet(name: string): string {
  return `Hello, ${name}!`;
}
```
