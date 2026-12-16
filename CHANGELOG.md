## @2digits/config-monorepo@0.1.34

### Run workspace checks with Vite+

- Replaced Turborepo with Vite+ 1.11.0 for workspace builds and checks. `vpr check` now runs the same tasks locally and in CI.

## @2digits/config-monorepo@0.1.33

### Update the workspace tooling

Updated Node.js to 26.15.0, pnpm to 12.29.0, `vite-plus` to 1.10.0, `tsrs` to 7.1.0-rc.2, `knip` to 6.55.0, `renovate`
to 45.26.0, `@types/node` to 26.6.12 and `@useblacksmith/vitest` to 0.8.5.

## @2digits/config-monorepo@0.1.32

### Update the workspace tooling

Updated pnpm to 12.28.0, `@oxc-node/cli` to 1.0.4 and `renovate` to 45.22.0.

### Drop deprecated pnpm settings

Removed `cleanupUnusedCatalogs` and `peerDependencyRules` from `pnpm-workspace.yaml`, so pnpm 12.28 no longer warns
about settings that pnpm 13 ignores.

## @2digits/config-monorepo@0.1.31

### Update Effect to 4.2.1

Updated `effect`, `@effect/platform-node` and `@effect/vitest` to 4.2.1. MCP error responses from `@2digits/tlo-mcp`
no longer include Effect causes, because `McpServer` now uses the strict JSON-RPC serializer.

### Update the workspace tooling

Updated `@useblacksmith/vitest` to 0.8.4, `renovate` to 45.20.1 and `tinyexec` to 1.5.1.

## @2digits/config-monorepo@0.1.30

### Update the workspace tooling

- Updated pnpm to 12.27.0, `tsrs` to 7.1.0-beta.tsrs9, `turbo` to 2.11.14, `knip` to 6.53.0, `renovate` to 45.16.2 and
  `tinyexec` to 1.5.0.
- `tsrs` stays on 7.1.0-beta.tsrs9 instead of 7.1.0-rc.1, because `effect-tsgo` 0.76.0 cannot patch the release
  candidate yet.

## @2digits/config-monorepo@0.1.29

### Update the workspace tooling

- Updated `@effect/vitest` to `4.2.0`, `@useblacksmith/vitest` to `0.7.2`, `knip` to `6.50.0` and `renovate` to
  `45.12.1`

### Update the workspace tooling

- Updated pnpm to 12.26.0, `vite-plus` to 1.9.0, `tsrs` to 7.1.0-beta.tsrs8, `@effect/tsgo` to 0.74.4,
  `@useblacksmith/vitest` to 0.8.3, `knip` to 6.51.1 and `renovate` to 45.14.1.
- `vite-plus` now resolves `tsrs` from the catalog, because `effect-tsgo` patches that copy too.

## @2digits/config-monorepo@0.1.28

### Update the workspace tooling

- Updated Node.js to `26.14.0` and pnpm to `12.25.1`
- Updated `renovate` to `45.6.5` and `vitest` to `5.1.2`

## @2digits/config-monorepo@0.1.27

### Update the workspace tooling

- Updated `eslint` to `10.16.0`, `knip` to `6.49.0`, `pkg-pr-new` to `0.0.95` and `renovate` to `45.4.0`
- Updated `@effect/vitest` to `4.1.7`

## @2digits/config-monorepo@0.1.26

### Update the workspace tooling

- Updated `renovate` to `44.263.5`, `tsrs` to `7.1.0-beta.tsrs5` and `tinyexec` to `1.4.0`
- Updated `@effect/vitest` to `4.1.6`, `@oxc-node/cli` to `1.0.3`, `@types/node` to `26.6.11` and `@types/react` to
  `19.3.3`

## @2digits/config-monorepo@0.1.25

### Update knip, renovate and tsrs

