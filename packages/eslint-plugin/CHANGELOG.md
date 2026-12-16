## @2digits/eslint-plugin@4.1.6

### Update typescript-eslint to 8.76.0

Updated typescript-eslint to 8.76.0, which adds the `allowEnum` option to `ts/strict-boolean-expressions`. The shared
config also updates the Next.js, JSDoc, Storybook and Turbo plugins.

## @2digits/eslint-plugin@4.1.5

### Update ESLint to 10.17.0

Updated ESLint to 10.17.0. The shared config also updates Unicorn to 81.0.2 and refreshes rule option types.

## @2digits/eslint-plugin@4.1.4

### Update `typescript-eslint`

Updated `@typescript-eslint/scope-manager` and `@typescript-eslint/utils` to 8.75.0.

## @2digits/eslint-plugin@4.1.3

### Update the ESLint toolchain

Updated typescript-eslint to 8.74.0, the TanStack Query plugin to 5.108.4, the JSDoc plugin to 65.5.4, and the GraphQL
ESLint plugin to 5.0.0.

## @2digits/eslint-plugin@4.1.2

### Update `@typescript-eslint` packages to 8.73.0

The plugin now builds on `@typescript-eslint/utils` and `@typescript-eslint/scope-manager` 8.73.0.

## @2digits/eslint-plugin@4.1.1

### Update `eslint` to 10.15.0

The plugin now builds on `eslint` 10.15.0.

## @2digits/eslint-plugin@4.1.0

### Add `no-utc-iso-slicing`

Reports slicing or rewriting a UTC ISO string to get a local date or time, such as
`new Date().toISOString().slice(0, 10)`, `date.toISOString().split('T')[0]`,
`DateTime.formatIso(now).replace(/Z$/, '+00:00')` and `pipe(DateTime.formatIso(now), Str.slice(0, 10))`. Both
`toISOString()` and `DateTime.formatIso` give UTC, so in Europe/Amsterdam the date is the previous day between 00:00 and
02:00 and the offset is `+00:00`. Format in an explicit zone instead: `DateTime.setZone` with
`DateTime.formatIsoDate`/`formatIsoZoned`, or `Intl.DateTimeFormat` with `timeZone`.

The rule is in the recommended set of both plugins, so `@2digits/eslint-config` and `@2digits/oxlint-config` enable it.

### Stop `prefer-effect-datetime` from suggesting `DateTime.formatIso` for local dates

The message now points to formatting in an explicit zone and warns that `DateTime.formatIso` is UTC like
`toISOString()`.

### Catch React directive and client/server boundary mistakes

- `@2digits/valid-directive` reports misspelled directives such as `'use Client'`, `'use  server'` or `'useClient'`, which silently do nothing, and suggests the correct spelling. Also in `@2digits/oxlint-plugin`.
- `@2digits/no-client-value-import-in-server` reports value imports from a `'use client'` module in files with `'use server'` or `import 'server-only'`, where the import is a client reference instead of the value. It follows path aliases and re-exports, and also checks plain `.ts` modules such as form schemas that the server file imports. Type-only imports are allowed. The rule needs type information.
- `no-restricted-syntax` now reports `export *` in a `'use client'` module, which Next.js does not support. Re-export each name instead. `@2digits/oxlint-plugin` adds `no-export-all-in-client` for the same check.
- `@2digits/eslint-plugin` now declares `typescript` as a peer dependency.

## @2digits/eslint-plugin@4.0.37

### Update eslint to 10.14.0

## @2digits/eslint-plugin@4.0.36

### Update @typescript-eslint/utils to 8.72.1



### Update @typescript-eslint/scope-manager to 8.72.1

## @2digits/eslint-plugin@4.0.35

### Type-check with tsrs

