# `vitest/prefer-to-be-truthy`

The config prefers `toBeTruthy()` over `toBe(true)`.

## Fails

```ts fails file=query.spec.ts
import { describe, expect, it } from 'vitest';

describe('query', () => {
  it('knows its parameters', () => {
    expect(new URLSearchParams('page=2').has('page')).toBe(true);
  });
});
```

## Fix

```ts passes file=query.spec.ts
import { describe, expect, it } from 'vitest';

describe('query', () => {
  it('knows its parameters', () => {
    expect(new URLSearchParams('page=2').has('page')).toBeTruthy();
  });
});
```
