# `typescript/no-invalid-void-type`

`void` means "the return value is ignored". In a union, parameter or property it means nothing useful, and hides
whether `undefined` is allowed.

## Fails

```ts fails
export type Lookup = string | void;
```

## Fix

Use `undefined` outside return types and type arguments.

```ts passes
export type Lookup = string | undefined;
```
