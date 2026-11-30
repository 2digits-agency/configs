import blacksmith from '@useblacksmith/vitest';
import { defineConfig } from 'vite-plus';

export default defineConfig({
  plugins: [blacksmith({ runAllTests: !process.env.CI })],
  pack: {
    entry: ['src/index.ts'],
    dts: {
      generator: 'tsgo',
    },
    fixedExtension: true,
    attw: { profile: 'esm-only', level: 'error' },
    publint: { strict: true },
    exports: true,
  },
  test: {
    include: ['test/**/*.spec.ts'],
    sequence: {
      concurrent: false,
    },
  },
});
