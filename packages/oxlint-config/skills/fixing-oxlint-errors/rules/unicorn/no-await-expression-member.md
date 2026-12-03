# `unicorn/no-await-expression-member`

`(await load()).items` hides the `await` inside an expression and is easy to misread.

## Fails

```ts fails
interface Page {
  readonly items: ReadonlyArray<string>;
}

export async function firstItems(load: () => Promise<Page>): Promise<ReadonlyArray<string>> {
  return (await load()).items;
}
```

## Fix

Assign the awaited value first, destructuring what you need.

```ts passes
interface Page {
  readonly items: ReadonlyArray<string>;
}

export async function firstItems(load: () => Promise<Page>): Promise<ReadonlyArray<string>> {
  const { items } = await load();

  return items;
}
```
