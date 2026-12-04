# `typescript/no-unsafe-argument`

An `any` value is passed to a typed parameter, so the parameter's type is never checked. Give the value a type where
it enters the program, such as at `JSON.parse`, `fetch` or `process.env`, and check it there.

## Fails

```ts fails
export function port(text: string): number {
  return Number.parseInt(JSON.parse(text), 10);
}
```

## Fix

Type the raw value as `unknown` and narrow it, or decode it with a schema (`Schema.decodeUnknown` in Effect code,
`z.parse` with Zod).

```ts passes
export function port(text: string): number {
  const raw: unknown = JSON.parse(text);

  if (typeof raw !== 'string') {
    throw new TypeError('Expected the port as a string');
  }

  return Number.parseInt(raw, 10);
}
```

Not a fix: `JSON.parse(text) as string`. The cast moves the `any` instead of checking it.

A report about an `error` typed value means an import did not resolve. Run the project's codegen or build first.
