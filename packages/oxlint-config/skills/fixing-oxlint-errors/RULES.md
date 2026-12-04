# Fixes per rule

Each rule has its own page under [`rules/`](rules), named after the plugin and rule in the diagnostic:
`typescript(no-unsafe-call)` is [`rules/typescript/no-unsafe-call.md`](rules/typescript/no-unsafe-call.md), and core
rules such as `eslint(curly)` are under `rules/eslint/`. A page shows code that fails the rule, the fix the config
expects, and the shortcuts that only hide the failure. Every example is linted against the config, so a `fails`
example reports the rule and a `passes` example is clean.

Rules marked **autofix** are fixed by `oxlint --fix`; review their diff like any other change.

## Type safety

Fix these where a value enters the program (`JSON.parse`, `fetch`, `process.env`, an untyped library), not with casts.

- [`typescript/no-unsafe-argument`](rules/typescript/no-unsafe-argument.md),
  [`no-unsafe-assignment`](rules/typescript/no-unsafe-assignment.md),
  [`no-unsafe-call`](rules/typescript/no-unsafe-call.md),
  [`no-unsafe-member-access`](rules/typescript/no-unsafe-member-access.md),
  [`no-unsafe-return`](rules/typescript/no-unsafe-return.md): type `any` as `unknown` and narrow it, or decode it with
  a schema. An `error` typed value means an import did not resolve.
- [`typescript/strict-boolean-expressions`](rules/typescript/strict-boolean-expressions.md): write the comparison you
  mean, such as `count > 0`.
- [`typescript/no-non-null-assertion`](rules/typescript/no-non-null-assertion.md): narrow with an early return or
  `assert.ok` instead of `!`.
- [`typescript/no-unnecessary-condition`](rules/typescript/no-unnecessary-condition.md): delete the check, or fix the
  type that says it can't fail.
- [`typescript/no-redundant-type-constituents`](rules/typescript/no-redundant-type-constituents.md): pick the type that
  is true; `string & Record<never, never>` keeps suggestions.
- [`typescript/no-invalid-void-type`](rules/typescript/no-invalid-void-type.md): `undefined` outside return types.
- [`typescript/no-meaningless-void-operator`](rules/typescript/no-meaningless-void-operator.md): assert the type
  instead of `void x`.
- [`typescript/array-type`](rules/typescript/array-type.md) (**autofix**): `Array<T>` and `ReadonlyArray<T>`.
- [`typescript/consistent-type-imports`](rules/typescript/consistent-type-imports.md) (**autofix**): type-only imports.
- [`typescript/prefer-regexp-exec`](rules/typescript/prefer-regexp-exec.md) (**autofix**): `/re/.exec(text)`.
- [`typescript/prefer-string-starts-ends-with`](rules/typescript/prefer-string-starts-ends-with.md) (**autofix**):
  `startsWith` and `endsWith`.

## Control flow and structure

- [`no-await-in-loop`](rules/eslint/no-await-in-loop.md): `Promise.all` for independent work; a disable comment with a
  reason for sequential steps.
- [`complexity`](rules/eslint/complexity.md): lookup tables and named functions, not a higher limit.
- [`curly`](rules/eslint/curly.md) (**autofix**): braces on every body.
- [`func-style`](rules/eslint/func-style.md): `function` declarations.
- [`func-names`](rules/eslint/func-names.md): arrow callbacks or named function expressions.
- [`arrow-body-style`](rules/eslint/arrow-body-style.md) (**autofix**): return the expression directly.
- [`prefer-template`](rules/eslint/prefer-template.md) (**autofix**): template literals.
- [`no-promise-executor-return`](rules/eslint/no-promise-executor-return.md): a block body for the executor.
- [`no-restricted-properties`](rules/eslint/no-restricted-properties.md): typed access instead of `Reflect.get`.
- [`capitalized-comments`](rules/eslint/capitalized-comments.md) (**autofix**): capitalized prose; delete
  commented-out code.
- [`no-control-regex`](rules/eslint/no-control-regex.md): `/\p{Cc}/u`.
- [`no-useless-escape`](rules/eslint/no-useless-escape.md): drop the backslash.
- [`no-undef`](rules/eslint/no-undef.md): give framework files their environment, such as `env: { astro: true }`.
- [`boolean/no-negated-conjunction`](rules/boolean/no-negated-conjunction.md) (**autofix**): `!a || !b`.
- [`jsdoc/require-param`](rules/jsdoc/require-param.md): document every parameter and destructured property.

## Unicorn

