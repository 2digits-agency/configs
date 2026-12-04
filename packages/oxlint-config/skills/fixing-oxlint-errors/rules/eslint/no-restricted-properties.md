# `no-restricted-properties`

The config bans a few properties that bypass the type system or are legacy:

- `Reflect.get`: use typed property access, or decode dynamic input into a domain type first.
- `Reflect.apply`: call the function directly.
- `__proto__`, `__defineGetter__`, `__defineSetter__`, `__lookupGetter__` and `__lookupSetter__`: use the `Object.*`
  method the message names.

## Fails

```ts fails
export function setting(settings: object, key: string): unknown {
  return Reflect.get(settings, key);
}
```

## Fix

Describe the shape, so the access is checked.

```ts passes
export function setting(settings: Readonly<Record<string, string>>, key: string): string | undefined {
  return settings[key];
}
```
