# `vitest/require-top-level-describe`

Tests and hooks sit inside a `describe` named after the unit under test, so a failure says which unit broke.

## Fails

```ts fails file=query.spec.ts
import { expect, it } from 'vitest';

it('reads a parameter', () => {
  expect(new URLSearchParams('page=2').get('page')).toBe('2');
});
```

## Fix

```ts passes file=query.spec.ts
import { describe, expect, it } from 'vitest';

describe('query', () => {
  it('reads a parameter', () => {
    expect(new URLSearchParams('page=2').get('page')).toBe('2');
  });
});
```
