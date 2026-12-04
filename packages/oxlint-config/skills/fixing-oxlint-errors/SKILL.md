---
name: fixing-oxlint-errors
description: Fixes @2digits/oxlint-config lint failures the intended way, rule by rule. Use when oxlint reports errors, after upgrading @2digits/oxlint-config, or before disabling a rule or adding an override.
---

# Fixing @2digits/oxlint-config failures

A lint failure is fixed when the code does what the rule asks for. Silencing it (a cast, a `!`, an `oxlint-disable`
comment, an `'off'` override) only hides it. Each rule has a page in [`rules/`](rules) with failing code, the fix the
config expects, and the shortcuts to leave alone; [RULES.md](RULES.md) is the index.

## Workflow

1. **Run the project's lint script** (`pnpm lint`, or `oxlint .` at the root). Diagnostics name rules as
   `plugin(rule)`, such as `typescript(no-unsafe-call)`. Config keys write the same rule as `typescript/no-unsafe-call`.
   Core rules shown as `eslint(curly)` are configured as plain `curly`.
2. **Apply the autofixes**: run the script's fix variant (`pnpm lint:fix`, or `oxlint . --fix`) until a run changes
   nothing more (usually two runs: one fix can make room for the next), and read the diff. Spacing
   (`2digits/padding-line-between-statements`), `curly`, `typescript/array-type` and `typescript/consistent-type-imports`
   are mechanical. Commit them on their own, so the remaining fixes are reviewable. Two fixes need a check first:
   - The Effect String fixes (`2digits/prefer-data-first-call`, and `Str.hasNonWhitespace` from
     `2digits/prefer-direct-effect-combinators`) produce APIs that exist from `effect` 4.2.0 on. Upgrade `effect` before
     applying them; on an older version they produce code that does not compile.
   - `unicorn/prefer-dom-node-text-content` rewrites Playwright's `locator.innerText()` to `textContent()`, which
     returns hidden text and `string | null`. Scope the rules for Playwright files first (see below).
3. **Separate environment failures from lint failures.** Type-aware rules need the project to type-check. Reports of
   an `error` typed value (``Unsafe member access .x on an `error` typed value``) and `typescript(TS2307)`-style
   diagnostics mean a module did not resolve: run the project's codegen or build (GraphQL, OpenAPI, Prisma, route
   types), then lint again. No code change fixes these.
4. **Fix every remaining rule** with its page: `typescript(no-unsafe-call)` is `rules/typescript/no-unsafe-call.md`,
   `eslint(curly)` is `rules/eslint/curly.md`. Work rule by rule: the same rule usually has the same fix across files.
   For a rule without a page, read its documentation: built-in rules at
   `https://oxc.rs/docs/guide/usage/linter/rules/<plugin>/<rule>` (core rules under `eslint/`), and `2digits/*` rules
   in `node_modules/@2digits/oxlint-plugin/README.md`.
5. **Lint again until the run is clean**, then run the project's type check and tests: several fixes change runtime
   behavior on purpose, such as `Effect.catch` in place of `Effect.catchCause`, or `toStrictEqual` in place of `toEqual`.

## When an override is the right fix

The config's rules describe application and library code. An override is right when a whole category of files
follows a different contract, not when one file is inconvenient:

- **Playwright and other non-Vitest tests** that match `*.spec.ts`: point the Vitest rules at the Vitest files only,
  with `twoDigits({ vitest: { files: ['src/**/*.spec.ts'] } })`. Playwright's `test` API then stops tripping `vitest/*`
  rules. For the end-to-end directory only, turn off `no-await-in-loop` (the steps share one page) and
  `unicorn/prefer-dom-node-text-content` (Playwright's `innerText()` is not the DOM property), with a comment that says
  so.
- **Generated code**: ignore it with `twoDigits({ ignores: { ignores: ['src/generated/**'] } })`.
- **Framework files with their own globals**: `.astro` files need
  `{ files: ['**/*.astro'], env: { astro: true } }`.

Write each override as a flat config object passed after the options (`twoDigits(options, { files, rules })`), scoped
with `files`, with a comment that states why those files differ. For a single justified exception, use
`// oxlint-disable-next-line <rule> -- <reason>` on that line. The config reports unused disable directives, so delete
a directive once the code no longer needs it.
