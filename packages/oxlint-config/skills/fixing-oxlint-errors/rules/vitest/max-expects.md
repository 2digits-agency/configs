# `vitest/max-expects`

A test with more than five `expect` calls checks several behaviors, and stops at the first one that fails.

## Fails

```ts fails file=query.spec.ts
import { describe, expect, it } from 'vitest';

describe('query', () => {
  it('reads every parameter', () => {
    const query = new URLSearchParams('page=2&size=10&sort=name&order=asc&q=boat&lang=nl');

    expect(query.get('page')).toBe('2');

    expect(query.get('size')).toBe('10');

    expect(query.get('sort')).toBe('name');

    expect(query.get('order')).toBe('asc');

    expect(query.get('q')).toBe('boat');

    expect(query.get('lang')).toBe('nl');
  });
});
```

## Fix

Assert one structured value, or split the test per behavior.

```ts passes file=query.spec.ts
import { describe, expect, it } from 'vitest';

describe('query', () => {
  it('reads every parameter', () => {
    const query = new URLSearchParams('page=2&size=10&sort=name&order=asc&q=boat&lang=nl');

    expect(Object.fromEntries(query)).toStrictEqual({
      lang: 'nl',
      order: 'asc',
      page: '2',
      q: 'boat',
      size: '10',
      sort: 'name',
    });
  });
});
```
