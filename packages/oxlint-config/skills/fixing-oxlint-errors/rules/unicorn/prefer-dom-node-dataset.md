# `unicorn/prefer-dom-node-dataset`

`data-*` attributes are read through `dataset`, which is typed as strings and names them in camel case. **Autofix.**

## Fails

```ts fails
export function cardTitle(card: HTMLElement): string | null {
  return card.getAttribute('data-title');
}
```

## Fix

```ts passes
export function cardTitle(card: HTMLElement): string | undefined {
  return card.dataset.title;
}
```
