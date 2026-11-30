import blacksmith from '@useblacksmith/vitest';
import { defineConfig } from 'vite-plus';

export default defineConfig({
  plugins: [
    blacksmith({
      runAllTests: !process.env.CI,
      // The Oxlint CLI reads these fixtures natively, outside Node's `fs`, so the plugin cannot track them.
      dependencies: { 'test/**/*.spec.ts': 'test/fixtures/**' },
    }),
  ],
  pack: {
    entry: ['src/index.ts'],
    dts: {
      generator: 'tsgo',
      sourcemap: true,
    },
    fixedExtension: true,
    exports: {
      devExports: 'types',
    },
    attw: {
      profile: 'esm-only',
      level: 'error',
    },
    publint: { strict: true },
  },
  test: {
    include: ['test/**/*.spec.ts'],
  },
});
