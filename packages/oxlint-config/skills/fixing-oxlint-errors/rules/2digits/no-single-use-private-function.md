# `2digits/no-single-use-private-function`

A short private helper is called once. The reader has to jump away to read three lines that fit at the call site.

## Fails

```ts fails
function cents(amount: number): number {
  return Math.round(amount * 100);
}

export function toCents(amounts: ReadonlyArray<number>): Array<number> {
  return amounts.map((amount) => cents(amount));
}
```

## Fix

Inline it.

```ts passes
export function toCents(amounts: ReadonlyArray<number>): Array<number> {
  return amounts.map((amount) => Math.round(amount * 100));
}
```

Keep a helper only when it has a reason to exist: it is exported or reused, or it carries a type guard or a generic
signature that inlining would lose.
