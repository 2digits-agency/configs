import * as parser from 'jsonc-eslint-parser';

import type { TypedFlatConfigItem } from '../types';
import { interopDefault } from '../utils';

export async function pnpm(): Promise<Array<TypedFlatConfigItem>> {
  const pnpm = await interopDefault(import('eslint-plugin-pnpm'));

  return [
    {
      name: '2digits:pnpm/package-json',
      files: ['package.json', '**/package.json'],
      languageOptions: {
        parser,
      },
      plugins: {
        pnpm,
      },
      rules: {
        'pnpm/json-enforce-catalog': 'error',
        'pnpm/json-prefer-workspace-settings': 'error',
        'pnpm/json-valid-catalog': 'error',
      },
    },
    {
      name: '2digits:pnpm/pnpm-workspace-yaml',
      files: ['pnpm-workspace.yaml'],
      languageOptions: {
        parser: await interopDefault(import('yaml-eslint-parser')),
      },
      plugins: {
        pnpm,
      },
      rules: {
        'pnpm/yaml-blank-lines': 'error',
        /**
         * `cleanupUnusedCatalogs` is not enforced: pnpm 13 drops it, and `pnpm/yaml-no-unused-catalog-item` removes
         * unused catalog entries instead.
         */
        'pnpm/yaml-enforce-settings': [
          'error',
          {
            autofix: true,
            settings: {
              catalogMode: 'strict',
              savePrefix: '',
              preferWorkspacePackages: true,
              verifyDepsBeforeRun: 'warn',
            },
          },
        ],
        /**
         * Named catalogs exist to pin a _different_ version of a package, so only an exact duplicate across catalogs is
         * an actual mistake.
         */
        'pnpm/yaml-no-duplicate-catalog-item': ['error', { checkDuplicates: 'exact-version' }],
        'pnpm/yaml-no-unused-catalog-item': 'error',
        'pnpm/yaml-valid-packages': 'error',
      },
    },
  ];
}
