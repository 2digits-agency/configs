# `typescript/no-unsafe-member-access`

A property is read from an `any` value, so a typo or a missing field is only found at runtime.

## Fails

```ts fails
export function port(text: string): unknown {
  return JSON.parse(text).port;
}
```

## Fix

Narrow the value before reading from it, or decode it with a schema that describes the fields.

```ts passes
export function port(text: string): number {
  const settings: unknown = JSON.parse(text);

  if (typeof settings === 'object' && settings !== null && 'port' in settings && typeof settings.port === 'number') {
    return settings.port;
  }

  throw new TypeError('Settings need a numeric port');
}
```

A report about an `error` typed value (``Unsafe member access .x on an `error` typed value``) means an import did not
resolve, usually generated code. Run the project's codegen or build first; no code change fixes it.
