# `typescript/consistent-type-imports`

An import is only used as a type, so it should be a type import: it disappears from the output and can't cause
import side effects. **Autofix.**

## Fails

```ts fails
import { Readable } from 'node:stream';

export function name(stream: Readable): string {
  return stream.constructor.name;
}
```

## Fix

Mark it `type`. When every name of the import is a type, put `type` after `import`; otherwise mark each name inline
(`import { type Readable, Writable }`).

```ts passes
import type { Readable } from 'node:stream';

export function name(stream: Readable): string {
  return stream.constructor.name;
}
```