- Updated `knip` to `6.47.0`, `renovate` to `44.256.1` and `tsrs` to `7.1.0-beta.tsrs3`
- Updated `@effect/vitest` to `4.1.5` and `baseline-browser-mapping` to `2.11.39`

## @2digits/config-monorepo@0.1.24

### Update pnpm, knip, turbo, vitest and renovate

- Updated `pnpm` to `12.22.0`, `knip` to `6.46.1`, `turbo` to `2.11.13`, `vitest` to `5.1.1` and `renovate` to `44.253.4`
- The `fix` script now calls `pnpm run` with its script regex, because knip 6.46 reads a bare `pnpm '/regex/'` as a binary call
- Updated the GitButler skill to `0.5.2287`

## @2digits/config-monorepo@0.1.23

### Update Vite+, renovate and pkg-pr-new

- Updated `vite-plus` to `1.7.0`, `renovate` to `44.248.0` and `pkg-pr-new` to `0.0.94`
- Updated the GitButler skill to `0.5.2282`

## @2digits/config-monorepo@0.1.22

### Update pnpm, tsrs, renovate and `@oxc-node/cli`

- Updated `pnpm` to `12.21.0`, `tsrs` to `0.25.0-ts7.1.0-beta`, `renovate` to `44.242.0` and `@oxc-node/cli` to `1.0.2`
- Updated the GitButler skill to `0.5.2281`

## @2digits/config-monorepo@0.1.21

### Update pnpm, turbo, tsrs and renovate

- Updated `pnpm` to `12.20.0`, `turbo` to `2.11.11`, `tsrs` to `0.24.0-ts7.1.0-beta` and `renovate` to `44.235.3`
- Updated the GitButler skill to `0.5.2275`

### Require Node 26.13.1

The Node engine is now `26.13.1`, and the eslint config's `node.version` setting follows it.

## @2digits/config-monorepo@0.1.20

### Require Node 26

- Set the Node engine to `26.13.0`

### Update knip, pkg-pr-new and pnpm

- Updated `knip` to `6.44.1`, `pkg-pr-new` to `0.0.93` and `pnpm` to `12.17.0`

## @2digits/config-monorepo@0.1.19

### Update `tsrs` to 0.20.1-ts7.1.0-beta



### Update pnpm to 12.16.1

- Updated pnpm to 12.16.1.

### Update GitButler skill to 0.5.2253

## @2digits/config-monorepo@0.1.18

### Update pnpm to 12.16.0

## @2digits/config-monorepo@0.1.17

### Update @effect/tsgo to 0.59.0



### Update tsrs to 0.20.0-ts7.1.0-beta



### Update renovate to 44.186.2

## @2digits/config-monorepo@0.1.16

### Type-check with tsrs

