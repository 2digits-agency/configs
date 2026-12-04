# `unicorn/no-array-reverse`

`Array#reverse` reverses the array in place, which changes it for every other reference too.

## Fails

```ts fails
export function newestFirst(events: Array<string>): Array<string> {
  return events.reverse();
}
```

## Fix

`toReversed` returns a reversed copy.

```ts passes
export function newestFirst(events: ReadonlyArray<string>): Array<string> {
  return events.toReversed();
}
```
