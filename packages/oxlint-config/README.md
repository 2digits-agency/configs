# @2digits/oxlint-config

Like `@2digits/eslint-config`, the default export `twoDigits(options, ...userConfigs)` builds the config from named
[oxlint-flat-config](https://github.com/liangmiQwQ/oxlint-flat-config) objects (`2digits:javascript`,
`2digits:typescript/rules`, ...). The `ts`, `react`, `vitest`, `zod` and `alchemy` configs are enabled when their
package (`@alchemy.run/domain` for `alchemy`) is installed, and accept `overrides` for their rules. Your flat config
objects apply after the built-in ones; later objects win, like ESLint:

```ts
import { twoDigits } from '@2digits/oxlint-config';

export default twoDigits(
  {
    ignores: { ignores: ['generated/**'] },
    react: true,
    vitest: { files: ['**/*.check.ts'] },
  },
  { options: { reportUnusedDisableDirectives: 'allow' } },
  { files: ['scripts/**'], rules: { 'no-console': 'off' } },
);
```

## Agent skill: fixing lint failures

The package ships the `fixing-oxlint-errors` agent skill. It tells an agent, per rule, how the config expects a
failure to be fixed, which shortcuts only hide it, and when a scoped override is the right fix, such as Vitest rules
on Playwright tests. pnpm 12.11 and later links it into your agent skill directories on install once you approve it
with `pnpm approve @2digits/oxlint-config`, or add this to `pnpm-workspace.yaml`:

```yaml
permissions:
  '@2digits/oxlint-config':
    skills: true
```

Without pnpm, install it with the [skills](https://www.skills.sh/) CLI:

```sh
npx skills add 2digits-agency/configs --skill fixing-oxlint-errors
```

Each rule has a page in `skills/fixing-oxlint-errors/rules/` with failing code and the expected fix. The package's
tests lint every example against the config, so a page can't drift from what the rule reports.

## React web checks

Enable the web profile explicitly with `twoDigits({ react: { web: true } })`. These additional web checks stay off by
default for React Native projects; installing `react-dom` does not enable the web profile automatically.

The profile enables 15 native `jsx-a11y` rules covering ARIA validity, required role properties, keyboard interaction,
focus, image alt text, associated labels, document language and iframe titles. It also enables
`react/no-unknown-property`, with only `cmdk-input-wrapper` allowed for the cmdk wrapper convention.
All new checks are errors; the existing `denyWarnings: true` policy is unchanged. No React Doctor dependency is added.

Web checks inherit `react.files` (TypeScript and TSX by default). Use `react.web.files` to select only web files in a
mixed web/native repository, and `react.web.overrides` to tune web rules:

```ts
export default twoDigits(
  {
    react: {
      web: {
        files: ['apps/web/**/*.{ts,tsx}', 'packages/web-ui/**/*.{ts,tsx}'],
        overrides: { 'jsx-a11y/label-has-associated-control': ['error', { controlComponents: ['Input'] }] },
      },
    },
  },
  { settings: { 'jsx-a11y': { components: { Label: 'label', Input: 'input' } } } },
);
```

Map only components whose props actually follow the corresponding HTML contract. Consumer flat configs still apply
last. `react.overrides` controls the general React rules; use `react.web.overrides` for the web profile's rules.

The general React preset also rejects nested component definitions with `react/no-unstable-nested-components`.
`allowAsProps: true` preserves translation callbacks and render props; inline component props are deliberately not
rejected by this rule. The existing React Compiler checks, including `react/static-components`, remain enabled.

## Trial: unsafe class instance assignments

With Oxlint 1.95 or later, try `typescript/no-unsafe-class-instance-assignment` in a separate lint run before enabling it
in CI. It reports structurally compatible objects used where a class instance is expected, including test doubles that
never ran the constructor. Instances created with `new` are still accepted.

For the trial, set the rule to `warn` through `ts.overrides` and pass `{ options: { denyWarnings: false } }` as a second
argument to `twoDigits`. The preset treats warnings as failures by default, so keep that override out of the regular CI
config: it affects all warnings, not just this rule.

## Opt-in: UI components over text glyphs

Use `2digits/no-non-ascii` to catch glyphs used in place of icons, controls, or visual indicators. For example, use a
button with an icon component instead of a bare arrow glyph for a navigation action. The rule flags literal symbols
and emoji, plus the bullets, middle dot and ellipsis, also in comments and strings. Letters with accents, currency
signs and other punctuation are allowed. It stays off by default, because a symbol can also be intentional text.

```ts
import { twoDigits } from '@2digits/oxlint-config';

export default twoDigits({}, { rules: { '2digits/no-non-ascii': 'warn' }, options: { denyWarnings: false } });
```

`denyWarnings: false` keeps warnings from failing the lint run. This option applies to all warnings, not just this rule.

## Shared defaults

The default preset enables `2digits/padding-line-between-statements`: statements require a blank line between them,
including variable declarations, control flow, and returns. Consecutive imports may stay grouped; existing import
group spacing is preserved. Run Oxlint with `--fix` to insert missing blank lines.

Override the rule through `twoDigits({}, { rules: { '2digits/padding-line-between-statements': 'off' } })`, or supply your own
spacing policies in its rule options.

The shared preset keeps `capitalized-comments` enabled for ordinary prose, but preserves case-sensitive
`fallow-ignore` suppression directives, including `fallow-ignore-next-line` and `fallow-ignore-file`.
The exception matches the directive family at the start of a comment; prose mentioning a directive remains checked.

The native autofix regression loads the built default export (`twoDigits()`) without consumer overrides and checks both
directive spellings byte-for-byte after two autofix passes. It also verifies lowercase prose is reported and fixed,
already capitalized prose is unchanged, and similarly named prose is still fixed.

Verified with the package's native **Oxlint 1.86.0** and Node.js 24.21.0. Vite+ 1.0.0 bundles Oxlint 1.85.0 separately;
the regression invokes the package's Oxlint CLI directly and removes Vite+'s `VP_VERSION` loader selection and
`NAPI_RS_NATIVE_LIBRARY_PATH` binary override from its child environment. This verifies comment preservation,
not Fallow's dead-code analysis.

After building the workspace, run the package's tests with `vpr test` from this directory.
