# `unicorn/prefer-query-selector`

`querySelector` takes any CSS selector, so one API covers ids, classes and attributes.

## Fails

```ts fails
export function root(): HTMLElement | null {
  return document.getElementById('app');
}
```

## Fix

```ts passes
export function root(): HTMLElement | null {
  return document.querySelector<HTMLElement>('#app');
}
```
