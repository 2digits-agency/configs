# `typescript/no-redundant-type-constituents`

A union member swallows the others: `'tree' | string` is just `string`, so the literals document nothing and give no
editor suggestions. An `error` typed member means an import did not resolve.

## Fails

```ts fails
export type IconName = 'gallery' | 'tree' | string;
```

## Fix

Pick the type that is true. To accept any string while keeping suggestions for the known names, intersect `string`
with an empty record.

```ts passes
export type IconName = 'gallery' | 'tree' | (string & Record<never, never>);
```
