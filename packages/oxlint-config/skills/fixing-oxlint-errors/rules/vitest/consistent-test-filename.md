# `vitest/consistent-test-filename`

Vitest test files end in `.spec.ts` (or `.spec.tsx`). `.test.ts` files are tests too, under the other name.

## Fails

```ts fails file=query.test.ts
import { describe, expect, it } from 'vitest';

describe('query', () => {
  it('reads a parameter', () => {
    expect(new URLSearchParams('page=2').get('page')).toBe('2');
  });
});
```

## Fix

Rename the file.

```ts passes file=query.spec.ts
import { describe, expect, it } from 'vitest';

describe('query', () => {
  it('reads a parameter', () => {
    expect(new URLSearchParams('page=2').get('page')).toBe('2');
  });
});
```

Playwright and other runners whose files match these names should not get the Vitest rules at all. Scope them with
`twoDigits({ vitest: { files: [...] } })` (see SKILL.md).
