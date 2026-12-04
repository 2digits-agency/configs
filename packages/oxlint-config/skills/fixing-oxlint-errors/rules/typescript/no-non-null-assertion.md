# `typescript/no-non-null-assertion`

`value!` tells TypeScript the value exists without checking it. When it doesn't, the code fails later, far from the
cause.

## Fails

```ts fails
export function firstAdult(ages: ReadonlyArray<number>): number {
  return ages.find((age) => age >= 18)!;
}
```

## Fix

Narrow the value: throw or return early when it is missing, or use `assert.ok` from `node:assert`, which narrows.

```ts passes
import assert from 'node:assert';

export function firstAdult(ages: ReadonlyArray<number>): number {
  const adult = ages.find((age) => age >= 18);

  assert.ok(adult !== undefined, 'Expected an adult');

  return adult;
}
```

Use optional chaining (`user?.name`) when absence is fine, and `Option` in Effect code. In tests, narrow with
`assert.ok` before reading the value, or assert the whole shape with `toMatchObject`.
