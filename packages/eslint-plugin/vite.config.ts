import blacksmith from '@useblacksmith/vitest';
import { defineConfig } from 'vite-plus';

export default defineConfig({
  plugins: [blacksmith({ runAllTests: !process.env.CI })],
  pack: {
    entry: ['src/index.ts'],
    dts: {
      generator: 'tsc',
    },
    fixedExtension: true,
    exports: true,
    attw: { profile: 'esm-only', level: 'error' },
    publint: { strict: true },
  },
  test: {
    testTimeout: 20_000,
  },
});
