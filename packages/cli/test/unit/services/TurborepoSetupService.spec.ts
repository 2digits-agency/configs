import * as NodeFileSystem from '@effect/platform-node/NodeFileSystem';
import * as NodePath from '@effect/platform-node/NodePath';
import { describe, expect, layer } from '@effect/vitest';
import { strictEqual } from '@effect/vitest/utils';
import * as Arr from 'effect/Array';
import * as Effect from 'effect/Effect';
import * as FileSystem from 'effect/FileSystem';
import * as Layer from 'effect/Layer';
import * as Opt from 'effect/Option';
/* eslint-disable sonar/no-duplicate-string */
import * as P from 'effect/Predicate';
import * as R from 'effect/Record';
import * as Schema from 'effect/Schema';
import * as Struct from 'effect/Struct';

import { PackageManagerService, PackageManagerServiceLive } from '../../../src/services/PackageManagerService.js';
import { ProjectDetectionService, ProjectDetectionServiceLive } from '../../../src/services/ProjectDetectionService.js';
import { TurborepoSetupService, TurborepoSetupServiceLive } from '../../../src/services/TurborepoSetupService.js';
import {
  clearExecutedCommands,
  getExecutedCommands,
  MockCommandExecutorLive,
} from '../../helpers/MockCommandService.js';
import { copyFixture, withTempTestEnv } from '../../helpers/testEnv.js';

const TurboConfigSchema = Schema.Struct({
  $schema: Schema.String.pipe(Schema.optionalKey),
  tasks: Schema.Record(Schema.String, Schema.Unknown).pipe(Schema.optionalKey),
  globalPassThroughEnv: Schema.Array(Schema.String).pipe(Schema.optional),
  ui: Schema.String.pipe(Schema.optionalKey),
});

const TurboConfigJson = TurboConfigSchema.pipe(Schema.fromJsonString);

const decodeTurboConfigJson = Schema.decodeEffect(TurboConfigJson);

const encodeUnknownTurboConfigJson = Schema.encodeUnknownEffect(TurboConfigJson);

