## @2digits/oxlint-config@3.7.5

### Update oxlint-tsgolint to 7.1.2000

Updated `oxlint-tsgolint` to 7.1.2000, which fixes false reports in several type-aware rules. The shared config also
uses `eslint-plugin-zod` 5.6.2.

## @2digits/oxlint-config@3.7.4

### Map declarations to TypeScript sources

- Fixed declaration maps to reference the original `.ts` files instead of intermediate `.d.ts` files.

### Update Oxlint to 1.98.0 and Oxfmt to 0.83.0

Updated Oxlint and its plugin API to 1.98.0 and Oxfmt to 0.83.0.

## @2digits/oxlint-config@3.7.3

### Update `eslint-plugin-zod` to 5.5.0

Updated `eslint-plugin-zod` to 5.5.0 and left `zod/union-intersection-style` unset so existing projects keep their style.

## @2digits/oxlint-config@3.7.2

### Update the Stylistic plugin

Updated `@stylistic/eslint-plugin` to 6.1.0.

## @2digits/oxlint-config@3.7.1

### Remove `prefer-effect-number` in favor of `@effect/tsgo`'s `preferEffectNumber`

`@effect/tsgo` 0.76.0 ships `preferEffectNumber`, which reports the same hand-written arithmetic: clamps, rounding to N
digits, sums and products, increment and decrement callbacks, subtraction comparators, range checks, zero-checked
divisions, `Math.max(...values)` and `Number()`/`parseFloat` results checked with `isNaN`. The `2digits/prefer-effect-number`
rule is removed, so these patterns are no longer reported twice. Enable `preferEffectNumber` through the Effect config of
`@2digits/tsconfig`, and drop `2digits/prefer-effect-number` from your own overrides.

## @2digits/oxlint-config@3.7.0

### Ship a `fixing-oxlint-errors` agent skill

The package now ships an agent skill that explains, per rule, how to fix a failure the way the config intends: the
fix to make, the shortcut that only hides it (casts, `!`, disable comments), and when a scoped override is right, such
as Vitest rules on Playwright tests or the Astro environment for `.astro` files. It covers the rules that fail in
2digits projects today, each on its own page with failing code and the fix, and warns that the Effect String
autofixes need `effect` 4.2.0.

pnpm 12.11 and later links it into your agent skill directories on install once you approve it with
`pnpm approve @2digits/oxlint-config`, or add this to `pnpm-workspace.yaml`:

```yaml
permissions:
  '@2digits/oxlint-config':
    skills: true
```

