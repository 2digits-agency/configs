# `unicorn/import-style`

Node modules such as `node:path` are imported as a whole, so `path.join` reads as the path module's `join`.

## Fails

```ts fails
import { join } from 'node:path';

export function configFile(root: string): string {
  return join(root, 'config.json');
}
```

## Fix

```ts passes
import path from 'node:path';

export function configFile(root: string): string {
  return path.join(root, 'config.json');
}
```
