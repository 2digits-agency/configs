# `unicorn/no-array-reduce`

`reduce` packs a loop, an accumulator and a return value into one callback, which is hard to read and to change.
Simple sums such as `(sum, price) => sum + price` are allowed.

## Fails

```ts fails
export function byId(users: ReadonlyArray<{ readonly id: string; readonly name: string }>): Record<string, string> {
  return users.reduce<Record<string, string>>((names, user) => ({ ...names, [user.id]: user.name }), {});
}
```

## Fix

Use the helper made for the job (`Object.fromEntries`, `Object.groupBy`, `Arr.groupBy` in Effect code), or write a
`for…of` loop.

```ts passes
export function byId(users: ReadonlyArray<{ readonly id: string; readonly name: string }>): Record<string, string> {
  return Object.fromEntries(users.map((user) => [user.id, user.name]));
}
```