Without pnpm, install it with the [skills](https://www.skills.sh/) CLI:
`npx skills add 2digits-agency/configs --skill fixing-oxlint-errors`.

## @2digits/oxlint-config@3.6.1

### Update Oxlint to 1.96.0 and Oxfmt to 0.81.0

The configs now target `oxlint` 1.96.0 and `oxfmt` 0.81.0.

## @2digits/oxlint-config@3.6.0

### Add the opt-in `no-non-ascii` rule

- Enable `2digits/no-non-ascii` to report literal symbols and emoji in code, comments, strings, and JSX, including the middle dot, bullets and ellipsis. Its message steers towards real UI components instead of text glyphs for icons, controls, separators, and indicators.
- Letters with accents, currency signs, and other punctuation are allowed.
- The rule is off by default, so the default lint policy is unchanged.

### Update `oxlint-tsgolint` and the Zod plugin

Updated `oxlint-tsgolint` to 7.0.2009 and `eslint-plugin-zod` to 5.4.0. Its new `zod/no-duplicate-union-members` rule is
enabled as an error, so repeated members in `z.union()`, `z.discriminatedUnion()`, `z.enum()` and `z.literal()` are
reported.

## @2digits/oxlint-config@3.5.1

### Update Oxfmt and Oxlint

Updated Oxfmt to 0.80.0, Oxlint and its plugin API to 1.95.0, and the type-aware linter to 7.0.2008.

## @2digits/oxlint-config@3.5.0

### Count `@effect/vitest` property tests as test blocks

`vitest/no-standalone-expect` and `vitest/expect-expect` accept `it.prop` and `it.effect.prop` from `@effect/vitest`, so an `expect` inside a property test is no longer reported as outside a test.

### New Alchemy Domain rules

- `alchemy-domain-require-description` requires a `{ description }` on every Domain declaration, which `toMcp`, `toCli`
  and the `toHttpApi` OpenAPI document show.
- `alchemy-domain-api-explicit-members` requires a `Domain.Api` to list `commands`, `views`, `streams` and `queries`, so
  it never serves what the model gains later by default.
- `alchemy-domain-event-name` warns about events and commands named after a field change, such as `RosterChanged` or
  `SetRoster`.
- `alchemy-domain-stack-providers` requires `DomainCloudflare.providers()` next to `Cloudflare.providers()` in
  `alchemy.run.ts`. `@2digits/oxlint-config` enables it through its new `alchemy` option, on by default when
  `@alchemy.run/domain` is installed.

### Alchemy Domain rules cover more

- The rules know `Domain.Query` and `.query.ts` files.
- `alchemy-domain-pure-imports` reports `@alchemy.run/domain` entrypoints other than the root and `/Story`, such as
  `/Http` or `/Cloudflare`, in domain block files.
- `alchemy-domain-pure-decide` and `alchemy-domain-total-handlers` follow helpers declared in the same file, whether a
  section passes them as a handler (`evolve: { Opened: opened }`) or calls them.

### Count Foldkit and `@alchemy.run/domain` story checks as assertions

`vitest/expect-expect` accepts Foldkit's `Scene.expect…`, `Lazy.expect…` and `Story.expect…` helpers and the checking steps of an `@alchemy.run/domain` story (`Story.then`, `Story.rejected`, `Story.view`, …), so a test that asserts only through them is no longer reported as having no assertions. Setup steps such as `Story.given` and `Story.when` still do not count.

## @2digits/oxlint-config@3.4.0

### Ban `Reflect.apply` and `Reflect.get`

`no-restricted-properties` now reports `Reflect.apply` and `Reflect.get`. Call the function directly, and read properties with typed access or after decoding dynamic input into a domain type. `unicorn/prefer-reflect-apply` is turned off, because it recommends `Reflect.apply`.

### Update Oxlint to 1.94.0

The config now expects `oxlint` 1.94.0, and the plugin builds on `@oxlint/plugins` 1.94.0.

## @2digits/oxlint-config@3.3.4

### Update `@stylistic/eslint-plugin` and `oxlint-tsgolint`

The config now uses `@stylistic/eslint-plugin` 6.0.1 and expects `oxlint-tsgolint` 7.0.2007.

### Update `eslint-plugin-zod` to 5.3.0

- Enabled the new `zod/no-reshape-on-refined-object` rule. It reports `.extend()`, `.pick()`, `.omit()` and similar calls on an object schema that already has refinements, which throw at runtime.
- The oxlint config leaves the new opt-in `zod/consistent-object-property-key-style` rule unset and types its options.

## @2digits/oxlint-config@3.3.0

### Report more manual branching that Effect Match handles

- `prefer-effect-match` now also reports `if`/`else if` chains in Effect files that compare the same expression against literals in two or more tests.
- `no-manual-tag-comparison` now also reports literal comparisons and switches on `kind` and `status`. Set the `discriminants` option, such as `{ discriminants: ['kind', 'status', 'disposition'] }`, to replace that list; `_tag` is always checked. `@2digits/oxlint-config` types the option as `NoManualTagComparisonOptions`.
- New `prefer-hoisted-match` reports functions whose whole body is `Match.value(param).pipe(…)` or `Match.valueTags(param, …)` on their own parameter. Hoist a `Match.type` or `Match.typeTags` matcher instead.
- New `prefer-data-match` reports ternaries and `if` statements on `Exit`, `Result` or `Option` guards that produce a value in both branches. Use `Exit.match`, `Result.match` or `Option.match` instead.

### Report trivial wrappers and one-off helpers

- Added `no-trivial-wrapper`, `no-forwarding-lambda`, `no-single-use-private-function` and `no-constant-thunk` to `recommendedRules`. They report functions that only forward their parameters to another call, Effect callbacks such as `Effect.map((x) => f(x))`, short private helpers used once, and parameterless functions that always return the same value.
- `@2digits/oxlint-config` and `@2digits/eslint-config` no longer enable `unicorn/consistent-function-scoping`, which asked for the helpers these rules report.

### Report unused JSX expressions

- `no-unused-expressions` (`ts/no-unused-expressions` in ESLint) now sets `enforceForJSX: true`, so JSX that is built
  but never returned or used, such as a component body without `return`, is reported.

## @2digits/oxlint-config@3.2.0

### Add native React web accessibility checks

- Added an opt-in `react.web` profile with 15 native accessibility rules and DOM property validation, including a narrow `cmdk-input-wrapper` exception. Web checks inherit the React file scope and support separate file patterns and overrides for mixed web/native repositories.
- Enabled `react/no-unstable-nested-components` for React with `allowAsProps: true`, preserving translation callbacks and render props alongside the existing React Compiler checks.

### Report numbers used as booleans

- Enabled `strict-boolean-expressions` (`ts/` in ESLint, `typescript/` in Oxlint) with `allowNumber: false` and `allowNullableNumber: false`. It reports conditions like `if (count)`, `if (str.indexOf(x))` and `items.length && <List />`, where `0` (or `NaN`) is a valid value but reads as `false`. Compare explicitly instead, for example `count !== 0`, `str.includes(x)` or `items.length > 0`.
- Strings, `any` and nullable strings, booleans, enums and objects are still allowed. The rule also reports conditions on objects that are never nullish and on unions of different kinds of values, such as `string | number`.
- Projects that are not ready can turn the rule off with `overrides` on the `ts` options.

## @2digits/oxlint-config@3.1.0

### Update Oxlint

- Updated `oxlint` and `@oxlint/plugins` to 1.92.0 and `oxlint-tsgolint` to 7.0.2006.

### Enable new type-aware TypeScript rules

- Enabled `typescript/no-unsafe-enum-assignment`, which reports plain numbers or strings used where an enum value is expected.
- Enabled `typescript/no-generated-empty-object-type`, which reports utility types that resolve to `{}`, such as `Omit<T, keyof T>`.

## @2digits/oxlint-config@3.0.5

### Update oxlint to 1.91.0

`@2digits/oxlint-config` now expects `oxlint` 1.91.0, and `@2digits/oxlint-plugin` uses `@oxlint/plugins` 1.91.0.

## @2digits/oxlint-config@3.0.4

### Allow `it.live` in Vitest test blocks

- Added `it.live` to `additionalTestBlockFunctions` for `vitest/expect-expect` and `vitest/no-standalone-expect`

## @2digits/oxlint-config@3.0.3

### Update local-pkg to 2.0.0

- Updated `local-pkg` to `2.0.0`, a major version bump

## @2digits/oxlint-config@3.0.0

### Mirror the ESLint config's factory, built on oxlint-flat-config

`@2digits/oxlint-config` now has the same shape as `@2digits/eslint-config`: the default export
`twoDigits(options, ...userConfigs)` composes named
[oxlint-flat-config](https://github.com/liangmiQwQ/oxlint-flat-config) objects (`2digits:javascript`,
`2digits:typescript/rules`, `2digits:vitest/rules`, ...) and appends your flat config objects after them, so later
objects win.

- `ts`, `react`, `vitest` and `zod` are enabled when their package is installed. Pass `true`/`false` or an options
  object to override; `js`, `ts`, `react`, `vitest` and `zod` accept `overrides` for their rules.
- Vitest rules apply to test files only, and React rules to `.ts` and `.tsx` files only, like the ESLint config. Both
  accept `files`.
- Test globals and the relaxed `no-unused-expressions` now apply to `*.test.ts(x)` and `*.spec.ts(x)` files; the
  previous glob matched no files. The `vitest.typecheck` setting (option `vitest.typecheck`) now reaches Oxlint.

Migration:

- Replace `withTwoDigits(config)` with `twoDigits(options, ...configs)`.
- Replace `ignorePatterns: [...]` with `twoDigits({ ignores: { ignores: [...] } })`. Patterns are anchored to the config
  directory, so write `**/dist` to match at any depth.
- Replace `overrides: [{ files, rules }]` with separate `{ files, rules }` objects.
- Drop `plugins` and `categories`; every built-in plugin is enabled and only configured rules run.
- The `./base` and `./typescript` entry points are removed.

### Update oxlint to 1.90.0

## @2digits/oxlint-config@2.2.0

### Enable `eslint-plugin-de-morgan`

The preset now loads `eslint-plugin-de-morgan` as the `boolean` JS plugin, matching the ESLint config, and reports
negated conjunctions and disjunctions such as `!(a && b)` with `boolean/no-negated-conjunction` and
`boolean/no-negated-disjunction`.

## @2digits/oxlint-config@2.1.7

### Type-check with tsrs

- Type checks now run on [tsrs](https://github.com/oxc-project/tsrs) 0.18.0, the Rust port of the TypeScript 7 compiler, instead of `tsc` and `tsgo`.
- `effect-tsgo patch --tsrs` now patches tsrs on install, so type checks still report Effect diagnostics.

### Fix three misleading lint results

- The default `2digits/padding-line-between-statements` options no longer require a blank line between grouped `case` clauses. `--fix` used to split `case 'a':` from `case 'b':`, which then failed `no-fallthrough`.
- `2digits/avoid-data-tagged-error` now recommends `Schema.TaggedError`; Effect 4 does not export `Schema.TaggedErrorClass`.
- `2digits/no-effect-alchemy-barrel-imports` no longer treats SCREAMING_SNAKE values such as `ALCHEMY_DEV` as modules, so it stops suggesting and autofixing to the nonexistent `alchemy/ALCHEMY_DEV`.

## @2digits/oxlint-config@2.1.6

### Update eslint-plugin-zod to 5.2.2



### Update oxlint-tsgolint to 7.0.2005

## @2digits/oxlint-config@2.1.5

### Correct development commands to run repository scripts

- Updated development instructions to use `vpr` so checks, builds and fixes run the intended package scripts instead of Vite+ built-in tasks

### Update `eslint-plugin-zod` to 5.2.1

- Bumped the `eslint-plugin-zod` catalog dependency from 5.2.0 to 5.2.1

## @2digits/oxlint-config@2.1.3

### Behavior change: consumer config now wins in `withTwoDigits`

`withTwoDigits` now merges consumer configs the way its documentation describes: consumer configuration takes precedence over the 2digits defaults, and later configs take precedence over earlier ones. Lint results change for consumers who rely on either of these:

- **`extends`**: configs listed in a consumer `extends` now override the 2digits presets. They used to be placed before the presets, so a rule set there (for example `curly: 'off'`) was silently overridden by the defaults.
- **Rules with options set in more than one config**: the later entry now replaces the earlier one. The entries used to be concatenated into one invalid entry such as `['warn', { … }, 'error', { … }]`.

Configs that pass neither resolve exactly as before.

### Type every `eslint-plugin-zod` rule

The rule types now match `eslint-plugin-zod` 5.2: `zod/no-dynamic-schema-value`, `zod/no-function-scoped-schema`, `zod/prefer-map-set-size-over-min-max`, `zod/prefer-nullish`, `zod/prefer-string-length-over-min-max` and `zod/prefer-validate` are declared, the removed `zod/no-string-schema-with-uuid` is gone, `zod/consistent-import` accepts `syntax: 'default'`, and `zod/prefer-top-level-string-formats` accepts its `ignore` option.

## @2digits/oxlint-config@2.1.2

### Disable unicorn/no-array-method-this-argument

- Turned off `unicorn/no-array-method-this-argument` in both the ESLint and oxlint unicorn configs

## @2digits/oxlint-config@2.1.1

### Add `no-inline-schema-compile`

- Reported Schema decoders, encoders, and guards such as `Schema.decodeUnknownSync(User)(input)` that are compiled and invoked inside a function body, so the compiled function is rebuilt on every call
- Skipped schemas that depend on function parameters, local bindings, or `this`, because those cannot be hoisted to module scope
- Enabled the rule by default in `recommendedRules` and the 2digits Oxlint config, in files that import Effect

### Add `consistent-schema-pipe`

- Reported Schema modifiers such as `Schema.optionalKey(Schema.String)` and `Schema.fromJsonString(User)` that are called instead of applied with `.pipe(...)`, and fixed them to `Schema.String.pipe(Schema.optionalKey)`; calls that pass options are left alone
- Reported Schema wrappers such as `Array` piped into, fixing `Schema.String.pipe(Schema.Array, Schema.optional)` to `Schema.Array(Schema.String).pipe(Schema.optional)`
- Rewrote inline data-last calls such as `Schema.brand('UserId')(Schema.String)` and `pipe(schema, ...)` from `effect` to `schema.pipe(...)`, merging into existing pipes instead of nesting
- Enabled the rule by default in `recommendedRules` and the 2digits Oxlint config, in files that import Effect

## @2digits/oxlint-config@2.1.0

### Add `prefer-effect-duration-constants`

- Reported `const` numbers that hold a duration, such as `TIMEOUT_MS = 30_000`, `ONE_DAY = 24 * 60 * 60 * 1000`, or any numeric constant passed to an Effect duration API, and suggested the matching `Duration` constructor
- Enabled the rule by default in `recommendedRules` and the 2digits Oxlint config, in files that import Effect
- Extended `prefer-effect-duration` to number arithmetic and more Effect v4 APIs: `Schedule.exponential`, `Schedule.during`, `Stream.debounce`, `Stream.timeout`, `TestClock.adjust`, `Effect.cachedWithTTL`, and the `duration` option of `Effect.timeoutOrElse` and `Stream.throttle`

### Update `oxlint` to 1.88.0



### Update `eslint-plugin-zod` to 5.2.0

- Added `default` to the generated ESLint option types for `zod/consistent-import`

## @2digits/oxlint-config@2.0.3

### Update eslint-plugin-zod to 5.0.1

- Enabled the `zod/prefer-nullish` and `zod/require-error-message` rules
- Dropped the Oxlint override for the removed `zod/no-string-schema-with-uuid` rule

## @2digits/oxlint-config@2.0.2

### Update oxlint-tsgolint to 7.0.2004

## @2digits/oxlint-config@2.0.0

### Replace TwoDigitsConfig with OxlintConfig

- Removed the exported `TwoDigitsConfig` type; use `OxlintConfig` instead.
- Changed `withTwoDigits` to accept and return `OxlintConfig`, removing the custom allowance for binary-patched `effecttsgo` plugins.

### Update oxlint to 1.87.0



### Allow custom messages in Vitest assertions

- Allowed a second argument to `expect` by setting `vitest/valid-expect` to `maxArgs: 2`.

## @2digits/oxlint-config@1.3.0

### Preserve Fallow suppression directives during comment autofix

Keep case-sensitive `fallow-ignore` directives unchanged while continuing to capitalize ordinary prose comments.

### Diagnose uppercase Effect v4 endpoint header schema keys

- Added the recommended `no-uppercase-http-api-header` diagnostic for direct endpoint header field objects with
  import and lexical binding checks. Native headers, v3 schemas, and ambiguous objects remained excluded.
- Kept the rule diagnostic-only: renaming keys can change contracts or introduce lowercase collisions.
- Added preventive guidance backed by pinned rc.117 runtime controls. The historical agency scan found zero bad
  sites and seven valid schemas; no existing outage was claimed.

### Enable statement spacing by default

The default Oxlint preset now requires blank lines between statements, while keeping consecutive imports grouped.
Use `--fix` to insert missing blank lines, or override `2digits/padding-line-between-statements` in your project config.

### Add configurable statement spacing

Add the opt-in `padding-line-between-statements` rule, adapted from anti-slop's ESLint Stylistic vendor.
Supports TypeScript statements, AST selectors, and comment-aware whitespace autofixes.

## @2digits/oxlint-config@1.2.3

### Update oxlint to 1.86.0

Update the Oxlint peer dependency from 1.84.0 to 1.86.0, including rule correctness fixes and Vite+ configuration discovery changes.

### Update eslint-plugin-zod to 5.0.0

- Removed the deprecated `zod/no-string-schema-with-uuid` rule from the ESLint rule types.

### Update oxlint-tsgolint to 7.0.2003

Update the type-aware linting peer dependency from 7.0.2002 to 7.0.2003, including fixes to diagnostics and suggestions.

## @2digits/oxlint-config@1.2.2

### Update eslint-plugin-zod to 4.14.2



### Update oxlint to 1.84.0

## @2digits/oxlint-config@1.2.1

### Update eslint-plugin-zod to 4.14.1



### Update oxlint-tsgolint to 7.0.2002

## @2digits/oxlint-config@1.2.0

### Update `oxlint` to `1.83.0`



### Configure declaration generation with the current Vite+ API

- Replaced `dts.tsgo` with `dts.generator: 'tsgo'` in package builds.

### Prefer boolean Zod validation for success-only checks

- Enabled `zod/prefer-validate` as an error for parse results used only to check success.

### Disallow function-scoped Zod schema construction

- Enabled `zod/no-function-scoped-schema` as an error in the Zod presets.

### Update `eslint-plugin-zod` to `4.13.0`



### Prefer Zod collection size checks in Oxlint

- Enabled `zod/prefer-map-set-size-over-min-max` as an error, matching the ESLint Zod preset.

### Require static values in Zod schema expressions

- Enabled `zod/no-dynamic-schema-value` as an error in the Zod presets.

## @2digits/oxlint-config@1.1.2

### Adopt TypeScript 7 while preserving ESLint compatibility

- Migrated non-ESLint package type checks and declaration builds to TypeScript 7.0.2, replacing native-preview and alias dependencies.
- Retained fast `tsgo` type checks for the ESLint config and plugin while keeping their TypeScript compiler API dependencies on TypeScript 6.0.3 through the named `eslint` catalog.
- Expanded the shared tsconfig's TypeScript peer range to support both TypeScript 6 and 7.

## @2digits/oxlint-config@1.1.1

### Support Effect tooling annotations in JSDoc

Allow custom tags used by `@effect/tsgo` and `@effect/language-service`, including `@effect-expect-leaking`, while retaining validation of unknown tags and redundant TypeScript annotations.

## @2digits/oxlint-config@1.1.0

### Add custom Oxlint rules

Added a JavaScript plugin with default Effect correctness and API-usage rules, including syntax-safe diagnostics proposed
for `@effect/tsgo`.

Effect projects now receive guidance toward the v4 Array, DateTime, Duration, Encoding, FileSystem, Filter, Headers,
Match, Path, and Url APIs. Promise thunks must acknowledge Effect's interruption signal, and Effect/Alchemy imports use
consistent submodule namespaces and aliases while leaving `@effect/vitest` imports unchanged.

The FileSystem and Path rules remain opt-in because the existing `@effect/tsgo/nodeBuiltinImport` diagnostic already
enforces those migrations without duplicate reports.

The default Oxlint configuration now also catches unsafe Alchemy v2 migrations, runtime configuration, secret, lifecycle,
and deprecated API patterns.

## @2digits/oxlint-config@1.0.3

### Update Oxlint to 1.81.0

## @2digits/oxlint-config@1.0.2

### Update `eslint-plugin-zod` to 4.12.0

## @2digits/oxlint-config@1.0.1

### Update `eslint-plugin-zod` to 4.10.0

- Enabled `zod/prefer-string-length-over-min-max` to prefer `.length(n)` over matching `.min(n).max(n)` calls.

### Update `oxlint` to 1.80.0

## @2digits/oxlint-config@1.0.0

### Remove the opt-in Effect oxlint preset

- Dropped the `@2digits/oxlint-config/effect` entrypoint (`effectConfig` and `effectConfigFor`).
- Those rules needed an Oxlint binary patched by `effect-tsgo`; that path is no longer supported. Remove the import and drop `--oxlint` from `effect-tsgo patch`.

### Update `oxlint` to 1.79.0

- Enable all 22 category-specific React Compiler rules with Oxlint's native implementation.
- Projects may now report diagnostics from compiler categories that upstream leaves disabled.

### Turn off `no-redeclare`



### Turn off `prefer-destructuring`



### Enable `node/exports-style` and `node/no-mixed-requires`

- `node/exports-style` now errors with `module.exports`.
- `node/no-mixed-requires` is now an error.

## @2digits/oxlint-config@0.8.2

### Enable additional Effect lint rules

- Added checks for Effect context, generators, floating effects, schema members, and service types.

## @2digits/oxlint-config@0.8.1

### Update `eslint-plugin-zod` to 4.9.1



### Update `oxlint` to 1.78.0

## @2digits/oxlint-config@0.8.0

### Add an opt-in Effect preset for the `effecttsgo` plugin

- New `@2digits/oxlint-config/effect` entrypoint exporting `effectConfig`, which enables the
  `effecttsgo` plugin from `@effect/tsgo` in type-aware mode and configures 82 Effect rules
  (`missing-pipeable-signature`, `strict-boolean-expressions` and `strict-effect-provide` as
  warnings, the rest as errors).
- The preset is deliberately not part of `twoDigits`. Oxlint rejects the entire configuration with
  `Unknown plugin: 'effecttsgo'` when its binary is unpatched, so projects that do not use Effect
  are unaffected and keep linting as before.
- Also exports `effectConfigFor(files)`, which keeps the plugin enabled globally but restricts the
  rules to the given globs. Rules such as `async-function`, `process-env` and `node-builtin-import`
  judge plain TypeScript too, so a repository that mixes Effect and non-Effect packages should name
  its Effect sources rather than reporting unfollowable advice everywhere.
- The installed `oxlint`, `oxlint-tsgolint` and `@effect/tsgo` versions must match each other;
  `effect-tsgo patch` refuses to run otherwise. `@effect/tsgo@0.36.0` supports `oxlint@1.77.0` with
  `oxlint-tsgolint@7.0.2001`, which is what this repository's catalog pins. Set up a consumer with:

  ```sh
  pnpm add -D @effect/tsgo@0.36.0 oxlint@1.77.0 oxlint-tsgolint@7.0.2001
  ```

  then add `"prepare": "effect-tsgo patch --oxlint"` (append `--no-typescript` to leave TypeScript
  alone) and `export default withTwoDigits(effectConfig)`.

- `withTwoDigits` now accepts and returns `TwoDigitsConfig`, an `OxlintConfig` whose `plugins` also
  admits plugins registered by a binary patch, and appends each config's `overrides` in argument
  order. Previously `defu` prepended them, so a later config's override lost to an earlier one even
  though the documented contract is that later configs win.
- Effect rules that `@effect/tsgo` enables by default — `floating-effect`, `missing-effect-context`
  and the other 11 correctness rules — stay off, because this preset disables every Oxlint
  category. Add them to your own `rules` if you want them enforced.

## @2digits/oxlint-config@0.7.0

### Update oxlint to 1.77.0



### Use the native oxlint configuration API

- Replaced `@oxlint-types/define-config` with `defineConfig` and the rule types from `oxlint`
- Registered external JS plugin rules through a `DummyRuleMap` module augmentation

### Align rule settings with @2digits/eslint-config

- Matched the shared JavaScript, TypeScript, React, Node, Unicorn, Vitest, JSDoc, import, Oxc, and Zod rule settings
- Corrected the `react-perf/*` rule namespace and disabled the unsupported `one-var` rule

### Enforce property-style method signatures

- Enabled `method-signature-style` with the `property` option in both presets, so interface members are declared as `readonly foo: (…) => R` and keep parameters contravariant
- Disabled `switch-exhaustiveness-check` in both presets

### Adopt previously unconfigured oxlint rules

- Enabled `oxc/bad-match-all-arg`, `no-promise-executor-return` and `vitest/valid-title` with `ignoreTypeOfDescribeName`
- Enabled the newly available unicorn rules `empty-brace-spaces`, `explicit-timer-delay`, `import-style`, `no-array-fill-with-reference-type`, `no-confusing-array-with`, `prefer-export-from` and `prefer-single-call`
- Explicitly disabled the type-aware rules that stay off: `consistent-return`, `no-unsafe-type-assertion`, `prefer-readonly-parameter-types` and `strict-void-return`
- Turned off `no-shadow`, which is covered by the TypeScript-aware equivalent

## @2digits/oxlint-config@0.6.17

### Update eslint-plugin-zod to 4.9.0

- Added the new `zod/prefer-nullish` rule to the generated rule types

### Update @oxlint-types/define-config to 0.0.13



### Update oxlint to 1.76.0



### Require function declarations for named React components

- Enabled `react/function-component-definition` with `namedComponents: 'function-declaration'`

### Leave newly added oxlint rules unset

- Left `node/no-top-level-await` unset, so top-level `await` stays allowed in ESM
- Left `vitest/padding-around-test-blocks` unset, since formatting is handled by Oxfmt

## @2digits/oxlint-config@0.6.16

### Align rules and add Zod checks

Oxlint's newly supported React, TypeScript, Node.js, and JSDoc rules now match the corresponding ESLint configuration.

Zod schemas now receive the same checks through Oxlint's JavaScript plugin support. Config typings now use `oxlint-types`, and consumer overrides merge without dropping defaults.

### Update Oxlint and Oxfmt

- Updated `oxlint` to 1.75.0
- Updated `oxfmt` to 0.60.0

## @2digits/oxlint-config@0.6.15

### Support Effect Vitest test blocks

- Recognized `it.effect` and `it.scoped` as test blocks for Vitest expectation rules
- Recognized Effect assertion helpers when checking test expectations
- Updated `oxlint-tsgolint` to 0.25.0

# @2digits/oxlint-config

## 0.6.14

### Patch Changes

- bfb16bd: Update oxlint to 1.74.0 and generated rule types

  - Added generated types for new ESLint and Unicorn rules

## 0.6.13

### Patch Changes

- 3103077: Update oxlint to 1.72.0 and tighten destructuring checks

  - Updated `oxlint` to 1.72.0 and `oxlint-tsgolint` to 0.24.0
  - Enabled object and array checks for `eslint/prefer-destructuring` in the JavaScript config

## 0.6.12

### Patch Changes

- e88c38d: Update oxlint to 1.71.0 and generated rule types

  - Updated `typescript/consistent-generic-constructors` option syntax
  - Disabled newly unsupported Unicorn rules in the default config
  - Updated generated rule types for new Node, React, and Unicorn rules

## 0.6.11

### Patch Changes

- 433d415: Update oxlint to 1.69.0

  - Updated generated Oxlint rule types

## 0.6.10

### Patch Changes

- 0b1927b: Update oxlint to 1.68.0 and generated rule types

  - Updated `oxlint` to 1.68.0
  - Added `eslint/prefer-named-capture-group` to the disabled rule set
  - Updated generated types for new `eslint`, `jsdoc`, `typescript`, and `vue` rules

## 0.6.9

### Patch Changes

- 626d181: Update oxlint to 1.67.0 and generated rule types

  - Updated `oxlint` to 1.67.0
  - Added `unicorn/import-style` to the disabled rule set
  - Updated generated types for new `node`, `unicorn`, and `vue` rules

## 0.6.8

### Patch Changes

- 158630a: Update oxlint to 1.66.0 and oxlint-tsgolint to 0.23.0

  - Added `eslint/no-implicit-globals`, `eslint/prefer-arrow-callback`, `import/newline-after-import`, `vitest/padding-around-after-all-blocks` rules
  - Updated generated types

## 0.6.7

### Patch Changes

- 1389c83: Update oxlint to 1.64.0 and adjust rule configuration

  - Updated `oxlint` to 1.64.0
  - Added `eslint/prefer-regex-literals` to disabled rules
  - Updated `eslint/no-restricted-properties` configuration
  - Updated generated types with new rule definitions including `jsx_a11y/no-noninteractive-element-to-interactive-role`

## 0.6.6

### Patch Changes

- af1fdf7: Update oxlint to 1.63.0 and enable additional rules

  - Updated `oxlint` to 1.63.0
  - Added `eslint/logical-assignment-operators`, `eslint/no-restricted-properties`, and `eslint/require-unicode-regexp` rules
  - Added `unicorn/no-negated-condition` rule
  - Added 15+ new vitest rules including `vitest/no-standalone-expect`, `vitest/prefer-to-be`, and `vitest/valid-describe-callback`
  - Updated generated types with new rule definitions

## 0.6.5

### Patch Changes

- 943ce66: Enable additional unicorn rules

  - Added `unicorn/consistent-template-literal-escape`
  - Added `unicorn/no-anonymous-default-export`
  - Added `unicorn/no-process-exit`
  - Added `unicorn/no-useless-iterator-to-array`
  - Added `unicorn/no-useless-promise-resolve-reject`
  - Added `unicorn/require-module-specifiers`
  - Added `unicorn/switch-case-break-position`
  - Added `unicorn/throw-new-error`
  - Added type validation for unicorn rules

- 68924a9: Enable additional rules and add type validation

  - Added `eslint/capitalized-comments`
  - Added `eslint/complexity`
  - Added `eslint/curly`
  - Added `eslint/default-param-last`
  - Added `eslint/func-names`
  - Added `eslint/func-style`
  - Added `eslint/getter-return`
  - Added `eslint/grouped-accessor-pairs`
  - Added `eslint/guard-for-in`
  - Added `eslint/no-await-in-loop`
  - Added `eslint/no-negated-condition`
  - Added `eslint/no-return-assign`
  - Added `eslint/no-script-url`
  - Added `eslint/object-shorthand`
  - Added `eslint/prefer-object-spread`
  - Added `eslint/preserve-caught-error`
  - Added `import/no-absolute-path`
  - Added `import/no-empty-named-blocks`
  - Added `import/no-named-default`
  - Added type validation for `eslint`, `import`, and `oxc` rules

- 74e346a: Enable additional vitest rules

  - Added `vitest/consistent-test-it`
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

## 0.6.4

### Patch Changes

- e1f712a: Update oxlint to 1.62.0

  - Updated generated rule types with new rules from `eslint`, `jest`, `react`, `vitest`, and `vue` plugins

## 0.6.3

### Patch Changes

- 8837219: Update oxlint to 1.61.0

  - Added `typescript/explicit-member-accessibility` rule to generated types

## 0.6.2

### Patch Changes

- 9e37180: Update oxlint to 1.60.0

## 0.6.1

### Patch Changes

- 692a9b0: Update defu to 6.1.7

  - Updated `defu` to 6.1.7 in `@2digits/oxfmt-config` and `@2digits/oxlint-config`

## 0.6.0

### Minor Changes

- 00e6c97: Update oxlint to 1.59.0

  - Removed `import/no-unassigned-import` rule
  - Removed `import/unambiguous` rule
  - Removed `eslint/no-empty-function` rule
  - Removed `eslint/no-undef` rule
  - Removed `react_perf/jsx-no-new-array-as-prop` rule
  - Removed `react_perf/jsx-no-new-function-as-prop` rule
  - Removed `react_perf/jsx-no-new-object-as-prop` rule
  - Removed `typescript/unbound-method` rule
  - Changed `typescript/consistent-type-imports` to allow type annotations
  - Changed `typescript/no-confusing-void-expression` to ignore void operator
  - Changed `typescript/no-misused-promises` to disable void return checks
  - Updated generated types with new rules from oxlint 1.59.0

## 0.5.0

### Minor Changes

- 64ca9d5: Add React configuration support

  - Added new `reactConfig` with comprehensive React linting rules
  - Integrated React Perf plugin rules for performance optimization
  - Added React Compiler plugin support via `eslint-plugin-react-compiler`
  - Added Stylistic plugin support via `@stylistic/eslint-plugin` for JSX formatting
  - Exported React configuration in TypeScript preset

### Patch Changes

- 3a61988: Update defu to 6.1.6

## 0.4.0

### Minor Changes

- 43d3071: Enhance TypeScript linting rules

  - Change `consistent-type-assertions` from `angle-bracket` to `as` style
  - Add `interface` option to `consistent-type-definitions`
  - Add `fixMixedExportsWithInlineTypeSpecifier` option to `consistent-type-exports`
  - Add `prefer`, `disallowTypeAnnotations` options to `consistent-type-imports`
  - Add `fixToUnknown` and `ignoreRestArgs` options to `no-explicit-any`
  - Add `allowSingleExtends` option to `no-empty-interface`
  - Add `allowStaticOnly` option to `no-extraneous-class`
  - Add `ignoreArrowShorthand` option to `no-confusing-void-expression`
  - Add new rules: `no-confusing-non-null-assertion`, `no-dynamic-delete`, `no-extra-non-null-assertion`, `no-inferrable-types`, `no-invalid-void-type`, `no-misused-promises`, `no-mixed-enums`, `no-namespace`, `no-non-null-asserted-nullish-coalescing`, `no-unnecessary-boolean-literal-compare`, `no-unnecessary-qualifier`, `no-unnecessary-template-expression`, `no-unnecessary-type-arguments`, `no-unnecessary-type-assertion`, `no-unnecessary-type-constraint`, `no-unnecessary-type-conversion`, `no-unnecessary-type-parameters`, `no-unsafe-argument`

- 2cef142: Add oxc plugin rules and consolidate type-aware configuration

  - Added new `oxcConfig` with 20+ rules for catching common bugs and anti-patterns
  - New rules include: `approx-constant`, `bad-array-method-on-arguments`, `bad-bitwise-operator`, `bad-char-at-comparison`, `bad-comparison-sequence`, `bad-min-max-func`, `bad-object-literal-comparison`, `bad-replace-all-arg`, `branches-sharing-code`, `const-comparisons`, `double-comparisons`, `erasing-op`, `misrefactored-assign-op`, `missing-throw`, `no-accumulating-spread`, `no-barrel-file`, `no-const-enum`, `no-this-in-exported-function`, `number-arg-out-of-range`, `only-used-in-recursion`, `uninvoked-array-callback`
  - Consolidated type-aware rules into `typescriptRulesConfig` by enabling `typeAware: true` option
  - Removed separate `typeAwareConfig` file - all TypeScript rules now in one config
  - Added `node/handle-callback-err` rule to enforce error handling in callbacks
  - Added 20+ new TypeScript rules including `adjacent-overload-signatures`, `await-thenable`, `ban-tslint-comment`, `class-literal-property-style`, `consistent-indexed-object-style`, `consistent-type-assertions`, `no-array-delete`, `no-base-to-string`, `no-deprecated`, `no-duplicate-type-constituents`, `no-floating-promises`, `no-for-in-array`, `no-implied-eval`, `no-meaningless-void-operator`, `no-misused-spread`, `no-redundant-type-constituents`, `no-unnecessary-condition`, `no-unsafe-unary-minus`, `require-array-sort-compare`, `restrict-template-expressions`, `unbound-method`, and `dot-notation`

- b826d9d: Add more TypeScript linting rules

  - Added `typescript/prefer-reduce-type-parameter` rule
  - Added `typescript/prefer-regexp-exec` rule
  - Added `typescript/prefer-return-this-type` rule
  - Added `typescript/prefer-string-starts-ends-with` rule
  - Added `typescript/related-getter-setter-pairs` rule
  - Added `typescript/require-await` rule
  - Added `typescript/restrict-plus-operands` rule
  - Added `typescript/return-await` rule with `error-handling-correctness-only` option
  - Added `typescript/unified-signatures` rule
  - Added `typescript/use-unknown-in-catch-callback-variable` rule

### Patch Changes

- 64d6ea1: Add JSDoc linting rules and configuration

  - Added `jsdoc/check-tag-names` rule with typed option enabled
  - Added `jsdoc/require-param` rule to enforce parameter documentation
  - Added `jsdoc/require-yields` rule to enforce yield documentation
  - Added new JSDoc configuration to oxlint-config with equivalent rules

## 0.3.0

### Minor Changes

- 957e534: Expand lint rules and update oxlint to 1.58.0

  - Added 80+ new unicorn plugin rules for comprehensive code quality enforcement
  - Includes rules for: array methods (no-array-for-each, no-array-reduce, prefer-array-flat), best practices (consistent-assert, prefer-modern-dom-apis, prefer-node-protocol), and code style (consistent-function-scoping, prefer-ternary)
  - Updated prefer-ternary configuration to only-single-line for better readability
  - Disabled checkArguments and checkArrowFunctionBody in no-useless-undefined rule
  - Set checkAllIndexAccess: false in prefer-at rule for practical array indexing patterns
  - Updated vitest rules: changed `consistent-each-for` to use 'for' style, enabled `prefer-called-exactly-once-with`, `prefer-called-once`, `require-awaited-expect-poll`, and `require-mock-type-parameters`
  - Updated generated types with new rule definitions from oxlint 1.58.0

## 0.2.0

### Minor Changes

- 2d85163: Add new import rules

  - Added `import/no-amd` rule to disallow AMD `define` and `require` syntax
  - Added `import/no-anonymous-default-export` rule to require named default exports
  - Added `import/no-named-as-default` rule to prevent using exported name as local identifier
  - Added `import/no-named-as-default-member` rule to prevent using exported name as property of default
  - Added `import/unambiguous` rule to require unambiguous module dependencies
  - Updated `import/first` rule with `disable-absolute-first` option for more flexible import ordering
  - Disabled `import/unambiguous` for test files to allow ES module mocking

### Patch Changes

- 2d85163: Extract shared ignore patterns into @2digits/constants

  - Moved `ignorePatterns` array from `@2digits/oxlint-config` to `@2digits/constants` for reuse across packages
  - Updated `@2digits/oxfmt-config` to import `ignorePatterns` from `@2digits/constants` and added to default config
  - Updated `@2digits/oxlint-config` to depend on `@2digits/constants` and import `ignorePatterns` from there
  - Added new ignore patterns: `**/.agents/skills/**` and `**/fixtures/**`
  - Simplified `vite.config.ts` to use consolidated ignore patterns from shared constants

- 2d85163: Add additional JavaScript lint rules

  - Added `no-useless-concat`, `no-useless-return`, `operator-assignment`, `prefer-destructuring`, `prefer-numeric-literals`, `prefer-object-has-own`, `preserve-caught-error`, `radix`, and `require-yield` rules to the JavaScript config

- 2d85163: Add `arrow-body-style` and `sort-vars` JavaScript lint rules

  - Added `arrow-body-style` rule with `as-needed` option to enforce concise arrow function bodies
  - Added `sort-vars` rule to enforce alphabetical sorting of variable declarations within the same block
  - Reordered rules alphabetically (no functional change)

- Updated dependencies [2d85163]
  - @2digits/constants@1.1.18

## 0.1.1

### Patch Changes

- cd7f884: Reorganize TypeScript rules between type-aware and non-type-aware configs

  - Moved `consistent-type-exports`, `no-array-delete`, `no-deprecated`, and `no-unnecessary-condition` to `typeAwareConfig` (require type information)
  - Moved `no-non-null-asserted-optional-chain`, `no-this-alias`, `no-unnecessary-parameter-property-assignment`, `no-unsafe-declaration-merging`, `no-useless-empty-export`, and `triple-slash-reference` to `typescriptRulesConfig` (do not require type information)
  - Added `typescript/no-deprecated` and `typescript/no-unnecessary-condition` rules to type-aware config

- 1b758b7: Update oxlint-tsgolint to 0.18.1
- 841c323: Update oxlint-tsgolint to 0.17.4

## 0.1.0

### Minor Changes

- c0528d4: Add generated type definitions for type-safe rule configuration

  - Added `scripts/generate-types.ts` that extracts rule metadata from oxlint CLI and generates `src/types.gen.d.ts` with JSDoc-annotated `RuleOptions` and `RuleName` types
  - Added `defineTypedConfig` wrapper that uses `RuleOptions` to catch rule name misconfigurations at compile time; replaces all internal `defineConfig` usages
  - Exported `TypedOxlintConfig`, `RuleOptions`, and `RuleName` from the package root
  - Added `types:generate` script to `package.json`
  - Added new `nodeConfig` with `node/no-exports-assign`, `node/no-new-require`, and `node/no-path-concat` rules included in base config
  - Updated all rules in `javascript.ts` to use fully-qualified `eslint/` prefixes required by oxlint's plugin-scoped rule names
  - Expanded eslint, import, unicorn, and typescript rulesets with ~40 additional rules
  - Added vitest globals to the test files override
  - Added `browser: true` and `node: true` to `env` in base config

- c5af9ba: Add `@2digits/oxlint-config` package
  - Added new `@2digits/oxlint-config` package providing an opinionated Oxlint configuration for 2digits projects
  - Exported `twoDigits` config (base + TypeScript rules + type-aware rules + vitest rules) and `withTwoDigits()` for project-level extension via `extends`
  - Included curated rule sets for `javascript`, `typescript`, `unicorn`, `import`, `vitest`, and `type-aware` categories
  - Added `defu`-based deep merge so consumer configs override 2digits defaults without losing unconfigured rules
  - Added a `rules:check` script to verify all enabled rules still exist in the installed oxlint version
  - Wired `lint:oxlint` Turborepo task that depends on a fresh `@2digits/oxlint-config#build` before running
