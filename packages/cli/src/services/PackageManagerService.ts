import * as Arr from 'effect/Array';
import * as Context from 'effect/Context';
import * as Effect from 'effect/Effect';
import * as Layer from 'effect/Layer';
import * as Path from 'effect/Path';
import * as P from 'effect/Predicate';
import * as R from 'effect/Record';
import * as Schema from 'effect/Schema';
import * as Stream from 'effect/Stream';
import * as Str from 'effect/String';
import * as ChildProcess from 'effect/process/ChildProcess';
import * as nypm from 'nypm';
import * as pkgTypes from 'pkg-types';

import { CurrentWorkingDirService, CurrentWorkingDirServiceLive } from './CurrentWorkingDirService';

class PackageManagerError extends Schema.TaggedError<PackageManagerError, { readonly brand: unique symbol }>()(
  '@2digits/cli/services/PackageManagerService/PackageManagerError',
  {
    operation: Schema.String,
    cause: Schema.Unknown,
    message: Schema.String.pipe(Schema.optional),
  },
) {}

type BasePackageJson = pkgTypes.PackageJson;

export interface PackageJson extends BasePackageJson {
  prettier?: unknown;
}

/**
 * Check whether a package is listed in `dependencies` or `devDependencies`.
 *
 * @param packageJson - The package.json to inspect.
 * @param name - The package name to look for.
 */
export function hasDependency(packageJson: PackageJson, name: string): boolean {
  return R.has(packageJson.dependencies ?? {}, name) || R.has(packageJson.devDependencies ?? {}, name);
}

/**
 * Add a script unless the package already defines a non-empty one under the same name.
 *
 * @param scripts - The `scripts` field to update in place.
 * @param name - The script name.
 * @param command - The command to add.
 */
export const ensureScript = Effect.fn('PackageManagerService.ensureScript')(function* (
  scripts: NonNullable<PackageJson['scripts']>,
  name: string,
  command: string,
) {
  if (Str.isNonEmpty(scripts[name] ?? '')) {
    return;
  }

  scripts[name] = command;

  yield* Effect.logInfo(`✅ Added ${name} script`);
});

