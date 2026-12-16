## @2digits/oxfmt-config@0.3.39

### Update Oxlint to 1.98.0 and Oxfmt to 0.83.0

Updated Oxlint and its plugin API to 1.98.0 and Oxfmt to 0.83.0.

## @2digits/oxfmt-config@0.3.38

### Update Oxfmt to 0.82.0

The config now expects `oxfmt` 0.82.0.

## @2digits/oxfmt-config@0.3.37

### Update Oxlint to 1.96.0 and Oxfmt to 0.81.0

The configs now target `oxlint` 1.96.0 and `oxfmt` 0.81.0.

## @2digits/oxfmt-config@0.3.36

### Update Oxfmt and Oxlint

Updated Oxfmt to 0.80.0, Oxlint and its plugin API to 1.95.0, and the type-aware linter to 7.0.2008.

## @2digits/oxfmt-config@0.3.35

### Update `oxfmt` to 0.79.0

The config now expects `oxfmt` 0.79.0.

## @2digits/oxfmt-config@0.3.34

### Update Oxfmt

- Updated `oxfmt` to 0.77.0.

## @2digits/oxfmt-config@0.3.33

### Update oxfmt to 0.76.0

## @2digits/oxfmt-config@0.3.32

### Update oxfmt to 0.75.0

## @2digits/oxfmt-config@0.3.31

### Type-check with tsrs

