# `typescript/no-unsafe-assignment`

An `any` value is assigned to a typed variable or property, so the type annotation is a promise nobody checked.

## Fails

```ts fails
interface Settings {
  readonly port: number;
}

export function load(text: string): Settings {
  const settings: Settings = JSON.parse(text);

  return settings;
}
```

## Fix

Assign to `unknown` and narrow, or decode with a schema. Both check the value before the program relies on it.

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

Not a fix: `JSON.parse(text) as Settings`, or `as unknown as Settings`.

A report about an `error` typed value means an import did not resolve. Run the project's codegen or build first.
