import blacksmith from '@useblacksmith/vitest';
import { defineConfig } from 'vite-plus';

export default defineConfig({
  plugins: [blacksmith({ runAllTests: !process.env.CI })],
  pack: {
    entry: ['src/index.ts'],
    dts: {
      generator: 'tsgo',
    },
    exports: {
      legacy: true,
      customExports: {
        '.': {
          import: {
            types: './dist/index.d.mts',
            default: './dist/index.mjs',
          },
        },
        './server': {
          import: {
            types: './dist/index.d.mts',
            default: './dist/index.mjs',
          },
        },
      },
    },
    attw: { profile: 'esm-only', level: 'error' },
    publint: { strict: true },
  },
  test: {
    include: ['test/**/*.spec.ts'],
    sequence: {
      concurrent: false,
    },
  },
});
