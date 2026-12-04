# `vitest/prefer-expect-resolves`

`await expect(promise).resolves` keeps the assertion on the promise itself, so a rejection is reported as a failed
assertion. **Autofix.**

## Fails

```ts fails file=load.spec.ts
import { describe, expect, it } from 'vitest';

describe('load', () => {
  it('resolves the value', async () => {
    expect(await Promise.resolve('ready')).toBe('ready');
  });
});
```

## Fix

```ts passes file=load.spec.ts
import { describe, expect, it } from 'vitest';

describe('load', () => {
  it('resolves the value', async () => {
    await expect(Promise.resolve('ready')).resolves.toBe('ready');
  });
});
```
