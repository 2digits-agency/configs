# `no-await-in-loop`

`await` inside a loop runs independent iterations one after another, so ten requests take ten times as long.

## Fails

```ts fails
export async function loadAll(urls: ReadonlyArray<string>): Promise<Array<Response>> {
  const responses: Array<Response> = [];

  for (const url of urls) {
    responses.push(await fetch(url));
  }

  return responses;
}
```

## Fix

Start independent work together. In Effect code, use `Effect.forEach(items, f, { concurrency })`.

```ts passes
export async function loadAll(urls: ReadonlyArray<string>): Promise<Array<Response>> {
  return Promise.all(urls.map(async (url) => fetch(url)));
}
```

When each iteration needs the previous one, such as a pagination cursor, a retry or ordered steps on one Playwright
page, the loop is right. Say so on that line:

```ts passes
export async function runInOrder(steps: ReadonlyArray<() => Promise<void>>): Promise<void> {
  for (const step of steps) {
    // oxlint-disable-next-line no-await-in-loop -- Each step needs the previous one to finish.
    await step();
  }
}
```

For a whole Playwright test directory, turn the rule off in a scoped override instead (see SKILL.md).
