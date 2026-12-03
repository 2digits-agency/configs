# `typescript/no-unnecessary-condition`

The types say a check can never fail, such as `??` on a value that can't be `undefined`. Either the check is dead
code, or the type is wrong.

## Fails

```ts fails
export function greet(name: string): string {
  return `Hello, ${name ?? 'stranger'}`;
}
```

## Fix

Delete the check. If the value really can be missing, fix its type instead, and keep the check.

```ts passes
export function greet(name?: string): string {
  return `Hello, ${name ?? 'stranger'}`;
}
```
