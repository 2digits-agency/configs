# `unicorn/prefer-string-replace-all`

A global regex in `replace` means "replace all"; `replaceAll` says so, and a plain pattern then needs no regex.
**Autofix.**

## Fails

```ts fails
export function slugToTitle(slug: string): string {
  return slug.replace(/-/gu, ' ');
}
```

## Fix

```ts passes
export function slugToTitle(slug: string): string {
  return slug.replaceAll('-', ' ');
}
```
