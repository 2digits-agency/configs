# `capitalized-comments`

Comments are prose and start with a capital letter. **Autofix.** `fallow-ignore` directives are exempt.

## Fails

```ts fails
export function retry(attempt: number): boolean {
  // retry once before giving up
  return attempt < 2;
}
```

## Fix

```ts passes
export function retry(attempt: number): boolean {
  // Retry once before giving up.
  return attempt < 2;
}
```

A lowercase comment is often commented-out code. Delete that instead of capitalizing it; version control keeps it.