describe(TurborepoSetupService, () => {
  const testLayer = Layer.mergeAll(
    TurborepoSetupServiceLive,
    ProjectDetectionServiceLive,
    PackageManagerServiceLive,
    MockCommandExecutorLive,
    NodeFileSystem.layer,
    NodePath.layer,
  );

  layer(testLayer)((it) => {
    describe('detectWorkspaceTasks', () => {
      it.effect('detects tasks from workspace package.json files', () =>
        Effect.gen(function* () {
          yield* withTempTestEnv('TurborepoSetupService');

          yield* copyFixture('monorepo-no-turbo');

          const service = yield* TurborepoSetupService;

          const tasks = yield* service.detectWorkspaceTasks();

          // Should detect build, dev, test, lint, typecheck from both packages
          expect(tasks.has('build')).toBeTruthy();

          expect(tasks.has('dev')).toBeTruthy();

          expect(tasks.has('test')).toBeTruthy();

          expect(tasks.has('lint')).toBeTruthy();

          expect(tasks.has('typecheck')).toBeTruthy();
        }),
      );

      it.effect('returns empty set for project without workspaces', () =>
        Effect.gen(function* () {
          yield* withTempTestEnv('TurborepoSetupService');

          yield* copyFixture('single-package');

          const service = yield* TurborepoSetupService;

          const tasks = yield* service.detectWorkspaceTasks();

          strictEqual(tasks.size, 0);
        }),
      );
    });

    describe('readTurboConfig', () => {
      it.effect('reads existing turbo.json', () =>
        Effect.gen(function* () {
          yield* withTempTestEnv('TurborepoSetupService');

          yield* copyFixture('monorepo-turborepo');

          const service = yield* TurborepoSetupService;

          const configOption = yield* service.readTurboConfig();

          expect(configOption._tag).toBe('Some');
        }),
      );

      it.effect('returns None when turbo.json does not exist', () =>
        Effect.gen(function* () {
          yield* withTempTestEnv('TurborepoSetupService');

          yield* copyFixture('monorepo-no-turbo');

          const service = yield* TurborepoSetupService;

          const configOption = yield* service.readTurboConfig();

          expect(configOption._tag).toBe('None');
        }),
      );
    });

    describe('mergeTurboConfig', () => {
      it.effect('creates new turbo.json when none exists', () =>
        Effect.gen(function* () {
          yield* withTempTestEnv('TurborepoSetupService');

          yield* copyFixture('monorepo-no-turbo');

          const service = yield* TurborepoSetupService;

          const fs = yield* FileSystem.FileSystem;

          const pm = yield* PackageManagerService;

          const detectedTasks = new Set(['build', 'test', 'dev']);

          yield* service.mergeTurboConfig(detectedTasks);

          const root = yield* pm.resolveRoot();

          const turboPath = `${root}/turbo.json`;

          const exists = yield* fs.exists(turboPath);

          strictEqual(exists, true);

          const content = yield* fs.readFileString(turboPath);

          const config = yield* decodeTurboConfigJson(content);

          expect(config.tasks).toBeDefined();

          expect(config.tasks?.build).toBeDefined();

          expect(config.tasks?.test).toBeDefined();

          expect(config.tasks?.dev).toBeDefined();
        }),
      );

      it.effect('merges with existing turbo.json without overwriting', () =>
        Effect.gen(function* () {
          yield* withTempTestEnv('TurborepoSetupService');

          yield* copyFixture('monorepo-turborepo');

          const service = yield* TurborepoSetupService;

          const fs = yield* FileSystem.FileSystem;

          const pm = yield* PackageManagerService;

          // Read existing config first
          const configOptionBefore = yield* service.readTurboConfig();

          let existingTasks: Array<string> = [];

          if (Opt.isSome(configOptionBefore)) {
            const { value: configBefore } = configOptionBefore;

            existingTasks = R.keys(configBefore.tasks ?? {});
          }

          const detectedTasks = new Set(['build', 'typecheck']);

          yield* service.mergeTurboConfig(detectedTasks);

          const root = yield* pm.resolveRoot();

          const turboPath = `${root}/turbo.json`;

          const content = yield* fs.readFileString(turboPath);

          const config = yield* decodeTurboConfigJson(content);

          // Should have both existing and new tasks
          for (const task of existingTasks) {
            expect(config.tasks?.[task]).toBeDefined();
          }

          expect(config.tasks?.build).toBeDefined();

          expect(config.tasks?.typecheck).toBeDefined();
        }),
      );
    });

    describe('updateRootScripts', () => {
      it.effect('adds turbo run commands to package.json', () =>
        Effect.gen(function* () {
          yield* withTempTestEnv('TurborepoSetupService');

          yield* copyFixture('monorepo-no-turbo');

          const service = yield* TurborepoSetupService;

          const pm = yield* PackageManagerService;

          const detectedTasks = new Set(['build', 'test']);

          yield* service.updateRootScripts(detectedTasks);

          const root = yield* pm.resolveRoot();

          const packageJson = yield* pm.readPackageJson({ id: root });

          expect(packageJson.scripts?.build).toBe('turbo run build');

          expect(packageJson.scripts?.test).toBe('turbo run test');
        }),
      );

      it.effect('does not overwrite existing turbo commands', () =>
        Effect.gen(function* () {
          yield* withTempTestEnv('TurborepoSetupService');

          yield* copyFixture('monorepo-turborepo');

          const service = yield* TurborepoSetupService;

          const pm = yield* PackageManagerService;

          // First, add a turbo command manually
          const root = yield* pm.resolveRoot();

          const packageJson = yield* pm.readPackageJson({ id: root });

          packageJson.scripts ??= {};

          packageJson.scripts.build = 'turbo run build';

          yield* pm.writePackageJson({ id: root, content: packageJson });

          const detectedTasks = new Set(['build']);

          yield* service.updateRootScripts(detectedTasks);

          const updatedPackageJson = yield* pm.readPackageJson({ id: root });

          expect(updatedPackageJson.scripts?.build).toBe('turbo run build');
        }),
      );
    });

    describe('ensureTurboInstalled', () => {
      it.effect('installs turbo in root package.json when not present', () =>
        Effect.gen(function* () {
          yield* withTempTestEnv('TurborepoSetupService');

          yield* copyFixture('monorepo-no-turbo');

          yield* clearExecutedCommands;

          const service = yield* TurborepoSetupService;

          const pm = yield* PackageManagerService;

          const rootBefore = yield* pm.resolveRoot();

          const rootPackageJsonBefore = yield* pm.readPackageJson({ id: rootBefore });

          expect(rootPackageJsonBefore.devDependencies?.turbo).toBeUndefined();

          yield* service.ensureTurboInstalled();

          const executed = yield* getExecutedCommands.pipe(Effect.map(Arr.map(Struct.get('command'))));

          expect(executed).toHaveLength(1);

          expect(executed).toMatchInlineSnapshot(`
            [
              "pnpm add --workspace-root -D turbo",
            ]
          `);
        }),
      );

      it.effect('does not install turbo if already in root package.json', () =>
        Effect.gen(function* () {
          yield* withTempTestEnv('TurborepoSetupService');

          yield* copyFixture('monorepo-turborepo');

          yield* clearExecutedCommands;

          const service = yield* TurborepoSetupService;

          const pm = yield* PackageManagerService;

          const rootBefore = yield* pm.resolveRoot();

          const rootPackageJsonBefore = yield* pm.readPackageJson({ id: rootBefore });

          expect(rootPackageJsonBefore.devDependencies?.turbo).toBeDefined();

          yield* service.ensureTurboInstalled();

          const executed = yield* getExecutedCommands.pipe(Effect.map(Arr.map(Struct.get('command'))));

          expect(executed).toHaveLength(0);
        }),
      );
    });

    describe('setup', () => {
      it.effect('skips setup for non-monorepo projects', () =>
        Effect.gen(function* () {
          yield* withTempTestEnv('TurborepoSetupService');

          yield* copyFixture('single-package');

          const service = yield* TurborepoSetupService;

          const fs = yield* FileSystem.FileSystem;

          const pm = yield* PackageManagerService;

          yield* service.setup();

          const root = yield* pm.resolveRoot();

          const turboPath = `${root}/turbo.json`;

          const exists = yield* fs.exists(turboPath);

          strictEqual(exists, false);
        }),
      );

      it.effect('sets up turborepo for monorepo without turbo.json', () =>
        Effect.gen(function* () {
          yield* withTempTestEnv('TurborepoSetupService');

          yield* copyFixture('monorepo-no-turbo');

          yield* clearExecutedCommands;

          const service = yield* TurborepoSetupService;

          const fs = yield* FileSystem.FileSystem;

          const pm = yield* PackageManagerService;

          // Verify initial state
          const root = yield* pm.resolveRoot();

          const turboPath = `${root}/turbo.json`;

          const turboExistsBefore = yield* fs.exists(turboPath);

          const rootPackageJsonBefore = yield* pm.readPackageJson({ id: root });

          strictEqual(turboExistsBefore, false);

          expect(rootPackageJsonBefore.devDependencies?.turbo).toBeUndefined();

          yield* service.setup();

          const turboExistsAfter = yield* fs.exists(turboPath);

          strictEqual(turboExistsAfter, true);

          const executed = yield* getExecutedCommands.pipe(Effect.map(Arr.map(Struct.get('command'))));

          expect(executed).toMatchInlineSnapshot(`
            [
              "pnpm add --workspace-root -D turbo",
            ]
          `);

          // Verify scripts were added to package.json
          const rootPackageJsonAfter = yield* pm.readPackageJson({ id: root });

          expect(rootPackageJsonAfter.scripts).toMatchObject({
            build: 'turbo run build',
            test: 'turbo run test',
            dev: 'turbo run dev',
            lint: 'turbo run lint',
            typecheck: 'turbo run typecheck',
          });
        }),
      );

      it.effect('skips if no workspace tasks detected', () =>
        Effect.gen(function* () {
          yield* withTempTestEnv('TurborepoSetupService');

          yield* copyFixture('monorepo-turborepo');

          const pm = yield* PackageManagerService;

          const projectDetect = yield* ProjectDetectionService;

          const workspaces = yield* projectDetect.discoverWorkspaces();

          for (const workspace of workspaces) {
            const pkg = yield* pm.readPackageJson({ id: workspace });

            delete pkg.scripts;

            yield* pm.writePackageJson({ id: workspace, content: pkg });
          }

          const service = yield* TurborepoSetupService;

          const rootPackageBefore = yield* pm.readPackageJson();

          yield* service.setup();

          const rootPackageAfter = yield* pm.readPackageJson();

          expect(rootPackageAfter).toStrictEqual(rootPackageBefore);
        }),
      );
    });

    describe('ensureTurboInstalled package updates', () => {
      it.effect('installs turbo if not present', () =>
        Effect.gen(function* () {
          yield* withTempTestEnv('TurborepoSetupService');

          yield* copyFixture('monorepo-no-turbo');

          const service = yield* TurborepoSetupService;

          const pm = yield* PackageManagerService;

          const pkgBefore = yield* pm.readPackageJson();

          const depsBefore = Struct.assign(pkgBefore.dependencies ?? {}, pkgBefore.devDependencies ?? {});

          expect('turbo' in depsBefore).toBeFalsy();

          yield* service.ensureTurboInstalled();
        }),
      );

      it.effect('skips install if turbo already present', () =>
        Effect.gen(function* () {
          yield* withTempTestEnv('TurborepoSetupService');

          yield* copyFixture('monorepo-turborepo');

          const service = yield* TurborepoSetupService;

          const pm = yield* PackageManagerService;

          const pkg = yield* pm.readPackageJson();

          pkg.devDependencies = { ...pkg.devDependencies, turbo: '^2.0.0' };

          yield* pm.writePackageJson({ content: pkg });

          yield* service.ensureTurboInstalled();

          const pkgAfter = yield* pm.readPackageJson();

          expect(pkgAfter.devDependencies?.turbo).toBe('^2.0.0');
        }),
      );
    });

    describe('writeTurboConfig', () => {
      it.effect('writes valid turbo.json', () =>
        Effect.gen(function* () {
          yield* withTempTestEnv('TurborepoSetupService');

          yield* copyFixture('monorepo-no-turbo');

          const service = yield* TurborepoSetupService;

          const fs = yield* FileSystem.FileSystem;

          const pm = yield* PackageManagerService;

          const config = {
            $schema: 'https://turbo.build/schema.json',
            tasks: {
              build: { dependsOn: ['^build'] },
            },
          };

          yield* service.writeTurboConfig(config);

          const root = yield* pm.resolveRoot();

          const turboPath = `${root}/turbo.json`;

          const content = yield* fs.readFileString(turboPath);

          const parsed = yield* decodeTurboConfigJson(content);

          expect(parsed).toStrictEqual(config);
        }),
      );
    });

    describe('error scenarios', () => {
      it.effect('handles invalid turbo.json', () =>
        Effect.gen(function* () {
          yield* withTempTestEnv('TurborepoSetupService');

          yield* copyFixture('monorepo-turborepo');

          const fs = yield* FileSystem.FileSystem;

          const pm = yield* PackageManagerService;

          const root = yield* pm.resolveRoot();

          const turboPath = `${root}/turbo.json`;

          yield* fs.writeFileString(turboPath, '{ invalid json }');

          const service = yield* TurborepoSetupService;

          const result = yield* Effect.result(service.readTurboConfig());

          expect(result._tag).toBe('Failure');
        }),
      );

      it.effect('handles missing workspace package.json', () =>
        Effect.gen(function* () {
          yield* withTempTestEnv('TurborepoSetupService');

          yield* copyFixture('monorepo-no-turbo');

          const service = yield* TurborepoSetupService;

          const tasks = yield* service.detectWorkspaceTasks();

          expect(tasks.size).toBeGreaterThan(0);
        }),
      );

      it.effect('handles readonly turbo.json', () =>
        Effect.gen(function* () {
          yield* withTempTestEnv('TurborepoSetupService');

          yield* copyFixture('monorepo-turborepo');

          const fs = yield* FileSystem.FileSystem;

          const pm = yield* PackageManagerService;

          const root = yield* pm.resolveRoot();

          const turboPath = `${root}/turbo.json`;

          yield* fs.chmod(turboPath, 0o444);

          const service = yield* TurborepoSetupService;

          const result = yield* Effect.result(
            service.writeTurboConfig({
              $schema: 'https://turbo.build/schema.json',
              tasks: {},
            }),
          );

          yield* fs.chmod(turboPath, 0o644);

          expect(result._tag).toBe('Failure');
        }),
      );
    });

    describe('edge cases', () => {
      it.effect('handles workspace with no scripts', () =>
        Effect.gen(function* () {
          yield* withTempTestEnv('TurborepoSetupService');

          yield* copyFixture('monorepo-no-turbo');

          const pm = yield* PackageManagerService;

          const projectDetect = yield* ProjectDetectionService;

          const workspaces = yield* projectDetect.discoverWorkspaces();

          const [firstWorkspace] = workspaces;

          if (firstWorkspace !== '' && P.isNotUndefined(firstWorkspace)) {
            const pkg = yield* pm.readPackageJson({ id: firstWorkspace });

            delete pkg.scripts;

            yield* pm.writePackageJson({ id: firstWorkspace, content: pkg });
          }

          const service = yield* TurborepoSetupService;

          const tasks = yield* service.detectWorkspaceTasks();

          expect(tasks.size).toBeGreaterThan(0);
        }),
      );

      it.effect('preserves existing turbo tasks', () =>
        Effect.gen(function* () {
          yield* withTempTestEnv('TurborepoSetupService');

          yield* copyFixture('monorepo-turborepo');

          const service = yield* TurborepoSetupService;

          const fs = yield* FileSystem.FileSystem;

          const pm = yield* PackageManagerService;

          const root = yield* pm.resolveRoot();

          const turboPath = `${root}/turbo.json`;

          const originalContent = yield* fs.readFileString(turboPath);

          const originalConfig = yield* decodeTurboConfigJson(originalContent);

          const originalTaskKeys = R.keys(originalConfig.tasks ?? {});

          yield* service.mergeTurboConfig(new Set(['newTask']));

          const updatedContent = yield* fs.readFileString(turboPath);

          const updatedConfig = yield* decodeTurboConfigJson(updatedContent);

          for (const taskKey of originalTaskKeys) {
            expect(updatedConfig.tasks?.[taskKey]).toBeDefined();
          }

          expect(updatedConfig.tasks?.newTask).toBeDefined();
        }),
      );

      it.effect('handles complex task names', () =>
        Effect.gen(function* () {
          yield* withTempTestEnv('TurborepoSetupService');

          yield* copyFixture('monorepo-no-turbo');

          const pm = yield* PackageManagerService;

          const projectDetect = yield* ProjectDetectionService;

          const workspaces = yield* projectDetect.discoverWorkspaces();

          const [firstWorkspace] = workspaces;

          if (firstWorkspace !== '' && P.isNotUndefined(firstWorkspace)) {
            const pkg = yield* pm.readPackageJson({ id: firstWorkspace });

            pkg.scripts = {
              ...pkg.scripts,
              'build:prod': 'build --prod',
              'test:unit': 'vitest run',
              'lint:eslint': 'eslint .',
            };

            yield* pm.writePackageJson({ id: firstWorkspace, content: pkg });
          }

          const service = yield* TurborepoSetupService;

          const tasks = yield* service.detectWorkspaceTasks();

          expect(tasks.has('build:prod')).toBeTruthy();

          expect(tasks.has('test:unit')).toBeTruthy();

          expect(tasks.has('lint:eslint')).toBeTruthy();
        }),
      );

      it.effect('task categorization works correctly', () =>
        Effect.gen(function* () {
          yield* withTempTestEnv('TurborepoSetupService');

          yield* copyFixture('monorepo-no-turbo');

          const service = yield* TurborepoSetupService;

          const detectedTasks = new Set([
            'build',
            'compile',
            'test',
            'vitest',
            'lint',
            'eslint',
            'typecheck',
            'types',
            'dev',
            'start',
            'other-task',
          ]);

          yield* service.mergeTurboConfig(detectedTasks);

          const configOption = yield* service.readTurboConfig();

          if (Opt.isNone(configOption)) {
            return;
          }

          const { value: config } = configOption;

          expect(config.tasks?.build).toHaveProperty('dependsOn');

          expect(config.tasks?.build).toHaveProperty('outputs');

          expect(config.tasks?.test).toHaveProperty('dependsOn');

          expect(config.tasks?.dev).toHaveProperty('persistent', true);

          expect(config.tasks?.dev).toHaveProperty('cache', false);
        }),
      );

      it.effect('does not override existing task configs', () =>
        Effect.gen(function* () {
          yield* withTempTestEnv('TurborepoSetupService');

          yield* copyFixture('monorepo-turborepo');

          const fs = yield* FileSystem.FileSystem;

          const pm = yield* PackageManagerService;

          const root = yield* pm.resolveRoot();

          const turboPath = `${root}/turbo.json`;

          const config = {
            $schema: 'https://turbo.build/schema.json',
            tasks: {
              build: {
                dependsOn: ['custom-dep'],
                outputs: ['custom-output/**'],
              },
            },
          };

          const encodedConfig = yield* encodeUnknownTurboConfigJson(config);

          yield* fs.writeFileString(turboPath, encodedConfig);

          const service = yield* TurborepoSetupService;

          yield* service.mergeTurboConfig(new Set(['build']));

          const updatedContent = yield* fs.readFileString(turboPath);

          const updatedConfig = yield* decodeTurboConfigJson(updatedContent);

          expect(updatedConfig.tasks?.build).toStrictEqual(config.tasks.build);
        }),
      );
    });
  });
});

/* eslint-enable sonar/no-duplicate-string */
