# `typescript/no-unsafe-return`

A function returns an `any` value under a typed return type, so every caller trusts a type nobody checked.

## Fails

```ts fails
interface Settings {
  readonly port: number;
}

export function load(text: string): Settings {
  return JSON.parse(text);
}
```

## Fix

Check the value before returning it, or decode it with a schema.

```ts passes
interface Settings {
  readonly port: number;
}

export function load(text: string): Settings {
  const settings: unknown = JSON.parse(text);

  if (typeof settings === 'object' && settings !== null && 'port' in settings && typeof settings.port === 'number') {
    return { port: settings.port };
  }

  throw new TypeError('Settings need a numeric port');
}
```

Not a fix: `return JSON.parse(text) as Settings`.