- Type checks now run on [tsrs](https://github.com/oxc-project/tsrs) 0.18.0, the Rust port of the TypeScript 7 compiler, instead of `tsc` and `tsgo`.
- `effect-tsgo patch --tsrs` now patches tsrs on install, so type checks still report Effect diagnostics.

## @2digits/eslint-plugin@4.0.34

### Update typescript-eslint to 8.71.2

## @2digits/eslint-plugin@4.0.33

### Update @typescript-eslint/utils to 8.71.1



### Update @typescript-eslint/scope-manager to 8.71.1



### Simplify inline array callback message types

- Replaced the message-id constant with a literal type without changing rule behavior.

## @2digits/eslint-plugin@4.0.32

### Update typescript-eslint tooling from 8.70.0 to 8.71.0

Update `typescript-eslint`, `@typescript-eslint/parser`, `@typescript-eslint/scope-manager`, and `@typescript-eslint/utils` in the packages that use them at runtime.

The strict type-checked preset now enables `ts/no-unsafe-enum-assignment`: plain numeric values and unsafe arithmetic assigned to enum-typed locations may produce new errors. Generated configuration types expose the rule; Markdown code blocks keep it disabled with the other type-aware checks.

## @2digits/eslint-plugin@4.0.31

### Update eslint to 10.11.0



### Satisfy the updated lint rules

- Refactored guard clauses and filter expressions across rule implementations and services to comply with the updated linting rules

## @2digits/eslint-plugin@4.0.30

### Update `@typescript-eslint/utils` to `8.70.0`



### Update `@typescript-eslint/scope-manager` to `8.70.0`

## @2digits/eslint-plugin@4.0.29

### Adopt TypeScript 7 while preserving ESLint compatibility

- Migrated non-ESLint package type checks and declaration builds to TypeScript 7.0.2, replacing native-preview and alias dependencies.
- Retained fast `tsgo` type checks for the ESLint config and plugin while keeping their TypeScript compiler API dependencies on TypeScript 6.0.3 through the named `eslint` catalog.
- Expanded the shared tsconfig's TypeScript peer range to support both TypeScript 6 and 7.

## @2digits/eslint-plugin@4.0.28

### Update eslint to 10.10.0

## @2digits/eslint-plugin@4.0.27

### Update TypeScript ESLint utilities to 8.69.0

- Refreshed generated rule option types for the updated TypeScript ESLint APIs

## @2digits/eslint-plugin@4.0.26

### Update `typescript-eslint` packages to 8.68.0



### Update `eslint` to 10.9.1

## @2digits/eslint-plugin@4.0.25

### Update `typescript-eslint` packages to 8.67.0

## @2digits/eslint-plugin@4.0.24

### Update @typescript-eslint/utils to 8.66.0



### Update @typescript-eslint/scope-manager to 8.66.0



### Update eslint to 10.8.1

## @2digits/eslint-plugin@4.0.23

### Update eslint to 10.8.0



### Update typescript-eslint to 8.65.0

- Replaced the removed `warnOnUnsupportedTypeScriptVersion: false` parser option with `onUnsupportedTypeScriptVersion: 'ignore'`

# @2digits/eslint-plugin

## 4.0.22

### Patch Changes

- bfb16bd: Update ESLint core and plugins

  - Updated `eslint` to 10.7.0 and TypeScript ESLint packages to 8.64.0
  - Updated React, Vitest, de Morgan, Node, SonarJS, Turbo, Unicorn, and Zod ESLint dependencies
  - Enabled new Zod rules for conflicting checks, unnecessary readonly schemas, and tuple-shaped arrays
  - Refreshed generated rule types and config snapshots for upstream rule and metadata changes

## 4.0.21

### Patch Changes

- 7916d9c: Update ESLint plugins

  - Updated React ESLint packages to 5.13.2.
  - Updated TypeScript ESLint packages to 8.63.0.
  - Updated Vitest, JSDoc, JSONC, Storybook, Turbo, Unicorn, and YAML plugin dependencies.
  - Refreshed generated rule types and config snapshots for upstream metadata and recommended-rule changes.

## 4.0.20

### Patch Changes

- 3103077: Update ESLint core and plugins

  - Updated React, CSS, Markdown, Next, Vitest, TypeScript ESLint, JSDoc, Turbo, Unicorn, and Zod ESLint dependencies
  - Updated generated rule types and config snapshots for upstream rule metadata changes
  - Adjusted custom rule code for stricter destructuring lint coverage

## 4.0.19

### Patch Changes

- e88c38d: Update ESLint core and plugins

  - Updated `eslint` to 10.6.0 and TypeScript ESLint packages to 8.62.0
  - Updated React, Query, JSDoc, Unicorn, Turbo, YAML, Storybook, RegExp, SonarJS, Node, and GitHub Action plugin dependencies
  - Disabled newly incompatible Unicorn rules and refreshed generated rule types and snapshots

## 4.0.18

### Patch Changes

- 433d415: Update TypeScript ESLint utilities

  - Updated `@typescript-eslint/scope-manager` to 8.61.0
  - Updated `@typescript-eslint/utils` to 8.61.0

## 4.0.17

### Patch Changes

- 128f6a2: Update eslint to 10.4.1

## 4.0.16

### Patch Changes

- efd6d57: Update eslint to 10.4.0

## 4.0.15

### Patch Changes

- 1389c83: Update TypeScript ESLint dependencies to 8.59.3

  - Updated `@typescript-eslint/scope-manager` to 8.59.3
  - Updated `@typescript-eslint/utils` to 8.59.3

## 4.0.14

### Patch Changes

- 5715cd2: Update TypeScript ESLint utilities

  - Updated `@typescript-eslint/scope-manager` to 8.59.2
  - Updated `@typescript-eslint/utils` to 8.59.2

## 4.0.13

### Patch Changes

- c1eabd5: Update eslint to 10.3.0
- 68924a9: Small internal performance refactors

## 4.0.12

### Patch Changes

- e1f712a: Update ESLint dependencies

  - Updated `@typescript-eslint/utils` to 8.59.1
  - Updated `@typescript-eslint/scope-manager` to 8.59.1

## 4.0.11

### Patch Changes

- 211e03f: Update ESLint plugins

  - Updated `eslint-plugin-zod` to 3.7.0
    - Added `zod/no-transform-in-record-key` rule to prevent silent key mutations in `z.record()` schemas
    - Reorganized rule configuration order
  - Updated `eslint-plugin-sonarjs` to 4.0.3 with new rule types and documentation improvements
  - Updated `@next/eslint-plugin-next` to 16.2.4
  - Updated `@tanstack/eslint-plugin-query` to 5.99.2
  - Updated `@eslint/config-inspector` to 2.0.0
  - Updated `eslint` to 10.2.1

## 4.0.10

### Patch Changes

- 692a9b0: Update ESLint ecosystem dependencies

  - Added `.opencode/package-lock.json` to the generated gitignore-based ignore patterns in `@2digits/eslint-config`
  - Updated `@2digits/eslint-config` to use `@eslint/compat` 2.0.5, `@next/eslint-plugin-next` 16.2.3, `typescript-eslint` 8.58.1, `eslint-plugin-storybook` 10.3.5, and `eslint-plugin-turbo` 2.9.5
  - Updated `@2digits/eslint-plugin` to use `@typescript-eslint/scope-manager` and `@typescript-eslint/utils` 8.58.1

## 4.0.9

### Patch Changes

- a0f148e: Update ESLint core and plugins

  - Update eslint to 10.2.0
  - Update @eslint/compat to 2.0.4
  - Update @tanstack/eslint-plugin-query to 5.96.2

## 4.0.8

### Patch Changes

- b826d9d: Refactor `if-curly` rule to use `RegExp.exec()` instead of `String.match()`

  - Changed `line.match(/^(*)/)` to `/^(\s*)/.exec(line)` for consistency

## 4.0.7

### Patch Changes

- 85ba774: Update ESLint plugins and fix storybook config

  - Updated `typescript-eslint` to 8.57.2
  - Updated `eslint-plugin-storybook` to 10.3.3; removed now-unnecessary `react-hooks/rules-of-hooks` and `react/display-name` disables from storybook config
  - Updated `@tanstack/eslint-plugin-query` to 5.95.2
  - Updated `eslint-config-flat-gitignore` to 2.3.0
  - Refactored `TypedFlatConfigItem` to extend `FlatConfig.Config` instead of `Linter.Config`, removing unused `Linter` import and adding explicit typed `rules` field

- 85ba774: Update TypeScript to 6.0.2

## 4.0.6

### Patch Changes

- cddb192: Update ts-api-utils to 2.5.0

## 4.0.5

### Patch Changes

- 2ea465f: Update ESLint plugins and typescript-eslint
  - Updated `@eslint/css` to 1.0.0
  - Updated `typescript-eslint` and `@typescript-eslint/*` packages to 8.57.0
  - Updated `eslint-plugin-regexp` to 3.1.0
  - Updated `eslint-plugin-storybook` to 10.2.17
  - Updated `eslint-plugin-turbo` to 2.8.15
  - Updated `eslint-flat-config-utils` to 3.0.2
  - Regenerated `types.gen.d.ts`

## 4.0.4

### Patch Changes

- 74fbec6: Enable tsgo for declaration file generation
  - Updated tsdown configs to use `dts: { tsgo: true }` for faster .d.ts generation

## 4.0.3

### Patch Changes

- 730b63f: Fix `RuleOptions` type to exclude undefined default options
  - Wrapped `defaultOptions` accessor with `Exclude<..., undefined>` to ensure proper type inference

## 4.0.2

### Patch Changes

- 4fb94d8: Migrate type checking from tsc to tsgo
  - Replaced `tsc --noEmit` with `tsgo --noEmit` in all package `types` scripts
  - Added `@typescript/native-preview` to devDependencies for tsgo binary

## 4.0.1

### Patch Changes

- a97ee7c: Updated tsdown and remove redundant main/module fields
  - Updated tsdown to 0.19.0
  - Removed `main` and `module` fields that duplicate the `exports` configuration
  - These fields are unnecessary for ESM-only packages with proper `exports` definitions

## 4.0.0

### Major Changes

- 3278efb: Remove `@2digits/no-null` rule in favor of `unicorn/no-null`
  - Removed `@2digits/no-null` rule from `@2digits/eslint-plugin`
  - Removed `@2digits/no-null` from recommended config
  - Re-enabled `unicorn/no-null` in `@2digits/eslint-config`

### Patch Changes

- 5aa0814: Update dependencies
  - Updated `@eslint-react/eslint-plugin` to 2.5.1
  - Updated `@typescript-eslint/*` packages to 8.52.0
  - Updated `typescript-eslint` to 8.52.0
  - Updated `eslint-plugin-turbo` to 2.7.3
  - Updated `renovate` to 42.71.2
  - Updated `@effect/language-service` to 0.64.1

## 3.6.0

### Minor Changes

- 92a4d08: Add type-aware `@2digits/no-null` rule to replace `unicorn/no-null`
  - Added `no-null` rule that allows `null` when external TypeScript types require it (types with `null` but not `undefined`)
  - Enhanced auto-fixes: `let x = null` → `let x`, `return null` → `return`, loose equality auto-fixes `== null` → `== undefined`
  - Provides suggestions (not auto-fix) for strict equality (`===`/`!==`) comparisons
  - Allows common patterns: `Object.create(null)`, `useRef(null)`, `insertBefore(x, null)`
  - Disabled `unicorn/no-null` in favor of the new type-aware rule

### Patch Changes

- 5d736fe: Update dependencies
  - Updated `ts-api-utils` to 2.4.0
  - Updated `zod` to 4.3.5

## 3.5.2

### Patch Changes

- bf25506: Update `tsdown` to 0.18.4

## 3.5.1

### Patch Changes

- 9c1b08e: Update dependencies
  - Updated `typescript-eslint` to 8.51.0
  - Updated `@typescript-eslint/parser`, `@typescript-eslint/scope-manager`, `@typescript-eslint/utils` to 8.51.0
  - Updated `eslint-plugin-storybook` to 10.1.11
  - Updated `@effect/language-service` to 0.63.2
  - Updated `renovate` to 42.66.12

## 3.5.0

### Minor Changes

- ebd662d: Add `prefer-inline-array-callbacks` rule
  - Added new ESLint rule that disallows passing function references to array methods (map, filter, reduce, etc.)
  - Rule auto-fixes by wrapping callbacks: `arr.map(fn)` → `arr.map((element) => fn(element))`
  - Prevents bugs from extra arguments (index, array) being passed unexpectedly
  - Allows `Boolean`, `String`, `Number` etc. as callbacks where safe
  - Disabled `unicorn/no-array-callback-reference` in favor of new rule with better auto-fix support
  - Removed lint-disable comments from CLI services

### Patch Changes

- ebd662d: Improve `prefer-inline-array-callbacks` rule accuracy and performance
  - Fixed shadowed builtin detection using scope analysis - rule now correctly reports when local variables shadow `Boolean`, `String`, etc.
  - Added support for `sort` and `toSorted` methods with `(a, b)` parameter names
  - Improved performance with array type caching and AST selector filtering
  - Refactored type checking to use `esTreeNodeToTSNodeMap` directly

## 3.4.0

### Minor Changes

- bd8396a: Add `prefer-inline-handlers` rule

  - Added new rule that discourages hoisting event handlers only used once in JSX
  - Rule reports on arrow functions, function expressions, and function declarations inside components
  - Correctly ignores handlers used multiple times, module-level functions, and non-JSX usage
  - Added to recommended config as `error`

- bd8396a: Enhance ESLint plugin rules with autofixes and dependency cleanup
  - Added autofix to `prefer-inline-handlers` that inlines handler and removes declaration
  - Added `useCallback`/`useMemo` detection to skip memoized handlers
  - Added suggestions to `type-param-names` with automatic rename fixes
  - Replaced `ts-pattern` and `magic-regexp` dependencies with native regex
  - Simplified `createRule` utility using `ESLintUtils.RuleCreator`

## 3.3.0

### Minor Changes

- a5113c5: Add `if-curly` rule to enforce curly braces around if statement bodies
  - Added new `@2digits/if-curly` rule that requires curly braces on all if/else bodies
  - Rule is auto-fixable and handles nested if statements and else-if chains
  - Added to recommended config
  - Removed `antfu/if-newline` from eslint-config (replaced by `if-curly`)

### Patch Changes

- 7e81b3c: Fixed incorrect docs urls

## 3.2.14

### Patch Changes

- 806698a: Updated dependencies

## 3.2.13

### Patch Changes

- 5a36102: Updated dependencies

## 3.2.12

### Patch Changes

- e42299e: Bumped packages to force release

## 3.2.11

### Patch Changes

- be22273: Updated dependencies

## 3.2.10

### Patch Changes

- 7df2a2b: Updated dependencies

## 3.2.9

### Patch Changes

- 21458cc: Updated dependencies

## 3.2.8

### Patch Changes

- 1afed76: Updated dependencies

## 3.2.7

### Patch Changes

- f3fe438: Updated package.json repository.url to have the correct git+https url
- 2bcbdd0: Updated tsdown
- 92d4bcd: Enabled attw and publint during build

## 3.2.6

### Patch Changes

- 7679d2b: Updated dependencies

## 3.2.5

### Patch Changes

- 2256882: Updated dependencies

## 3.2.4

### Patch Changes

- 5e2b2be: Updated dependencies

## 3.2.3

### Patch Changes

- a839f24: Updated dependencies

## 3.2.2

### Patch Changes

- 8950411: Updated dependencies
- db900bc: Updated dependencies

## 3.2.1

### Patch Changes

- 75a4e83: Updated dependencies

## 3.2.0

### Minor Changes

- 0b01013: Updated dependencies

## 3.1.28

### Patch Changes

- 06373ea: Updated dependencies

## 3.1.27

### Patch Changes

- 750bb2b: Updated dependencies

## 3.1.26

### Patch Changes

- b8d3716: Updated dependencies

## 3.1.25

### Patch Changes

- 7ba67b4: Updated dependencies

## 3.1.24

### Patch Changes

- 19e99a8: Updated dependencies
- 2a9fbab: Deduplicated dependencies

## 3.1.23

### Patch Changes

- 1a8b7d1: Updated dependencies
- 63b9124: Added name to RuleCreator

## 3.1.22

### Patch Changes

- 533a04f: Updated dependencies

## 3.1.21

### Patch Changes

- 1aa6127: Updated dependencies

## 3.1.20

### Patch Changes

- f6f3ecf: Updated dependencies

## 3.1.19

### Patch Changes

- ca321d4: Fixed tsdown builds by using the new --config-loader option

## 3.1.18

### Patch Changes

- 136e668: Patched tsdown
- 681265d: Updated dependencies

## 3.1.17

### Patch Changes

- b5c1eaf: Updated dependencies

## 3.1.16

### Patch Changes

- c973e65: Updated dependencies

## 3.1.15

### Patch Changes

- 4050acf: Patched tsdown
- 487df06: Updated packages

## 3.1.14

### Patch Changes

- 0dfe8fc: Pinned rolldown-plugin-dts version to fix issues
- a72cdd1: Updated dependencies

## 3.1.13

### Patch Changes

- 73511c9: Updated dependencies

## 3.1.12

### Patch Changes

- 86d36fc: Updated dependencies

## 3.1.11

### Patch Changes

- 7ad7eb2: Updated dependencies

## 3.1.10

### Patch Changes

- 8bacc71: Updated dependencies

## 3.1.9

### Patch Changes

- 632cd21: Updated dependencies

## 3.1.8

### Patch Changes

- dbc588d: Updated dependencies

## 3.1.7

### Patch Changes

- b4af45e: Updated dependencies

## 3.1.6

### Patch Changes

- a89a540: Updated dependencies

## 3.1.5

### Patch Changes

- 3d6249f: Updated dependencies

## 3.1.4

### Patch Changes

- f88036c: Changed pnpm settings thoughout monorepo

## 3.1.3

### Patch Changes

- c098153: Updated dependencies

## 3.1.2

### Patch Changes

- 34e2fce: Updated dependencies

## 3.1.1

### Patch Changes

- b2a282c: Updated dependencies

## 3.1.0

### Minor Changes

- c1a347c: Updated from unbuild to tsdown

### Patch Changes

- d68354b: Updated dependencies

## 3.0.10

### Patch Changes

- 79bf7c8: Updated dependencies

## 3.0.9

### Patch Changes

- 0abbe0b: Updated dependencies

## 3.0.8

### Patch Changes

- e8b8289: Updated dependencies

## 3.0.7

### Patch Changes

- 152c522: Updated code to match linting rules

## 3.0.6

### Patch Changes

- 3c7f153: Updated dependencies

## 3.0.5

### Patch Changes

- 80f8354: Updated dependencies

## 3.0.4

### Patch Changes

- d7d66c9: Updated dependencies

## 3.0.3

### Patch Changes

- c59b963: Updated dependencies

## 3.0.2

### Patch Changes

- ea12e97: Updated dependencies

## 3.0.1

### Patch Changes

- 5c10362: Updated dependencies

## 3.0.0

### Major Changes

- 3b4f480: Changed to ESM export only

### Minor Changes

- 18c91b9: Precompiled magic-regexps during build
- 5782eb5: Changed tsup to unbuild
- ed10498: Improved performance by moving function creation out of hot path

## 2.3.49

### Patch Changes

- 942a661: Updated dependencies

## 2.3.48

### Patch Changes

- 29707a0: Updated dependencies

## 2.3.47

### Patch Changes

- 116b122: Updated dependencies

## 2.3.46

### Patch Changes

- 100220d: Updated dependencies

## 2.3.45

### Patch Changes

- ae1cb1b: Updated dependencies

## 2.3.44

### Patch Changes

- ba9ca50: Updated dependencies

## 2.3.43

### Patch Changes

- 69980ff: Updated dependencies

## 2.3.42

### Patch Changes

- fce1f06: Added `stylistic/padding-line-between-statements` rules
- 0cd3269: Updated deps

## 2.3.41

### Patch Changes

- 772c37c: Updated dependencies

## 2.3.40

### Patch Changes

- 557a83b: Updated dependencies

## 2.3.39

### Patch Changes

- 69700ca: Updated deps

## 2.3.38

### Patch Changes

- 77764ca: Updated typescript

## 2.3.37

### Patch Changes

- 8405435: Updated typescript-eslint
- ec02094: Updated Vitest
- 73d2dbf: Updated tsup

## 2.3.36

### Patch Changes

- bf2539a: Updated eslint monorepo

## 2.3.35

### Patch Changes

- 148f68f: Fixed plugin types

## 2.3.34

### Patch Changes

- c26b3b0: Updated vitest

## 2.3.33

### Patch Changes

- e7891a6: Updated typescript-eslint

## 2.3.32

### Patch Changes

- e0c2587: Updated typescript-eslint
- d6fa644: Updated eslint

## 2.3.31

### Patch Changes

- 735076a: Updated eslint

## 2.3.30

### Patch Changes

- a1e5a7c: Updated typescript-eslint
- 4491baf: Updated vitest

## 2.3.29

### Patch Changes

- ed326f3: Updated typescript-eslint

## 2.3.28

### Patch Changes

- a46225b: Updated ts-pattern

## 2.3.27

### Patch Changes

- 35bb801: Updated typescript-eslint

## 2.3.26

### Patch Changes

- 1832190: Updated ts-pattern

## 2.3.25

### Patch Changes

- 94828c6: Updated vitest and eslint-vitest-rule-tester

## 2.3.24

### Patch Changes

- d394a9b: Updated typescript-eslint

## 2.3.23

### Patch Changes

- 1877868: Updated eslint

## 2.3.22

### Patch Changes

- e72363d: Updated eslint-vitest-rule-tester
- 1b9252d: Updated typescript

## 2.3.21

### Patch Changes

- d644918: Updated typescript-eslint

## 2.3.20

### Patch Changes

- 4842a8a: Updated typescript-eslint

## 2.3.19

### Patch Changes

- 4cd2c5b: Updated typescript-eslint

## 2.3.18

### Patch Changes

- 3b5fc27: Updated ts-pattern
- 55a2380: Updated eslint
- 5c4b704: Updated typescript-eslint

## 2.3.17

### Patch Changes

- 582d07d: Updated typescript-eslint

## 2.3.16

### Patch Changes

- 9bcc973: Updated typescript-eslint

## 2.3.15

### Patch Changes

- 509e167: Updated eslint

## 2.3.14

### Patch Changes

- f9605c5: Updated typescript

## 2.3.13

### Patch Changes

- 0310ccf: chore(deps): update typescript-eslint monorepo to v8.15.0
- 03eb96d: Updated eslint monorepo

## 2.3.12

### Patch Changes

- af30667: Updated typescript-eslint

## 2.3.11

### Patch Changes

- ec99e07: Updated typescript-eslint

## 2.3.10

### Patch Changes

- 2f20696: fix(deps): update eslint monorepo to v9.14.0

## 2.3.9

### Patch Changes

- ed3ba62: Updated package.json exports to correctly export types
- 8b22149: Updated ts-eslint
- 0c95b3a: Updated vitest

## 2.3.8

### Patch Changes

- 77f159d: Updated typescript-eslint

## 2.3.7

### Patch Changes

- 20e8d88: Updated typescript-eslint
- 3d41896: Updated eslint

## 2.3.6

### Patch Changes

- 8031c28: Updated typescript-eslint
- 7476c3c: Updated ts-pattern

## 2.3.5

### Patch Changes

- 2dcd268: Updated typescript-eslint
- 14b8cbc: Updated typescript

## 2.3.4

### Patch Changes

- 96f7ae9: Updated eslint

## 2.3.3

### Patch Changes

- d0e677f: Updated ts-pattern

## 2.3.2

### Patch Changes

- 815973f: Updated typescript-eslint

## 2.3.1

### Patch Changes

- 35dc34b: Updated vitest
- 6cbb3eb: Updated typescript-eslint
- f8af040: Updated tsup
- 2a83edd: Updated eslint

## 2.3.0

### Minor Changes

- ec136e3: Updated typescript to 5.6.2

## 2.2.9

### Patch Changes

- c15e934: Updated eslint
- b4e6b1e: Updated tseslint

## 2.2.8

### Patch Changes

- a196f53: Updated dependencies

## 2.2.7

### Patch Changes

- 69eb28c: Updated eslint to 9.9.1

## 2.2.6

### Patch Changes

- 8f8040b: Updated Eslint testing

## 2.2.5

### Patch Changes

- dda9470: Pinned all dependency versions
- c3185b6: Updated dependencies

## 2.2.4

### Patch Changes

- 38524f0: Updated eslint to 9.9.0

## 2.2.3

### Patch Changes

- 04fc87d: Changed internal versioning to use pnpm's workspace protocol

## 2.2.2

### Patch Changes

- be605e6: Changed internal versioning to use pnpm's workspace protocol

## 2.2.1

### Patch Changes

- 0a1fd78: Updated dependencies

## 2.2.0

### Minor Changes

- 0876d1c: Updated to typescript-eslint v8

## 2.1.5

### Patch Changes

- 04d999e: Updated dependencies

## 2.1.4

### Patch Changes

- 6443640: Updated dependencies

## 2.1.3

### Patch Changes

- 565875a: Updated dependencies

## 2.1.2

### Patch Changes

- 97f3f82: Updated deps

## 2.1.1

### Patch Changes

- 47a867f: Updated typescript-eslint to support 5.5

## 2.1.0

### Minor Changes

- 23fa9b0: Updated to typescript 5.5

## 2.0.3

### Patch Changes

- fe1eba1: Updated deps

## 2.0.2

### Patch Changes

- 7cfdc5f: Updated dependencies

## 2.0.1

### Patch Changes

- 8a4e12a: Updated dependencies

## 2.0.0

### Major Changes

- 89206d8: Updated eslint to v9

### Patch Changes

- 33a02c7: Updated dependencies
- 436aa65: Updated to pnpm 9

## 1.1.0

### Minor Changes

- 4964761: Updated to typescript 5.4

## 1.0.5

### Patch Changes

- 6724345: Removed unused dependencies
- 7dfe32d: Updated dependencies
- 1e82db7: Updated dependencies
- e4026ca: Removed unused type exports

## 1.0.4

### Patch Changes

- 3e16131: Updated deps

## 1.0.3

### Patch Changes

- b0990d6: Reformatted tsconfigs
- cb3d9ca: Updated dependencies

## 1.0.2

### Patch Changes

- 9e34d00: Update deps

## 1.0.1

### Patch Changes

- ff6a7bc: Updated dependencies

## 1.0.0

### Major Changes

- 2899a2e: Updated typescript-eslint deps to version 6

### Minor Changes

- 48306be: Bumped typescript version

## 0.0.5

### Patch Changes

- 310849d: Bumped deps to latest version

## 0.0.4

### Patch Changes

- f4017b4: Updated deps

## 0.0.3

### Patch Changes

- b11c8a6: Bumped typescript version

## 0.0.2

### Patch Changes

- 4c04296: Updated typescript version

## 0.0.1

### Patch Changes

- 1190a3f: Added '@2digits/type-param-names' rule
