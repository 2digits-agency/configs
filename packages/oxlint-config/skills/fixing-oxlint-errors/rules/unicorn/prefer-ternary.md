# `unicorn/prefer-ternary`

An `if`/`else` whose branches only assign or return one value is a ternary.

## Fails

```ts fails
export function label(done: boolean): string {
  let text: string;

  if (done) {
    text = 'Done';
  } else {
    text = 'Open';
  }

  return text;
}
```

## Fix

```ts passes
export function label(done: boolean): string {
  return done ? 'Done' : 'Open';
}
```
