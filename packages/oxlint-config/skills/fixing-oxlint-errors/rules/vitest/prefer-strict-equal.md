# `vitest/prefer-strict-equal`

`toEqual` ignores `undefined` properties and class types, so `{ a: 1, b: undefined }` equals `{ a: 1 }`.
`toStrictEqual` checks them.

## Fails

```ts fails file=query.spec.ts
import { describe, expect, it } from 'vitest';

describe('query', () => {
  it('reads every parameter', () => {
    expect(Object.fromEntries(new URLSearchParams('page=2'))).toEqual({ page: '2' });
  });
});
```

## Fix

```ts passes file=query.spec.ts
import { describe, expect, it } from 'vitest';

describe('query', () => {
  it('reads every parameter', () => {
    expect(Object.fromEntries(new URLSearchParams('page=2'))).toStrictEqual({ page: '2' });
  });
});
```

A test that fails after the switch found a real difference: fix the expectation or the code.
