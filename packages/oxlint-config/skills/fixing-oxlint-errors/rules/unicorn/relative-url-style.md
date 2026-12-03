# `unicorn/relative-url-style`

A relative URL resolved against `import.meta.url` doesn't need a leading `./`. **Autofix.**

## Fails

```ts fails
export const dataFile = new URL('./data.json', import.meta.url);
```

## Fix

```ts passes
export const dataFile = new URL('data.json', import.meta.url);
```
