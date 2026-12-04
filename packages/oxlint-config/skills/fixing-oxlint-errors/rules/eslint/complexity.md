# `complexity`

A function has more than 20 independent paths, so it can't be read or tested one case at a time. The fix is a better
structure, not a higher limit.

## Fails

A shortened example: the real function had 28 branches like these.

```ts
export function shippingCost(order: Order): number {
  if (order.country === 'NL') {
    if (order.weight < 2) {
      return 4.95;
    }

    return order.express ? 12.95 : 6.95;
  }

  if (order.country === 'BE') {
    // ...and so on for every country, weight class and option.
  }
}
```

## Fix

Move data into a lookup table, and split the rest into named functions with one responsibility each. Validate input
up front with a schema instead of a chain of checks.

```ts passes
interface Order {
  readonly country: 'BE' | 'DE' | 'NL';
  readonly express: boolean;
  readonly weight: number;
}

const rates = {
  BE: { light: 5.95, heavy: 8.95, express: 14.95 },
  DE: { light: 6.95, heavy: 9.95, express: 16.95 },
  NL: { light: 4.95, heavy: 6.95, express: 12.95 },
} satisfies Record<Order['country'], { light: number; heavy: number; express: number }>;

export function shippingCost(order: Order): number {
  const rate = rates[order.country];

  if (order.express) {
    return rate.express;
  }

  return order.weight < 2 ? rate.light : rate.heavy;
}
```

Not a fix: raising `max`, or turning the rule off for the file.
