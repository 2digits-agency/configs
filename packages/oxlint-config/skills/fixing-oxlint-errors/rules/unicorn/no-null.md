# `unicorn/no-null`

The codebase uses `undefined` for "no value". Two empty values mean every check has to handle both.

## Fails

```ts fails
export function findName(names: ReadonlyMap<string, string>, id: string): string | null {
  return names.get(id) ?? null;
}
```

## Fix

```ts passes
export function findName(names: ReadonlyMap<string, string>, id: string): string | undefined {
  return names.get(id);
}
```

APIs that return `null` themselves (the DOM, `RegExp#exec`, `JSON`) stay as they are: compare with `=== null`, which the
rule allows. In tests, assert those with `toBeNull()`.
