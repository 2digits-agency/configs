# `2digits/no-manual-tag-comparison`

Branching on `_tag`, `kind` or `status` by hand is not checked for exhaustiveness: a new variant silently takes the
wrong branch.

## Fails

```ts fails
import * as Schema from 'effect/Schema';

export const Payment = Schema.Union([
  Schema.TaggedStruct('Card', { last4: Schema.String }),
  Schema.TaggedStruct('Cash', {}),
]);

export function describePayment(payment: typeof Payment.Type): string {
  return payment._tag === 'Card' ? `Card ending in ${payment.last4}` : 'Cash';
}
```

## Fix

Match on the tag, so every variant needs a branch. Use `Predicate.isTagged('Card')` for a single reusable check, and
`Match.discriminator('status')` for other discriminants.

```ts passes
import * as Match from 'effect/Match';
import * as Schema from 'effect/Schema';

export const Payment = Schema.Union([
  Schema.TaggedStruct('Card', { last4: Schema.String }),
  Schema.TaggedStruct('Cash', {}),
]);

export const describePayment = Match.type<typeof Payment.Type>().pipe(
  Match.tagsExhaustive({
    Card: ({ last4 }) => `Card ending in ${last4}`,
    Cash: () => 'Cash',
  }),
);
```

Declare tagged types with a Schema or `Data` constructor rather than by hand; `2digits/no-manual-tagged-type`
reports a hand-written `_tag`.