- [`unicorn/no-null`](rules/unicorn/no-null.md): `undefined` for "no value".
- [`unicorn/no-await-expression-member`](rules/unicorn/no-await-expression-member.md): assign the awaited value first.
- [`unicorn/import-style`](rules/unicorn/import-style.md): `import path from 'node:path'`.
- [`unicorn/no-array-reduce`](rules/unicorn/no-array-reduce.md): the purpose-built helper or a loop.
- [`unicorn/no-array-reverse`](rules/unicorn/no-array-reverse.md): `toReversed()`.
- [`unicorn/prefer-type-error`](rules/unicorn/prefer-type-error.md) (**autofix**): `TypeError` after a type check.
- [`unicorn/prefer-ternary`](rules/unicorn/prefer-ternary.md): one ternary for a two-branch assignment.
- [`unicorn/explicit-length-check`](rules/unicorn/explicit-length-check.md) (**autofix**): `length > 0`.
- [`unicorn/consistent-existence-index-check`](rules/unicorn/consistent-existence-index-check.md) (**autofix**):
  `index !== -1`.
- [`unicorn/prefer-string-replace-all`](rules/unicorn/prefer-string-replace-all.md) (**autofix**): `replaceAll`.
- [`unicorn/prefer-spread`](rules/unicorn/prefer-spread.md) (**autofix**): `[...iterable]`.
- [`unicorn/prefer-global-this`](rules/unicorn/prefer-global-this.md): `globalThis`.
- [`unicorn/prefer-query-selector`](rules/unicorn/prefer-query-selector.md): `querySelector`.
- [`unicorn/prefer-dom-node-dataset`](rules/unicorn/prefer-dom-node-dataset.md) (**autofix**): `dataset`.
- [`unicorn/prefer-dom-node-text-content`](rules/unicorn/prefer-dom-node-text-content.md) (**autofix**):
  `textContent`; turn it off for Playwright tests first.
- [`unicorn/relative-url-style`](rules/unicorn/relative-url-style.md) (**autofix**): no leading `./`.
- [`unicorn/escape-case`](rules/unicorn/escape-case.md) (**autofix**): `\u001B`.
- [`unicorn/no-hex-escape`](rules/unicorn/no-hex-escape.md): `\u001B` instead of `\x1B`.
- [`unicorn/numeric-separators-style`](rules/unicorn/numeric-separators-style.md) (**autofix**): `10_000_000`.

## Tests

When Playwright or another runner owns some `*.spec.ts` files, scope the Vitest rules first (see SKILL.md).

- [`vitest/consistent-test-filename`](rules/vitest/consistent-test-filename.md): rename to `.spec.ts`.
- [`vitest/consistent-test-it`](rules/vitest/consistent-test-it.md) (**autofix**): `it`, not `test`.
- [`vitest/require-top-level-describe`](rules/vitest/require-top-level-describe.md): wrap tests in a `describe`.
- [`vitest/prefer-lowercase-title`](rules/vitest/prefer-lowercase-title.md) (**autofix**): lowercase titles.
- [`vitest/max-expects`](rules/vitest/max-expects.md): one structured assertion, or split the test.
- [`vitest/prefer-strict-equal`](rules/vitest/prefer-strict-equal.md): `toStrictEqual`.
- [`vitest/prefer-to-be-truthy`](rules/vitest/prefer-to-be-truthy.md),
  [`vitest/prefer-to-be-falsy`](rules/vitest/prefer-to-be-falsy.md): `toBeTruthy()` and `toBeFalsy()`.
- [`vitest/prefer-expect-resolves`](rules/vitest/prefer-expect-resolves.md) (**autofix**):
  `await expect(promise).resolves`.
- [`vitest/consistent-each-for`](rules/vitest/consistent-each-for.md): `it.for` with destructured cases.

## Effect and 2digits rules

Read a rule's full description in `node_modules/@2digits/oxlint-plugin/README.md` when its page is not enough.

- [`2digits/padding-line-between-statements`](rules/2digits/padding-line-between-statements.md) (**autofix**): a blank
  line between statements.
- [`2digits/prefer-data-first-call`](rules/2digits/prefer-data-first-call.md) (**autofix**, needs `effect` 4.2.0):
  `Str.startsWith(value, 'x')`.
- [`2digits/prefer-direct-effect-combinators`](rules/2digits/prefer-direct-effect-combinators.md) (**autofix**, needs
  `effect` 4.2.0): the one-step combinator.
- [`2digits/no-cause-blind-catch`](rules/2digits/no-cause-blind-catch.md): `Effect.catch`, or read the Cause.
- [`2digits/prefer-effect-match`](rules/2digits/prefer-effect-match.md): a typed lookup object, or `Match` in Effect
  code.
- [`2digits/no-manual-tag-comparison`](rules/2digits/no-manual-tag-comparison.md): `Match.tagsExhaustive`.
- [`2digits/no-single-use-private-function`](rules/2digits/no-single-use-private-function.md): inline the helper.
- [`2digits/ban-error-string`](rules/2digits/ban-error-string.md): `new Error('…', { cause: error })`.

## Configuration diagnostics

- `Unused oxlint-disable directive`: the comment disables a rule that no longer reports there. Delete the comment.
