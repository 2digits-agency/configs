# `unicorn/prefer-dom-node-text-content`

`innerText` depends on layout and CSS, and triggers a reflow; `textContent` reads the text itself. **Autofix.**

## Fails

```ts fails
export function heading(element: HTMLElement): string {
  return element.innerText;
}
```

## Fix

```ts passes
export function heading(element: HTMLElement): string | null {
  return element.textContent;
}
```

Playwright's `locator.innerText()` is not the DOM property, and the autofix changes what it returns (hidden text,
`string | null`). In Playwright tests, turn the rule off for those files (see SKILL.md) and assert visible text with
`await expect(locator).toHaveText(…)`.
