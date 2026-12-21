## @2digits/eslint-config@5.13.14

### Update the ESLint plugins and Node.js

Updated `@eslint/markdown` to 9.1.0, JSDoc to 65.9.0, Zod to 5.6.2, Storybook to 11.0.7, Turbo to 2.11.17, the Next.js
plugin to 16.5.3 and the TanStack Query plugin to 5.108.9. The package now requires Node.js 26.15.1.

## @2digits/eslint-config@5.13.13

### Update typescript-eslint to 8.76.0

Updated typescript-eslint to 8.76.0, which adds the `allowEnum` option to `ts/strict-boolean-expressions`. The shared
config also updates the Next.js, JSDoc, Storybook and Turbo plugins.

## @2digits/eslint-config@5.13.12

### Update ESLint to 10.17.0

Updated ESLint to 10.17.0. The shared config also updates Unicorn to 81.0.2 and refreshes rule option types.

## @2digits/eslint-config@5.13.11

### Update `tailwind-csstree` and require Node.js 26.15.0

Updated `tailwind-csstree` to 0.4.4. The package's `engines` field and the Node.js version the `n` plugin checks against
are now 26.15.0.

## @2digits/eslint-config@5.13.10

### Update ESLint plugins

Updated `@tanstack/eslint-plugin-query` to 5.108.7, `eslint-config-prettier` to 10.2.0, `eslint-plugin-jsdoc` to 65.7.5
and `typescript-eslint` to 8.75.0.

### Stop enforcing `cleanupUnusedCatalogs`

`pnpm-workspace.yaml` no longer needs `cleanupUnusedCatalogs: true`. pnpm 12.28 deprecates it and pnpm 13 ignores it;
`pnpm/yaml-no-unused-catalog-item` already removes unused catalog entries.

## @2digits/eslint-config@5.13.9

### Update ESLint plugins

Updated `@next/eslint-plugin-next` to 16.5.1, `@stylistic/eslint-plugin` to 6.1.0, `eslint-plugin-antfu` to 3.3.2,
`eslint-plugin-jsdoc` to 65.7.4 and `eslint-plugin-storybook` to 11.0.3.

## @2digits/eslint-config@5.13.8

### Enable the React TanStack Router rules and update ESLint plugins

- Updated `@tanstack/eslint-plugin-router` to 1.163.0. The TanStack Router config now uses the plugin's
  `flat/react-recommended-type-checked` preset, which adds two warnings:
  - `tanstack-router/no-unselected-router-state` asks for a `select` option on `useRouterState`, `useMatches`,
    `useChildMatches` and `useParentMatches`, so components only re-render when the selected value changes
  - `tanstack-router/prefer-structural-sharing` suggests `structuralSharing: true` on router hooks with `select` when
    the router does not enable `defaultStructuralSharing`
- Updated `@tanstack/eslint-plugin-query` to 5.108.6, `eslint-plugin-jsdoc` to 65.7.3 and `eslint-plugin-turbo` to
  2.11.14.

## @2digits/eslint-config@5.13.7

### Update the JSDoc plugin and `globals`

Updated `eslint-plugin-jsdoc` to 65.6.3 and `globals` to 17.15.0.

### Update the Storybook plugin to 11 and other ESLint plugins

- Updated `eslint-plugin-storybook` to 11.0.2. Storybook 11 replaces `storybook/meta-inline-properties` with
  `storybook/static-csf-properties`, which the config now enables. Rename the rule in your own overrides.
- Updated `@eslint-react/eslint-plugin` to 5.30.8, `@next/eslint-plugin-next` to 16.5.0 and `eslint-plugin-jsdoc` to
  65.7.0.

## @2digits/eslint-config@5.13.6

### Update the JSDoc plugin and require Node.js 26.14.0

Updated the JSDoc plugin to 65.6.2 and `tailwind-csstree` to 0.4.3. The package's `engines` field and the Node.js
version the `n` plugin checks against are now 26.14.0.

## @2digits/eslint-config@5.13.5

### Update the ESLint plugins

Updated ESLint React to 5.30.7, the JSDoc plugin to 65.6.1, the Zod plugin to 5.4.0, the TOML plugin to 1.5.1, the YAML
plugin to 3.10.1, `jsonc-eslint-parser` to 3.3.2 and `eslint-config-prettier` to 10.1.9. The Zod plugin's new
`zod/no-duplicate-union-members` rule is enabled as an error, like in the Oxlint config.

## @2digits/eslint-config@5.13.4

### Update the ESLint plugins

Updated the JSDoc plugin to 65.5.6, `eslint-plugin-n` to 18.6.0, the SonarJS plugin to 4.2.3 and the Storybook plugin to
10.6.9.

## @2digits/eslint-config@5.13.3

### Update ESLint React to 5.30.6

The config now uses `@eslint-react/eslint-plugin` and `@eslint-react/kit` 5.30.6.

### Update the ESLint toolchain

Updated typescript-eslint to 8.74.0, the TanStack Query plugin to 5.108.4, the JSDoc plugin to 65.5.4, and the GraphQL
ESLint plugin to 5.0.0.

## @2digits/eslint-config@5.13.2

### Update `eslint-plugin-storybook` to 10.6.8

The Storybook rules now come from `eslint-plugin-storybook` 10.6.8.

## @2digits/eslint-config@5.13.1

### Update `@eslint/markdown` to 9.0.0 and other ESLint plugins

- Updated `@eslint/markdown` to `9.0.0`
- Updated `@eslint-react/eslint-plugin` and `@eslint-react/kit` to `5.30.5`
- Updated `@tanstack/eslint-plugin-query` to `5.108.1`
- Updated `eslint-plugin-jsdoc` to `65.5.0`, whose `jsdoc/imports-as-dependencies` rule now accepts options
- Updated `eslint-plugin-turbo` to `2.11.13`

## @2digits/eslint-config@5.13.0

### Ban `Reflect.apply` and `Reflect.get`

`no-restricted-properties` now reports `Reflect.apply` and `Reflect.get`. Call the function directly, and read properties with typed access or after decoding dynamic input into a domain type. `unicorn/prefer-reflect-apply` is turned off, because it recommends `Reflect.apply`.

### Update `typescript-eslint` to 8.73.0 and `eslint-plugin-jsdoc` to 65.4.10

The config enables typescript-eslint's new `ts/no-unsafe-class-instance-assignment` rule, which reports object literals and other non-instance values used where a class instance is expected.

## @2digits/eslint-config@5.12.4

### Update `eslint-plugin-unicorn` to 80.0.0

The config follows unicorn's updated recommended set:

- Enabled the new `unicorn/prefer-options-parameter`, `unicorn/prefer-regexp-exec` and `unicorn/require-spread-parentheses` rules
- Turned off `unicorn/no-async-promise-finally`, which unicorn no longer recommends

### Update `eslint-plugin-zod` to 5.3.0

- Enabled the new `zod/no-reshape-on-refined-object` rule. It reports `.extend()`, `.pick()`, `.omit()` and similar calls on an object schema that already has refinements, which throw at runtime.
- The oxlint config leaves the new opt-in `zod/consistent-object-property-key-style` rule unset and types its options.

### Update `@stylistic/eslint-plugin`, `eslint-plugin-jsdoc`, `@eslint-react` and `eslint`

The config now uses `@stylistic/eslint-plugin` 6.0.1, `eslint-plugin-jsdoc` 65.4.8 and `@eslint-react/eslint-plugin` and `@eslint-react/kit` 5.30.3, and expects `eslint` 10.15.0. The generated rule types mark the stylistic rules that v6 deprecates and drop `stylistic/exp-list-style` and `stylistic/jsx-indent`, which v6 removes.

## @2digits/eslint-config@5.12.3

### Require Node 26.13.1

The Node engine is now `26.13.1`, and the eslint config's `node.version` setting follows it.

### Update `@eslint-react` and `eslint-plugin-turbo`

The config now uses `@eslint-react/eslint-plugin` and `@eslint-react/kit` 5.30.2 and `eslint-plugin-turbo` 2.11.11.

## @2digits/eslint-config@5.12.2

### Update `eslint-plugin-github-action` and `eslint-plugin-storybook`

The config now uses `eslint-plugin-github-action` 0.5.0 and `eslint-plugin-storybook` 10.6.7.

## @2digits/eslint-config@5.12.1

### Update @eslint-react to 5.30 and typescript-eslint to 8.72.2

`no-unnecessary-use-callback` and `no-unnecessary-use-memo` no longer crash with `Cannot read properties of undefined (reading 'type')` when a `useCallback` or `useMemo` result is used inside a `useEffect`. @eslint-react 5.30 changed its `useEffect` check to accept only call expressions, and both rules now pass it only those.

## @2digits/eslint-config@5.12.0

### Report trivial wrappers and one-off helpers

- Added `no-trivial-wrapper`, `no-forwarding-lambda`, `no-single-use-private-function` and `no-constant-thunk` to `recommendedRules`. They report functions that only forward their parameters to another call, Effect callbacks such as `Effect.map((x) => f(x))`, short private helpers used once, and parameterless functions that always return the same value.
- `@2digits/oxlint-config` and `@2digits/eslint-config` no longer enable `unicorn/consistent-function-scoping`, which asked for the helpers these rules report.

### Report unused JSX expressions

- `no-unused-expressions` (`ts/no-unused-expressions` in ESLint) now sets `enforceForJSX: true`, so JSX that is built
  but never returned or used, such as a component body without `return`, is reported.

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

### Report browser APIs read during render

- Added `react-extra/no-browser-api-in-render` to the React config. It reports reads of `window`, `document`,
  `navigator`, `localStorage` and `sessionStorage` (also through `globalThis`) in a React component or hook body, or in
  a `useState`, `useReducer` or `useMemo` callback. The server render cannot see these values, so the first client
  render differs and hydration fails. A `typeof window` or `IS_SERVER` guard does not help, because the guard is what
  makes the two renders differ.
- Read the value in `useEffect`, or subscribe with `useSyncExternalStore` and a server snapshot. Effects, event handlers,
  other callbacks and `useSyncExternalStore` snapshot functions are not reported.

### Catch React directive and client/server boundary mistakes

- `@2digits/valid-directive` reports misspelled directives such as `'use Client'`, `'use  server'` or `'useClient'`, which silently do nothing, and suggests the correct spelling. Also in `@2digits/oxlint-plugin`.
- `@2digits/no-client-value-import-in-server` reports value imports from a `'use client'` module in files with `'use server'` or `import 'server-only'`, where the import is a client reference instead of the value. It follows path aliases and re-exports, and also checks plain `.ts` modules such as form schemas that the server file imports. Type-only imports are allowed. The rule needs type information.
- `no-restricted-syntax` now reports `export *` in a `'use client'` module, which Next.js does not support. Re-export each name instead. `@2digits/oxlint-plugin` adds `no-export-all-in-client` for the same check.
- `@2digits/eslint-plugin` now declares `typescript` as a peer dependency.

## @2digits/eslint-config@5.11.0

### Lint shell scripts

- Added `@eslint/shell` with its recommended rules for `*.sh` and `*.bash` files, parsed as Bash. Shell code blocks in Markdown are not linted.

### Require `_id` selections in GraphQL operations

- `gql/require-selections` now also checks `_id`, the identifier field Prepr uses. Types with only `id` still require `id`. A type with both fields passes when either one is selected.

### Update ESLint plugins

- Updated `@tanstack/eslint-plugin-query` to 5.107.1 and `eslint-plugin-jsdoc` to 65.4.5.

### Report numbers used as booleans

- Enabled `strict-boolean-expressions` (`ts/` in ESLint, `typescript/` in Oxlint) with `allowNumber: false` and `allowNullableNumber: false`. It reports conditions like `if (count)`, `if (str.indexOf(x))` and `items.length && <List />`, where `0` (or `NaN`) is a valid value but reads as `false`. Compare explicitly instead, for example `count !== 0`, `str.includes(x)` or `items.length > 0`.
- Strings, `any` and nullable strings, booleans, enums and objects are still allowed. The rule also reports conditions on objects that are never nullish and on unions of different kinds of values, such as `string | number`.
- Projects that are not ready can turn the rule off with `overrides` on the `ts` options.

## @2digits/eslint-config@5.10.7

### Update ESLint plugins

- Updated `eslint-plugin-jsdoc` to 65.4.4 and `eslint-plugin-storybook` to 10.6.6.

## @2digits/eslint-config@5.10.6

### Update `@tanstack/eslint-plugin-query` to 5.106.1

The TanStack Query rules now come from `@tanstack/eslint-plugin-query` 5.106.1.

## @2digits/eslint-config@5.10.5

### Update ESLint plugins

- `@next/eslint-plugin-next` 16.4.4 → 16.4.5
- `eslint-plugin-jsdoc` 65.4.2 → 65.4.3
- `eslint-plugin-yml` 3.9.0 → 3.10.0, with typed options for its new `yml/max-len` rule

## @2digits/eslint-config@5.10.4

### Update @tanstack/eslint-plugin-query to 5.105.3

## @2digits/eslint-config@5.10.3

### Update @next/eslint-plugin-next to 16.4.4



### Update local-pkg to 2.0.0

- Updated `local-pkg` to `2.0.0`, a major version bump

### Update @tanstack/eslint-plugin-query to 5.105.1



### Update globals to 17.14.0



### Update eslint-plugin-regexp to 3.3.3

## @2digits/eslint-config@5.10.2

### Require Node 26

- Set the Node engine to `26.13.0`

### Update eslint to 10.14.0



### Update eslint-plugin-regexp to 3.3.2



### Update tailwind-csstree to 0.4.2

## @2digits/eslint-config@5.10.1

### Update Storybook ESLint plugin

- Updated `eslint-plugin-storybook` to 10.6.5.

## @2digits/eslint-config@5.10.0

### Ship a `monorepo-linting` agent skill

The package now ships an agent skill that explains how to set up fast typed linting in pnpm and Turborepo monorepos: one ESLint config per package, Turborepo caching instead of `eslint --cache`, and how to diagnose slow lint runs.

pnpm 12.11 and later links it into your agent skill directories on install once you approve it with `pnpm approve @2digits/eslint-config`, or add this to `pnpm-workspace.yaml`:

```yaml
permissions:
  '@2digits/eslint-config':
    skills: true
```

### Respect `ts.tsconfigRootDir` for TypeScript files

`.ts` files now use the `tsconfigRootDir` passed in the `ts` options instead of always using `process.cwd()`.

## @2digits/eslint-config@5.9.8

### Update @typescript-eslint/parser to 8.72.1



### Update typescript-eslint to 8.72.1



### Update @typescript-eslint/utils to 8.72.1

## @2digits/eslint-config@5.9.7

### Type-check with tsrs

