import { writeFile } from 'node:fs/promises';

import blacksmith from '@useblacksmith/vitest';
import { composer } from 'eslint-flat-config-utils';
import { flatConfigsToRulesDTS } from 'eslint-typegen/core';
import { builtinRules } from 'eslint/use-at-your-own-risk';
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
    hooks(ctx) {
      ctx.hook('build:prepare', async () => {
        const sourceConfigs = await import('./src/configs');

        const configs = await composer(
          {
            plugins: {
              '': {
                // eslint-disable-next-line ts/no-deprecated
                rules: Object.fromEntries(builtinRules),
              },
            },
          },
          // Tailwind is only enabled when a config is found; pass a path so its rules are always typed.
          ...(Object.values(sourceConfigs).map((config) =>
            config === sourceConfigs.tailwind
              ? sourceConfigs.tailwind({ cssConfigPath: './fixtures/input/styles.css' })
              : config(),
          ) as []),
        );

        const configNames = configs.map((i) => i.name).filter(Boolean) as Array<string>;

        let dts = await flatConfigsToRulesDTS(configs, {
          includeAugmentation: false,
        });

        dts += `
// Names of all the configs
export type ConfigNames = ${configNames.map((i) => `'${i}'`).join(' | ')}
`;

        await writeFile('src/types.gen.d.ts', dts);

        console.log('Generated types.gen.d.ts');
      });
    },
  },
  test: {
    include: ['test/**/*.spec.ts'],
    sequence: {
      concurrent: false,
    },
  },
});
