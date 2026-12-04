# `vitest/consistent-each-for`

Parameterized tests use `.for`, not `.each`. `.for` passes each case as one argument, so a case is never spread by
accident, and it gives access to the test context.

## Fails

```ts fails file=double.spec.ts
import { describe, expect, it } from 'vitest';

describe('double', () => {
  it.each([
    [1, 2],
    [2, 4],
  ])('doubles %i', (input, expected) => {
    expect(input * 2).toBe(expected);
  });
});
```

## Fix

Name the fields of each case and destructure them in the callback.

```ts passes file=double.spec.ts
import { describe, expect, it } from 'vitest';

describe('double', () => {
  it.for([
    { input: 1, expected: 2 },
    { input: 2, expected: 4 },
  ])('doubles $input', ({ input, expected }) => {
    expect(input * 2).toBe(expected);
  });
});
```
