# `vitest/prefer-to-be-falsy`

The config prefers `toBeFalsy()` over `toBe(false)`.

## Fails

```ts fails file=query.spec.ts
import { describe, expect, it } from 'vitest';

describe('query', () => {
  it('knows its parameters', () => {
    expect(new URLSearchParams('page=2').has('size')).toBe(false);
  });
});
```

## Fix

```ts passes file=query.spec.ts
import { describe, expect, it } from 'vitest';

describe('query', () => {
  it('knows its parameters', () => {
    expect(new URLSearchParams('page=2').has('size')).toBeFalsy();
  });
});
```