export class PackageManagerService extends Context.Service<PackageManagerService>()(
  '@2digits/cli/services/PackageManagerService',
  {
    make: Effect.gen(function* () {
      const path = yield* Path.Path;

      const cwdService = yield* CurrentWorkingDirService;

      const runAddCommand = Effect.fn('PackageManagerService.runAddCommand')(
        function* (
          packageManager: nypm.PackageManagerName,
          workspace: boolean | string,
          dependencyType: 'dependencies' | 'devDependencies',
          dependencies: Array<string>,
        ) {
          const command = ChildProcess.make(
            nypm.addDependencyCommand(packageManager, dependencies, {
              workspace,
              dev: dependencyType === 'devDependencies',
              short: true,
            }),
            { shell: true },
          );

          const childProcess = yield* command;

          const { exitCode, stderr } = yield* Effect.all(
            {
              stdout: childProcess.stdout.pipe(Stream.decodeText(), Stream.tap(Effect.logDebug), Stream.mkString),
              stderr: childProcess.stderr.pipe(Stream.decodeText(), Stream.tap(Effect.logDebug), Stream.mkString),
              exitCode: childProcess.exitCode,
            },
            { concurrency: 'unbounded' },
          );

          if (exitCode !== 0) {
            yield* Effect.logError(`Command failed with exit code ${exitCode}: ${command.toString()}`);

            return yield* PackageManagerError.make({
              operation: 'addDependencies',
              message: `Failed to add ${dependencyType}: ${stderr}`,
              cause: exitCode,
            });
          }

          yield* Effect.logDebug(`Added ${dependencyType}: ${Arr.join(dependencies, ', ')}`);
        },
        Effect.scoped,
        (effect, _packageManager, _workspace, dependencyType) =>
          effect.pipe(
            Effect.catchTag('PlatformError', (cause) =>
              Effect.fail(
                PackageManagerError.make({
                  operation: 'addDependencies',
                  message: `Failed to run package manager command for ${dependencyType}`,
                  cause,
                }),
              ),
            ),
          ),
      );

      const resolveRoot = Effect.fn('PackageManagerService.resolveRoot')(function* () {
        const cwd = yield* cwdService.cwd;

        return yield* Effect.tryPromise({
          try: (_signal) => pkgTypes.findWorkspaceDir(cwd),
          catch: (cause) => PackageManagerError.make({ operation: 'resolveRoot', cause }),
        }).pipe(Effect.map(path.normalize));
      });

      const readPackageJson = Effect.fn('PackageManagerService.readPackageJson')(function* (options?: {
        /**
         * The root from which to resolve the package.json file. If not provided, it will be resolved automatically from
         * the current working directory.
         *
         * @default `process.cwd()`
         */
        id?: string;
      }) {
        const cwd = yield* cwdService.cwd;

        const pkgPath = path.resolve(options?.id ?? cwd, 'package.json');

        const packageJson: PackageJson = yield* Effect.tryPromise({
          try: (_signal) => pkgTypes.readPackageJSON(pkgPath),
          catch: (cause) => PackageManagerError.make({ operation: 'readPackageJson', cause }),
        });

        return packageJson;
      });

      const writePackageJson = Effect.fn('PackageManagerService.writePackageJson')(function* (options: {
        /**
         * The root from which to resolve the package.json file. If not provided, it will be resolved automatically from
         * the current working directory.
         *
         * @default `process.cwd()`
         */
        id?: string;

        /**
         * The content of the `package.json` file to write.
         */
        content: pkgTypes.PackageJson;
      }) {
        const cwd = yield* cwdService.cwd;

        const pkgPath = path.resolve(options.id ?? cwd, 'package.json');

        return yield* Effect.tryPromise({
          try: (_signal) => pkgTypes.writePackageJSON(pkgPath, options.content),
          catch: (cause) => PackageManagerError.make({ operation: 'writePackageJson', cause }),
        });
      });

      interface AddDependenciesOptions {
        /**
         * The workspace to which the dependency should be added. If not provided, the dependency will be added to the
         * root workspace.
         */
        workspace?: string;
        dependencies?: Array<string>;
        devDependencies?: Array<string>;
      }

      const addDependencies = Effect.fn('PackageManagerService.addDependencies')(function* (
        options: AddDependenciesOptions,
      ) {
        const pm = yield* getPackageManager();

        const workspace = options.workspace ?? true;

        const devDependencies = options.devDependencies ?? [];

        const dependencies = options.dependencies ?? [];

        if (Arr.isReadonlyArrayNonEmpty(devDependencies)) {
          yield* runAddCommand(pm.name, workspace, 'devDependencies', devDependencies);
        }

        if (Arr.isReadonlyArrayNonEmpty(dependencies)) {
          yield* runAddCommand(pm.name, workspace, 'dependencies', dependencies);
        }
      });

      const getPackageManager = Effect.fn('PackageManagerService.getPackageManager')(function* () {
        const root = yield* resolveRoot();

        const pm = yield* Effect.tryPromise({
          try: (_signal) => nypm.detectPackageManager(root),
          catch: (cause) => PackageManagerError.make({ operation: 'getPackageManager', cause }),
        });

        if (P.isUndefined(pm)) {
          return yield* PackageManagerError.make({
            operation: 'getPackageManager',
            cause: 'Could not detect package manager',
          });
        }

        return pm;
      });

      const runScriptCommand = Effect.fn('PackageManagerService.runScriptCommand')(function* (options: {
        script: string;
        args?: Array<string>;
      }) {
        const pm = yield* getPackageManager();

        return nypm.runScriptCommand(pm.name, options.script, { args: options.args });
      });

      return {
        resolveRoot,
        readPackageJson,
        writePackageJson,
        addDependencies,
        getPackageManager,
        runScriptCommand,
      };
    }),
  },
) {}

export const PackageManagerServiceLive = Layer.effect(PackageManagerService, PackageManagerService.make).pipe(
  Layer.provide(Layer.mergeAll(Path.layer, CurrentWorkingDirServiceLive)),
);
