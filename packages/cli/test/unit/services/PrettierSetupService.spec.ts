import * as NodeFileSystem from '@effect/platform-node/NodeFileSystem';
import * as NodePath from '@effect/platform-node/NodePath';
import { describe, expect, layer } from '@effect/vitest';
import { assertTrue, strictEqual } from '@effect/vitest/utils';
import * as Arr from 'effect/Array';
import * as Effect from 'effect/Effect';
import * as Layer from 'effect/Layer';
import * as P from 'effect/Predicate';

import { PackageManagerService, PackageManagerServiceLive } from '../../../src/services/PackageManagerService.js';
import { PrettierSetupService, PrettierSetupServiceLive } from '../../../src/services/PrettierSetupService.js';
import {
  clearExecutedCommands,
  getExecutedCommands,
  MockCommandExecutorLive,
} from '../../helpers/MockCommandService.js';
import { copyFixture, withTempTestEnv } from '../../helpers/testEnv.js';

describe(PrettierSetupService, () => {
  const testLayer = Layer.mergeAll(
    PrettierSetupServiceLive,
    PackageManagerServiceLive,
    MockCommandExecutorLive,
    NodeFileSystem.layer,
    NodePath.layer,
  );

  layer(testLayer)((it) => {
    describe('setup', () => {
      it.effect('adds prettier config and scripts to package.json', () =>
        Effect.gen(function* () {
          const service = yield* PrettierSetupService;

          const pm = yield* PackageManagerService;

          const tempDir = yield* withTempTestEnv('PrettierSetupService');

          yield* copyFixture('single-package');

          yield* clearExecutedCommands;

          // Run setup
          yield* service.setup();

          // Read updated package.json
          const updatedPkg = yield* pm.readPackageJson({ id: tempDir });

          // Check prettier config was added
          strictEqual(updatedPkg.prettier, '@2digits/prettier-config');

          expect(updatedPkg.scripts).toMatchObject({
            format: 'prettier . --ignore-unknown --check --cache',
            'format:fix': 'prettier . --ignore-unknown --write --cache',
          });

          // Check that addDependencies was called
          const executed = yield* getExecutedCommands;

          assertTrue(Arr.isReadonlyArrayNonEmpty(executed));

          expect(executed.at(0)?.command).toMatchInlineSnapshot(
            `"pnpm add --workspace-root -D prettier @2digits/prettier-config"`,
          );

          expect(updatedPkg).toMatchSnapshot('configured package');
        }),
      );

      it.effect('preserves existing prettier config', () =>
        Effect.gen(function* () {
          const service = yield* PrettierSetupService;

          const pm = yield* PackageManagerService;

          const tempDir = yield* withTempTestEnv('PrettierSetupService');

          yield* copyFixture('existing-configs');

          yield* clearExecutedCommands;

          // Run setup
          yield* service.setup();

          // Read updated package.json
          const updatedPkg = yield* pm.readPackageJson({ id: tempDir });

          // Should preserve custom config
          strictEqual(updatedPkg.prettier, '@company/prettier-config');

          expect(updatedPkg.scripts).toMatchObject({
            'format:fix': 'prettier . --ignore-unknown --write --cache',
          });

          expect(updatedPkg.scripts).not.toMatchObject({
            format: 'prettier . --ignore-unknown --check --cache',
          });

          expect(updatedPkg).toMatchSnapshot('preserved config package');
        }),
      );

      it.effect('preserves existing scripts', () =>
        Effect.gen(function* () {
          const service = yield* PrettierSetupService;

          const pm = yield* PackageManagerService;

          const tempDir = yield* withTempTestEnv('PrettierSetupService');

          yield* copyFixture('single-package');

          const pkg = yield* pm.readPackageJson({ id: tempDir });

          pkg.scripts = { ...pkg.scripts };

          pkg.scripts.format = 'custom-format-command';

          yield* pm.writePackageJson({ id: tempDir, content: pkg });

          yield* clearExecutedCommands;

          // Run setup
          yield* service.setup();

          // Read updated package.json
          const updatedPkg = yield* pm.readPackageJson({ id: tempDir });

          // Should preserve existing format script
          strictEqual(updatedPkg.scripts?.format, 'custom-format-command');

          // Should preserve test script
          strictEqual(updatedPkg.scripts?.test, 'vitest');

          // Should still add format:fix if not present
          assertTrue(P.isNotUndefined(updatedPkg.scripts?.['format:fix']));

          expect(updatedPkg).toMatchSnapshot('preserved scripts package');
        }),
      );
    });
  });
});
