# `vitest/consistent-test-it`

Vitest tests are written with `it`, not `test`. **Autofix.**

## Fails

```ts fails file=query.spec.ts
import { describe, expect, test } from 'vitest';

describe('query', () => {
  test('reads a parameter', () => {
    expect(new URLSearchParams('page=2').get('page')).toBe('2');
  });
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

Playwright's `test` is its own API. When Playwright specs get this report, scope the Vitest rules to the Vitest files
instead (see SKILL.md).
