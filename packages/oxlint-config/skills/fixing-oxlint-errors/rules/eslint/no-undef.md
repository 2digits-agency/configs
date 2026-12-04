# `no-undef`

A global is used that the config doesn't know. In TypeScript files the compiler checks this, so the report comes from
JavaScript files and from framework files with their own globals, such as `Astro` in `.astro` files.

## Fails

```astro fails file=page.astro
---
export const { title } = Astro.props;
---
```

## Fix

Fix the config, not the file: give `.astro` files the Astro environment in your `oxlint.config.ts`.

```ts
import { twoDigits } from '@2digits/oxlint-config';

export default twoDigits({}, { files: ['**/*.astro'], env: { astro: true } });
```

For another global, import it, or declare it for the files that have it: `{ files, globals: { __DEV__: 'readonly' } }`.
