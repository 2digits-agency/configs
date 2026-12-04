# `jsdoc/require-param`

A JSDoc block that documents a function documents all of its parameters, including each property of a destructured
parameter.

## Fails

```ts fails
/**
 * Formats a person's full name.
 *
 * @param options Name parts.
 * @param options.first First name.
 */
export function fullName({ first, last }: { first: string; last: string }): string {
  return `${first} ${last}`;
}
```

## Fix

```ts passes
/**
 * Formats a person's full name.
 *
 * @param options Name parts.
 * @param options.first First name.
 * @param options.last Last name.
 */
export function fullName({ first, last }: { first: string; last: string }): string {
  return `${first} ${last}`;
}
```
