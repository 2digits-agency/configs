import * as NodeFileSystem from '@effect/platform-node/NodeFileSystem';
import * as NodePath from '@effect/platform-node/NodePath';
import * as Arr from 'effect/Array';
import * as Context from 'effect/Context';
import * as Effect from 'effect/Effect';
import * as FileSystem from 'effect/FileSystem';
import * as Layer from 'effect/Layer';
import * as Opt from 'effect/Option';
import * as Path from 'effect/Path';
import * as Str from 'effect/String';

import { hasDependency, PackageManagerService, PackageManagerServiceLive } from './PackageManagerService';

const ESLINT_CONFIG_FILES = [
  '.eslintrc',
  '.eslintrc.json',
  '.eslintrc.js',
  '.eslintrc.cjs',
  '.eslintrc.yaml',
  '.eslintrc.yml',
  'eslint.config.js',
  'eslint.config.cjs',
  'eslint.config.mjs',
] as const;

const ESLINT_CONFIG_FILES_WITH_TS = [...ESLINT_CONFIG_FILES, 'eslint.config.ts'] as const;

/**
 * Service for detecting ESLint installation and configuration files.
 */
export class EslintDetectionService extends Context.Service<EslintDetectionService>()(
  '@2digits/cli/services/EslintDetectionService',
  {
    make: Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;

      const path = yield* Path.Path;

      const pm = yield* PackageManagerService;

      const findExistingConfigs = Effect.fn('EslintDetectionService.findExistingConfigs')(function* (
        targetDir: string,
        configFiles: ReadonlyArray<string>,
      ) {
        // oxlint-disable-next-line unicorn/no-array-for-each -- Effect.forEach is not Array#forEach.
        const configs = yield* Effect.forEach(
          configFiles,
          Effect.fn('EslintDetectionService.checkConfig')(function* (file) {
            const configPath = path.join(targetDir, file);

            return (yield* fs.exists(configPath)) ? Opt.some(configPath) : Opt.none();
          }),
          { concurrency: 'unbounded' },
        );

        return Arr.getSomes(configs);
      });

      /**
       * Check if ESLint is installed in the project dependencies.
       */
      const isEslintInstalled = Effect.fn('EslintDetectionService.isEslintInstalled')(function* (
        packageJsonPath?: string,
      ) {
        const root = yield* pm.resolveRoot();

        const pkgPath = packageJsonPath ?? path.join(root, 'package.json');

        const packageJson = yield* pm.readPackageJson({ id: pkgPath });

        return hasDependency(packageJson, 'eslint');
      });

      /**
       * Check if any ESLint configuration file exists.
       */
      const hasEslintConfig = Effect.fn('EslintDetectionService.hasEslintConfig')(function* (dir?: string) {
        const root = yield* pm.resolveRoot();

        const targetDir = dir ?? root;

        const existingConfigs = yield* findExistingConfigs(targetDir, ESLINT_CONFIG_FILES_WITH_TS);

        return Arr.isReadonlyArrayNonEmpty(existingConfigs);
      });

      /**
       * Detect all existing ESLint configuration files.
       */
      const detectExistingConfigs = Effect.fn('EslintDetectionService.detectExistingConfigs')(function* (dir?: string) {
        const root = yield* pm.resolveRoot();

        const targetDir = dir ?? root;

        return yield* findExistingConfigs(targetDir, ESLINT_CONFIG_FILES);
      });

      /**
       * Check if the project uses @2digits/eslint-config.
       */
      const uses2DigitsConfig = Effect.fn('EslintDetectionService.uses2DigitsConfig')(function* (configPath?: string) {
        const root = yield* pm.resolveRoot();

        const targetPath = configPath ?? path.join(root, 'eslint.config.ts');

        // A missing or unreadable config does not use it either.
        return yield* fs.readFileString(targetPath).pipe(
          Effect.map(Str.includes('@2digits/eslint-config')),
          Effect.orElseSucceed(() => false),
        );
      });

      return {
        isEslintInstalled,
        hasEslintConfig,
        detectExistingConfigs,
        uses2DigitsConfig,
      };
    }),
  },
) {}

export const EslintDetectionServiceLive = Layer.effect(EslintDetectionService, EslintDetectionService.make).pipe(
  Layer.provide(Layer.mergeAll(NodeFileSystem.layer, NodePath.layer, PackageManagerServiceLive)),
);