- Type checks now run on [tsrs](https://github.com/oxc-project/tsrs) 0.18.0, the Rust port of the TypeScript 7 compiler, instead of `tsc` and `tsgo`.
- `effect-tsgo patch --tsrs` now patches tsrs on install, so type checks still report Effect diagnostics.

### Update baseline-browser-mapping to 2.11.33



### Migrate dependency build approvals to permissions

- Replaced `allowBuilds` with per-package `permissions` in `pnpm-workspace.yaml`.
- Disabled builds for `core-js-pure`, `protobufjs`, and `re2`, and removed explicit approvals for `@parcel/watcher` and `better-sqlite3`.

## @2digits/config-monorepo@0.1.15

### Update @effect/tsgo to 0.57.0



### Update oxlint-tsgolint to 7.0.2005



### Update pkg-pr-new to 0.0.92



### Update vite-plus to 1.4.0



### Update knip to 6.43.0



### Update baseline-browser-mapping to 2.11.32



### Update @voidzero-dev/vite-plus-core to 1.4.0



### Update voidzero-dev/setup-vp to 1.22.0



### Allow eslint-vitest-rule-tester skills

- Enabled dependency-provided skills and ignored generated `pnpm-*` skill directories.

### Update @oxc-node/cli to 1.0.1



### Update GitButler skill to 0.5.2244

## @2digits/config-monorepo@0.1.14

### Remove the repository-specific Pitchfork lint exception

- Removed the `toml/spaced-comment` override for `pitchfork.toml` from the root ESLint configuration

### Correct development commands to run repository scripts

- Updated development instructions to use `vpr` so checks, builds and fixes run the intended package scripts instead of Vite+ built-in tasks

### Remove obsolete OpenCode plugin plans and Amp integration research

## @2digits/config-monorepo@0.1.13

### Update Node.js to 24.22.1 and pnpm to 12.15.0

- Bumped the `devEngines.runtime` and `engines.node` fields to 24.22.1
- Bumped the `packageManager` and `devEngines.packageManager` fields to pnpm 12.15.0

### Update `turbo` to 2.11.10



### Update `@oxc-node/cli` to 1.0.0

- Bumped the catalog entry from `0.1.7` to the `1.0.0` release

### Update the GitButler agent skill to 0.5.2233

- Bumped the bundled skill version
- Documented the new `but merge --ff-only` flag

### Pin `@typescript-eslint/types` to 8.72.0

- Updated the `overrides` entry so every `@typescript-eslint` package resolves the same types version

## @2digits/config-monorepo@0.1.12

### Update knip to 6.42.0



### Update turbo to 2.11.9

## @2digits/config-monorepo@0.1.11

### Document Schema chain style and agent checks

- Added `GLOSSARY.md` and ADR 0001, which record why Schema modifiers go in `.pipe(...)` while Schema wrappers are called
- Documented `vpr check` as the full check in `AGENTS.md`, since `vp check` only runs format, lint, and types
- Removed the vendored `vite-plus` agent skill and its `skills-lock.json` entry

## @2digits/config-monorepo@0.1.10

### Update `@effect/tsgo` to 0.53.1



### Fix wizard terminal and browser fallbacks

- Added a terminal-clearing fallback when `tput clear` fails
- Restored the manual URL warning when no browser-opening command is available

### Update `oxlint` to 1.88.0



### Update `oxfmt` to 0.73.0



### Preserve wizard environment values safely

- Quoted and escaped saved values, and decoded supported quoted values when reusing them on later runs
- Created new environment files with mode `0600` and preserved existing file permissions and symlinks
- Updated the corresponding shell variable after saving its value

### Update Node.js to 24.22.0



### Parse wizard stages before prompting

- Wrapped stages in `run_wizard` so edits made during a run cannot alter later stages being parsed

### Update the `baseline-browser-mapping` override to 2.11.29



### Update `vite-plus` to 1.3.0



### Update the `vite` alias to `@voidzero-dev/vite-plus-core` 1.3.0



### Update the agent skills

- Updated the Matt Pocock skills (`ask-matt`, `code-review`, `diagnosing-bugs`, `grilling`, `handoff`, `implement`, `setup-matt-pocock-skills`, `tdd`, `teach`, `to-tickets`, `wayfinder`) and the `gitbutler` skill, and updated `skills-lock.json` to match
- Added a required `SKILL.md` read before `ask-matt` describes a skill or recommends skipping it
- Added forced-red test verification and a `/retro` handoff to `diagnosing-bugs`
- Updated `code-review` to run Standards and Spec sub-agents together in the foreground and check for `CODING_STANDARDS.md` and `CONTRIBUTING.md`
- Updated `gitbutler` guidance for `but init`, `-F` message files, and the current `but` version
- Added `.claude/skills` links for the `turborepo` and `wizard` skills, and for the other skills synced from `.agents/skills`

### Fix wizard prompt editing and end-of-input handling

- Added Readline editing to visible prompts with cursor-safe color codes
- Made visible and secret prompts fail on empty end-of-input instead of silently continuing

### Update `@oxc-node/cli` to 0.1.7



### Update `turbo` to 2.11.8



### Update `pnpm` to 12.14.0

## @2digits/config-monorepo@0.1.9

### Update pnpm to 12.12.1

- Aligned `devEngines.packageManager` with `packageManager`

### Update pnpm to 12.11.2

- Aligned `devEngines.packageManager` with `packageManager`

### Update knip to 6.41.0



### Update voidzero-dev/setup-vp to 1.21.2



### Update @oxc-node/cli to 0.1.6



### Update baseline-browser-mapping to 2.11.28



### Stop auto-starting the TLO gateway on mise enter

- Removed `pitchfork` from `mise.toml` tools and the `enter` hook

## @2digits/config-monorepo@0.1.8

### Update actions/upload-artifact to 7.0.2



### Update @voidzero-dev/vite-plus-core to 1.1.0



### Update @effect/tsgo to 0.51.0



### Update @oxc-node/cli to 0.1.4



### Update knip to 6.40.0



### Update @typescript-eslint/types to 8.71.1



### Update actions/download-artifact to 8.0.2



### Update pkg-pr-new to 0.0.91



### Update pnpm to 12.10.1



### Update vite-plus to 1.1.0

## @2digits/config-monorepo@0.1.7

### Update @effect/tsgo to 0.48.1



### Update pnpm to 12.10.0



### Update oxlint to 1.87.0



### Update oxfmt to 0.72.0



### Update @effect/vitest to 4.0.1



### Update GitButler agent guidance to 0.5.2217

- Added guidance for creating linked worktrees at the workspace base or a selected commit.

### Update pkg-pr-new to 0.0.90

## @2digits/config-monorepo@0.1.6

### Update pnpm to 12.9.1

## @2digits/config-monorepo@0.1.5

### Update pnpm to 12.9.0



### Update vite-plus to 1.0.0



### Update @voidzero-dev/vite-plus-core to 1.0.0



### Update oxfmt to 0.71.0



### Update turbo to 2.11.7

Update repository task orchestration from 2.11.2 to 2.11.7, including SDKROOT forwarding and cache-input handling fixes.

### Update voidzero-dev/setup-vp to 1.21.1



### Update publint to 0.3.25

Update development-only package validation from 0.3.24 to 0.3.25, fixing JSX extension detection and browser-field package references.

### Update @types/node to 24.19.1

Update the repository's development-only Node.js type definitions from 24.13.6 to 24.19.1.

### Update knip to 6.39.0

Update repository dependency analysis from 6.37.0 to 6.39.0, adding Turborepo detection and support for Oxlint configuration inheritance.

### Update baseline-browser-mapping to 2.11.27



### Update the `@typescript-eslint/types` override from 8.70.0 to 8.71.0

Keep shared TypeScript AST types aligned with the updated parser, scope manager, and rule utilities throughout the workspace.

## @2digits/config-monorepo@0.1.4

### Update the Turborepo skill to 2.11.3-canary.2

- Updated guidance for circular package dependencies and experimental task commands
- Corrected the dependency-only filter syntax to `pkg^...`

## @2digits/config-monorepo@0.1.3

### Update repository tooling

- Bumped `pnpm` to 12.5.1
- Updated `vite-plus` to 0.3.3, including `vitest` 5.0.1
- Updated `knip` to 6.37.0, `turbo` to 2.11.2, and `@types/node` to 24.13.6
- Updated `@oxc-node/cli` to 0.1.3
- Updated the `voidzero-dev/setup-vp` GitHub action to v1.21.0
- Bumped the `baseline-browser-mapping` override to 2.11.25

## @2digits/config-monorepo@0.1.2

### Update `voidzero-dev/setup-vp` to `1.20.0`



### Enforce additional Effect diagnostics

- Enabled `catchAllTagDispatchToCatchTag`, `matchEffectToMapBoth`, `matchEffectToMatch`, `obsoleteMatchImport`, and `obsoleteSchemaImport` as errors.
- Enabled `provideLayerSucceedToProvideService`, `runOfExitToRunExit`, `schemaSync`, and `timeoutCatchTagToTimeoutOrElse` as errors.

### Update `pnpm` to `12.4.1`



### Update `knip` to `6.35.1`

- Excluded machine-local `mise.local.toml` configuration from unused-code analysis.

### Update `baseline-browser-mapping` to `2.11.23`



### Update the `@typescript-eslint/types` override to `8.70.0`



### Update the `vite` alias to `@voidzero-dev/vite-plus-core@0.3.2`



### Update `turbo` to `2.10.13`



### Update the Node.js development runtime to `24.21.0`

- Updated `devEngines.runtime.version` to `24.21.0` and the root `engines.node` declaration to `24.20.1`.

### Run package tests with standalone Vitest 5

- Switched test scripts to `vitest run` and watch scripts to `vitest`, avoiding the older runtime bundled with Vite+ and restoring compatibility with `@effect/vitest`.

### Update `@effect/tsgo` to `0.45.0`



### Update `vite-plus` to `0.3.2`

## @2digits/config-monorepo@0.1.1

### Update @effect/tsgo to 0.41.0



### Update pnpm/action-setup to 6.1.0



### Update baseline-browser-mapping to 2.11.21



### Update tegami to 1.5.0



### Update pnpm to 12.3.4



### Update voidzero-dev/setup-vp to 1.19.0

## @2digits/config-monorepo@0.1.0

### Run TypeScript scripts with oxnode

- Replaced `tsx` with `@oxc-node/cli` (`oxnode`) for the `@2digits/cli` bin script, the renovate config build script, and the root `tegami` script
- Removed `tsx` from the catalog

### Enforce stricter Effect diagnostics and import aliases

- Enabled the `allOfMapToForEach`, `catchConditionalRefailToCatchIf`, `catchDieToOrDie`, `flatMapConditionalToFilterOrFail`, `mapSomeToAsSome`, and `unsupportedServiceAccessors` diagnostics
- Added `Equal`, `Predicate`, and `Record` import aliases and disabled the `importFromBarrel` diagnostic
- Updated the CLI and TLO MCP packages to comply with the new rules

### Enforce the raceFirstWithSleepToTimeout diagnostic

- Enabled the `raceFirstWithSleepToTimeout` diagnostic as an error, added in `@effect/tsgo` 0.40.0

### Refresh tsdown and turborepo skill references

- Updated the tsdown and tsdown-migrate skill references for the latest release, adding a `copy` option guide and documenting new dependency, log-level, and CLI options
- Updated the turborepo skill references to 2.10.13, including the `TURBO_SCM_BASE` replacement for `--affected-base` and the `--parallel` deprecation

## @2digits/config-monorepo@0.0.10

### Update Knip to 6.34.0



### Update pnpm to 11.25.0



### Update Effect TypeScript tooling to 0.39.0

- Refreshed generated Effect TypeScript diagnostics for the newer tooling release

### Update the TypeScript ESLint type override to 8.69.0

## @2digits/config-monorepo@0.0.9

### Update Node.js to 24.20.0



### Update `@effect/tsgo` to 0.38.0



### Update `knip` to 6.32.3



### Update `baseline-browser-mapping` to 2.11.20



### Update `knip` to 6.33.0

## @2digits/config-monorepo@0.0.8

### Update `@effect/tsgo` to 0.37.0



### Update `baseline-browser-mapping` to 2.11.19



### Update pnpm to 11.24.0



### Prepare Amp orbs for development

- Added lifecycle scripts that install Vite+ and restore frozen workspace dependencies in fresh orbs.

### Update renovate to 44.46.0



### Update turbo to 2.10.12

## @2digits/config-monorepo@0.0.7

### Update `tegami` to 1.4.0



### Update `turbo` to 2.10.11



### Update `baseline-browser-mapping` to 2.11.17



### Update `publint` to 0.3.24



### Stop patching Oxlint with `effect-tsgo`

- The workspace `prepare` script now runs `effect-tsgo patch --typescript` only.

### Run `oxfmt` and `oxlint` from the repo root

- Replaced `vp fmt` / `vp lint` scripts with the `oxfmt` and `oxlint` binaries.
- Moved formatter and linter options into `oxfmt.config.ts` and `oxlint.config.ts`.

### Stop running `vp check` in CI

- Removed the `vp check` step so CI does not invoke Vite+'s built-in checker. Lint, format, types, and tests already run through `vp run`.

### Update `vite-plus` to 0.3.0

- Pinned `voidzero-dev/setup-vp` to 1.18.0 in GitHub Actions.

### Update `baseline-browser-mapping` to 2.11.18



### Update `pnpm` to 11.23.0

## @2digits/config-monorepo@0.0.6

### Update pnpm to 11.22.0



### Remove the unsupported service accessor diagnostic

## @2digits/config-monorepo@0.0.5

### Update `@effect/tsgo` to 0.36.4



### Update `tegami` to 1.3.5



### Update `typescript-eslint` packages to 8.67.0



### Update `knip` to 6.32.2



### Update Vite+ packages to 0.2.9



### Update `baseline-browser-mapping` to 2.11.14



### Update pnpm to 11.21.0



### Update `@effect/tsgo` to 0.36.5

- Enabled the full Effect diagnostic profile across the repository.

### Update `pkg-pr-new` to 0.0.88



### Update `turbo` to 2.10.10

## @2digits/config-monorepo@0.0.4

### Update tegami to 1.3.1



### Update pnpm to 11.20.0



### Update Node.js to 24.19.0



### Update the baseline-browser-mapping override to 2.11.12



### Pin @typescript-eslint/types to 8.66.0

- Kept `@eslint-react` and direct TypeScript ESLint dependencies on one AST type version

### Update publint to 0.3.23



### Update tegami to 1.3.4



### Update the baseline-browser-mapping override to 2.11.13



### Update @effect/language-service to 0.87.2



### Update knip to 6.32.0



### Update pkg-pr-new to 0.0.87



### Update turbo to 2.10.9



### Update tsx to 4.23.11

## @2digits/config-monorepo@0.0.3

### Update tegami to 1.3.0



### Update knip to 6.31.0



### Update pkg-pr-new to 0.0.86



### Update turbo to 2.10.8



### Update vite-plus to 0.2.7



### Update the baseline-browser-mapping override to 2.11.10



### Update the vite alias to @voidzero-dev/vite-plus-core 0.2.7

## @2digits/config-monorepo@0.0.2

### Update the baseline-browser-mapping override to 2.11.4



### Update tegami to 1.2.7



### Make the Tegami script importable

- Resolved `cwd` from the script location so it works regardless of the invoking directory
- Guarded `runCli()` behind `import.meta.main` and enabled `createTags` and `release`

### Update pkg-pr-new to 0.0.82



### Update publint to 0.3.22



### Update the baseline-browser-mapping override to 2.11.7



### Update pkg-pr-new to 0.0.80



### Update turbo to 2.10.7



### Update vite-plus to 0.2.6



### Update knip to 6.29.0



### Manage toolchain versions through idiomatic version files

- Dropped the pinned `[tools]` versions from `mise.toml` in favour of `idiomatic_version_file_enable_tools` for `node` and `pnpm`
- Added a `mise i -q` enter hook and the mise schema comment
- Declared `devEngines.packageManager` (pnpm 11.18.0, `onFail: download`) in the root manifest

## @2digits/config-monorepo@0.0.1

### Updated pnpm to v11.15.1



### Update tegami to 1.2.6



### Update pkg-pr-new to 0.0.79