- Type checks now run on [tsrs](https://github.com/oxc-project/tsrs) 0.18.0, the Rust port of the TypeScript 7 compiler, instead of `tsc` and `tsgo`.
- `effect-tsgo patch --tsrs` now patches tsrs on install, so type checks still report Effect diagnostics.

## @2digits/oxfmt-config@0.3.30

### Update `oxfmt` to 0.73.0

## @2digits/oxfmt-config@0.3.29

### Update oxfmt to 0.72.0

## @2digits/oxfmt-config@0.3.28

### Update oxfmt to 0.71.0

## @2digits/oxfmt-config@0.3.27

### Update oxfmt to 0.69.0

## @2digits/oxfmt-config@0.3.26

### Update prettier to 3.9.8

## @2digits/oxfmt-config@0.3.25

### Update `oxfmt` to `0.68.0`



### Configure declaration generation with the current Vite+ API

- Replaced `dts.tsgo` with `dts.generator: 'tsgo'` in package builds.

## @2digits/oxfmt-config@0.3.24

### Adopt TypeScript 7 while preserving ESLint compatibility

- Migrated non-ESLint package type checks and declaration builds to TypeScript 7.0.2, replacing native-preview and alias dependencies.
- Retained fast `tsgo` type checks for the ESLint config and plugin while keeping their TypeScript compiler API dependencies on TypeScript 6.0.3 through the named `eslint` catalog.
- Expanded the shared tsconfig's TypeScript peer range to support both TypeScript 6 and 7.

## @2digits/oxfmt-config@0.3.23

### Update Oxfmt to 0.66.0

## @2digits/oxfmt-config@0.3.22

### Update `oxfmt` to 0.65.0

## @2digits/oxfmt-config@0.3.21

### Update `oxfmt` to 0.64.0

- Set `experimentalOperatorPosition` to `end` now that oxfmt supports the option.

## @2digits/oxfmt-config@0.3.20

### Update `oxfmt` to 0.63.0

## @2digits/oxfmt-config@0.3.19

### Update oxfmt to 0.62.0

## @2digits/oxfmt-config@0.3.18

### Update oxfmt to 0.61.0

## @2digits/oxfmt-config@0.3.17

### Update Oxlint and Oxfmt

- Updated `oxlint` to 1.75.0
- Updated `oxfmt` to 0.60.0

## @2digits/oxfmt-config@0.3.16

### Update prettier to 3.9.6

# @2digits/oxfmt-config

## 0.3.15

### Patch Changes

- bfb16bd: Update oxfmt to 0.59.0

## 0.3.14

### Patch Changes

- 7916d9c: Update oxfmt to 0.58.0

## 0.3.13

### Patch Changes

- 3103077: Update oxfmt to 0.57.0

## 0.3.12

### Patch Changes

- e88c38d: Update oxfmt to 0.56.0

## 0.3.11

### Patch Changes

- 433d415: Update oxfmt to 0.54.0

## 0.3.10

### Patch Changes

- 0b1927b: Update oxfmt to 0.53.0

## 0.3.9

### Patch Changes

- 626d181: Update oxfmt to 0.52.0

## 0.3.8

### Patch Changes

- 158630a: Update oxfmt to 0.51.0

## 0.3.7

### Patch Changes

- 1389c83: Update oxfmt to 0.49.0

  - Updated `oxfmt` to 0.49.0
  - Import attributes now match Prettier formatting for spacing

## 0.3.6

### Patch Changes

- af1fdf7: Update oxfmt to 0.48.0

## 0.3.5

### Patch Changes

- e1f712a: Update oxfmt to 0.47.0

## 0.3.4

### Patch Changes

- 8837219: Update oxfmt to 0.46.0

## 0.3.3

### Patch Changes

- 9e37180: Update oxfmt to 0.45.0
- 9e37180: Update prettier to 3.8.3

## 0.3.2

### Patch Changes

- 692a9b0: Update defu to 6.1.7

  - Updated `defu` to 6.1.7 in `@2digits/oxfmt-config` and `@2digits/oxlint-config`

## 0.3.1

### Patch Changes

- 3a61988: Update defu to 6.1.6

## 0.3.0

### Minor Changes

- 2d85163: Drop CJS output, add `withTwoDigits()` composer, and expand default config

  - **Breaking**: Removed CJS build — package now ships ESM only (`./dist/index.mjs`); dropped `main`, `module`, and `types` legacy fields
  - **Breaking**: Changed default export from the config object to `withTwoDigits` — consumers using `import config from '@2digits/oxfmt-config'` must update to call it
  - Exported named `twoDigits` config object for direct access
  - Added `withTwoDigits(...configs)` function that merges user configs over `twoDigits` using `defu`
  - Added `#/` to `internalPattern` for import sorting
  - Enabled `newlinesBetween` and explicit `order: 'asc'` for import groups
  - Set `embeddedLanguageFormatting: 'auto'` (was `'off'`) and `sortPackageJson: { sortScripts: true }` (was `false`)
  - Added explicit defaults for `arrowParens`, `bracketSpacing`, `endOfLine`, `htmlWhitespaceSensitivity`, `insertFinalNewline`, `jsdoc`, `jsxSingleQuote`, `objectWrap`, `proseWrap`, `quoteProps`, `semi`, `singleAttributePerLine`, `tabWidth`, `useTabs`

### Patch Changes

- 2d85163: Extract shared ignore patterns into @2digits/constants

  - Moved `ignorePatterns` array from `@2digits/oxlint-config` to `@2digits/constants` for reuse across packages
  - Updated `@2digits/oxfmt-config` to import `ignorePatterns` from `@2digits/constants` and added to default config
  - Updated `@2digits/oxlint-config` to depend on `@2digits/constants` and import `ignorePatterns` from there
  - Added new ignore patterns: `**/.agents/skills/**` and `**/fixtures/**`
  - Simplified `vite.config.ts` to use consolidated ignore patterns from shared constants

- Updated dependencies [2d85163]
  - @2digits/constants@1.1.18

## 0.2.0

### Minor Changes

- b90f65b: Add `@2digits/oxfmt-config` package
  - Introduces `@2digits/oxfmt-config` with an opinionated `oxfmt` configuration for 2digits projects
  - Configures import sorting with custom groups for `react`, `react-native`, `next`, `expo`, `@2digits`, and internal aliases
  - Sets shared formatting defaults: `printWidth: 120`, `singleQuote`, `trailingComma: 'all'`, `bracketSameLine`
  - Integrates Tailwind CSS class sorting via `sortTailwindcss` using `tailwindFunctions` from `@2digits/constants`
  - Exports `twoDigits` config as default and re-exports `OxfmtConfig` type
  - Added Prettier-parity fixture test suite verifying oxfmt output matches prettier across TypeScript, JSX, import ordering, Tailwind, and JSDoc fixtures
  - Documents known differences (embedded language formatting, import attribute spacing, operator position) with `reason` snapshots

## 0.1.0

### Minor Changes

- Add `@2digits/oxfmt-config` package
