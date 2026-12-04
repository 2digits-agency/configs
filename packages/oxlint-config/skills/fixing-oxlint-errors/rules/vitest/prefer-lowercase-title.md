# `vitest/prefer-lowercase-title`

Test and `describe` titles start lowercase, so the full name reads as one sentence. **Autofix.**

## Fails

```ts fails file=query.spec.ts
import { describe, expect, it } from 'vitest';

describe('Query parameters', () => {
  it('reads a parameter', () => {
    expect(new URLSearchParams('page=2').get('page')).toBe('2');
  });
});
```

## Fix

```ts passes file=query.spec.ts
import { describe, expect, it } from 'vitest';

describe('query parameters', () => {
  it('reads a parameter', () => {
    expect(new URLSearchParams('page=2').get('page')).toBe('2');
  });
});
```
