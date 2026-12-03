# `typescript/no-meaningless-void-operator`

`void` only discards the result of a call. On a plain value, such as a variable kept for a type test, it does
nothing.

## Fails

```ts fails file=variant.spec.ts
import { describe, it } from 'vitest';

interface Props {
  readonly variant: 'primary' | 'secondary';
}

describe('props', () => {
  it('rejects unknown variants', () => {
    // @ts-expect-error The variant is not part of the union.
    const invalid: Props = { variant: 'tertiary' };

    void invalid;
  });
});
```

## Fix

Assert the type instead of keeping a variable alive. Outside tests, delete the statement, or prefix an unused name with
`_`.

```ts passes file=variant.spec.ts
import { describe, expectTypeOf, it } from 'vitest';

interface Props {
  readonly variant: 'primary' | 'secondary';
}

describe('props', () => {
  it('rejects unknown variants', () => {
    expectTypeOf({ variant: 'tertiary' as const }).not.toExtend<Props>();
  });
});
```
