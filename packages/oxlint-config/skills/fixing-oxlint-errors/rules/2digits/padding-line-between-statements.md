# `2digits/padding-line-between-statements`

Statements are separated by a blank line, so each step of a function reads as its own paragraph. Imports and `case`
clauses may stay grouped. **Autofix**: run `--fix` twice, since one fix can make room for the next.

## Fails

```ts fails
export function total(prices: ReadonlyArray<number>): number {
  let sum = 0;
  for (const price of prices) {
    sum += price;
  }
  return sum;
}
```

## Fix

```ts passes
export function total(prices: ReadonlyArray<number>): number {
  let sum = 0;

  for (const price of prices) {
    sum += price;
  }

  return sum;
}
```

It also covers the frontmatter of `.astro` files.