- Type checks now run on [tsrs](https://github.com/oxc-project/tsrs) 0.18.0, the Rust port of the TypeScript 7 compiler, instead of `tsc` and `tsgo`.
- `effect-tsgo patch --tsrs` now patches tsrs on install, so type checks still report Effect diagnostics.

### Update eslint-plugin-drizzle to 1.0.0-rc.5



### Update eslint-plugin-storybook to 10.6.4



### Update @tanstack/eslint-plugin-query to 5.105.0



### Update graphql-config to 6.0.0

## @2digits/eslint-config@5.9.6

### Update eslint-plugin-unicorn to 79.0.0

- Extended `unicorn/prefer-smaller-scope` checks to type aliases.
- Added generated types for the `unicorn/comment-content` `ignore` option and `unicorn/no-top-level-side-effects` `checkUnknownCalls` option.

### Update @vitest/eslint-plugin to 1.6.28



### Update eslint-plugin-zod to 5.2.2



### Update eslint-plugin-antfu to 3.3.1

- Added generated option types for `antfu/reasonable-newline`.

### Update @eslint-react/kit to 5.28.8



### Update eslint-plugin-jsdoc to 65.4.2



### Update eslint-plugin-de-morgan to 2.3.0



### Update @eslint-react/eslint-plugin to 5.28.8



### Update @next/eslint-plugin-next to 16.4.3

## @2digits/eslint-config@5.9.5

### Update `eslint-plugin-zod` to 5.2.1

- Bumped the `eslint-plugin-zod` catalog dependency from 5.2.0 to 5.2.1

## @2digits/eslint-config@5.9.4

### Update `eslint-plugin-turbo` to 2.11.10



### Update `eslint-plugin-storybook` to 10.6.3



### Update `@eslint-react/eslint-plugin` and `@eslint-react/kit` to 5.28.4



### Require Node.js 24.22.1

- Raised the `engines.node` field to 24.22.1
- The `settings.node.version` value of the generated ESLint config now reports 24.22.1

### Update `eslint-plugin-jsdoc` to 65.4.0

## @2digits/eslint-config@5.9.3

### Update typescript-eslint to 8.72.0

- `@typescript-eslint/parser`, `scope-manager` and `utils` to 8.72.0

### Update eslint-plugin-jsdoc to 65.3.15



### Update @tanstack/eslint-plugin-query to 5.104.5

## @2digits/eslint-config@5.9.2

### Update eslint plugins

- `eslint-plugin-jsdoc` to 65.3.12
- `eslint-plugin-n` to 18.5.0
- `eslint-plugin-turbo` to 2.11.9

### Update @eslint-react packages to 5.28.1



### Update eslint to 10.13.0



### Update @tanstack/eslint-plugin-query to 5.104.4



### Update @eslint-react packages to 5.28.2



### Disable unicorn/no-array-method-this-argument

- Turned off `unicorn/no-array-method-this-argument` in both the ESLint and oxlint unicorn configs

## @2digits/eslint-config@5.9.1

### Update `eslint-plugin-turbo` to 2.11.8



### Update `@eslint-react/eslint-plugin` to 5.28.0



### Update `eslint-plugin-jsdoc` to 65.3.6



### Update `@next/eslint-plugin-next` to 16.4.2



### Update `@eslint-react/kit` to 5.28.0



### Update `eslint-plugin-zod` to 5.2.0

- Added `default` to the generated ESLint option types for `zod/consistent-import`

### Update `@tanstack/eslint-plugin-query` to 5.104.3



### Update `@graphql-eslint/eslint-plugin` to 4.4.2



### Update `@eslint/css` to 2.0.1

- Regenerated `css/use-baseline` option types with updated CSS properties, functions, and values, including removal of `punctuation` and `replace` from `text-autospace`

## @2digits/eslint-config@5.9.0

### Update typescript-eslint to 8.71.2



### Update eslint-plugin-unicorn to 78.0.0

- Enabled the new `unicorn/no-repeated-call-wrappers` rule
- Added types for the new `unicorn/no-unnecessary-default-arguments` rule

### Enable `ts/prefer-optional-chain`



### Update eslint-plugin-zod to 5.0.1

- Enabled the `zod/prefer-nullish` and `zod/require-error-message` rules
- Dropped the Oxlint override for the removed `zod/no-string-schema-with-uuid` rule

### Update eslint-plugin-storybook to 10.6.2



### Update @eslint-react to 5.26.5



### Support Tailwind CSS v4 in the Tailwind config

- Updated `eslint-plugin-tailwindcss` to 4.4.0, which requires Tailwind CSS v4
- Added a `cssConfigPath` option for the Tailwind v4 CSS entrypoint
- Without `cssConfigPath`, a `tailwind.config.ts` (preferred) or `tailwind.config.js` is discovered and loaded through `@config`; the config is not enabled when none is found
- Added `tailwindcss/enforces-canonical-classname` and `tailwindcss/important-modifier-suffix`, and removed `tailwindcss/migration-from-tailwind-2`

## @2digits/eslint-config@5.8.8

### Update @eslint-react to 5.26.1

- `react-extra/dom-no-unsafe-target-blank` now accepts an `allowReferrer` option

### Update @tanstack/eslint-plugin-query to 5.104.2



### Update eslint-plugin-jsdoc to 65.3.0

- `jsdoc/no-unnecessary-type-assertion` now accepts a `fixTypeChangingCasts` option

### Update eslint-plugin-yml to 3.9.0



### Update eslint-plugin-jsdoc to 65.3.1



### Update eslint-plugin-de-morgan to 2.2.1

## @2digits/eslint-config@5.8.7

### Update eslint-react to 5.24.9

- Bumped `@eslint-react/eslint-plugin` and `@eslint-react/kit` to 5.24.9

## @2digits/eslint-config@5.8.6

### Update @eslint-react/kit to 5.24.8



### Update eslint-plugin-jsdoc to 65.2.0

- Added the `ignoreEmptyLines` option to the generated `jsdoc/check-alignment` rule types.

### Update @eslint-react/eslint-plugin to 5.24.8



### Update graphql-config to 5.1.8



### Update @next/eslint-plugin-next to 16.4.0

## @2digits/eslint-config@5.8.5

### Update @eslint-react/eslint-plugin to 5.24.6



### Update @eslint-react/kit to 5.24.6



### Update @typescript-eslint/utils to 8.71.1



### Update @typescript-eslint/parser to 8.71.1



### Allow custom messages in Vitest assertions

- Allowed a second argument to `expect` by setting `vitest/valid-expect` to `maxArgs: 2`.

### Update typescript-eslint to 8.71.1

## @2digits/eslint-config@5.8.4

### Update eslint-plugin-jsdoc to 65.1.0

- Added typed support for the `enableFixer` option on `jsdoc/check-syntax`.

### Update @eslint-react/kit to 5.24.4



### Update @eslint-react/eslint-plugin to 5.24.4

## @2digits/eslint-config@5.8.3

### Update eslint-plugin-unicorn to 77.0.0

- Adopted the updated recommended rules and added types for new rules and options.
- Marked CSS rules moved to `eslint-cssicorn` as deprecated in the rule types.

### Update `tailwind-csstree` from 0.4.0 to 0.4.1

CSS linting now understands leading and trailing important modifiers in Tailwind `@apply` utilities. Tailwind 4 `@utility` and `@variant` declarations also accept CSS-wide values such as `inherit`, `unset`, and `revert-layer`.

### Allow top-level side effects in exported modules

- Disabled `unicorn/no-top-level-side-effects`.

### Update `eslint-plugin-turbo` from 2.11.2 to 2.11.7

Refresh Turborepo environment-variable linting and bundled dependencies while retaining the `turbo/no-undeclared-env-vars` check.

### Update `eslint-plugin-sonarjs` from 4.2.1 to 4.2.2

Refresh SonarJS rule fixes, including more precise Window message-handler detection, recognition of type imports used by Vue generic script blocks, and dependency lookup when linting from nested directories. The configured rule set is unchanged.

### Update eslint-plugin-jsdoc to 65.0.2

- Updated rule option types, including `allowNoSpaceAfterAsterisk` for `jsdoc/check-indentation`.

### Update `@tanstack/eslint-plugin-query` from 5.103.2 to 5.104.1

Refresh the Query lint plugin and its declarations without changing its runtime rules or configured defaults.

### Update ESLint from 10.11.0 to 10.12.0

Update the configuration's ESLint peer requirement. Enabled core rules gain Unicode identifier fixes, fewer `prefer-arrow-callback` and `no-loss-of-precision` false positives, and a corrected exponentiation autofix for async function expressions.

### Update `@next/eslint-plugin-next` from 16.3.5 to 16.3.8

Align the Next.js lint plugin with the latest patch release; its rule implementation is unchanged. This does not update an application's Next.js runtime or apply its security fixes.

### Allow asterisk prefixes in documentation comments

- Disabled `unicorn/no-asterisk-prefix-in-documentation-comments`.

### Update typescript-eslint tooling from 8.70.0 to 8.71.0

Update `typescript-eslint`, `@typescript-eslint/parser`, `@typescript-eslint/scope-manager`, and `@typescript-eslint/utils` in the packages that use them at runtime.

The strict type-checked preset now enables `ts/no-unsafe-enum-assignment`: plain numeric values and unsafe arithmetic assigned to enum-typed locations may produce new errors. Generated configuration types expose the rule; Markdown code blocks keep it disabled with the other type-aware checks.

### Update `eslint-plugin-n` from 18.3.0 to 18.4.1

Refresh Node.js linting with pnpm workspace support in the optional `no-extraneous` rules, corrected import-extension mappings, and cached TypeScript configuration resolution. The configured rule set is unchanged.

### Update eslint-plugin-zod to 5.0.0

- Removed the deprecated `zod/no-string-schema-with-uuid` rule from the ESLint rule types.

### Update `globals` from 17.12.0 to 17.13.0

Recognize `SpeechRecognitionAlternative`, `SpeechRecognitionResult`, and `SpeechRecognitionResultList` as read-only browser globals, avoiding undefined-global errors for these APIs.

### Update the Node.js target to 24.21.0

- Updated the required Node.js version and the default Node.js lint settings.

### Update `eslint-plugin-storybook` from 10.6.0 to 10.6.1

Align the Storybook lint plugin with the latest patch release without changing its rule implementation or configured defaults.

### Update `@eslint-react/eslint-plugin` and `@eslint-react/kit` from 5.20.5 to 5.23.5

- React checks now catch more props/state rebinding, destructured mutations, aliased impure calls, and render-time ref exposure. `static-components` also follows logical and sequence expressions, so existing code may receive new errors.
- Directly returning `useState()` from custom hooks is now allowed. Ref-derived state updates and effect cleanup helpers receive fewer false positives; leaked resources are matched by scope rather than variable name.
- React 19.3 DOM properties are recognized. Async Server Components without a `use client` directive are exempt from purity checks; impure `useRef` initializers remain checked.

## @2digits/eslint-config@5.8.2

### Update eslint-plugin-de-morgan to 2.2.0

- Added generated types for the `enforceForMixedOperators` option on `boolean/no-negated-disjunction`

### Update eslint-plugin-zod to 4.14.2



### Update @eslint-react/kit to 5.20.5



### Update eslint-plugin-regexp to 3.3.1



### Update @tanstack/eslint-plugin-query to 5.103.2



### Update @eslint-react/eslint-plugin to 5.20.5

## @2digits/eslint-config@5.8.1

### Update eslint-plugin-unicorn to 76.0.0

- Turned off `unicorn/prefer-ternary`

### Update eslint-plugin-zod to 4.14.1



### Update graphql-config to 5.1.7



### Update @eslint-react to 5.20.0



### Update empathic to 2.1.0



### Update eslint-plugin-sonarjs to 4.2.1



### Update @tanstack/eslint-plugin-query to 5.103.1



### Update eslint to 10.11.0



### Update eslint-plugin-turbo to 2.11.2



### Satisfy the updated lint rules

- Refactored guard clauses and filter expressions across rule implementations and services to comply with the updated linting rules

### Update eslint-plugin-jsdoc to 64.5.4

## @2digits/eslint-config@5.8.0

### Update `eslint-plugin-turbo` to `2.10.13`



### Update `@typescript-eslint/utils` to `8.70.0`



### Update `@eslint-react/kit` to `5.19.1`



### Update `@typescript-eslint/parser` to `8.70.0`



### Prefer boolean Zod validation for success-only checks

- Enabled `zod/prefer-validate` as an error for parse results used only to check success.

### Update `@eslint-community/eslint-plugin-eslint-comments` to `4.8.1`

- Added generated option types for `additionalDirectives` and custom directive names in comment rules.

### Update `typescript-eslint` to `8.70.0`

- Added generated rule types for `ts/no-generated-empty-object-type`.

### Disallow function-scoped Zod schema construction

- Enabled `zod/no-function-scoped-schema` as an error in the Zod presets.

### Update `@next/eslint-plugin-next` to `16.3.5`



### Update `eslint-plugin-jsdoc` to `64.4.0`



### Update `eslint-plugin-zod` to `4.13.0`



### Update `@eslint-react/eslint-plugin` to `5.19.1`



### Require static values in Zod schema expressions

- Enabled `zod/no-dynamic-schema-value` as an error in the Zod presets.

### Update `pkg-types` to `2.3.3`

## @2digits/eslint-config@5.7.4

### Adopt TypeScript 7 while preserving ESLint compatibility

- Migrated non-ESLint package type checks and declaration builds to TypeScript 7.0.2, replacing native-preview and alias dependencies.
- Retained fast `tsgo` type checks for the ESLint config and plugin while keeping their TypeScript compiler API dependencies on TypeScript 6.0.3 through the named `eslint` catalog.
- Expanded the shared tsconfig's TypeScript peer range to support both TypeScript 6 and 7.

## @2digits/eslint-config@5.7.3

### Support Effect tooling annotations in JSDoc

Allow custom tags used by `@effect/tsgo` and `@effect/language-service`, including `@effect-expect-leaking`, while retaining validation of unknown tags and redundant TypeScript annotations.

## @2digits/eslint-config@5.7.2

### Update @eslint/compat to 2.1.1



### Update eslint to 10.10.0



### Update eslint-plugin-jsdoc to 64.3.6

- Added `preferConstToLiteralTuples` to the generated options for `jsdoc/no-unnecessary-type-assertion`

### Update @eslint-react/kit to 5.19.0



### Update @eslint-react/eslint-plugin to 5.19.0



### Update eslint-plugin-regexp to 3.3.0

## @2digits/eslint-config@5.7.1

### Update catalog dependencies

- Updated `@eslint/css` to 2.0.0, `tailwind-csstree` to 0.4.0, and `@effect/tsgo` to 0.39.1
- Refreshed the generated ESLint rule option types for the updated Effect TypeScript tooling

### Update pkg-types to 2.3.2



### Update eslint-plugin-storybook to 10.6.0

## @2digits/eslint-config@5.7.0

### Update ESLint global definitions to 17.12.0



### Update JSDoc lint rules to 64.3.4



### Update Next.js ESLint support to 16.3.4



### Enforce blank lines in pnpm workspace files

- Added the `pnpm/yaml-blank-lines` rule to the `pnpm-workspace.yaml` configuration

### Update React ESLint support to 5.18.7



### Update TypeScript ESLint utilities to 8.69.0

- Refreshed generated rule option types for the updated TypeScript ESLint APIs

## @2digits/eslint-config@5.6.5

### Update Node.js to 24.20.0



### Update `@tanstack/eslint-plugin-query` to 5.102.8



### Update `eslint-config-flat-gitignore` to 2.4.0



### Update `eslint-plugin-jsdoc` to 64.3.2



### Update `eslint-plugin-unicorn` to 74.0.0



### Update `eslint-plugin-zod` to 4.12.0



### Update `eslint-plugin-github-action` to 0.4.0

- Added enforcement of job-scoped GitHub Actions permissions.

### Enforce exact map and set schema sizes

- Added the `zod/prefer-map-set-size-over-min-max` rule.

## @2digits/eslint-config@5.6.4

### Update `@next/eslint-plugin-next` to 16.3.3



### Update `@tanstack/eslint-plugin-query` to 5.102.3



### Update `typescript-eslint` packages to 8.68.0



### Update `eslint-plugin-zod` to 4.10.0

- Enabled `zod/prefer-string-length-over-min-max` to prefer `.length(n)` over matching `.min(n).max(n)` calls.

### Update `eslint` to 10.9.1



### Update `@tanstack/eslint-plugin-query` to 5.102.4



### Update `eslint-plugin-turbo` to 2.10.12

## @2digits/eslint-config@5.6.3

### Update `eslint-plugin-jsdoc` to 64.2.1



### Update `eslint-plugin-storybook` to 10.5.10



### Update `eslint-plugin-turbo` to 2.10.11



### Update `@next/eslint-plugin-next` to 16.3.2



### Update `eslint` to 10.9.0



### Turn off `no-redeclare`



### Update `@tanstack/eslint-plugin-query` to 5.102.2



### Update `eslint-plugin-jsonc` to 3.4.2

## @2digits/eslint-config@5.6.2

### Update `@eslint-react` packages to 5.18.6



### Update `typescript-eslint` packages to 8.67.0



### Update `@vitest/eslint-plugin` to 1.6.27



### Update `eslint-plugin-jsdoc` to 64.1.0



### Update `eslint-plugin-pnpm` to 1.8.0



### Update `eslint-plugin-regexp` to 3.2.0



### Update `eslint-plugin-storybook` to 10.5.8



### Update `eslint-plugin-zod` to 4.9.1



### Update `globals` to 17.11.0



### Update `@next/eslint-plugin-next` to 16.3.1



### Update `eslint-plugin-jsdoc` to 64.2.0

- Added types for the new `check-param-names` options.

### Update `eslint-plugin-turbo` to 2.10.10

## @2digits/eslint-config@5.6.1

### Only report catalog items duplicated at the same version

`pnpm/yaml-no-duplicate-catalog-item` now runs with `checkDuplicates: 'exact-version'`. A named
catalog exists precisely to pin a _different_ version of a package — for example a
`conflicts_typescript_7_0_2` catalog next to a default catalog on TypeScript 6 — and the previous
name-only comparison flagged that intentional split as a mistake. Two catalogs listing the same
package at the same version are still reported.

## @2digits/eslint-config@5.6.0

### Update eslint-plugin-unicorn to 73.0.0

- Enabled the new `unicorn/no-unsafe-sqlite-interpolation` recommended rule
- Kept `unicorn/single-line-block-comment-style` disabled to preserve concise block comments

### Update eslint-plugin-jsdoc to 63.3.3



### Update @typescript-eslint/utils to 8.66.0



### Update globals to 17.9.0



### Update Node.js to 24.19.0



### Update eslint-plugin-storybook to 10.5.6



### Update @graphql-eslint/eslint-plugin to 4.4.1



### Update @typescript-eslint/parser to 8.66.0



### Update @vitest/eslint-plugin to 1.6.26



### Update eslint-plugin-jsonc to 3.4.1



### Update eslint-plugin-yml to 3.8.0



### Update @next/eslint-plugin-next to 16.3.0

- Added the new `next/no-location-assign-relative-destination` rule to Next.js presets and generated rule types

### Update typescript-eslint to 8.66.0



### Enforce property-style method signatures

- Enabled `method-signature-style` with the `property` option in both presets, so interface members are declared as `readonly foo: (…) => R` and keep parameters contravariant
- Disabled `switch-exhaustiveness-check` in both presets

### Enable no-promise-executor-return and valid-title

- Turned on `no-promise-executor-return` in the JavaScript config
- Turned on `vitest/valid-title` in the Vitest config

### Update @eslint-react/eslint-plugin and @eslint-react/kit to 5.18.3



### Update eslint-plugin-n to 18.3.0

- Enabled the new `node/prefer-global/timers`, `node/prefer-import/assert-strict` and `node/prefer-process-get-builtin-module` rules in the Node config
- Regenerated the rule types, which now cover `import.meta` paths in `node/no-path-concat`

### Update eslint-plugin-storybook to 10.5.7



### Update eslint to 10.8.1



### Update eslint-plugin-jsdoc to 64.0.1



### Update jsonc-eslint-parser to 3.3.0



### Update eslint-plugin-turbo to 2.10.9

## @2digits/eslint-config@5.5.15

### Update @eslint-react/eslint-plugin to 5.18.1



### Update @eslint-react/kit to 5.18.1



### Update @vitest/eslint-plugin to 1.6.25



### Update eslint-plugin-turbo to 2.10.8



### Update eslint-plugin-yml to 3.7.0

- Added the new `yml/no-boolean-key` rule to the generated rule types

## @2digits/eslint-config@5.5.14

### Update eslint to 10.8.0



### Report unused inline configs through ESLint core

- Enabled `reportUnusedInlineConfigs: 'error'` in the JavaScript config
- Removed the now redundant `comments/no-unused-disable` rule

### Remove obsolete rule overrides

- Removed `unicorn/prevent-abbreviations`, which is no longer part of the upstream recommended set
- Removed `sonar/confidential-information-logging` and `ts/no-var-requires`
- Removed the `spaced-comment` override from the YAML config
- Sorted the remaining `unicorn` overrides alphabetically

### Update eslint-plugin-jsdoc to 63.3.0



### Update @eslint-react/eslint-plugin to 5.18.0



### Update globals to 17.8.0



### Bump the supported Node.js version to 24.18.1



### Update eslint-plugin-jsdoc to 63.3.2



### Update eslint-plugin-zod to 4.9.0

- Added the new `zod/prefer-nullish` rule to the generated rule types

### Update eslint-plugin-storybook to 10.5.5



### Update eslint-plugin-turbo to 2.10.7



### Update @vitest/eslint-plugin to 1.6.24



### Update eslint-plugin-toml to 1.5.0



### Update @next/eslint-plugin-next to 16.2.12



### Update eslint-plugin-storybook to 10.5.4



### Update typescript-eslint to 8.65.0

- Replaced the removed `warnOnUnsupportedTypeScriptVersion: false` parser option with `onUnsupportedTypeScriptVersion: 'ignore'`

### Allow schema comments in mise TOML files

- Added a `2digits:toml:mise` config that turns off `toml/spaced-comment` for `mise*.toml`, so `#:schema` directives lint cleanly
- Added the `GLOB_MISE_TOML` glob

## @2digits/eslint-config@5.5.13

### Update pnpm workspace linting

- Updated `eslint-plugin-pnpm` to 1.7.0 and refreshed generated rule types
- Required `verifyDepsBeforeRun` to use warning mode in pnpm workspaces

## @2digits/eslint-config@5.5.12

### Updated eslint-plugin-jsdoc to v63.1.0



### Update ESLint plugins

- Updated React ESLint packages to 5.17.3
- Updated `@tanstack/eslint-plugin-query` to 5.101.3
- Updated `eslint-plugin-jsdoc` to 63.2.0 and `eslint-plugin-storybook` to 10.5.3
- Refreshed generated rule types for upstream JSDoc options

## @2digits/eslint-config@5.5.11

### Update ESLint plugins

- Updated React ESLint packages to 5.17.1
- Updated `eslint-plugin-jsdoc` to 63.0.14 and `eslint-plugin-storybook` to 10.5.2

# @2digits/eslint-config

## 5.5.10

### Patch Changes

- bfb16bd: Update ESLint core and plugins

  - Updated `eslint` to 10.7.0 and TypeScript ESLint packages to 8.64.0
  - Updated React, Vitest, de Morgan, Node, SonarJS, Turbo, Unicorn, and Zod ESLint dependencies
  - Enabled new Zod rules for conflicting checks, unnecessary readonly schemas, and tuple-shaped arrays
  - Refreshed generated rule types and config snapshots for upstream rule and metadata changes

- Updated dependencies [bfb16bd]
  - @2digits/eslint-plugin@4.0.22

## 5.5.9

### Patch Changes

- 7916d9c: Update ESLint plugins

  - Updated React ESLint packages to 5.13.2.
  - Updated TypeScript ESLint packages to 8.63.0.
  - Updated Vitest, JSDoc, JSONC, Storybook, Turbo, Unicorn, and YAML plugin dependencies.
  - Refreshed generated rule types and config snapshots for upstream metadata and recommended-rule changes.

- Updated dependencies [7916d9c]
  - @2digits/eslint-plugin@4.0.21

## 5.5.8

### Patch Changes

- 3103077: Update ESLint core and plugins

  - Updated React, CSS, Markdown, Next, Vitest, TypeScript ESLint, JSDoc, Turbo, Unicorn, and Zod ESLint dependencies
  - Updated generated rule types and config snapshots for upstream rule metadata changes
  - Adjusted custom rule code for stricter destructuring lint coverage

- Updated dependencies [3103077]
  - @2digits/eslint-plugin@4.0.20

## 5.5.7

### Patch Changes

- e88c38d: Update ESLint core and plugins

  - Updated `eslint` to 10.6.0 and TypeScript ESLint packages to 8.62.0
  - Updated React, Query, JSDoc, Unicorn, Turbo, YAML, Storybook, RegExp, SonarJS, Node, and GitHub Action plugin dependencies
  - Disabled newly incompatible Unicorn rules and refreshed generated rule types and snapshots

- Updated dependencies [e88c38d]
  - @2digits/eslint-plugin@4.0.19

## 5.5.6

### Patch Changes

- 433d415: Update ESLint plugins

  - Updated ESLint plugin dependencies, including `eslint-plugin-unicorn` to 65.0.1
  - Added new `eslint-plugin-zod` rule coverage for `zod/no-coerce-boolean`
  - Updated generated rule types for new and renamed Unicorn rules
  - Fixed Tailwind major version detection for CSS syntax selection

- Updated dependencies [433d415]
  - @2digits/eslint-plugin@4.0.18

## 5.5.5

### Patch Changes

- 0b1927b: Update ESLint plugins and enable duplicate Zod method checks

  - Updated `@eslint-react/eslint-plugin` and `@eslint-react/kit` to 5.8.10
  - Updated `@next/eslint-plugin-next` to 16.2.7, `@tanstack/eslint-plugin-query` to 5.101.0, `@vitest/eslint-plugin` to 1.6.19, `eslint-plugin-jsdoc` to 63.0.1, and `eslint-plugin-storybook` to 10.4.2
  - Updated `eslint-plugin-zod` to 4.6.0 and enabled `zod/no-duplicate-schema-methods`
  - Updated generated types and full-config snapshot for new rule metadata

## 5.5.4

### Patch Changes

- 128f6a2: Update ESLint core and plugins

  - Updated `eslint` to 10.4.1
  - Updated `@eslint-react/eslint-plugin` and `@eslint-react/kit` to 5.8.8
  - Updated `@eslint/config-inspector` to 3.0.4
  - Updated `@eslint/css` to 1.3.0
  - Updated `eslint-plugin-jsonc` to 3.2.0
  - Updated `eslint-plugin-toml` to 1.4.0
  - Updated `eslint-plugin-turbo` to 2.9.16
  - Updated `eslint-plugin-yml` to 3.4.0
  - Updated `eslint-plugin-zod` to 4.5.4
  - Updated generated types for rule metadata and CSS baseline changes

- Updated dependencies [128f6a2]
  - @2digits/eslint-plugin@4.0.17

## 5.5.3

### Patch Changes

- 626d181: Update ESLint plugins

  - Updated `@eslint-community/eslint-plugin-eslint-comments` to 4.7.2
  - Updated `@eslint-react/eslint-plugin` and `@eslint-react/kit` to 5.8.6
  - Updated `@eslint/config-inspector` to 3.0.3
  - Updated `@tanstack/eslint-plugin-query` to 5.100.14
  - Updated `@typescript-eslint/*` packages to 8.60.0
  - Updated `@vitest/eslint-plugin` to 1.6.18
  - Updated `eslint-plugin-storybook` to 10.4.1
  - Updated `eslint-plugin-turbo` to 2.9.15
  - Updated `eslint-plugin-zod` to 4.5.2
  - Updated generated types and snapshots for rule metadata changes

- cb2b172: Update ESLint plugins and dependencies

  - Updated `@eslint/markdown` to 8.0.2
  - Updated `eslint-plugin-jsdoc` to 63.0.0
  - Updated `eslint-plugin-pnpm` to 1.6.1
  - Updated `local-pkg` to 1.2.1
  - Updated `tailwind-csstree` to 0.3.2

## 5.5.2

### Patch Changes

- 158630a: Update ESLint plugins

  - Updated `@eslint-react/eslint-plugin` to 5.8.1
  - Updated `@eslint-react/kit` to 5.8.1
  - Updated `eslint-plugin-zod` to 4.5.1
  - Updated `@tanstack/eslint-plugin-query` to 5.100.11
  - Added `zod/no-promise-schema` rule to zod config and generated types

## 5.5.1

### Patch Changes

- efd6d57: Update ESLint core and plugins

  - Updated `eslint` to 10.4.0
  - Updated `@eslint-react/eslint-plugin` to 5.7.9
  - Updated `@eslint-react/kit` to 5.7.9
  - Updated `@tanstack/eslint-plugin-router` to 1.162.0

- Updated dependencies [efd6d57]
  - @2digits/eslint-plugin@4.0.16

## 5.5.0

### Minor Changes

- ec8ea99: Update @eslint-react/eslint-plugin to 5.7.8 and add @eslint-react/kit for custom rules

  - Added upstream rules: `react-extra/globals`, `react-extra/jsx-no-leaked-dollar`, `react-extra/static-components`, `react-extra/web-api-no-leaked-fetch`
  - Re-added dropped rules as custom implementations using `@eslint-react/kit`: `no-unnecessary-use-callback`, `no-unnecessary-use-memo`, `prefer-destructuring-assignment`, `prefer-namespace-import`
  - Removed rules dropped upstream without replacement: `component-hook-factories`, `no-redundant-should-component-update`, `dom-no-string-style-prop`, `dom-no-unknown-property`
  - Updated generated types with new and changed rule descriptions

### Patch Changes

- e665a3c: Update ESLint plugin dependencies

  - Updated `eslint-plugin-turbo` to 2.9.14
  - Updated `@eslint-react/kit` to 5.7.8

- 62087fd: Update eslint-plugin-storybook to 10.4.0

## 5.4.15

### Patch Changes

- 1389c83: Update ESLint plugins and enable additional zod rules

  - Updated `eslint-plugin-zod` to 4.4.0
  - Added `zod/no-native-enum`, `zod/no-schema-with-is-optional`, `zod/no-schema-with-is-nullable`, `zod/prefer-loose-object`, and `zod/prefer-strict-object` rules
  - Updated `eslint-plugin-antfu` to 3.2.3
  - Updated `@tanstack/eslint-plugin-query` to 5.100.10
  - Updated `@eslint/config-inspector` to 3.0.2
  - Updated `typescript-eslint` and `@typescript-eslint/*` packages to 8.59.3
  - Updated generated types with new rule definitions and documentation improvements

- Updated dependencies [1389c83]
  - @2digits/eslint-plugin@4.0.15

## 5.4.14

### Patch Changes

- af1fdf7: Update ESLint plugins and enable additional vitest rules

  - Updated `@eslint/compat` to 2.1.0
  - Updated `@next/eslint-plugin-next` to 16.2.6
  - Updated `@vitest/eslint-plugin` to 1.6.17
  - Updated `empathic` to 2.0.1
  - Updated `eslint-plugin-turbo` to 2.9.12
  - Updated `eslint-plugin-zod` to 4.1.0
  - Enabled 20+ new vitest rules including `vitest/prefer-to-be`, `vitest/no-standalone-expect`, `vitest/prefer-hooks-on-top`, `vitest/valid-describe-callback`, and `vitest/prefer-snapshot-hint`
  - Replaced deprecated `zod/no-string-schema-with-uuid` with `zod/prefer-top-level-string-formats`
  - Updated generated types for zod and vitest rule documentation

## 5.4.13

### Patch Changes

- 353439d: Update ESLint plugins

  - Updated `@eslint/config-inspector` to 2.0.1
  - Updated `@next/eslint-plugin-next` to 16.2.5
  - Updated `eslint-plugin-de-morgan` to 2.1.2
  - Updated `eslint-plugin-n` to 18.0.1
  - Updated `eslint-plugin-zod` to 3.12.1
  - Updated generated types with versioned documentation URLs for zod rules

## 5.4.12

### Patch Changes

- 5715cd2: Update ESLint dependencies

  - Updated `@typescript-eslint/parser`, `@typescript-eslint/utils`, and `typescript-eslint` to 8.59.2
  - Updated `eslint-plugin-n` to 18.0.0
  - Updated `eslint-plugin-turbo` to 2.9.9
  - Updated generated types for new Node globals and rule options

- Updated dependencies [5715cd2]
  - @2digits/eslint-plugin@4.0.14

## 5.4.11

### Patch Changes

- c1eabd5: Update ESLint core and plugins

  - Updated `eslint` to 10.3.0
  - Updated `@tanstack/eslint-plugin-query` to 5.100.8
  - Updated `eslint-plugin-turbo` to 2.9.8
  - Updated `eslint-plugin-zod` to 3.12.0
  - Updated `globals` to 17.6.0
  - Added `zod/prefer-trim-before-string-length-checks` rule
  - Updated generated types

- 943ce66: Update @tanstack/eslint-plugin-query to 5.100.9
- 74e346a: Enable additional vitest rules

  - Added `vitest/expect-expect`
  - Added `vitest/max-expects`
  - Added `vitest/max-nested-describe`
  - Added `vitest/no-alias-methods`
  - Added `vitest/no-commented-out-tests`
  - Added `vitest/no-conditional-expect`
  - Added `vitest/no-conditional-in-test`
  - Added `vitest/no-disabled-tests`
  - Added `vitest/no-duplicate-hooks`
  - Added `vitest/no-focused-tests`
  - Added `vitest/no-identical-title`
  - Added `vitest/no-interpolation-in-snapshots`
  - Added `vitest/no-mocks-import`
  - Added `vitest/prefer-to-contain`
  - Added `vitest/prefer-todo`
  - Added `vitest/require-top-level-describe`
  - Added `vitest/valid-expect`

- 68924a9: Small internal performance refactors
- Updated dependencies [c1eabd5]
- Updated dependencies [68924a9]
  - @2digits/eslint-plugin@4.0.13

## 5.4.10

### Patch Changes

- 3aa665b: Update ESLint plugins

  - Updated `@eslint/css` to 1.2.0 with new CSS function and property support
  - Updated `eslint-flat-config-utils` to 3.2.0
  - Updated `eslint-plugin-turbo` to 2.9.7
  - Updated `eslint-plugin-yml` to 3.3.2
  - Regenerated type definitions for updated CSS rule options

## 5.4.9

### Patch Changes

- 1e6b41a: Update eslint-plugin-zod to 3.11.0

  - Added `zod/consistent-schema-var-name` rule to enforce consistent naming for Zod schema variables
  - Removed `zod/require-schema-suffix` rule (deprecated upstream, replaced by `consistent-schema-var-name`)
  - Updated generated types for new and deprecated rules

- 1e6b41a: Update ESLint plugins

  - Updated `@tanstack/eslint-plugin-query` to 5.100.6
  - Updated `eslint-plugin-storybook` to 10.3.6

## 5.4.8

### Patch Changes

- e1f712a: Update ESLint dependencies

  - Updated `@tanstack/eslint-plugin-query` to 5.100.5
  - Updated `typescript-eslint` to 8.59.1
  - Updated `@typescript-eslint/parser` to 8.59.1
  - Updated `@typescript-eslint/utils` to 8.59.1
  - Updated `pkg-types` to 2.3.1

- e1f712a: Update eslint-plugin-zod to 3.9.0

  - Added `zod/no-number-schema-with-finite` rule
  - Added `zod/no-number-schema-with-is-finite` rule
  - Added `zod/no-number-schema-with-is-int` rule
  - Added `zod/no-number-schema-with-safe` rule
  - Added `zod/no-number-schema-with-step` rule

- Updated dependencies [e1f712a]
  - @2digits/eslint-plugin@4.0.12

## 5.4.7

### Patch Changes

- ba7d21a: Update @tanstack/eslint-plugin-query to 5.100.1

## 5.4.6

### Patch Changes

- 44b9d5a: Update ESLint plugins

  - Added `zod/consistent-schema-output-type-style` rule to enforce consistent use of `z.infer` for schema type inference
  - Disabled `ts/no-unnecessary-type-assertion` rule to prevent false positives in config files
  - Updated `eslint-plugin-zod` to 3.8.0

## 5.4.5

### Patch Changes

- 8837219: Update ESLint plugins

  - Updated `typescript-eslint` to 8.59.0
  - Updated `@typescript-eslint/parser` to 8.59.0
  - Updated `@typescript-eslint/utils` to 8.59.0
  - Removed unnecessary type assertions in Next.js, CSS, and Vite config generation

## 5.4.4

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

- Updated dependencies [211e03f]
  - @2digits/eslint-plugin@4.0.11

## 5.4.3

### Patch Changes

- 9e37180: Update ESLint plugins

  - Updated `@typescript-eslint/parser` to 8.58.2
  - Updated `@typescript-eslint/scope-manager` to 8.58.2
  - Updated `@typescript-eslint/utils` to 8.58.2
  - Updated `@vitest/eslint-plugin` to 1.6.16
  - Updated `eslint-plugin-zod` to 3.5.4
  - Updated `typescript-eslint` to 8.58.2

## 5.4.2

### Patch Changes

- b7b73df: Update ESLint plugins

  - Updated `@tanstack/eslint-plugin-query` to 5.99.0
  - Updated `globals` to 17.5.0

## 5.4.1

### Patch Changes

- aab85d6: Update ESLint plugins

  - Updated `eslint-plugin-turbo` to 2.9.6
  - Updated `eslint-plugin-zod` to 3.5.3
  - Updated `tailwind-csstree` to 0.3.1

- 8be7864: Update ESLint plugins

  - Updated `@tanstack/eslint-plugin-query` to 5.97.0
  - Updated `eslint-plugin-zod` to 3.5.2

## 5.4.0

### Minor Changes

- e64972b: Add Vitest ESLint plugin configuration

  - Added `@vitest/eslint-plugin` integration with 30+ test-specific rules
  - Auto-detects Vitest projects and applies rules to `**/*.{test,spec}.ts?(x)` files
  - Added `OptionsWithVitest` interface with `typecheck` and `vitestImports` options
  - Configures Vitest globals for test files automatically

### Patch Changes

- 692a9b0: Update ESLint ecosystem dependencies

  - Added `.opencode/package-lock.json` to the generated gitignore-based ignore patterns in `@2digits/eslint-config`
  - Updated `@2digits/eslint-config` to use `@eslint/compat` 2.0.5, `@next/eslint-plugin-next` 16.2.3, `typescript-eslint` 8.58.1, `eslint-plugin-storybook` 10.3.5, and `eslint-plugin-turbo` 2.9.5
  - Updated `@2digits/eslint-plugin` to use `@typescript-eslint/scope-manager` and `@typescript-eslint/utils` 8.58.1

- Updated dependencies [692a9b0]
  - @2digits/eslint-plugin@4.0.10

## 5.3.4

### Patch Changes

- 00e6c97: Update ESLint plugins

  - Update eslint-plugin-turbo to 2.9.4
  - Update oxfmt to 0.44.0
  - Update oxlint to 1.59.0
  - Update oxlint-tsgolint to 0.20.0

## 5.3.3

### Patch Changes

- a0f148e: Update ESLint core and plugins

  - Update eslint to 10.2.0
  - Update @eslint/compat to 2.0.4
  - Update @tanstack/eslint-plugin-query to 5.96.2

- Updated dependencies [a0f148e]
  - @2digits/eslint-plugin@4.0.9

## 5.3.2

### Patch Changes

- 64ca9d5: Update ESLint plugins

  - Update `@eslint-react/eslint-plugin` to 4.2.3
    - Added `react-extra/jsx-no-leaked-dollar` rule to catch `$` before `{expr}` in JSX
    - Added `react-extra/jsx-no-leaked-semicolon` rule to catch `;` at the start of JSX text nodes
  - Update `eslint-plugin-storybook` to 10.3.4
  - Update `eslint-plugin-zod` to 3.5.1

- 3a61988: Update @eslint-react/eslint-plugin to 4.2.1

  - Consolidated plugin namespaces: `react-dom`, `react-web-api`, `react-naming-convention`, and `react-rsc` rules now use the `react-extra` prefix
  - Updated rule names: `react-extra/no-useless-fragment` renamed to `react-extra/jsx-no-useless-fragment`
  - Removed rules: `react-extra/jsx-shorthand-boolean`, `react-extra/jsx-shorthand-fragment` (dropped upstream)
  - Updated generated types with new rule definitions

## 5.3.1

### Patch Changes

- 64d6ea1: Add JSDoc linting rules and configuration

  - Added `jsdoc/check-tag-names` rule with typed option enabled
  - Added `jsdoc/require-param` rule to enforce parameter documentation
  - Added `jsdoc/require-yields` rule to enforce yield documentation
  - Added new JSDoc configuration to oxlint-config with equivalent rules

- 43d3071: Update ESLint plugins

  - Update `@next/eslint-plugin-next` to 16.2.2
  - Update `eslint-flat-config-utils` to 3.1.0
  - Update `eslint-plugin-turbo` to 2.9.3

- 2cef142: Update @opencode-ai/plugin to 1.3.11, eslint-plugin-turbo to 2.9.2, and renovate to 43.102.0

  - Update @opencode-ai/plugin to 1.3.11
  - Update eslint-plugin-turbo to 2.9.2
  - Update renovate to 43.102.0

- b826d9d: Update ESLint plugins

  - Update `@tanstack/eslint-plugin-query` to 5.96.1
  - Update `eslint-plugin-jsdoc` to 62.9.0

- Updated dependencies [b826d9d]
  - @2digits/eslint-plugin@4.0.8

## 5.3.0

### Minor Changes

- 8748d72: Add tanstack-query/prefer-query-options rule

  - Enabled `tanstack-query/prefer-query-options` rule to enforce using `queryOptions()` for co-locating queryKey and queryFn
  - Updated generated types with the new rule definition

## 5.2.7

### Patch Changes

- 2d85163: Update TOML, JSONC, and Unicorn linting rules

  - Added `toml/array-element-newline` rule with `consistent` option for consistent array formatting
  - Changed `toml/indent` to use `keyValuePairs: 0` and `subTables: 0` for cleaner TOML output
  - Removed custom `package.json` field ordering from `jsonc/sort-keys` rule
  - Disabled `unicorn/no-nested-ternary` rule to allow nested ternary expressions

- 2d85163: Refactor ESLint plugin imports to use named exports

  - Updated imports in `boolean.ts`, `github-actions.ts`, `regexp.ts`, and `toml.ts` configs to use named `configs` exports from ESLint plugins
  - Changed root `eslint.config.ts` to use named import `{ twoDigits }` from `@2digits/eslint-config`

- 0fc6b85: Update ESLint plugins

  - Update `@eslint/css` to 1.1.0
  - Update `@eslint/markdown` to 8.0.1
  - Update `typescript-eslint` to 8.58.0
  - Update `eslint-plugin-turbo` to 2.9.1
  - Regenerate types with new CSS use-baseline function additions and `allowUnits` property

- Updated dependencies [2d85163]
  - @2digits/constants@1.1.18

## 5.2.6

### Patch Changes

- cd7f884: Update @eslint/markdown to 8.0.0

  - Added `markdown/fenced-code-meta` rule type definition
  - Updated `markdown/no-duplicate-definitions` and `markdown/no-unused-definitions` option schema with new `checkFootnoteDefinitions` option

- 1b758b7: Update ESLint plugins

  - Updated `eslint-plugin-unicorn` to 64.0.0
  - Added `unicorn/consistent-template-literal-escape` rule (enforce consistent escaping of `${` in template literals)
  - Added `unicorn/no-useless-iterator-to-array` rule (disallow unnecessary `.toArray()` on iterators)
  - Updated generated types with doc URL changes to v64 references
  - Updated `eslint-plugin-turbo` to 2.8.21

- 841c323: Update eslint-plugin-jsdoc to 62.8.1

## 5.2.5

### Patch Changes

- d26a02d: Update tailwind-csstree to 0.3.0

## 5.2.4

### Patch Changes

- 85ba774: Update ESLint plugins and fix storybook config

  - Updated `typescript-eslint` to 8.57.2
  - Updated `eslint-plugin-storybook` to 10.3.3; removed now-unnecessary `react-hooks/rules-of-hooks` and `react/display-name` disables from storybook config
  - Updated `@tanstack/eslint-plugin-query` to 5.95.2
  - Updated `eslint-config-flat-gitignore` to 2.3.0
  - Refactored `TypedFlatConfigItem` to extend `FlatConfig.Config` instead of `Linter.Config`, removing unused `Linter` import and adding explicit typed `rules` field

- 85ba774: Update TypeScript to 6.0.2
- Updated dependencies [85ba774]
- Updated dependencies [85ba774]
  - @2digits/eslint-plugin@4.0.7
  - @2digits/constants@1.1.17

## 5.2.3

### Patch Changes

- 571f544: Update ESLint and plugin dependencies
  - Updated `eslint` from 10.0.3 to 10.1.0
  - Updated `@next/eslint-plugin-next` from 16.2.0 to 16.2.1
  - Updated `@tanstack/eslint-plugin-query` from 5.91.5 to 5.95.0, including new `allowlist` option for `tanstack-query/exhaustive-deps` rule
  - Updated `tailwind-csstree` from 0.1.5 to 0.2.0

## 5.2.2

### Patch Changes

- 48fa6c3: Update ESLint plugins
  - Updated `eslint-plugin-storybook` to 10.3.1
  - Updated `eslint-plugin-turbo` to 2.8.20

## 5.2.1

### Patch Changes

- cddb192: Update ESLint plugins

  - Updated `@next/eslint-plugin-next` to 16.2.0
  - Updated `@tanstack/eslint-plugin-query` to 5.91.5
  - Updated `eslint-plugin-storybook` to 10.3.0
  - Updated `eslint-plugin-turbo` to 2.8.19
  - Removed index signature `[k: string]: unknown` from `StorybookNoUninstalledAddons` type (upstream change in `eslint-plugin-storybook`)

- Updated dependencies [cddb192]
  - @2digits/eslint-plugin@4.0.6

## 5.2.0

### Minor Changes

- 180fa00: Migrate to @eslint-react/eslint-plugin v3
  - Upgraded `@eslint-react/eslint-plugin` from 2.13.0 to 3.0.0
  - Removed `eslint-plugin-react-hooks` dependency (hooks rules now provided by `@eslint-react`)
  - Switched from `recommended-type-checked` to `strict-type-checked` ruleset
  - Added `disable-conflict-eslint-plugin-react-hooks` config for seamless migration
  - Added new rules: `exhaustive-deps`, `purity`, `immutability`, `refs`, `set-state-in-effect`, `no-duplicate-key`, `no-context-provider`, `no-forward-ref`, `no-use-context`, and more
  - Renamed `react-naming-convention/use-state` to `react-extra/use-state`
  - Removed `react-hooks` and `react-hooks-extra` plugin registrations (merged into `react-extra`)
  - Updated `@typescript-eslint/*` to 8.57.1, `@next/eslint-plugin-next` to 16.1.7, `@tanstack/eslint-plugin-router` to 1.161.6

## 5.1.23

### Patch Changes

- b6625c2: Update ESLint plugins
  - Updated `@tanstack/eslint-plugin-router` to 1.161.5
  - Updated `eslint-plugin-storybook` to 10.2.19
  - Updated `eslint-plugin-turbo` to 2.8.17

## 5.1.22

### Patch Changes

- 175947e: Update ESLint plugins
  - Updated `eslint-plugin-jsdoc` to 62.8.0
  - Updated `eslint-plugin-jsonc` to 3.1.2
  - Updated `eslint-plugin-sonarjs` to 4.0.2 with minor rule doc improvements
  - Updated `eslint-plugin-turbo` to 2.8.16
  - Updated `eslint-plugin-zod` to 3.5.0
  - Regenerated `types.gen.d.ts`

## 5.1.21

### Patch Changes

- 2ea465f: Update ESLint plugins and typescript-eslint

  - Updated `@eslint/css` to 1.0.0
  - Updated `typescript-eslint` and `@typescript-eslint/*` packages to 8.57.0
  - Updated `eslint-plugin-regexp` to 3.1.0
  - Updated `eslint-plugin-storybook` to 10.2.17
  - Updated `eslint-plugin-turbo` to 2.8.15
  - Updated `eslint-flat-config-utils` to 3.0.2
  - Regenerated `types.gen.d.ts`

- Updated dependencies [2ea465f]
  - @2digits/eslint-plugin@4.0.5

## 5.1.20

### Patch Changes

- 7355a63: Update ESLint core and plugins
  - Updated `eslint` to 10.0.3
  - Updated `@eslint/compat` to 2.0.3
  - Updated `@stylistic/eslint-plugin` to 5.10.0 with `"off"` support in list-style overrides and `lineMode` option for padding-line-between-statements
  - Updated `eslint-plugin-sonarjs` to 4.0.1, adding new `sonar/code-eval` rule
  - Updated `eslint-plugin-storybook` to 10.2.16
  - Updated `eslint-plugin-turbo` to 2.8.14
  - Updated `graphql-config` to 5.1.6
  - Regenerated `types.gen.d.ts`

## 5.1.19

### Patch Changes

- f446e43: Update eslint-plugin-storybook and restructure dependencies
  - Updated `eslint-plugin-storybook` to 10.2.15
  - Moved `eslint-plugin-react-hooks` from devDependencies to dependencies (no longer bundled)
  - Added `eslint` as a peerDependency
  - Removed `noExternal` and `inlineOnly` bundling workarounds from tsdown config

## 5.1.18

### Patch Changes

- b8fce21: Update ESLint plugins (depend, toml, turbo, yml, zod, config-inspector)
  - Updated `eslint-plugin-depend` to 1.5.0
  - Updated `eslint-plugin-toml` to 1.3.1
  - Updated `eslint-plugin-turbo` to 2.8.13
  - Updated `eslint-plugin-yml` to 3.3.1
  - Updated `eslint-plugin-zod` to 3.4.0
  - Updated `@eslint/config-inspector` to 1.5.0 with ESLint 10 peer support
  - Regenerated `types.gen.d.ts` with minor whitespace updates

## 5.1.17

### Patch Changes

- 0eaa299: Update eslint-community and storybook ESLint plugins
  - Updated `@eslint-community/eslint-plugin-eslint-comments` to 4.7.1
  - Updated `eslint-plugin-storybook` to 10.2.14

## 5.1.16

### Patch Changes

- 5149bf0: Update ESLint plugins (zod, eslint-comments, github-action, de-morgan, turbo, globals)
  - Updated `eslint-plugin-zod` to 3.3.0 and enabled new `zod/prefer-string-schema-with-trim` rule
  - Updated `@eslint-community/eslint-plugin-eslint-comments` to 4.7.0
  - Updated `eslint-plugin-github-action` to 0.2.0 with improved rule descriptions
  - Updated `eslint-plugin-de-morgan` to 2.1.1
  - Updated `eslint-plugin-turbo` to 2.8.12
  - Updated `globals` to 17.4.0

## 5.1.15

### Patch Changes

- 706014f: Update eslint-plugin-storybook to 10.2.13

## 5.1.14

### Patch Changes

- 007a0e9: Update ESLint plugins (zod, jsonc, turbo)
  - Updated `eslint-plugin-zod` to 3.2.0 and enabled new `zod/no-string-schema-with-uuid` rule
  - Updated `eslint-plugin-jsonc` to 3.1.1
  - Updated `eslint-plugin-turbo` to 2.8.11

## 5.1.13

### Patch Changes

- d22e0ed: Update ESLint plugins (eslint, typescript-eslint, toml, jsonc, yml, jsdoc, pnpm, storybook)
  - Updated `eslint` to 10.0.2
  - Updated `typescript-eslint` suite to 8.56.1
  - Updated `eslint-plugin-toml` to 1.3.0, adding `toml/inline-table-curly-newline` and `toml/inline-table-key-value-newline` rules
  - Updated `eslint-plugin-jsonc` to 3.1.0 with `emptyObjects` option for curly-spacing rules
  - Updated `eslint-plugin-yml` to 3.3.0 with `emptyObjects` option for flow-mapping-curly-spacing
  - Updated `eslint-plugin-jsdoc` to 62.7.1
  - Updated `eslint-plugin-pnpm` to 1.6.0 with ESLint 10 peer support
  - Updated `eslint-plugin-storybook` to 10.2.12

## 5.1.12

### Patch Changes

- d643f5d: Update ESLint plugins and parsers
  - Updated `eslint` to 10.0.1
  - Updated `eslint-config-flat-gitignore` to 2.2.1
  - Updated `eslint-plugin-jsdoc` to 62.7.0
  - Updated `eslint-plugin-jsonc` to 3.0.0 — removes explicit `languageOptions.parser` from JSONC configs (now handled internally), adds `jsonc/no-irregular-whitespace` rule
  - Updated `eslint-typegen` to 2.3.1
  - Updated `jsonc-eslint-parser` to 3.1.0
  - Updated `@stylistic/eslint-plugin` to 5.9.0 — adds selector-based matching for `padding-line-between-statements`
  - Updated `@tanstack/eslint-plugin-router` to 1.161.4

## 5.1.11

### Patch Changes

- c81341c: Update ESLint plugin dependencies with breaking changes
  - Updated `eslint-plugin-sonarjs` to 4.0.0
    - Removed `sonar/code-eval` rule (dropped upstream)
  - Updated `jsonc-eslint-parser` to 3.0.0
    - Fixed parser import to use namespace import for ESM compatibility
  - Updated `@tanstack/eslint-plugin-router` to 1.161.2
  - Updated `eslint-plugin-storybook` to 10.2.10
  - Updated `eslint-plugin-turbo` to 2.8.10
  - Disabled `no-useless-assignment` rule (conflicts with existing tooling)

## 5.1.10

### Patch Changes

- a33b04c: Update ESLint and plugin dependencies
  - Updated `eslint` to `10.0.0` and `@eslint/js` to `10.0.1`
  - Updated `@typescript-eslint/*`, `eslint-plugin-jsdoc`, `eslint-plugin-storybook`, `eslint-plugin-toml`, and `eslint-plugin-yml`
  - Added new ESLint core recommended rules: `no-unassigned-vars`, `no-useless-assignment`, and `preserve-caught-error`

## 5.1.9

### Patch Changes

- 590eea0: Update ESLint plugins to latest versions

  - Added `react-naming-convention/id-name` rule for enforcing `useId` identifier names
  - Added `node/prefer-global/crypto` rule for enforcing global crypto usage
  - Added `node/prefer-global/timers` rule for enforcing global timer functions
  - Updated `@eslint-react/eslint-plugin` to 2.13.0
  - Updated `eslint-plugin-n` to 17.24.0
  - Updated `eslint-plugin-antfu` to 3.2.2
  - Updated `eslint-plugin-jsdoc` to 62.5.5
  - Updated `eslint-plugin-turbo` to 2.8.9

- 834baf1: Update ESLint plugin dependencies
  - Updated `eslint-plugin-antfu` to 3.2.1
  - Updated `eslint-plugin-sonarjs` to 3.0.7
    - Updated rule descriptions for `sonar/no-hardcoded-passwords` and `sonar/no-hardcoded-secrets`
  - Updated `eslint-plugin-turbo` to 2.8.7

## 5.1.8

### Patch Changes

- 13454b5: Update ESLint plugin dependencies
  - Updated `@eslint-react/eslint-plugin` to 2.12.4
  - Updated `@stylistic/eslint-plugin` to 5.8.0
    - Added experimental `exp-jsx-props-style` rule
  - Updated `typescript-eslint` to 8.55.0
    - `ts/no-useless-default-assignment` now accepts options
  - Updated `eslint-plugin-jsonc` to 2.21.1
  - Updated `eslint-plugin-storybook` to 10.2.8
  - Updated `eslint-plugin-turbo` to 2.8.4
  - Updated `eslint-plugin-unicorn` to 63.0.0
    - Added `unicorn/isolated-functions` rule

## 5.1.7

### Patch Changes

- 6cf78c5: Update ESLint plugin dependencies
  - Updated `@eslint-react/eslint-plugin` to 2.12.2
  - Updated `eslint-plugin-zod` to 3.1.0
    - Renamed `zod/prefer-namespace-import` rule to `zod/consistent-import`

## 5.1.6

### Patch Changes

- 1fcaa08: Update ESLint plugin dependencies
  - Updated `@eslint-react/eslint-plugin` to 2.12.1
  - Updated `eslint-flat-config-utils` to 3.0.1
  - Updated `eslint-plugin-antfu` to 3.2.0
  - Updated `eslint-plugin-jsdoc` to 62.5.4
  - Updated `eslint-plugin-toml` to 1.0.4
  - Updated `eslint-plugin-yml` to 3.1.2
  - Updated `eslint-vitest-rule-tester` to 3.1.0
  - Added patch for `@eslint/plugin-kit` to fix CJS type exports

## 5.1.5

### Patch Changes

- 0877a3c: Update ESLint plugin dependencies
  - Updated `@eslint-react/eslint-plugin` to 2.11.0
    - Added `react-rsc` plugin with `react-rsc/function-definition` rule
    - Updated description for `react-extra/no-implicit-key` rule
    - Disabled `react-extra/no-implicit-key` in markdown code blocks
  - Updated `eslint-plugin-jsdoc` to 62.5.2
  - Updated `eslint-plugin-storybook` to 10.2.7
  - Updated `eslint-plugin-turbo` to 2.8.3

## 5.1.4

### Patch Changes

- 887ec1f: Update ESLint plugin dependencies
  - Updated `@eslint-react/eslint-plugin` to 2.9.3
  - Updated `eslint-plugin-storybook` to 10.2.4
  - Updated `eslint-plugin-turbo` to 2.8.2
  - Updated `globals` to 17.3.0

## 5.1.3

### Patch Changes

- 8be246e: Update ESLint plugin dependencies

  - Updated `@eslint/compat` to 2.0.2
  - Updated `@tanstack/eslint-plugin-query` to 5.91.4
  - Updated `eslint-plugin-storybook` to 10.2.3
  - Updated `eslint-plugin-turbo` to 2.8.1

- efadf20: Update ESLint plugin dependencies

  - Updated `eslint-plugin-sonarjs` to 3.0.6
    - Added `sonar/dynamically-constructed-templates` rule
    - Added `sonar/hardcoded-secret-signatures` rule
    - Added `sonar/review-blockchain-mnemonic` rule
    - Updated rule description for `sonar/aws-opensearchservice-domain`
  - Updated `@next/eslint-plugin-next` to 16.1.6
  - Updated `eslint-plugin-storybook` to 10.2.1
  - Updated `globals` to 17.2.0

- 7fa2e59: Update ESLint plugin dependencies
  - Updated `@eslint-react/eslint-plugin` to 2.8.1 with improved rule documentation
  - Updated `eslint-plugin-jsdoc` to 62.5.0
  - Updated `eslint-plugin-turbo` to 2.8.0

## 5.1.2

### Patch Changes

- 71c96f8: Update ESLint dependencies
  - Updated `typescript-eslint` monorepo to 8.54.0
  - Updated `@next/eslint-plugin-next` to 16.1.5

## 5.1.1

### Patch Changes

- 6aec756: Suppress tsdown inlineOnly warning

  - Added `inlineOnly: false` to tsdown config to acknowledge intentional bundling of `eslint-plugin-react-hooks` and its transitive dependencies

- 6aec756: Update ESLint plugin dependencies
  - Updated `@eslint-react/eslint-plugin` to 2.7.4 with improved rule descriptions
  - Updated `@stylistic/eslint-plugin` to 5.7.1
  - Updated `@tanstack/eslint-plugin-router` to 1.155.0 with new `route-param-names` rule
  - Updated `eslint-plugin-jsdoc` to 62.4.1 with new `trailingPunctuationMultilineOnly` option
  - Updated `eslint-plugin-regexp` to 3.0.0
  - Updated `eslint-plugin-turbo` to 2.7.6
  - Updated `globals` to 17.1.0

## 5.1.0

### Minor Changes

- 26bf5ef: Add TOML linting support
  - Added `eslint-plugin-toml` with standard rules plus custom indent/spacing config
  - Created `toml()` config and `GLOB_TOML` pattern for `**/*.toml` files
  - Added TOML test fixtures for all config scenarios
  - Fixed `zod-x` → `zod` in PluginNameMap

### Patch Changes

- 7b6ba6d: Add Next.js proxy config and update ESLint plugin dependencies

  - Added `2digits:next/proxy` config that disables `unicorn/prefer-string-raw` for `middleware.ts` and `proxy.ts` files
  - Updated `eslint-flat-config-utils` to 3.0.0
  - Updated `eslint-plugin-storybook` to 10.2.0

- 74fbec6: Enable tsgo for declaration file generation

  - Updated tsdown configs to use `dts: { tsgo: true }` for faster .d.ts generation

- Updated dependencies [74fbec6]
  - @2digits/constants@1.1.16
  - @2digits/eslint-plugin@4.0.4

## 5.0.11

### Patch Changes

- 91ee064: Update eslint-plugin-jsdoc to 62.3.0
  - Added `objectTypeBracketSpacing` option in jsdoc type formatting rules

## 5.0.10

### Patch Changes

- ba8d11a: Ignore `opensrc/` directories from linting
  - Added `**/opensrc/` to global ignores pattern

## 5.0.9

### Patch Changes

- 730b63f: Update ESLint plugin dependencies

  - Updated `@next/eslint-plugin-next` to 16.1.4
  - Updated `@typescript-eslint/*` packages to 8.53.1
  - Updated `eslint-plugin-jsdoc` to 62.2.0
  - Updated `eslint-plugin-pnpm` to 1.5.0
  - Updated `eslint-plugin-yml` to 3.0.0

- Updated dependencies [730b63f]
  - @2digits/eslint-plugin@4.0.3

## 5.0.8

### Patch Changes

- 4fb94d8: Migrate type checking from tsc to tsgo

  - Replaced `tsc --noEmit` with `tsgo --noEmit` in all package `types` scripts
  - Added `@typescript/native-preview` to devDependencies for tsgo binary

- Updated dependencies [4fb94d8]
  - @2digits/constants@1.1.15
  - @2digits/eslint-plugin@4.0.2

## 5.0.7

### Patch Changes

- 8e17255: Update ESLint plugin dependencies and fix yaml-eslint-parser v2.0.0 breaking change
  - Updated `eslint-plugin-yml` to 2.0.0
  - Updated `yaml-eslint-parser` to 2.0.0
  - Fixed import for `yaml-eslint-parser` to use namespace import (breaking change in v2.0.0)
  - Updated `@eslint-react/eslint-plugin` to 2.7.2
  - Updated `@next/eslint-plugin-next` to 16.1.3
  - Updated `@tanstack/eslint-plugin-query` to 5.91.3
  - Updated `eslint-plugin-jsdoc` to 62.1.0
  - Updated `eslint-plugin-turbo` to 2.7.5

## 5.0.6

### Patch Changes

- af910c8: Update ESLint plugin dependencies
  - Updated `@eslint-react/eslint-plugin` to 2.7.0
  - Updated `@next/eslint-plugin-next` to 16.1.2
  - Updated `eslint-plugin-zod` to 3.0.2

## 5.0.5

### Patch Changes

- 1e1f247: Switch from `eslint-plugin-zod-x` to `eslint-plugin-zod` 3.0.0
  - Migrated to renamed package `eslint-plugin-zod` (previously `eslint-plugin-zod-x`)
  - Added `zod/prefer-enum-over-literal-union` rule
  - Updated `@eslint-react/eslint-plugin` to 2.6.4

## 5.0.4

### Patch Changes

- 391e92e: Update @eslint-react/eslint-plugin to 2.6.0
  - Added `react-extra/no-unnecessary-use-ref` rule to detect unnecessary `useRef` usage
  - Updated `@eslint-community/eslint-plugin-eslint-comments` to 4.6.0
  - Updated `eslint-plugin-n` to 17.23.2

## 5.0.3

### Patch Changes

- 207ef36: Update ESLint plugin dependencies
  - Updated `typescript-eslint` packages to 8.53.0
    - Added new `ts/strict-void-return` rule
    - Added `enableAutofixRemoval` option to `ts/no-unused-vars`
  - Updated `@eslint-react/eslint-plugin` to 2.5.7
    - Updated `react-extra/no-unnecessary-key` rule description
  - Updated `eslint-plugin-turbo` to 2.7.4
  - Updated `eslint-plugin-zod-x` to 2.0.1

## 5.0.2

### Patch Changes

- dda9f9a: Update @eslint-react/eslint-plugin to 2.5.5
  - Removed `react-extra/no-implicit-key` rule (dropped upstream)
  - Updated generated types with minor doc improvements

## 5.0.1

### Patch Changes

- a97ee7c: Updated tsdown and remove redundant main/module fields

  - Updated tsdown to 0.19.0
  - Removed `main` and `module` fields that duplicate the `exports` configuration
  - These fields are unnecessary for ESM-only packages with proper `exports` definitions

- a97ee7c: Update ESLint plugin dependencies

  - Updated `@eslint-react/eslint-plugin` to 2.5.4
    - Removed `react-extra/no-duplicate-key` rule (no longer exists in plugin)
  - Updated `@eslint/compat` to 2.0.1
  - Updated `@stylistic/eslint-plugin` to 5.7.0
    - Deprecated `stylistic/jsx-sort-props` rule
  - Updated `eslint-plugin-antfu` to 3.1.3
  - Updated `eslint-plugin-jsdoc` to 62.0.0

- Updated dependencies [a97ee7c]
  - @2digits/constants@1.1.14
  - @2digits/eslint-plugin@4.0.1

## 5.0.0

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

- Updated dependencies [5aa0814]
- Updated dependencies [3278efb]
  - @2digits/eslint-plugin@4.0.0

## 4.15.4

### Patch Changes

- 5d736fe: Update dependencies

  - Updated `ts-api-utils` to 2.4.0
  - Updated `zod` to 4.3.5

- 92a4d08: Add type-aware `@2digits/no-null` rule to replace `unicorn/no-null`

  - Added `no-null` rule that allows `null` when external TypeScript types require it (types with `null` but not `undefined`)
  - Enhanced auto-fixes: `let x = null` → `let x`, `return null` → `return`, loose equality auto-fixes `== null` → `== undefined`
  - Provides suggestions (not auto-fix) for strict equality (`===`/`!==`) comparisons
  - Allows common patterns: `Object.create(null)`, `useRef(null)`, `insertBefore(x, null)`
  - Disabled `unicorn/no-null` in favor of the new type-aware rule

- Updated dependencies [5d736fe]
- Updated dependencies [92a4d08]
  - @2digits/eslint-plugin@3.6.0

## 4.15.3

### Patch Changes

- bf25506: Update `tsdown` to 0.18.4
- 2a0bc02: Update `@eslint-react` plugin with improved rule descriptions

  - Added new `react-naming-convention/ref-name` rule enforcing `Ref` suffix on useRef variables
  - Updated rule descriptions to use clearer language (single quotes, consistent phrasing)
  - Reduced globals count from 1239 to 1234

- Updated dependencies [bf25506]
  - @2digits/constants@1.1.13
  - @2digits/eslint-plugin@3.5.2

## 4.15.2

### Patch Changes

- 9c1b08e: Update dependencies

  - Updated `typescript-eslint` to 8.51.0
  - Updated `@typescript-eslint/parser`, `@typescript-eslint/scope-manager`, `@typescript-eslint/utils` to 8.51.0
  - Updated `eslint-plugin-storybook` to 10.1.11
  - Updated `@effect/language-service` to 0.63.2
  - Updated `renovate` to 42.66.12

- 9c1b08e: Bundle `eslint-plugin-react-hooks`, `zod-validation-error`, and `zod` to fix ESM resolution issues

  - Bundled `eslint-plugin-react-hooks`, `zod-validation-error`, and `zod` to fix ESM resolution issues
  - Moved `eslint-plugin-react-hooks` from dependencies to devDependencies

- Updated dependencies [9c1b08e]
  - @2digits/eslint-plugin@3.5.1

## 4.15.1

### Patch Changes

- 83fc578: Add factory tests and expand fixture tests for multiple presets
  - Added factory snapshot tests for `default`, `minimal`, `full`, `react-only`, and `next-stack` presets
  - Expanded fixtures tests to cover multiple preset configurations
  - Added CSS and YAML input fixtures for broader test coverage
  - Exported `enabled()` and `extractConfig()` helper functions from factory
  - Refactored `serializeConfigs()` in tests to reduce cognitive complexity

## 4.15.0

### Minor Changes

- ebd662d: Add `prefer-inline-array-callbacks` rule
  - Added new ESLint rule that disallows passing function references to array methods (map, filter, reduce, etc.)
  - Rule auto-fixes by wrapping callbacks: `arr.map(fn)` → `arr.map((element) => fn(element))`
  - Prevents bugs from extra arguments (index, array) being passed unexpectedly
  - Allows `Boolean`, `String`, `Number` etc. as callbacks where safe
  - Disabled `unicorn/no-array-callback-reference` in favor of new rule with better auto-fix support
  - Removed lint-disable comments from CLI services

### Patch Changes

- Updated dependencies [ebd662d]
- Updated dependencies [ebd662d]
  - @2digits/eslint-plugin@3.5.0

## 4.14.5

### Patch Changes

- 43faead: Fix outdated baseline-browser-mapping warning

  - Added `baseline-browser-mapping@2.9.11` override to silence "data is over two months old" warning during linting

- Updated dependencies [bd8396a]
- Updated dependencies [bd8396a]
  - @2digits/eslint-plugin@3.4.0

## 4.14.4

### Patch Changes

- a5113c5: Fix TypeScript linting in markdown code blocks

  - Add `markdownDisables()` config that properly disables type-checked rules for markdown code blocks
  - Set `project: false` and `projectService: false` to prevent TypeScript project resolution errors
  - Move markdown-specific disables from individual TypeScript configs to dedicated markdown disables config
  - Add test fixtures for TypeScript code in markdown

- dd8dcc3: Added proper testing if embedded js is linted
- a5113c5: Add `if-curly` rule to enforce curly braces around if statement bodies

  - Added new `@2digits/if-curly` rule that requires curly braces on all if/else bodies
  - Rule is auto-fixable and handles nested if statements and else-if chains
  - Added to recommended config
  - Removed `antfu/if-newline` from eslint-config (replaced by `if-curly`)

- Updated dependencies [7e81b3c]
- Updated dependencies [a5113c5]
  - @2digits/eslint-plugin@3.3.0

## 4.14.3

### Patch Changes

- a4f430e: Updated dependencies
- 4b10b01: Updated dependencies

## 4.14.2

### Patch Changes

- 5bb81a2: Updated dependencies
- 806698a: Updated dependencies
- Updated dependencies [806698a]
  - @2digits/eslint-plugin@3.2.14

## 4.14.1

### Patch Changes

- 65b489b: Updated dependencies

## 4.14.0

### Minor Changes

- d8b4a50: Updated eslint-plugin-n settings to use node version synced from project

### Patch Changes

- 5a36102: Updated dependencies
- Updated dependencies [5a36102]
  - @2digits/eslint-plugin@3.2.13

## 4.13.15

### Patch Changes

- e42299e: Bumped packages to force release
- Updated dependencies [e42299e]
  - @2digits/constants@1.1.12
  - @2digits/eslint-plugin@3.2.12

## 4.13.14

### Patch Changes

- be22273: Updated dependencies
- Updated dependencies [be22273]
  - @2digits/eslint-plugin@3.2.11

## 4.13.13

### Patch Changes

- 7df2a2b: Updated dependencies
- Updated dependencies [7df2a2b]
  - @2digits/eslint-plugin@3.2.10

## 4.13.12

### Patch Changes

- 9e62e01: Removed zod/consistent-import-source rule
- 21458cc: Updated dependencies
- Updated dependencies [21458cc]
  - @2digits/eslint-plugin@3.2.9

## 4.13.11

### Patch Changes

- 3c188c2: Updated eslint zod to enforce consistent zod imports
- e542a19: Updated dependencies
- af27d74: Updated eslint config to enforce pnpm-workspace.yaml for settings

## 4.13.10

### Patch Changes

- 6151000: Updated dependencies
- 1afed76: Updated dependencies
- Updated dependencies [1afed76]
  - @2digits/eslint-plugin@3.2.8

## 4.13.9

### Patch Changes

- f3fe438: Updated package.json repository.url to have the correct git+https url
- 2bcbdd0: Updated tsdown
- b667174: Updated dependencies
- 92d4bcd: Enabled attw and publint during build
- Updated dependencies [f3fe438]
- Updated dependencies [2bcbdd0]
- Updated dependencies [92d4bcd]
  - @2digits/eslint-plugin@3.2.7
  - @2digits/constants@1.1.11

## 4.13.8

### Patch Changes

- 5a4ff7d: Updated dependencies

## 4.13.7

### Patch Changes

- 7679d2b: Updated dependencies
- Updated dependencies [7679d2b]
  - @2digits/eslint-plugin@3.2.6

## 4.13.6

### Patch Changes

- 6bd32e6: Updated dependencies

## 4.13.5

### Patch Changes

- d5ad954: Updated dependencies

## 4.13.4

### Patch Changes

- 2256882: Updated dependencies
- Updated dependencies [2256882]
  - @2digits/eslint-plugin@3.2.5

## 4.13.3

### Patch Changes

- 82af422: Updated dependencies

## 4.13.2

### Patch Changes

- f8b3b31: Updated dependencies

## 4.13.1

### Patch Changes

- 9eef6d8: Updated dependencies
- 5e2b2be: Updated dependencies
- Updated dependencies [5e2b2be]
  - @2digits/eslint-plugin@3.2.4

## 4.13.0

### Minor Changes

- 0db6d35: Added new Zod validation rules:
  - zod/require-brand-type-parameter: Enforces brand type parameters
  - zod/schema-error-property-style: Standardizes error message format with literal and template literal support

### Patch Changes

- 2dec480: Updated dependencies

## 4.12.8

### Patch Changes

- 9a39932: Updated dependencies

## 4.12.7

### Patch Changes

- a839f24: Updated dependencies
- Updated dependencies [a839f24]
  - @2digits/eslint-plugin@3.2.3

## 4.12.6

### Patch Changes

- 1df59a3: Updated dependencies

## 4.12.5

### Patch Changes

- b726d7a: Updated dependencies

## 4.12.4

### Patch Changes

- 4c462e8: Updated dependencies
- a63eaeb: Removed fixupPluginRules from @eslint/compat for storybook plugin
- e5ec692: Fixed automatic storybook installation check for storybook linting rules

## 4.12.3

### Patch Changes

- 8950411: Updated dependencies
- db900bc: Updated dependencies
- Updated dependencies [8950411]
- Updated dependencies [db900bc]
  - @2digits/eslint-plugin@3.2.2

## 4.12.2

### Patch Changes

- 1881a7c: Enabled zod/no-number-schema-with-int rule
- 60f2878: Updated dependencies

## 4.12.1

### Patch Changes

- 75a4e83: Updated dependencies
- 4e87928: Removed stubbed eslint-plugin-next types
- fbf63f5: Updated zod/no-optional-and-default-together to prefer using .default when .optional and .default are both present
- Updated dependencies [75a4e83]
  - @2digits/eslint-plugin@3.2.1

## 4.12.0

### Minor Changes

- 0b01013: Updated dependencies

### Patch Changes

- Updated dependencies [0b01013]
  - @2digits/eslint-plugin@3.2.0

## 4.11.3

### Patch Changes

- 06373ea: Updated dependencies
- Updated dependencies [06373ea]
  - @2digits/eslint-plugin@3.1.28

## 4.11.2

### Patch Changes

- 78ecbb3: Sync pnpm workspace catalog: update cataloged dependencies (`@tanstack/eslint-plugin-query`, `eslint-plugin-storybook`) to their bumped catalog versions.

## 4.11.1

### Patch Changes

- 74ce116: Updated dependencies

## 4.11.0

### Minor Changes

- 5927e83: Added eslint-plugin-zod-x for linting schemas

### Patch Changes

- 750bb2b: Updated dependencies
- Updated dependencies [750bb2b]
  - @2digits/eslint-plugin@3.1.27

## 4.10.3

### Patch Changes

- cd8a68d: Updated dependencies

## 4.10.2

### Patch Changes

- 786f0f4: Updated dependencies
  - @2digits/constants@1.1.10
  - @2digits/eslint-plugin@3.1.26

## 4.10.1

### Patch Changes

- b8d3716: Updated dependencies
- Updated dependencies [b8d3716]
  - @2digits/eslint-plugin@3.1.26

## 4.10.0

### Minor Changes

- 2df758a: Renamed tanstack rules to tanstack-query
- a846a66: Renamed options.tanstack to options.tanstackQuery
- e140669: Added @tanstack/eslint-plugin-router when detecting tanstack router

### Patch Changes

- 4acf53b: Enforce better plugin naming type-safety

## 4.9.1

### Patch Changes

- 7ba67b4: Updated dependencies
- Updated dependencies [7ba67b4]
  - @2digits/eslint-plugin@3.1.25

## 4.9.0

### Minor Changes

- 14df9f0: Added eslint-plugin-depend
- 6323b10: Replaced find-up for faster alternatives

### Patch Changes

- 361364f: Updated dependencies

## 4.8.11

### Patch Changes

- 19e99a8: Updated dependencies
- 8bfcdc6: Fixed pnpm root package.json linting and check pnpm-workspace for valid packages
- 2a9fbab: Deduplicated dependencies
- Updated dependencies [19e99a8]
- Updated dependencies [2a9fbab]
  - @2digits/constants@1.1.10
  - @2digits/eslint-plugin@3.1.24

## 4.8.10

### Patch Changes

- bd13468: Updated dependencies

## 4.8.9

### Patch Changes

- 1a8b7d1: Updated dependencies
- Updated dependencies [1a8b7d1]
- Updated dependencies [63b9124]
  - @2digits/eslint-plugin@3.1.23

## 4.8.8

### Patch Changes

- 533a04f: Updated dependencies
- 1ef7e50: Updated dependencies
- Updated dependencies [533a04f]
  - @2digits/eslint-plugin@3.1.22

## 4.8.7

### Patch Changes

- 79eb56d: Updated dependencies
- 1aa6127: Updated dependencies
- Updated dependencies [1aa6127]
  - @2digits/eslint-plugin@3.1.21

## 4.8.6

### Patch Changes

- f6f3ecf: Updated dependencies
- Updated dependencies [f6f3ecf]
  - @2digits/eslint-plugin@3.1.20

## 4.8.5

### Patch Changes

- 69689ad: Updated dependencies
- ca321d4: Fixed tsdown builds by using the new --config-loader option
- Updated dependencies [ca321d4]
  - @2digits/eslint-plugin@3.1.19
  - @2digits/constants@1.1.9

## 4.8.4

### Patch Changes

- 136e668: Patched tsdown
- 681265d: Updated dependencies
- Updated dependencies [136e668]
- Updated dependencies [681265d]
  - @2digits/constants@1.1.8
  - @2digits/eslint-plugin@3.1.18

## 4.8.3

### Patch Changes

- b5c1eaf: Updated dependencies
- Updated dependencies [b5c1eaf]
  - @2digits/eslint-plugin@3.1.17

## 4.8.2

### Patch Changes

- c973e65: Updated dependencies
- Updated dependencies [c973e65]
  - @2digits/eslint-plugin@3.1.16

## 4.8.1

### Patch Changes

- 8327800: Updated dependencies

## 4.8.0

### Minor Changes

- 359b35c: CSS parser now supports Tailwind v4 and auto-detects Tailwind major version.

  - Default: Detect installed `tailwindcss` version and select `tailwind4` (v4+) or `tailwind3` (v3). Falls back to v3 if not found.
  - Fix: Resolves CSS parsing errors (e.g., CSSTree "parse.prelude" / invalid regex flags) when linting Tailwind v4 files like `@import 'tailwindcss';`.
  - New options: Override detection via `css` options passed to the factory:
    - `css: { tailwindMajor: 4 }` or `css: { tailwindMajor: 3 }` to force a version.
    - `css: { customSyntax }` to provide a custom CSS syntax parser.

  Notes

  - The previous config always used `tailwind3` grammar. This change makes v4 projects parse correctly without manual config.

### Patch Changes

- 6851bd0: Updated dependencies

## 4.7.6

### Patch Changes

- 4050acf: Patched tsdown
- 487df06: Updated packages
- Updated dependencies [4050acf]
- Updated dependencies [487df06]
  - @2digits/eslint-plugin@3.1.15
  - @2digits/constants@1.1.7

## 4.7.5

### Patch Changes

- 0dfe8fc: Pinned rolldown-plugin-dts version to fix issues
- a72cdd1: Updated dependencies
- Updated dependencies [0dfe8fc]
- Updated dependencies [a72cdd1]
  - @2digits/eslint-plugin@3.1.14
  - @2digits/constants@1.1.6

## 4.7.4

### Patch Changes

- 73511c9: Updated dependencies
- Updated dependencies [73511c9]
  - @2digits/eslint-plugin@3.1.13
  - @2digits/constants@1.1.5

## 4.7.3

### Patch Changes

- 86d36fc: Updated dependencies
- Updated dependencies [86d36fc]
  - @2digits/eslint-plugin@3.1.12
  - @2digits/constants@1.1.4

## 4.7.2

### Patch Changes

- 7ad7eb2: Updated dependencies
- 02250bc: Added tailwind-csstree for better tailwind parsing
- Updated dependencies [7ad7eb2]
  - @2digits/eslint-plugin@3.1.11

## 4.7.1

### Patch Changes

- 8bacc71: Updated dependencies
- Updated dependencies [8bacc71]
  - @2digits/eslint-plugin@3.1.10

## 4.7.0

### Minor Changes

- 709039c: Added new github actions linting rules

### Patch Changes

- 5188775: Updated dependencies

## 4.6.12

### Patch Changes

- 632cd21: Updated dependencies
- Updated dependencies [632cd21]
  - @2digits/eslint-plugin@3.1.9

## 4.6.11

### Patch Changes

- dbc588d: Updated dependencies
- Updated dependencies [dbc588d]
  - @2digits/eslint-plugin@3.1.8

## 4.6.10

### Patch Changes

- b4af45e: Updated dependencies
- Updated dependencies [b4af45e]
  - @2digits/eslint-plugin@3.1.7

## 4.6.9

### Patch Changes

- a89a540: Updated dependencies
- Updated dependencies [a89a540]
  - @2digits/eslint-plugin@3.1.6
  - @2digits/constants@1.1.3

## 4.6.8

### Patch Changes

- 443d854: Updated dependencies

## 4.6.7

### Patch Changes

- 3d6249f: Updated dependencies
- Updated dependencies [3d6249f]
  - @2digits/eslint-plugin@3.1.5

## 4.6.6

### Patch Changes

- 28d45fd: Removed the sorting of pnpm-workspace.yaml since pnpm sorts it automatically when setting catalogMode to strict
- 9c9967e: Removed explicit install of @types/node, since it's already in the monorepo root
- f88036c: Changed pnpm settings thoughout monorepo
- Updated dependencies [f88036c]
  - @2digits/eslint-plugin@3.1.4
  - @2digits/constants@1.1.2

## 4.6.5

### Patch Changes

- cc20cef: Updated dependencies

## 4.6.4

### Patch Changes

- c098153: Updated dependencies
- Updated dependencies [c098153]
  - @2digits/eslint-plugin@3.1.3

## 4.6.3

### Patch Changes

- 070ba93: Updated dependencies

## 4.6.2

### Patch Changes

- 34e2fce: Updated dependencies
- Updated dependencies [34e2fce]
  - @2digits/constants@1.1.1
  - @2digits/eslint-plugin@3.1.2

## 4.6.1

### Patch Changes

- b2a282c: Updated dependencies
- Updated dependencies [b2a282c]
  - @2digits/eslint-plugin@3.1.1

## 4.6.0

### Minor Changes

- c1a347c: Updated from unbuild to tsdown

### Patch Changes

- d68354b: Updated dependencies
- Updated dependencies [d68354b]
- Updated dependencies [c1a347c]
  - @2digits/eslint-plugin@3.1.0
  - @2digits/constants@1.1.0

## 4.5.3

### Patch Changes

- 79bf7c8: Updated dependencies
- Updated dependencies [79bf7c8]
  - @2digits/eslint-plugin@3.0.10

## 4.5.2

### Patch Changes

- 0abbe0b: Updated dependencies
- Updated dependencies [0abbe0b]
  - @2digits/eslint-plugin@3.0.9

## 4.5.1

### Patch Changes

- e8b8289: Updated dependencies
- Updated dependencies [e8b8289]
  - @2digits/eslint-plugin@3.0.8

## 4.5.0

### Minor Changes

- 17e02f9: Updated ts/array-type to the `generic` option

### Patch Changes

- 152c522: Updated code to match linting rules
- Updated dependencies [152c522]
  - @2digits/eslint-plugin@3.0.7

## 4.4.13

### Patch Changes

- 75642dc: Updated dependencies

## 4.4.12

### Patch Changes

- 32ceba1: Updated dependencies

## 4.4.11

### Patch Changes

- 3c7f153: Updated dependencies
- Updated dependencies [3c7f153]
  - @2digits/eslint-plugin@3.0.6

## 4.4.10

### Patch Changes

- 80f8354: Updated dependencies
- Updated dependencies [80f8354]
  - @2digits/eslint-plugin@3.0.5

## 4.4.9

### Patch Changes

- d7d66c9: Updated dependencies
- Updated dependencies [d7d66c9]
  - @2digits/eslint-plugin@3.0.4

## 4.4.8

### Patch Changes

- 48813ac: Updated dependencies

## 4.4.7

### Patch Changes

- 9b66a41: Updated dependencies

## 4.4.6

### Patch Changes

- c59b963: Updated dependencies
- Updated dependencies [c59b963]
  - @2digits/eslint-plugin@3.0.3

## 4.4.5

### Patch Changes

- 4342b29: Updated dependencies

## 4.4.4

### Patch Changes

- ea12e97: Updated dependencies
- Updated dependencies [ea12e97]
  - @2digits/eslint-plugin@3.0.2

## 4.4.3

### Patch Changes

- 090ed3a: Updated dependencies

## 4.4.2

### Patch Changes

- 5c10362: Updated dependencies
- Updated dependencies [5c10362]
  - @2digits/eslint-plugin@3.0.1

## 4.4.1

### Patch Changes

- 3b4f480: Changed to ESM export only
- 940e238: Updated dependencies
- Updated dependencies [18c91b9]
- Updated dependencies [3b4f480]
- Updated dependencies [5782eb5]
- Updated dependencies [ed10498]
  - @2digits/eslint-plugin@3.0.0
  - @2digits/constants@1.0.0

## 4.4.0

### Minor Changes

- 34f018f: Changed bundler from tsup to unbuild

### Patch Changes

- 942a661: Updated dependencies
- e199c01: Deferred loading optional plugins
- c155dc7: Removed unused stub typings
- 3abdd8c: Removed unused exports from index.ts
- 791274f: Loaded required plugins on start
- 2760c26: Removed re-exporting plugins from plugins.ts
- Updated dependencies [942a661]
  - @2digits/eslint-plugin@2.3.49

## 4.3.7

### Patch Changes

- 1492082: Updated dependencies
- 29707a0: Updated dependencies
- Updated dependencies [29707a0]
  - @2digits/constants@0.3.8
  - @2digits/eslint-plugin@2.3.48

## 4.3.6

### Patch Changes

- 116b122: Updated dependencies
- Updated dependencies [116b122]
  - @2digits/eslint-plugin@2.3.47

## 4.3.5

### Patch Changes

- 100220d: Updated dependencies
- Updated dependencies [100220d]
  - @2digits/eslint-plugin@2.3.46

## 4.3.4

### Patch Changes

- 780707a: Updated dependencies

## 4.3.3

### Patch Changes

- 27b7ab9: Included new "storybook/meta-satisfies-type" rule for storybook
- 7f250e9: Updated dependencies

## 4.3.2

### Patch Changes

- fff8054: Updated config to allow useless fragments for text content
- ae1cb1b: Updated dependencies
- Updated dependencies [ae1cb1b]
  - @2digits/eslint-plugin@2.3.45

## 4.3.1

### Patch Changes

- e60793a: Updated dependencies
- b8843b4: Added fixtures to test config

## 4.3.0

### Minor Changes

- cad11e8: Fixed typescript rules linting unintended markdown snippets

### Patch Changes

- 0e11aac: Fixed markdown linting rules
- ba9ca50: Updated dependencies
- e6bc3c5: Fixed yaml linting rules not applying to yml files
- Updated dependencies [ba9ca50]
  - @2digits/eslint-plugin@2.3.44

## 4.2.0

### Minor Changes

- 305656d: Added markdown linting

### Patch Changes

- 69980ff: Updated dependencies
- Updated dependencies [69980ff]
  - @2digits/eslint-plugin@2.3.43

## 4.1.1

### Patch Changes

- 64f56fe: Updated dependencies

## 4.1.0

### Minor Changes

- 1d9473b: Added eslint-plugin-pnpm for linting pnpm monorepos
- bc009b4: Added eslint-plugin-yml for yaml linting

## 4.0.2

### Patch Changes

- 6a33a2a: Updated @eslint/css and removed old workarounds
- 6d44759: Updated dependencies

## 4.0.1

### Patch Changes

- bf66f8d: Updated dependencies
- 22e2060: Updated dependencies

## 4.0.0

### Major Changes

- 0adea6b: Removed eslint-plugin-react
- 0adea6b: Introduced @stylistic/eslint-plugin for jsx related linting

### Minor Changes

- fce1f06: Added `stylistic/padding-line-between-statements` rules

### Patch Changes

- 0cd3269: Updated deps
- Updated dependencies [fce1f06]
- Updated dependencies [0cd3269]
  - @2digits/eslint-plugin@2.3.42

## 3.0.7

### Patch Changes

- 772c37c: Updated dependencies
- Updated dependencies [772c37c]
  - @2digits/eslint-plugin@2.3.41

## 3.0.6

### Patch Changes

- 557a83b: Updated dependencies
- Updated dependencies [557a83b]
  - @2digits/eslint-plugin@2.3.40

## 3.0.5

### Patch Changes

- 69700ca: Updated deps
- d168a1d: Updated react eslint plugin configs to use flat versions
- Updated dependencies [69700ca]
  - @2digits/eslint-plugin@2.3.39

## 3.0.4

### Patch Changes

- 77764ca: Updated typescript
- a77ddff: Updated @eslint/config-inspector
- d034606: Removed unused code
- d2ad4e6: Updated @types/node
- 8b36ffc: Updated eslint-plugin-react-hooks
- 792e0fe: Updated local-pkg
- 97c8dc5: Updated @next/eslint-plugin-next
- 18c1428: Updated @eslint-react/eslint-plugin
- 544de13: Updated eslint-plugin-de-morgan
- d1d2702: Updated eslint-plugin-n
- Updated dependencies [77764ca]
  - @2digits/eslint-plugin@2.3.38
  - @2digits/constants@0.3.7

## 3.0.3

### Patch Changes

- 8b327f6: Updated eslint-plugin-turbo
- 8405435: Updated typescript-eslint
- 0a2575e: Updated eslint-config-prettier
- efa45d7: Updated @eslint-react/eslint-plugin
- 73d2dbf: Updated tsup
- 7d721fd: Updated turborepo
- Updated dependencies [8405435]
- Updated dependencies [ec02094]
- Updated dependencies [73d2dbf]
  - @2digits/eslint-plugin@2.3.37
  - @2digits/constants@0.3.6

## 3.0.2

### Patch Changes

- 325b0ae: Updated globals
- bf2539a: Updated eslint monorepo
- fe4b180: Updated @eslint-react/eslint-plugin
- 1397df8: Removed unused @types/eslint\_\_js
- Updated dependencies [bf2539a]
  - @2digits/eslint-plugin@2.3.36

## 3.0.1

### Patch Changes

- b2c7ac7: Fixed @eslint/css installing fake deps
- Updated dependencies [148f68f]
  - @2digits/eslint-plugin@2.3.35

## 3.0.0

### Major Changes

- f0114ec: Added @eslint/css for css linting

### Patch Changes

- 1bc319a: Updated eslint-typegen
- 04bbec0: Updated eslint-config-flat-gitignore
- 5623a27: Updated eslint-plugin-de-morgan
- Updated dependencies [c26b3b0]
  - @2digits/eslint-plugin@2.3.34

## 2.15.2

### Patch Changes

- d211c9d: Updated eslint-plugin-storybook
- e7891a6: Updated typescript-eslint
- 32255d7: Updated eslint-plugin-unicorn
- 696db11: Updated eslint-plugin-antfu
- Updated dependencies [e7891a6]
  - @2digits/eslint-plugin@2.3.33

## 2.15.1

### Patch Changes

- 2022af5: Updated eslint-plugin-de-morgan
- 0f0d669: Updated eslint-plugin-sonarjs

## 2.15.0

### Minor Changes

- f5c6de6: Added eslint-plugin-de-morgan for boolean logic

### Patch Changes

- e3abc4c: Updated turborepo
- a73ce95: Updated globals

## 2.14.10

### Patch Changes

- e0c2587: Updated typescript-eslint
- ca03080: Updated @next/eslint-plugin-next
- d4d4f07: Updated @tanstack/eslint-plugin-query
- d6fa644: Updated eslint
- 74fcf97: Updated turbo
- Updated dependencies [e0c2587]
- Updated dependencies [d6fa644]
  - @2digits/eslint-plugin@2.3.32

## 2.14.9

### Patch Changes

- bd92458: Updated @eslint-react/eslint-plugin
- 735076a: Updated eslint
- Updated dependencies [735076a]
  - @2digits/eslint-plugin@2.3.31

## 2.14.8

### Patch Changes

- a1e5a7c: Updated typescript-eslint
- 09a2cb7: Updated eslint-flat-config-utils
- b28ee76: Updated @eslint-react/eslint-plugin
- Updated dependencies [a1e5a7c]
- Updated dependencies [4491baf]
  - @2digits/eslint-plugin@2.3.30

## 2.14.7

### Patch Changes

- 0763a36: Updated eslint-config-flat-gitignore
- a456260: Updated @tanstack/eslint-plugin-query
- bb621dd: Updated @eslint/compat
- f265e61: Updated react linting rules
- 60fb81e: Updated turborepo
- f03154d: Updated @eslint-react/eslint-plugin

## 2.14.6

### Patch Changes

- 3cf4004: Updated @tanstack/eslint-plugin-query
- 62cf0b1: Updated @eslint-react/eslint-plugin
- ed326f3: Updated typescript-eslint
- Updated dependencies [ed326f3]
  - @2digits/eslint-plugin@2.3.29

## 2.14.5

### Patch Changes

- f2bf009: Updated eslint-flat-config-utils and eslint-plugin-antfu to ESM only versions
- 76f52a3: Updated eslint-plugin-jsdoc
- efd2bc5: Updated eslint-plugin-jsonc
- 459c98a: Updated eslint
- d685e8d: Updated eslint-plugin-turbo

## 2.14.4

### Patch Changes

- d51a1f6: Updated @eslint-react/eslint-plugin
- f05e2a8: Updated eslint-flat-config-utils
- 9419262: Updated @next/eslint-plugin-next

## 2.14.3

### Patch Changes

- Updated dependencies [a46225b]
  - @2digits/eslint-plugin@2.3.28

## 2.14.2

### Patch Changes

- 35bb801: Updated typescript-eslint
- acc5130: Updated @eslint-react/eslint-plugin
- Updated dependencies [35bb801]
  - @2digits/eslint-plugin@2.3.27

## 2.14.1

### Patch Changes

- 324dc68: Updated eslint-plugin-tailwindcss
- f9bd30b: Updated @next/eslint-plugin-next
- 21c0f9c: Updated @tanstack/eslint-plugin-query
- 7ef4056: Updated eslint-plugin-jsdoc
- Updated dependencies [1832190]
  - @2digits/eslint-plugin@2.3.26

## 2.14.0

### Minor Changes

- 323e33c: Updated eslint-plugin-sonarjs to version 3.0
- 524fc62: Updated eslint-plugin-sonarjs to 2.0.4

### Patch Changes

- b46e33a: Updated eslint-plugin-sonarjs
- Updated dependencies [94828c6]
  - @2digits/eslint-plugin@2.3.25

## 2.13.3

### Patch Changes

- d394a9b: Updated typescript-eslint
- 5b735f5: Updated eslint-plugin-react and eslint-plugin-react-compiler
- e26393f: Updated eslint-config-prettier
- Updated dependencies [d394a9b]
  - @2digits/eslint-plugin@2.3.24

## 2.13.2

### Patch Changes

- 1877868: Updated eslint
- Updated dependencies [1877868]
  - @2digits/eslint-plugin@2.3.23

## 2.13.1

### Patch Changes

- 35fe541: Updated eslint-flat-config-utils
- 1b9252d: Updated typescript
- d331989: Updated @next/eslint-plugin-next
- 5badc78: Updated local-pkg
- 9b0180f: Updated eslint-typegen
- 138e4c4: Updated @eslint-react/eslint-plugin
- f56ebf5: Updated eslint-plugin-flat-gitignore
- fa080b6: Updated @eslint/config-inspector
- Updated dependencies [e72363d]
- Updated dependencies [1b9252d]
  - @2digits/eslint-plugin@2.3.22
  - @2digits/constants@0.3.5

## 2.13.0

### Minor Changes

- e6ebea1: Added eslint-plugin-jsonc
- 47ab363: Added package.json and tsconfig.json sorting

### Patch Changes

- d644918: Updated typescript-eslint
- 50638cc: Updated @tanstack/eslint-plugin-query
- 6f5b02a: Added documentation url to package.json
- 810580a: Replaced deprecated no-empty-interfaces rule
- 1b7b444: Added documentation via eslint-config-inspector
- Updated dependencies [d644918]
  - @2digits/eslint-plugin@2.3.21

## 2.12.3

### Patch Changes

- ec05dea: Updated @tanstack/eslint-plugin-query

## 2.12.2

### Patch Changes

- 80973ea: Updated eslint-plugin-storybook
- 9c0e1cd: Updated @eslint-react/eslint-plugin

## 2.12.1

### Patch Changes

- bf60eeb: Updated @next/eslint-plugin-next
- 9dbf877: Updated @eslint-react/eslint-plugin
- 4842a8a: Updated typescript-eslint
- Updated dependencies [4842a8a]
  - @2digits/eslint-plugin@2.3.20

## 2.12.0

### Minor Changes

- e65a601: Added eslint-plugin-drizzle

### Patch Changes

- 4cd2c5b: Updated typescript-eslint
- c1e2386: Updated @tanstack/eslint-plugin-query
- d8c0f2c: Fixed tanstack eslint plugin setup
- 282fc69: Updated @eslint-react/eslint-plugin
- 33119ed: Updated eslint-plugin-react
- Updated dependencies [4cd2c5b]
  - @2digits/eslint-plugin@2.3.19

## 2.11.0

### Minor Changes

- 2b1f002: Updated node to version 22 inside of node linting rules

### Patch Changes

- e550b29: Updated eslint-plugin-n
- 1d96eed: Updated globals
- a50c35f: Updated @eslint-react/eslint-plugin
- b642bc0: Updated @eslint-react/eslint-plugin
- ebbdb29: Updated @next/eslint-plugin-next

## 2.10.9

### Patch Changes

- 55a2380: Updated eslint
- 87f567f: Updated @eslint-react/eslint-plugin
- 5c4b704: Updated typescript-eslint
- Updated dependencies [3b5fc27]
- Updated dependencies [55a2380]
- Updated dependencies [5c4b704]
  - @2digits/eslint-plugin@2.3.18

## 2.10.8

### Patch Changes

- dfe64a2: Updated eslint-plugin-n
- 26a9d98: Updated eslint-plugin-jsdoc
- e49bf28: Updated eslint-plugin-next

## 2.10.7

### Patch Changes

- 582d07d: Updated typescript-eslint
- da50816: Updated @eslint-react/eslint-plugin
- Updated dependencies [582d07d]
  - @2digits/eslint-plugin@2.3.17

## 2.10.6

### Patch Changes

- 2bd9077: Updated @next/eslint-plugin-next
- 92cc201: Updated @graphql-eslint/eslint-plugin
- 74bf5f7: Updated eslint-compat
- 202b938: Updated eslint-plugin-react-hooks

## 2.10.5

### Patch Changes

- ee0caf4: Updated @graphql-eslint/eslint-plugin

## 2.10.4

### Patch Changes

- a8732d6: Updated @eslint-react/eslint-plugin
- 9bcc973: Updated typescript-eslint
- eef5195: Updated @tanstack/eslint-plugin-query
- Updated dependencies [9bcc973]
  - @2digits/eslint-plugin@2.3.16

## 2.10.3

### Patch Changes

- 7f4be09: Updated @eslint-react/eslint-plugin
- ad65bd2: Updated @graphql-eslint/eslint-plugin
- 509e167: Updated eslint
- Updated dependencies [509e167]
  - @2digits/eslint-plugin@2.3.15

## 2.10.2

### Patch Changes

- 3532101: Updated @tanstack/eslint-plugin-query
- 0da5144: Updated @graphql-eslint/eslint-plugin

## 2.10.1

### Patch Changes

- 03dca75: Updated turborepo

## 2.10.0

### Minor Changes

- 022ac60: Updated @graphql-eslint/eslint-plugin

### Patch Changes

- 28e72d7: Updated eslint-plugin-jsdoc
- e375e6f: Updated @tanstack/eslint-plugin-query

## 2.9.16

### Patch Changes

- ce18419: Updated turborepo

## 2.9.15

### Patch Changes

- 16e8878: Fixed read-only-props

## 2.9.14

### Patch Changes

- aa868a8: Updated turborepo
- 8d82f67: Updated eslint-plugin-react-compiler
- cba9c4e: Updated eslint-plugin-n
- 4de5eaa: Updated @tanstack/eslint-plugin
- a87f2c2: @eslint-react/eslint-plugin
- f9605c5: Updated typescript
- Updated dependencies [f9605c5]
  - @2digits/eslint-plugin@2.3.14
  - @2digits/constants@0.3.4

## 2.9.13

### Patch Changes

- 746ea8c: Updated local-pkg
- bd76a77: Updated eslint-plugin-unicorn
- 0310ccf: chore(deps): update typescript-eslint monorepo to v8.15.0
- 03eb96d: Updated eslint monorepo
- 4c83bf7: Updated eslint-plugin-regexp
- a2963e7: Updated eslint-plugin-storybook
- d76783d: Updated eslint-plugin-n
- Updated dependencies [0310ccf]
- Updated dependencies [03eb96d]
  - @2digits/eslint-plugin@2.3.13

## 2.9.12

### Patch Changes

- 64e8068: Updated turborepo
- daaab81: fix(deps): update dependency eslint-plugin-jsdoc to v50.5.0
- 43a189b: Updated @eslint/compat

## 2.9.11

### Patch Changes

- cd69fdf: Updated eslint-plugin-react-compiler
- af30667: Updated typescript-eslint
- Updated dependencies [af30667]
  - @2digits/eslint-plugin@2.3.12

## 2.9.10

### Patch Changes

- c77ea65: Updated @eslint-react/eslint-plugin
- 558251b: fix(deps): update dependency @tanstack/eslint-plugin-query to v5.60.1

## 2.9.9

### Patch Changes

- 9f7a9fa: fix(deps): update dependency eslint-plugin-n to v17.13.1
- 8ada331: fix(deps): update dependency @next/eslint-plugin-next to v15.0.3

## 2.9.8

### Patch Changes

- aed30c5: fix(deps): update dependency eslint-plugin-n to v17.13.0
- de3813b: fix(deps): update dependency @tanstack/eslint-plugin-query to v5.59.20

## 2.9.7

### Patch Changes

- ec99e07: Updated typescript-eslint
- 87138fc: Updated eslint-plugin-storybook
- Updated dependencies [ec99e07]
  - @2digits/eslint-plugin@2.3.11

## 2.9.6

### Patch Changes

- 7c9f1fc: fix(deps): update dependency eslint-plugin-storybook to v0.10.2
- 2f20696: fix(deps): update eslint monorepo to v9.14.0
- Updated dependencies [2f20696]
  - @2digits/eslint-plugin@2.3.10

## 2.9.5

### Patch Changes

- 8387145: Updated eslint-plugin-n
- 376f416: fix(deps): update dependency @eslint-react/eslint-plugin to v1.15.2
- 8c28fad: fix(deps): update dependency @next/eslint-plugin-next to v15.0.1

## 2.9.4

### Patch Changes

- ed3ba62: Updated package.json exports to correctly export types
- 2106afd: Updated eslint-plugin-eslint-comments
- 8c3106d: Updated @eslint-react/eslint-plugin
- 3002564: Updated @next/eslint-plugin-next
- 8b22149: Updated ts-eslint
- Updated dependencies [ed3ba62]
- Updated dependencies [8b22149]
- Updated dependencies [0c95b3a]
  - @2digits/eslint-plugin@2.3.9
  - @2digits/constants@0.3.3

## 2.9.3

### Patch Changes

- 83fe743: Updated eslint-plugin-react
- aebf50f: Updated eslint-plugin-storybook
- fb4aa3b: Updated eslint-plugin-next
- 77f159d: Updated typescript-eslint
- 831673a: Updated eslint-plugin-turbo
- Updated dependencies [77f159d]
  - @2digits/eslint-plugin@2.3.8

## 2.9.2

### Patch Changes

- 1d59c0e: Updated eslint-plugin-jsdoc
- 20e8d88: Updated typescript-eslint
- 2e2c97c: Updated eslint-plugin-react-compiler
- 3d41896: Updated eslint
- 759eb51: Updated eslint-plugin-turbo
- Updated dependencies [20e8d88]
- Updated dependencies [3d41896]
  - @2digits/eslint-plugin@2.3.7

## 2.9.1

### Patch Changes

- 054f32c: Updated eslint-plugin-react-compiler
- ac7a26d: Updated eslint-plugin-jsdoc
- 8031c28: Updated typescript-eslint
- Updated dependencies [8031c28]
- Updated dependencies [7476c3c]
  - @2digits/eslint-plugin@2.3.6

## 2.9.0

### Minor Changes

- e6d1a36: Added eslint-plugin-antfu

## 2.8.0

### Minor Changes

- d5506df: Added new regexp linting rules

### Patch Changes

- 32ea4cb: Updated storybook related linting

## 2.7.7

### Patch Changes

- d4681e4: Updated @eslint-react/eslint-plugin
- 8b81df9: Updated eslint-plugin-jsdoc
- a085b5b: Updated eslint-plugin-react-hooks

## 2.7.6

### Patch Changes

- bab132b: Updated globals
- a8ad161: Updated @next/eslint-plugin-next
- 2dcd268: Updated typescript-eslint
- 7aff9eb: Updated eslint-plugin-tailwindcss
- 14b8cbc: Updated typescript
- 2d0ec9a: Updated eslint-plugin-n
- d056cd6: Updated @tanstack/eslint-plugin-query
- Updated dependencies [2dcd268]
- Updated dependencies [14b8cbc]
  - @2digits/eslint-plugin@2.3.5
  - @2digits/constants@0.3.2

## 2.7.5

### Patch Changes

- 96f7ae9: Updated eslint
- 707e0ec: Updated @tanstack/eslint-plugin-query
- Updated dependencies [96f7ae9]
  - @2digits/eslint-plugin@2.3.4

## 2.7.4

### Patch Changes

- 4c3f468: Updated eslint-plugin-turbo
- 5134870: Updated eslint-plugin-react and eslint-plugin-next
- 63d0376: Updated eslint-plugin-unicorn and eslint-plugin-jsdoc

## 2.7.3

### Patch Changes

- b528e92: Updated tanstack query eslint plugin
- 843fc6a: Updated react eslint plugins
- 5d64fc3: Updated eslint-plugin-storybook
- c02849a: Updated eslint-plugin-jsdoc
- Updated dependencies [d0e677f]
  - @2digits/eslint-plugin@2.3.3

## 2.7.2

### Patch Changes

- fe82bf2: Updated @tanstack/eslint-plugin-query
- 815973f: Updated typescript-eslint
- 02624b0: Updated eslint-plugin-comments to enable whole file disables
- a145e8b: Updated eslint-plugin-react-compiler
- Updated dependencies [815973f]
  - @2digits/eslint-plugin@2.3.2

## 2.7.1

### Patch Changes

- 7c9b9b5: Updated eslint-plugin-turbo
- 6cbb3eb: Updated typescript-eslint
- b738e5e: Replaced eslint-plugin-eslint-comments with @eslint-community/eslint-plugin-eslint-comments
- 66b43c2: Updated eslint-plugin-n
- e43bdac: Updated graphql eslint config to allow leading underscores by default
- 1289a06: Updated eslint-plugin-react
- c0c7a5f: Updated @eslint-react/eslint-plugin
- 25a5280: Updated eslint-plugin-jsdoc
- c8f74d2: Updated eslint-plugin-react-compiler
- 237c6db: Updated @tanstack/eslint-plugin-query
- f8af040: Updated tsup
- 0570d4f: Updated eslint-plugin-next
- 2a83edd: Updated eslint
- Updated dependencies [35dc34b]
- Updated dependencies [6cbb3eb]
- Updated dependencies [f8af040]
- Updated dependencies [2a83edd]
  - @2digits/eslint-plugin@2.3.1
  - @2digits/constants@0.3.1

## 2.7.0

### Minor Changes

- ec136e3: Updated typescript to 5.6.2

### Patch Changes

- 14b8065: Updated eslint-flat-config-utils
- a1a2caa: Updated @react-eslint
- c9bd3b9: Updated @react-eslint
- 54bc0da: Updated eslint-typegen
- 2b2e356: Removed warning for unsupported versions of ts
- b21f222: Removed @types/eslint
- 2db28b8: Updated eslint-plugin-next
- Updated dependencies [ec136e3]
  - @2digits/eslint-plugin@2.3.0
  - @2digits/constants@0.3.0

## 2.6.0

### Minor Changes

- b4804ec: Updated React eslint rule names

### Patch Changes

- 7b61fd7: Updated eslint-plugin-next
- 178b174: Updated eslint-plugin-react
- 3922ea4: Updated @eslint-react
- c15e934: Updated eslint
- b4e6b1e: Updated tseslint
- Updated dependencies [c15e934]
- Updated dependencies [b4e6b1e]
  - @2digits/eslint-plugin@2.2.9

## 2.5.2

### Patch Changes

- f291f13: Updated gitignore eslint config
- a196f53: Updated dependencies
- Updated dependencies [a196f53]
  - @2digits/eslint-plugin@2.2.8

## 2.5.1

### Patch Changes

- 69eb28c: Updated eslint to 9.9.1
- Updated dependencies [69eb28c]
  - @2digits/eslint-plugin@2.2.7

## 2.5.0

### Minor Changes

- 6beea00: Updated dependencies

## 2.4.9

### Patch Changes

- 9d60fa0: Fixed issue with @eslint-react/eslint-plugin
- Updated dependencies [8f8040b]
  - @2digits/eslint-plugin@2.2.6

## 2.4.8

### Patch Changes

- c86d051: fix(deps): update dependency @eslint-react/eslint-plugin to v1.11.0

## 2.4.7

### Patch Changes

- dda9470: Pinned all dependency versions
- c3185b6: Updated dependencies
- Updated dependencies [dda9470]
- Updated dependencies [c3185b6]
  - @2digits/constants@0.2.5
  - @2digits/eslint-plugin@2.2.5

## 2.4.6

### Patch Changes

- 729b5ac: Disable react/prop-types because of false-positives

## 2.4.5

### Patch Changes

- 38524f0: Updated eslint to 9.9.0
- 80dbf0c: Updated eslint-react from 1.8.2 to 1.10.0
- 043660a: Updated tseslint from 8.0.0 to 8.0.1
- 01499ba: Updated eslint-plugin-jsdoc from 48.11.0 to 50.0.1
- 9717730: Updated eslint-plugin-n from 17.10.1 to 17.10.2
- a0da25a: Updated eslint-plugin-turborepo from 2.0.11 to 2.0.12
- Updated dependencies [38524f0]
  - @2digits/eslint-plugin@2.2.4

## 2.4.4

### Patch Changes

- 04fc87d: Changed internal versioning to use pnpm's workspace protocol
- Updated dependencies [04fc87d]
  - @2digits/eslint-plugin@2.2.3
  - @2digits/constants@0.2.4

## 2.4.3

### Patch Changes

- be605e6: Changed internal versioning to use pnpm's workspace protocol
- Updated dependencies [be605e6]
  - @2digits/eslint-plugin@2.2.2
  - @2digits/constants@0.2.3

## 2.4.2

### Patch Changes

- b3b2887: Changed typescript-eslint parser settings to use projectService

## 2.4.1

### Patch Changes

- 0a1fd78: Updated dependencies
- 856c8af: Downgraded @types/node to match node 20
- Updated dependencies [0a1fd78]
  - @2digits/eslint-plugin@2.2.1

## 2.4.0

### Minor Changes

- 0876d1c: Updated to typescript-eslint v8

### Patch Changes

- Updated dependencies [0876d1c]
  - @2digits/eslint-plugin@2.2.0

## 2.3.8

### Patch Changes

- c52a1bf: Updated eslint-plugin-turbo
- 42f5efe: Fixed option to disable graphql linting

## 2.3.7

### Patch Changes

- 9c8b68a: Updated dependencies

## 2.3.6

### Patch Changes

- 04d999e: Updated dependencies
- Updated dependencies [04d999e]
  - @2digits/eslint-plugin@2.1.5
  - @2digits/constants@0.2.2

## 2.3.5

### Patch Changes

- 6443640: Updated dependencies
- Updated dependencies [6443640]
  - @2digits/eslint-plugin@2.1.4

## 2.3.4

### Patch Changes

- 565875a: Updated dependencies
- Updated dependencies [565875a]
  - @2digits/eslint-plugin@2.1.3

## 2.3.3

### Patch Changes

- 97f3f82: Updated deps
- 71e5992: Updated dependencies
- Updated dependencies [97f3f82]
  - @2digits/eslint-plugin@2.1.2
  - @2digits/constants@0.2.1

## 2.3.2

### Patch Changes

- 47a867f: Updated typescript-eslint to support 5.5
- 3ab1797: Updated eslint-plugin-turbo
- Updated dependencies [47a867f]
  - @2digits/eslint-plugin@2.1.1

## 2.3.1

### Patch Changes

- 22beecc: Updated deps

## 2.3.0

### Minor Changes

- 23fa9b0: Updated to typescript 5.5

### Patch Changes

- Updated dependencies [23fa9b0]
  - @2digits/eslint-plugin@2.1.0
  - @2digits/constants@0.2.0

## 2.2.3

### Patch Changes

- a7e43d5: Fixed jsx-newline getting disabled by prettier
- fe1eba1: Updated deps
- Updated dependencies [fe1eba1]
  - @2digits/eslint-plugin@2.0.3

## 2.2.2

### Patch Changes

- d892f67: Removed some rules which were a bit too strict
- 7cfdc5f: Updated dependencies
- Updated dependencies [7cfdc5f]
  - @2digits/eslint-plugin@2.0.2
  - @2digits/constants@0.1.7

## 2.2.1

### Patch Changes

- 85438a0: Updated eslint-plugin-tailwindcss to fix issue

## 2.2.0

### Minor Changes

- ea9cf9d: Added sonarjs rules
- fd6e85b: Added graphql linting

## 2.1.1

### Patch Changes

- ad91acc: Updated dependencies
- 7cbda11: Disable tailwind class-sorting in the prettier disables

## 2.1.0

### Minor Changes

- 79b14f2: Added react-compiler plugin

### Patch Changes

- 8a4e12a: Updated dependencies
- 96e16c0: Updated turbo to v2
- Updated dependencies [8a4e12a]
  - @2digits/eslint-plugin@2.0.1

## 2.0.1

### Patch Changes

- e6b10e2: Fixed required dependencies

## 2.0.0

### Major Changes

- 89206d8: Updated eslint to v9

### Minor Changes

- d0c1d04: Added eslint-plugin-comments
- 52b6736: Added automatic gitignore detection to eslint
- 00dd377: Added eslint-plugin-n

### Patch Changes

- 33a02c7: Updated dependencies
- 436aa65: Updated to pnpm 9
- Updated dependencies [89206d8]
- Updated dependencies [33a02c7]
- Updated dependencies [436aa65]
  - @2digits/eslint-plugin@2.0.0
  - @2digits/constants@0.1.6

## 1.5.0

### Minor Changes

- 4964761: Updated to typescript 5.4

### Patch Changes

- Updated dependencies [4964761]
  - @2digits/eslint-plugin@1.1.0
  - @2digits/constants@0.1.5

## 1.4.0

### Minor Changes

- 201427c: Allow returning void for arrow-functions

## 1.3.1

### Patch Changes

- 6724345: Removed unused dependencies
- 7dfe32d: Updated dependencies
- 1e82db7: Updated dependencies
- Updated dependencies [6724345]
- Updated dependencies [7dfe32d]
- Updated dependencies [1e82db7]
- Updated dependencies [e4026ca]
  - @2digits/eslint-plugin@1.0.5
  - @2digits/constants@0.1.4

## 1.3.0

### Minor Changes

- 8623879: Added JSDoc linting
- 711e391: Disabled conflicting jsdoc/tag-lines rule

### Patch Changes

- 3e16131: Updated deps
- Updated dependencies [3e16131]
  - @2digits/eslint-plugin@1.0.4
  - @2digits/constants@0.1.3

## 1.2.1

### Patch Changes

- b0990d6: Reformatted tsconfigs
- cb3d9ca: Updated dependencies
- Updated dependencies [b0990d6]
- Updated dependencies [cb3d9ca]
  - @2digits/eslint-plugin@1.0.3
  - @2digits/constants@0.1.2

## 1.2.0

### Minor Changes

- 65a7dae: Added tanstack-query eslint rules

### Patch Changes

- 9e34d00: Update deps
- Updated dependencies [9e34d00]
  - @2digits/eslint-plugin@1.0.2

## 1.1.0

### Minor Changes

- dfd3348: Removed prefer-toplevel-await

### Patch Changes

- ff6a7bc: Updated dependencies
- 9a577bc: Added typechecking to eslint rule configs
- Updated dependencies [ff6a7bc]
  - @2digits/eslint-plugin@1.0.1
  - @2digits/constants@0.1.1

## 1.0.0

### Major Changes

- 2899a2e: Updated typescript-eslint deps to version 6

### Minor Changes

- d40e5b4: Use new EXPERIMENTAL_useProjectService
- 48306be: Bumped typescript version

### Patch Changes

- Updated dependencies [2899a2e]
- Updated dependencies [48306be]
  - @2digits/eslint-plugin@1.0.0
  - @2digits/constants@0.1.0

## 0.8.1

### Patch Changes

- 310849d: Bumped deps to latest version
- Updated dependencies [310849d]
  - @2digits/eslint-plugin@0.0.5
  - @2digits/constants@0.0.6

## 0.8.0

### Minor Changes

- ae50376: Removed next related rules when not using next in a project
- 104b2dc: Fixed tailwind plugin being loaded when not using tailwind in a project

### Patch Changes

- f4017b4: Updated deps
- Updated dependencies [f4017b4]
  - @2digits/eslint-plugin@0.0.4
  - @2digits/constants@0.0.5

## 0.7.2

### Patch Changes

- 4ac361d: Moved eslint to eslint-config inside repo
- 9d6ba66: Disabled default warning for html link on pages in next
- b11c8a6: Bumped typescript version
- Updated dependencies [b11c8a6]
  - @2digits/eslint-plugin@0.0.3
  - @2digits/constants@0.0.4

## 0.7.1

### Patch Changes

- 4c04296: Updated typescript version
- Updated dependencies [4c04296]
  - @2digits/constants@0.0.3
  - @2digits/eslint-plugin@0.0.2

## 0.7.0

### Minor Changes

- e8d86a1: Extend 'plugin:@2digits/recommended' config
- 08a5587: Changed eslint rule to prefer inline type imports
- 6a01f22: Removed '@typescript-eslint/naming-convention'
- 1190a3f: Added '@2digits/type-param-names' rule

### Patch Changes

- 71234fd: Updated exports fields to match new tsup output
- Updated dependencies [71234fd]
- Updated dependencies [1190a3f]
  - @2digits/constants@0.0.2
  - @2digits/eslint-plugin@0.0.1

## 0.6.2

### Patch Changes

- 1d90de8: Updated deps

## 0.6.1

### Patch Changes

- d3a98e3: Added eslint-plugin-storybook

## 0.6.0

### Minor Changes

- 42782c2: Refactored tailwindFunctions to an external constants package

### Patch Changes

- 2bb82c1: Added next.ts config
- 5163bba: Improved defineConfig types
- 4aed6d6: Made eslint search for tailwind config, closes #37
- d99ea1e: Refactored and unified the way the eslint config gets built
- Updated dependencies [42782c2]
  - @2digits/constants@0.0.1

## 0.5.1

### Patch Changes

- eaf5c26: Updated dependencies
- d0a5d95: Added eslint settings to better detect valid classnames
- 10639e4: Disable checking for misused promises

## 0.5.0

### Minor Changes

- 16c6614: Updated to typescript 5.1
- 46a54ba: Added tailwindcss plugin to check for valid classnames

### Patch Changes

- 6b78046: Fixed undefined being reported as a useless argument (thanks @SocialMaurits)

## 0.4.0

### Minor Changes

- 6922293: Better auto resolve react version
- ec472fd: Added filename casing linting

## 0.3.4

### Patch Changes

- eb84f61: Make sure type imports dont get converted to side effect imports
- 78922ff: Reworked pnpm install stuff
- 85e800a: Enabled max-params warning

## 0.3.3

### Patch Changes

- 9acc74f: Updated dependencies

## 0.3.2

### Patch Changes

- 76bac0d: Formatting + updates

## 0.3.1

### Patch Changes

- 7d1cb85: Updated deps

## 0.3.0

### Minor Changes

- 45398b2: Added eslint-config-next

### Patch Changes

- fec0ce1: Changed react eslint rules to only apply when react is used in a project
- 0ee62f8: Updated deps

## 0.2.1

### Patch Changes

- 194fc72: Updated react/jsx-newline to force spacing between jsx elements
- bc50a26: Switched node:path for pathe

## 0.2.0

### Minor Changes

- f74f777: Upgraded typescript

### Patch Changes

- 726a473: Upgraded all packages

## 0.1.1

### Patch Changes

- 2318b77: Fixed peerdependency to normal dependency
- 3b0003c: Added better automatic repo root detection

## 0.1.0

### Minor Changes

- 7cf1aa5: Updated the package.json to export the proper types

## 0.0.1

### Patch Changes

- 6ef9cc3: Initial release
