# `unicorn/numeric-separators-style`

Long numbers group their digits in threes with `_`, so `1_000_000` can't be misread as `100_000`. **Autofix.**

## Fails

```ts fails
export const maxUploadBytes = 10000000;
```

## Fix

```ts passes
export const maxUploadBytes = 10_000_000;
```
