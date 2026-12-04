# @2digits/oxlint-plugin

Custom [Oxlint JavaScript plugin](https://oxc.rs/docs/guide/usage/linter/writing-js-plugins.html) rules used by
`@2digits/oxlint-config`.

The recommended set is enabled by default by `@2digits/oxlint-config`. The opt-in `prefer-effect-filesystem` and
`prefer-effect-path` rules are excluded because the configured `@effect/tsgo/nodeBuiltinImport` diagnostic already
enforces those imports more broadly. `prefer-effect-http-status` is recommended at `warn`, because it only names
well-known numbers (see [Effect HTTP modules](#effect-http-modules)); every other recommended rule is an error. To
register the plugin directly:

```ts
import { defineConfig } from 'oxlint';

import { recommendedRules } from '@2digits/oxlint-plugin';

export default defineConfig({
  jsPlugins: [{ name: '2digits', specifier: import.meta.resolve('@2digits/oxlint-plugin') }],
  rules: recommendedRules,
});
```

## Rules

The package exports all rules as `rules`, their names as `RuleName`, and the default configuration as
`recommendedRules`.

- Copied and adapted Effect practices: `avoid-data-tagged-error`, `ban-error-string`,
  `effect-promise-vs-trypromise`, `no-logging-in-catch`, and `throw-in-effect-gen`.
- Effect modules over native or hand-written logic: `prefer-effect-predicate`, `prefer-effect-array-ops`,
  `prefer-effect-number`, `prefer-equal`, and `prefer-struct-assign`. See
  [Effect modules over native logic](#effect-modules-over-native-logic).
- Direct Effect combinators: `prefer-direct-effect-combinators` replaces indirect Option, Array, Result, Filter and
  String chains with the API that does the same in one step, and `prefer-data-first-call` calls String APIs data-first.
  See [Direct Effect combinators](#direct-effect-combinators).
- Syntax-safe Effect diagnostics proposed in open `Effect-TS/tsgo` issues: the remaining `cors-*`, `dual-*`,
  `no-*`, `prefer-*`, `preserve-*`, and `require-*` Effect rules.
- Effect v4 API guidance for Array, DateTime, Duration, binary encodings, FileSystem, Filter, Headers, Match, Path, and Url,
  plus interruptible `Effect.tryPromise` thunks. Cookies, HttpMethod, HttpStatus, UrlParams and status range checks are covered
  in [Effect HTTP modules](#effect-http-modules).
- Structured text formats: `prefer-effect-ndjson`, `prefer-effect-csv`, and `prefer-effect-format-parser`. See
  [Effect encoding formats](#effect-encoding-formats).
- Effect encoding streams and archives: `prefer-effect-sse`, `no-manual-sse`, and `prefer-effect-archive`. See
  [Server-Sent Events and archives](#server-sent-events-and-archives).
- Exact numbers, money and text diffs: `prefer-effect-exact-numbers`, `require-big-decimal-money`, and
  `prefer-effect-text-diff`. See [Exact numbers, money and text diffs](#exact-numbers-money-and-text-diffs).
- Effect and Alchemy import policy: namespace imports from PascalCase submodule entrypoints, canonical Effect aliases,
  and no root-barrel module imports. `@effect/vitest`, the Effect Atom packages (`@effect/atom*`, `@effect-atom/*`) and lowercase unstable barrels
  are intentionally exempt.
- Alchemy v2 practices: every other `alchemy-*` rule.
- Alchemy Domain modeling rules from the `@alchemy.run/domain` agent skill: the `alchemy-domain-*` rules. See
  [Alchemy Domain models](#alchemy-domain-models).
- UI components over text glyphs: opt in to `2digits/no-non-ascii` to flag literal symbols and emoji anywhere in the
  source, including comments, strings, and JSX: arrows, check marks, math signs, emoji sequences, and the bullets,
  middle dot and ellipsis that are drawn as separators. Letters with accents, currency signs, `©`, `®`, `™`, `°`, and
  other punctuation such as typographic quotes and dashes are text and are allowed. Use an icon component for a
  decorative arrow or a semantic control for an action, rather than encoding the same glyph as an escape or HTML
  entity. The rule reports each glyph by its first code point and does not autofix.
- Schema compiler hoisting from t3code: `no-inline-schema-compile` reports `Schema.decode*`, `Schema.encode*`,
  `Schema.is`, and `Schema.asserts` compilers that are built and invoked inside a function body when their schema
  could be hoisted to module scope.
- Typed dual APIs: `require-dual-type-arguments` reports every `Function.dual` call without type arguments in
  TypeScript files, also as
  `dual` imported from `effect/Function` and with an existing function such as `Fn.dual(2, BigDecimal.divideUnsafe)`.
  Without them TypeScript does not check the implementation against an annotation on the constant (inline parameters
  become `any`), and the data-last form returns `any`. Write
  `Fn.dual<(that: B) => (self: A) => R, (self: A, that: B) => R>(2, (self, that) => …)` instead, which types both forms
  and infers the parameters.
- Log results: `no-effect-as-on-log` reports `Effect.as`, `Effect.asSome` and `Effect.asVoid` applied to an
  `Effect.log*` or `Console.*` log effect (`.pipe(Effect.as(x))`, `pipe(log, Effect.as(x))` or data-first). Write
  `Effect.gen` that `yield*`s the log and returns the value instead.
- Dropped causes: `preserve-caught-error` reports `Effect.mapError`, `Effect.catch` and `Effect.catchCause` handlers
  (and the v3 `catchAll`), and the `catch` option of `Effect.try`/`Effect.tryPromise`, that construct a new error
  without passing in the failure they receive. It counts `new XError(…)` and `XError.make(…)` anywhere in the handler,
  and any PascalCase class the handler returns, passes to `Effect.fail` or `yield*`s, such as `new BadRequest(…)`.
  Classes from Effect imports, such as `SchemaIssue.InvalidValue`, only count by their `Error` suffix. A
  handler is exempt when the step right before it is an `Effect.tapError` or `Effect.tapCause` whose handler is, or
  returns, an `Effect.log*` or `Console.*` call with the failure: in the same `.pipe`, `pipe` or `Effect.fn` pipeline, a
  receiving `.pipe`, or the source of a data-first call. Only `Effect.map`, `Effect.as*` and `Effect.withSpan` may sit
  in between; any other step, such as `Effect.flatMap`, can add a failure the tap never logged. An `Effect.catchCause`
  handler also receives defects, so only `Effect.tapCause` exempts it. The `catchCause`, `.make`, PascalCase and logging cases are adapted from anti-slop's
  [`require-cause-when-narrowing`](https://github.com/K-Mistele/anti-slop/blob/main/src/effect/rules/require-cause-when-narrowing.ts);
  unlike upstream, a tap that does not log the failure, or that only logs one tag, does not exempt the handler.
- Cause-blind recovery: `no-cause-blind-catch` reports `Effect.catchCause`, `Effect.matchCause`,
  `matchCauseEffect` and their Eager variants whose failure handler ignores the Cause: no parameter, an `_` parameter,
  or one the body never reads. Such a handler also recovers from defects and from interruptions inside the cause, such
  as a joined fiber that was interrupted, in the same way as from a typed failure, and the cause is gone. (When the
  fiber running it is interrupted, the handler is skipped.) It suggests `Effect.catch`, `match`, `matchEffect` or
  `matchEager`, which let defects through; otherwise read the Cause, log it, or select causes with
  `Effect.catchCauseIf`. A handler right after an `Effect.tapCause` step, or on a data-first `self` that is one, is
  exempt, and so are test files. A handler that also builds a new error without the Cause is reported by
  `preserve-caught-error` too; reading the Cause fixes both.
- Local dates: `no-utc-iso-slicing` reports `.slice`, `.substring`, `.substr`, `.split`, `.replace` and `.replaceAll`
  on `x.toISOString()` or `DateTime.formatIso(x)`, and the matching `effect/String` steps in `pipe`, `flow` and
  `.pipe`. Both strings are UTC, so a sliced date is the previous day just after midnight in Europe/Amsterdam. Format
  in an explicit zone with `DateTime.setZone` and `DateTime.formatIsoDate`/`formatIsoZoned`, or `Intl.DateTimeFormat`
  with `timeZone`. It runs in every file, with or without Effect, and `@2digits/eslint-plugin` ships the same rule.
- React Server Components directives: `valid-directive` reports misspelled directives such as `'use Client'` or
  `'use  server'`, which silently do nothing, and `no-export-all-in-client` reports `export *` in a `'use client'`
  module, which Next.js rejects at build time.
- Schema chain style: `consistent-schema-pipe` applies Schema modifiers and data-last steps with `.pipe(...)`
  (`Schema.String.pipe(Schema.optionalKey)`) and calls Schema wrappers such as `Schema.Array(...)` directly. See
  [ADR 0001](../../docs/adr/0001-schema-modifiers-pipe-wrappers-call.md).
- React hydration: `no-browser-api-in-render` reports reads of `window`, `document`, `navigator`, `localStorage` and
  `sessionStorage` (also through `globalThis`) in a component or hook body, or in a `useState`, `useReducer` or
  `useMemo` callback, even behind a `typeof window` guard. Effects, event handlers, other callbacks and
  `useSyncExternalStore` snapshots are allowed. Components are PascalCase functions that contain JSX; hooks are `use*`
  functions. The same rule is `react-extra/no-browser-api-in-render` in `@2digits/eslint-config`.

See each rule's `meta.docs.url` for its upstream rule, issue, or framework documentation. Copied-code attribution is in
[`NOTICE`](./NOTICE).

## Alchemy Domain models

The `alchemy-domain-*` rules check the conventions that keep an [`@alchemy.run/domain`](https://alchemy.run/domain)
model correct. They only look at calls on a `@alchemy.run/domain` import, so other code is unaffected.

- `alchemy-domain-pure-decide` reports time (`Date()`, `Date.now()`, `new Date()`, `Clock.*`, `DateTime.now`,
  `Jwt.verify`), randomness (`Math.random()`, `crypto.randomUUID()`, `Random.*`, `SecureRandom.*`, and the
  `effect/crypto` and `effect/jose` APIs that generate keys, nonces or signatures, such as `Aead.Aead`, `Jwk.generateKeyPair`
  and `Jws.sign`) and I/O (`fetch`, `Effect.promise`, `Effect.tryPromise`, `Jwks.Jwks`) inside an aggregate's `decide`
  handlers. Deterministic crypto (`Digest`, `Mac`, `Kdf`, `KeyFormat`, `Jws.verify`) is allowed. Read time from `decide`'s `now` argument and call external systems from a policy or saga.
- `alchemy-domain-total-handlers` reports `throw` and `Option`/`Result` `getOrThrow*` inside an aggregate's `evolve` and
  `reply` or a view's `evolve`. Keep any state the event can't follow instead. In `decide` it reports them too: return a
  rejection instead.
- `alchemy-domain-require-view-version` requires `version` on every `Domain.View`, so a change to what the view computes
  sits next to the number that must be bumped for the deploy to rebuild it. `version: 0` keeps the current default.
- `alchemy-domain-block-file-name` requires one block per file, named after its kind (`Account.aggregate.ts`,
  `WithdrawMoney.command.ts`, `FraudCheck.external.ts`, `CurrentActor.context.ts`). Events and rejections may share
  the file of the command, external system or stream that uses them; in their own `.event.ts` or `.rejection.ts` file, one per file. Test and story files are skipped.
- `alchemy-domain-pure-imports` restricts block files (`*.aggregate.ts`, `*.command.ts`, `*.query.ts`, ...) that
  import `@alchemy.run/domain` to relative imports, `effect`, `@alchemy.run/domain` and `@alchemy.run/domain/Story`.
  Entrypoints that host or publish the model (`/Cloudflare`, `/Http`, `/Ai`, `/Cli`) belong in the server package.
- `alchemy-domain-require-description` requires a `{ description }` as the last argument of every declaration
  (`Domain.RequestContext` excepted). `toMcp` tools, `toCli` help and the `toHttpApi` OpenAPI document show it. Test and
  story files are skipped.
- `alchemy-domain-api-explicit-members` requires a `Domain.Api` to list `commands`, `views`, `streams` and `queries`. A
  kind it leaves out is served whole, including whatever the model gains later; write `[]` for none.
- `alchemy-domain-event-name` warns about events named after a field change (`*Changed`, `*Updated`, `*Modified`,
  `*Set`) and commands named after a field they set (`Set*`, `Update*`, `Change*`, `Modify*`). Name the business fact
  instead: `MoneyWithdrawn`, not `BalanceChanged`.
- `alchemy-domain-stack-providers` requires the Stack in `alchemy.run.ts` that registers `Cloudflare.providers()` to
  register `DomainCloudflare.providers()` from `@alchemy.run/domain/Cloudflare` too; without them the deploy fails with
  no provider for `Cloudflare.Domain.Backfill`. It is not in the recommended set, since a Stack alone does not show
  whether it hosts a model: `@2digits/oxlint-config` enables it when `@alchemy.run/domain` is installed.

None of them autofix. The rules are syntax-only. `alchemy-domain-pure-decide` and `alchemy-domain-total-handlers` follow
a helper declared in the same file one level deep, whether a section passes it as a handler or calls it, and check it
for every section that uses it; helpers in other files are not followed.

## Endpoint header schema keys

`no-uppercase-http-api-header` reports each static ASCII-uppercase key in a direct Effect v4 endpoint `headers`
fields object. Incoming headers are lowercase, and schema decoding looks up keys exactly:

```ts
import * as Schema from 'effect/Schema';
import { HttpApiEndpoint } from 'effect/unstable/httpapi';

// Diagnosed: the required header is missing to the decoder even when it arrived.
HttpApiEndpoint.get('me', '/me', { headers: { 'X-Api-Key': Schema.String } });
// Valid: the schema matches the lowercase incoming key.
HttpApiEndpoint.get('me', '/me', { headers: { 'x-api-key': Schema.String } });
```

The rule checks options at argument 2 of `get`, `post`, `put`, `patch`, `delete`, `head`, and `options`.
It resolves lexical import bindings from `effect/unstable/httpapi` and its `HttpApiEndpoint` submodule, including
named aliases and namespace imports, and ignores shadowed bindings. Referenced schemas, computed keys, spreads,
duplicate keys, accessors, and ambiguous options objects are outside this initial slice. Curried `make(method)`,
v3 `setHeaders`, native Request/Response/fetch headers, outgoing setters, and native `Headers.get`/`has` are not checked.
Only ASCII uppercase letters are diagnosed; the rule does not normalize non-ASCII names.

There is **no autofix**: renaming a header schema key changes typed contracts and may collide with a lowercase key.
Review the schema and its consumers together. Runtime controls use the workspace's Effect version with `@effect/vitest`.
This is preventive guidance: the historical agency scan found **zero bad sites and seven valid endpoint schemas**,
not seven defects or a runtime outage.

### Tests

Use `@effect/vitest` for tests exercising Effect code. Run effects with `it.effect` (or `it.live` when live runtime
services are required), not manual `Effect.run*` calls. RuleTester and synchronous CLI tests use regular `it`.

### Duration constants

`prefer-effect-duration` wraps number literals and literal arithmetic passed as `Duration.Input` to Effect v4 APIs
(`Effect.sleep`, `Effect.timeout`, `Schedule.spaced`, `Schedule.exponential`, `Stream.debounce`, `TestClock.adjust`, the
`duration` option of `Effect.timeoutOrElse`, and others) with `Duration.millis`.

`prefer-effect-duration-constants` reports `const` declarations that hold a duration as a plain number, in files that
import Effect:

```ts
import * as Effect from 'effect/Effect';

const TIMEOUT_MS = 30_000; // Declare it as Duration.seconds(30)
const CACHE_TTL_SECONDS = 3600; // Declare it as Duration.hours(1)
const ONE_DAY = 24 * 60 * 60 * 1000; // Declare it as Duration.days(1)
const wait = 250; // Declare it as Duration.millis(250)

Effect.sleep(wait);
```

A constant is reported when its name ends in a plural or abbreviated unit (`_MS`, `Seconds`, `_MINS`, `_DAYS`) or a
duration word (`TIMEOUT`, `DELAY`, `INTERVAL`, `TTL`, `ONE_DAY`, `maxAge`, `expiresIn`), when it is hand-written time
arithmetic, or when it is passed to an Effect duration API. Only the last word of the name counts, so
`RETRY_DELAY_FACTOR` is not a duration. Names containing `per`, `at`, `epoch`, or `timestamp` (`MS_PER_SECOND`,
`REQUESTS_PER_SECOND`, `CREATED_AT_MS`), zero or negative sentinels, and constants annotated with a `Duration` type are
skipped unless they are passed to a duration API. The suggested constructor uses the unit from the name; Effect's millisecond
interpretation applies only to constants passed to duration APIs. Without a known unit, the message stays generic.

There is **no autofix**: the constant changes from `number` to `Duration`. Convert at non-Effect boundaries with
`Duration.toMillis` or `Duration.toSeconds`, read configurable durations with `Config.Duration`, and use
`Schema.DurationFromMillis` for schema fields.

### Millisecond parameters, fields, and arithmetic

`prefer-effect-duration-types` reports parameters and fields named `*Ms`, `*Millis`, or `*Milliseconds` that are typed as
`number` (optionally `| undefined` or `| null`, or with a number default) or decoded with `Schema.Number`, `Schema.Int`,
or `Schema.Finite` (also inside `optional`, `optionalKey`, `NullOr` and `.check(...)`, or piped only through modifiers,
checks, brands, annotations and defaults):

```ts
import * as Schema from 'effect/Schema';

function poll(intervalMs: number) {} // Type it as Duration.Input
interface Options {
  readonly timeoutMs: number;
} // Type it as Duration.Duration
const Job = Schema.Struct({ backoffMs: Schema.Number }); // Use Schema.DurationFromMillis or Schema.Duration
```

It only targets code the file owns. Callback parameters of non-Effect APIs (`sdk.on('done', (elapsedMs: number) => ...)`),
ambient declarations (`.d.ts`/`.d.mts`/`.d.cts` files and `declare` modules, globals, classes and variables), overload signatures, and timestamp names (`*AtMs`,
`startMs`, `deadlineMs`, `lastSeenMs`) are skipped. For schemas that decode external data, `Schema.DurationFromMillis`
keeps milliseconds in the encoded data while the decoded field is a `Duration`, so the advice also holds at a boundary.

`no-millis-arithmetic` reports `+ - * /`, `< <= > >=`, and `=== !==` when an operand is a millisecond number:
a `Duration.toMillis(...)` or `DateTime.toEpochMillis(...)` call, a `yield* Clock.currentTimeMillis` result, a local
binding named `*Ms`/`*Millis`/`*_MS`, a `this.*Ms` field, or a `const` that holds one of these. The message names the
replacement, such as `Duration.sum`, `Duration.times`, `Duration.isGreaterThan`, `DateTime.addDuration`,
`DateTime.distance`, or `DateTime.isLessThan`:

```ts
import * as DateTime from 'effect/DateTime';
import * as Duration from 'effect/Duration';

Duration.toMillis(timeout) + Duration.toMillis(delay); // Duration.sum
DateTime.toEpochMillis(now) > expiresAtMs; // DateTime.isGreaterThan
const elapsed = endMs - startMs; // DateTime.distance
```

To keep false positives from code that only relays someone else's milliseconds, it ignores fields of other objects
(`response.durationMs`), bindings destructured from objects (`const { durationMs } = response`), callback parameters of
non-Effect APIs, string concatenation, and `=== undefined`/`=== null` presence checks. A conversion passed straight to a
non-Effect API (`setTimeout(run, Duration.toMillis(delay))`) is the intended boundary and is not reported. A chain such as
`toMillis(a) + toMillis(b) > limitMs` is reported once.

### Function-valued Config defaults

`no-function-config-default` reports inline zero-parameter functions passed to Effect's eager `Config.withDefault` API,
except when the receiving config is locally proven to hold a function:

```ts
import * as Config from 'effect/Config';

Config.withDefault(
  Config.succeed(() => 1),
  () => 2,
);
const config = Config.succeed(() => {
  return 1;
});

config.pipe(Config.withDefault(() => 2));
```

The proof follows same-file `const` receiver aliases with no reassignment and recognizes runtime Config imports from
`effect` and `effect/Config`, including aliases and lexical shadowing. The `succeed` argument must be a function literal;
a nonfunction object containing a function does not qualify. In `.pipe(...)`, only the first operation can use the proof.
Imported, mutable, or otherwise composed configs remain unknown and retain the diagnostic. This is syntax proof, not
general inference of `Config<A>`. Parameterized function defaults remain excluded. There is no autofix: eagerly evaluating
or unwrapping a thunk could change side effects or an intentional function value.

## Effect encoding formats

These rules only run in files that import Effect and report without autofixes. They point at the `effect/encoding`
modules for structured text. Plain `JSON.parse` and `JSON.stringify` are left to the `globalJson` and
`globalJsonInEffect` diagnostics from `@effect/tsgo`, which suggest Schema.

- `prefer-effect-ndjson` reports `JSON.parse` on each line of text split on line breaks (`text.split('\n').map(JSON.parse)`,
  a per-line callback, or `for (const line of lines)`), and `JSON.stringify` results joined with line breaks. Use
  `Ndjson.decodeString`/`decodeSchemaString` and `Ndjson.encodeString`/`encodeSchemaString`.
- `prefer-effect-csv` reports each line of split text split again on `,`, `;` or a tab, and rows whose cells are joined
  with one of those and then joined with line breaks. Use `Csv.decodeString`/`decodeSchemaString` and
  `Csv.encodeString`/`encodeSchemaString`, which quote cells that contain the delimiter, quotes, or line breaks. A single
  comma list (`scopes.split(',')`), a multi-character separator such as `', '` or `'||'`, and line splits without a
  second split are not CSV and are allowed.
- `prefer-effect-format-parser` reports parsers from third-party packages: `yaml` and `js-yaml` parsers and
  serializers (`YAML.stringify`, `dump`, `loadAll`; use `Yaml.parse`, `parseAll`, `stringify` or `stringifyAll`),
  `smol-toml`, `@iarna/toml` and `toml` (`Toml`), `ini` (`Ini`), `json5` (`Json5`), `jsonc-parser`, `comment-json` and
  `strip-json-comments` (`Jsonc`), `papaparse`, `csv-parse`, `csv-stringify`, `csv-parser` and `fast-csv` (`Csv`),
  `fast-xml-parser`'s `XMLParser`, `xml2js`, `sax` and `@xmldom/xmldom`'s `DOMParser` (`Xml`), `ndjson` (`Ndjson`), and
  `stream-json` and `@streamparser/json` (`JsonArray`). Effect's Toml, Ini, Json5, and Jsonc only parse, so their
  serializers, such as `smol-toml`'s `stringify`, stay allowed.

## Effect modules over native logic

These rules only run in files that import Effect and complement the `preferEffectArray`, `preferEffectRecord`, and
`preferEffectString` diagnostics from `@effect/tsgo`. `prefer-effect-predicate` and `prefer-effect-number` autofix and
`prefer-struct-assign` offers a suggestion; the others report only.

- `prefer-effect-predicate` reports `typeof x === '…'`, comparisons with `undefined` or `null`, and `instanceof` on
  built-ins such as `String`, `Date`, or `Array`, and names the guard to use: `P.isString`, `!P.isNumber`,
  `P.isNotUndefined`, `P.isNotNullish`, `P.isDate`, or `Arr.isArray`. Negated `typeof` checks become `!P.isNumber(x)`,
  because `P.not(P.isNumber)` does not narrow. Checks that Effect implements the same way are autofixed, adding the
  `effect/Predicate` import when the file lacks one: `typeof` (except `'object'`), `null`/`undefined` comparisons, and
  `instanceof` `Date`, `Error`, `RegExp` and `Uint8Array`. Checks with a different result or type get a suggestion
  instead: `P.isObjectOrArray` rejects `null`, which `typeof x === 'object'` accepts; `Arr.isArray`, `P.isMap` and
  `P.isSet` narrow to `unknown[]`, `Map<unknown, unknown>` and `Set<unknown>` where `instanceof` gives `any`;
  `P.isFunction` and `P.isPromise` check `typeof` and the shape, not the class.
  `instanceof String` (and `Number`, `Boolean`, `BigInt`, `Symbol`) only matches boxed objects while `P.isString`
  matches primitives, so it is reported without a fix. Checks with comments inside are reported without a fix.
  Checks inside type guards (`(u): u is Foo =>`) and `typeof` on undeclared globals such as `typeof window` are allowed.
  `Array.isArray` is left to `preferEffectArray`.
- `prefer-effect-array-ops` reports `[...new Set(xs)]` and `Array.from(new Set(xs))` (use `Arr.dedupe`), `xs[0]` (use
  `Arr.head`), `.length` compared with `0` (use `Arr.isReadonlyArrayEmpty` or `Arr.isReadonlyArrayNonEmpty`, or
  `Str.isEmpty`/`Str.isNonEmpty` for strings), and `(x) => x.field` passed to any `map` (use `Struct.get('field')`).
  `xs[0]` is skipped when the same function also reads `xs[1]` or another index, because that is tuple access;
  use `Tuple.get` for other tuple reads.
  `.find(…)` is left to `preferEffectArray`, which already suggests `Arr.findFirst` for every native `find`.
- `prefer-equal` reports `&&` chains with two or more same-field comparisons of the same two values (`a.x === b.x &&
  a.y === b.y`, or the `!==`/`||` form). Use `Equal.equals`, which Data and Schema classes implement, or an
  `Equivalence`. Comparisons inside `Equivalence.make` are allowed.
- `prefer-struct-assign` reports object literals that only merge spreads (`{ ...a, ...b }`) or copy one spread with
  overrides (`{ ...user, name }`). Use `Struct.assign`. Literals that mix spreads and properties in another order are
  treated as object building and allowed, as are conditional or inline-object spreads, Schema `.fields` composition,
  and literals with getters or methods. Copies are also allowed when `Struct.assign` would change the result's type:
  overrides with literal values (`{ ...meta, fixable: 'code' }` would widen `'code'` to `string`) and overrides that
  are callbacks with untyped parameters (`{ ...server, addTool: Effect.fn(function* (registration) {}) }`), which
  lose their contextual type. `Struct.assign` also drops a class instance's prototype, so rebuild Schema and Data class
  instances with their constructor. Two-object merges and copies get a `Struct.assign` suggestion rather than an
  autofix, because `Struct.assign` types its result from its generic parameters.
- `prefer-effect-number` replaces hand-written arithmetic that `effect/Number` names, adding the import when the file
  lacks one ([Effect-TS/tsgo#1046](https://github.com/Effect-TS/tsgo/issues/1046)):
  - `Math.min(hi, Math.max(lo, x))` and `Math.max(lo, Math.min(hi, x))`, with the arguments of each call in any order,
    and the same with `Num.min` and `Num.max`, become `Num.clamp(x, { minimum: lo, maximum: hi })`. The value is the
    inner argument that is not a number literal or a name such as `min`, `maxWidth`, `upperBound` or `hi`. With
    `Math.min` outside, either inner argument may be the value; with `Math.max` outside, a wrong choice would change the
    result, so when neither or both inner arguments look like a bound it is reported without a fix. The fix differs in
    three edge cases: for `NaN`, `Num.clamp` returns `minimum` where the `Math` version returns `NaN`; when `minimum >
    maximum`, `Num.clamp` returns `maximum` where `Math.max(lo, Math.min(hi, x))` returns `lo` (literal bounds in that
    order are not reported); and with `-0` and `0` among the operands, the sign of a zero result can differ. The fix
    evaluates the value before the bounds, so when more than one operand is a call or another expression with effects it
    is a suggestion.
  - `Math.round(x * 100) / 100`, also with `10 ** n` or `Math.pow(10, n)` as the factor, becomes `Num.round(x, 2)` or
    `Num.round(x, n)`. A precision with effects is reported without a fix, since the fix evaluates it once, and so is
    `10 ** n * x` when `x` has effects, since the fix reads `n` after `x`.
  - `xs.reduce((a, b) => a + b, 0)`, `Arr.reduce(xs, 0, Num.sum)` and the data-last `Arr.reduce(0, …)` become
    `Num.sumAll(xs)` or `Num.sumAll`. The product with `1` gets a `Num.multiplyAll` suggestion, because it returns 0
    at the first 0, so `[0, NaN]` gives 0 where the reduce gives `NaN`. `reduce` skips the holes of a sparse array
    such as `new Array(3)`, while `Num.sumAll` iterates them as `undefined` and returns `NaN`. Optional calls, a reduce
    without a start value, callbacks that take an index, and local bindings that shadow the `Arr` or `Num` import are
    not reported.
  - `(n) => n + 1`, `(n) => ++n` and `(n) => n += 1` become `Num.increment`, and the same with `- 1`, `--n` and `-= 1`
    become `Num.decrement`. Only arrows with one untyped or `number` parameter are reported, and `1 + n` is left alone
    because it concatenates strings the other way round. `n + 1` and `n += 1` are valid TypeScript for a string too, so
    they are only autofixed when the parameter is annotated `number`, and get a suggestion otherwise. `(n) => n++` and
    `(n) => n--` return `n` unchanged, because a postfix update returns the old value, so they are reported as a likely
    bug without a fix.
  - `(a, b) => a - b` passed to `.sort`, `.toSorted` or `Arr.sort` becomes `Num.Order`, and `(a, b) => b - a` becomes
    `Order.flip(Num.Order)`. They sort numbers the same way, except `NaN`, which `Num.Order` puts first.
  - `x >= lo && x <= hi` in any operand order becomes `Num.between(x, { minimum: lo, maximum: hi })`, and `x < lo || x >
    hi` becomes `!Num.between(…)`. `Num.Order` puts `NaN` below every number, so a `NaN` value makes the `||` form true
    where the original is false, and a `NaN` lower bound passes `Num.between`. The rule therefore only autofixes the
    `&&` form with a number literal lower bound and offers a suggestion otherwise. Without types, `from <= date && date
    <= to` may compare strings or Dates, so both bounds must be number literals or have bound names such as `lower` and
    `upper`, and string literals are skipped. A value or bound with effects is reported without a fix.
  - `b === 0 ? fallback : a / b` and `b !== 0 ? a / b : fallback` become `Opt.getOrElse(Num.divide(a, b), () =>
    fallback)`, which checks `b === 0` the same way. A dividend or divisor with effects, or a fallback with `await` or
    `yield`, is reported without a fix. `b > 0` is a different check and is not reported.
  - `Math.max(...xs)` and `Math.min(...xs)` are reported with `Arr.max(xs, Num.Order)` or `Arr.min` as the advice, but
    not fixed: `Arr.max` needs a non-empty array where `Math.max()` of an empty array is `-Infinity`, and it skips
    `NaN`.
  - `Number.isNaN(Number(s))`, or `isNaN(n)` with `const n = Number(s)` (not a `let`, which may be reassigned), also
    with `parseFloat`, is reported with `Num.parse(s)` as the advice but not fixed, because `Number('')` is 0 and
    `parseFloat('12px')` is 12 where `Num.parse` returns none.

  In JavaScript files the `Num.increment`, `Num.decrement`, `Num.Order` and `Num.between` fixes are suggestions,
  because an untyped parameter may be a numeric string that `+`, `-` and `>=` coerce and Effect does not, or a bigint
  that `++n` and `--n` step and Effect does not. TypeScript rejects those values in the fixed code, so in TypeScript
  files they stay autofixes.

  Fixes import Number as `Num`, Option as `Opt` and Order as `Order`, the aliases the import style rules use, and
  reuse a namespace import of those modules when the file has one.

## Direct Effect combinators

`prefer-direct-effect-combinators` runs in files that import Effect. It reports two calls in a row that one Option, Array,
Result, Filter or String API expresses, and callbacks that go through an API the outer call could apply itself. Each pattern
matches the nested data-first form (`Opt.isSome(Opt.filter(o, p))`), `.pipe(...)` (`o.pipe(Opt.filter(p), Opt.isSome)`),
`pipe(...)` and `flow(...)`, and a data-first call that starts a pipe (`Opt.some(x).pipe(Opt.filter(p))`). Calls are
resolved through the file's imports, so `O.filter` after `import { Option as O } from 'effect'` or a named `filter`
import match too, and the fix reuses the namespace the chain already names, adding an import only when it has none.

- Option: `Opt.filter(Opt.some(x), p)` → `Opt.liftPredicate(x, p)`; `Opt.filter` then `Opt.isSome`/`isNone` →
  `Opt.exists` (negated for `isNone`); `Opt.map` then `Opt.flatten` → `Opt.flatMap`; `Opt.map(f)` then
  `Opt.getOrElse(g)` → `Opt.match({ onSome: f, onNone: g })`, or `Opt.exists(f)` when `g` is `() => false` and `f`
  visibly returns a boolean; `Opt.match(o, { onNone: () => false, onSome: p })` with such a `p` → `Opt.exists(o, p)`; `Opt.flatMap` with a callback that returns
  `Opt.fromNullishOr(…)` or `Opt.some(…)` → `Opt.flatMapNullishOr` or `Opt.map`; `Opt.orElse(() => Opt.some(d))` →
  `Opt.orElseSome(() => d)`; `Opt.getOrElse(() => null)` or `Fn.constNull` → `Opt.getOrNull`, and the same for
  `undefined`.
- Array: `Arr.findFirst` or `Arr.findFirstIndex` then `Opt.isSome`/`isNone` → `Arr.some`; `Arr.filter` then `Arr.head`
  → `Arr.findFirst`; `Arr.filter` then `Arr.isReadonlyArrayNonEmpty`/`isReadonlyArrayEmpty` (or the mutable variants) →
  `Arr.some`; `Arr.filter` then `Arr.length` → `Arr.countBy`; `Arr.map` then `Arr.flatten` → `Arr.flatMap`;
  `Arr.filter(Opt.isSome)` then `Arr.map((o) => o.value)` or `Opt.getOrThrow` → `Arr.getSomes`, and likewise
  `Arr.getSuccesses` and `Arr.getFailures`; `Arr.map(f)` then `Arr.filter(P.isNotNullish)` and `Arr.flatMap` with a
  callback that returns `Arr.fromNullishOr(…)` → `Arr.flatMapNullishOr`; `Arr.head`/`Arr.last` then
  `Opt.isSome`/`isNone` → `Arr.isReadonlyArrayNonEmpty`/`isReadonlyArrayEmpty`; `Arr.reverse` then `Arr.head` →
  `Arr.last`.
- Result: `Result.map(f)` then `Result.getOrElse(g)` → `Result.match`; `Result.map` and `Result.mapError` in either
  order → `Result.mapBoth`; `Result.flatMap` with a callback that returns `Result.succeed(…)` → `Result.map`;
  `Result.getOrElse(() => null)` → `Result.getOrNull` (and `undefined`); `Result.getSuccess`/`getFailure` then
  `Opt.isSome`/`isNone` → `Result.isSuccess`/`isFailure`; `Result.getSuccess` then `Opt.getOrNull`, `getOrUndefined` or
  `getOrElse` → the `Result` getter.
- Filter: `(x) => Result.isSuccess(f(x))` → `Filter.toPredicate(f)`; `(x) => Result.getSuccess(f(x))` →
  `Filter.toOption(f)`; `Opt.flatMap(o, Filter.toOption(f))` → `Opt.filterMap(o, f)`.
- String: `Str.trim`, `Str.trimStart` or `Str.trimEnd` then `Str.isNonEmpty`/`isEmpty` → `Str.hasNonWhitespace`
  (negated for `isEmpty`), new in Effect 4.2.0.

`prefer-data-first-call` reports a data-last String API that is called at once, such as `Str.includes('x')(text)` or
`Str.slice(0, n)(text)`, and fixes it to the data-first form Effect 4.2.0 added: `Str.includes(text, 'x')`. It covers
`replace`, `replaceAll`, `slice`, `substring`, `includes`, `startsWith`, `endsWith`, `indexOf`, `lastIndexOf`,
`localeCompare`, `match`, `matchAll`, `padStart`, `padEnd` and `repeat`. The fix needs `effect` 4.2.0 or later: before
that, `Str.includes(text, 'x')` returns a function instead of a boolean. The fix is a suggestion when both the string
and the other arguments can run code, such as `Str.includes(search())(read())`, because `self` then evaluates first.
Data-last forms passed on, as in `Arr.filter(lines, Str.includes('x'))`, are not reported.

Rewrites that keep the behavior are autofixed. The rest are suggestions or reports:

- `Arr.filter` followed by `Arr.head` or an emptiness check is a suggestion, because the direct API stops at the first
  match: the callback runs fewer times, and an exception a later element would throw no longer happens.
- `Arr.findFirst` → `Arr.some` is autofixed only when the callback visibly returns a boolean (a comparison, `!`, a
  boolean literal, or an Effect guard such as `P.isString`). Otherwise it is a suggestion, since `Arr.findFirst` also
  takes a callback that returns an Option, and a function literal that returns an Option is not reported.
- `Arr.some` and `Arr.last` take an array where `Arr.findFirst`, `Arr.findFirstIndex` and `Arr.reverse` take any
  iterable, so those rewrites are autofixed only when the input is visibly an array (an array literal or the result of
  an `Arr` call). On other input, such as a `Set` or a variable, they are suggestions.
- `Arr.map(f)` → `Arr.flatMapNullishOr(f)` and the Filter lambdas are reported without a fix when the new API would pass
  `f` different arguments (an index) or read `f` too early (a `let`, or a binding declared after the function), and
  `Filter.toPredicate(obj.check)` would lose `this`. An annotated Filter lambda gets a suggestion, because its type
  annotations go away.
- `Opt.getOrElse(Result.getSuccess(r), fallback)` is reported without a fix unless the fallback is a thunk, because
  `Result.getOrElse` passes the failure to it.
- A negation (`isNone`, emptiness checks) in the middle of a pipe, or in `flow`, and code with comments inside the
  rewrite are reported without a fix.
- A nested data-first chain whose outer call has arguments that may have side effects, such as
  `Opt.getOrElse(Opt.map(o, f), makeFallback())`, is reported without a fix, because fusing the calls would run them in
  a different order.
- Callbacks with rest parameters or that read `arguments`, and Filter lambdas whose inner call has explicit type
  arguments, are reported without a fix.

## Effect HTTP modules

These rules point hand-written HTTP logic at the `effect/http` modules. They only run in files that import Effect and
have no autofixes.

- `prefer-effect-match-status` reports a hand-written 2xx range check on a response, such as
  `response.status < 200 || response.status >= 300` or `res.status >= 200 && res.status <= 299` (also on
  `statusCode`). Use `HttpClientResponse.filterStatusOk`, or `HttpClientResponse.matchStatus` with a `'2xx'` case; on a
  native fetch `Response`, read `response.ok`. A bare `status` variable is skipped, because it is usually a fixture or
  protocol field, and other ranges such as retryable `>= 500` checks are left alone: `HttpStatus` has no range
  predicates.
- `prefer-effect-url-params` reports query strings built by hand, where a value is interpolated or concatenated
  straight after `?key=` or `&key=` (`` `${base}/tags?search=${encodeURIComponent(q)}` ``, `'/users?page=' + page`), and
  `new URLSearchParams()` built from nothing or from an object or array literal. Use `HttpClientRequest.setUrlParam(s)`,
  the `urlParams` request option, or `UrlParams.fromInput` with `UrlParams.toString`. `new URLSearchParams(text)` parses
  a string, which `UrlParams` cannot, so it is allowed, as are tagged templates such as `` sql`…` ``. `.test` and `.spec`
  files are skipped, because tests write raw wire URLs and form bodies on purpose.
- `prefer-effect-http-method` reports an array literal or union type of six or more different HTTP method strings,
  such as `Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'])`. Use the
  `HttpMethod.HttpMethod` type, `HttpMethod.all` or `HttpMethod.isHttpMethod`, which also include `TRACE` and `QUERY`.
  Shorter lists are usually deliberate subsets, such as the safe methods or the methods of one route, and method
  comparisons are left alone: `HttpMethod` has no constants to compare with, and `HttpMethod.hasBody` treats
  `OPTIONS` and `TRACE` as bodyless, so it is not a drop-in for `method === 'GET' || method === 'HEAD'`.
- `prefer-effect-http-status` (warning) reports known status code numbers passed to Effect HTTP APIs:
  `HttpApiSchema.status(404)`, which accepts `'NotFound'` directly, plus `HttpApiSchema.Empty(204)`,
  `{ httpApiStatus: 401 }` annotations, `HttpServerResponse.setStatus(429)` and the `status` option of
  `HttpServerResponse` constructors, which take `HttpStatus.fromLiteral('Unauthorized')`. Plain objects, comparisons and
  test fakes are not checked. It is recommended at `warn` rather than `error`, because it only names numbers every
  reader knows.
- `prefer-effect-cookies` reports cookie logic written by hand: reading or writing `document.cookie`; splitting or
  matching raw cookie text (`request.headers.cookie.split('; ')`, `headers.get('cookie')?.split(';')`,
  `/token=([^;]*)/.exec(cookieHeader)`); building a cookie with interpolated attributes
  (`` `${name}=${value}; Path=/; HttpOnly` `` or `token + '; Max-Age=3600'`); and searching a Set-Cookie string for an
  attribute (`cookie.includes('; Secure')`, `Str.includes('HttpOnly')`). Use `HttpServerRequest` cookies or
  `schemaCookies`, `Cookies.parseHeader`, `Cookies.fromSetCookie` with `Cookies.get(…).options`, `Cookies.makeCookie`
  with `Cookies.serializeCookie`, or `HttpServerResponse.setCookie`. Raw text counts as cookie text when it comes from
  a `get('cookie')` or `get('set-cookie')` header read or a binding or member whose name contains `cookie`. Plain
  Set-Cookie strings are fixtures or expected wire values and are allowed, as are header names in lists and sets and
  Set-Cookie values forwarded unchanged, which `Cookies` would normalize.
- `prefer-effect-headers` reports native `new Headers(…)`, which `Headers.fromInput` replaces, and header logic that
  Effect 4.1.6 ships helpers for: splitting, matching or searching a Link header
  (`response.headers.get('link')?.split(',')`, `/<([^>]+)>/.exec(linkHeader)`, `linkHeader.includes('rel="next"')`);
  building a Link value from data (`` `<${url}>; rel="next"` `` or `'<' + url + '>; rel="next"'`); and joining a
  header's current value with a new one by a comma in a data-first `Headers.set`, `HttpClientRequest.setHeader` or
  `HttpServerResponse.setHeader` (``Headers.set(headers, 'vary', `${headers.vary}, Accept`)``). Use
  `HttpClientResponse.links` or `link`, `Headers.parseLink` or `Schema.LinkHeaderFromString`, `Headers.formatLink`,
  and `Headers.append`, `HttpClientRequest.appendHeader` or `HttpServerResponse.appendHeader`. Text counts as a Link
  header only when it comes from a `get('link')` read, a `link` member of a headers object or a binding named
  `linkHeader`, so HTML bodies with `rel="next"` links are left alone. An append counts only when the value reads the
  header from the setter's own destination (`headers`, or `response.headers` for `response`): a value copied from
  another response is a replacement. `Cookie` and `Set-Cookie` are skipped, because their values are not joined by
  `, `.

## Effect binary encodings

These rules push Base64, Base64Url, and hexadecimal conversions to the Effect v4
[`effect/encoding`](https://effect.website/docs/v4/api/effect/encoding/Base64) modules. Their encoders accept bytes or
UTF-8 text and run the same in Node.js, browsers, and Workers, and their decoders return a `Result` with an
`EncodingError` instead of throwing.

- `prefer-effect-encoding` reports, in files that import Effect, `atob` and `btoa` (also through `globalThis`),
  `Buffer.from(x, 'base64' | 'base64url' | 'hex')`, `.toString('base64' | 'base64url' | 'hex')` on any value (such as
  `Buffer.from(bytes).toString('base64')`), and `Uint8Array.fromBase64`/`fromHex`, and names the `Base64`,
  `Base64Url`, or `Hex` function to use. `atob` and `btoa` work on binary strings, not UTF-8 text, so they point to
  `Base64.decode` and `Base64.encode` on bytes; `Uint8Array.fromBase64(x, { alphabet: 'base64url' })` points to
  `Base64Url.decode`. `Uint8Array#toBase64` and `#toHex` are allowed: they do not throw and Effect's `Base64.encode`
  uses them itself.
- `no-manual-encoding` reports, in files that import Effect, hand-written conversions: a `replace`/`replaceAll` chain
  or a `pipe` of `Str.replace`/`Str.replaceAll` steps that swaps both `+`/`-` and `/`/`_` (use `Base64Url.encode` or
  `Base64Url.decode`), and `byte.toString(16)` padded to two digits with `'0'` through `.padStart`, `Str.padStart`,
  or `pipe` (use `Hex.encode`). A single swap, such as `.replace(/\+/g, ' ')`, is allowed. It also reports `=`
  padding handled by hand: `Base64.encode(x)` with its `=` removed through `.replace(/=+$/, '')`, `.replaceAll('=', '')`
  or a `Str.replace` step (use `Base64.encodeUnpadded`), and `'='.repeat(…)`, `.padEnd(…, '=')` or
  `Str.padEnd(…, '=')` whose length rounds a string's `.length` to a multiple of four with `s.length % 4`,
  `s.length & 3` or `Math.ceil(s.length / 4) * 4` (use `Base64.decodeLenient`, which decodes unpadded Base64 and
  Base64Url). Separators such as `'='.repeat(40)` or `'='.repeat(width / 4)` are allowed.
- `no-encoding-get-or-throw` reports `Result.getOrThrow` and `Result.getOrThrowWith` on a `Base64`, `Base64Url`, or
  `Hex` decoder, directly or as a `pipe` step with only `Result.map` steps before it, because it turns the typed
  `EncodingError` back into an exception. Use `yield* Effect.fromResult(Base64.decode(x))`, `Result.match`, or
  `Result.getOrElse`. Effect v4 `Result` values cannot be yielded in `Effect.gen` directly.

`SchemaBinary` has no native counterpart that is worth a syntax rule, so no rule targets it.

## Server-Sent Events and archives

These rules only run in files that import Effect and report without autofixes. They point at the `Sse`, `Tar` and `Zip`
modules of `effect/encoding`.

- `prefer-effect-sse` reports runtime imports of Server-Sent Events libraries (`eventsource-parser`, `eventsource`,
  `eventsource-client`, `@microsoft/fetch-event-source`, `fetch-event-stream`, `better-sse`, `sse.js` and similar) and
  `new EventSource(…)` on the global. Read event streams with `HttpClient` and `Sse.decode`, `Sse.decodeSchema` or
  `Sse.makeParser`, and write them with `Sse.encode` or `HttpApiSchema.StreamSse`. `Sse.decode` reports `retry:` as a
  `Retry` failure, so reconnecting is up to the caller, as with `Stream.retry`.
- `no-manual-sse` reports string literals, template literals and `+` concatenations that build an event frame: a
  `data:`, `event:`, `id:` or `retry:` field line in text that ends with the blank line that dispatches it. A
  hand-written frame splits on a line break inside `data`, and an `id` or `event` that contains one injects fields;
  `Sse.encoder.write` handles both. It also reports `startsWith('data: ')` (and `event: `, `id: `, `retry: `, as a
  method or `Str.startsWith`), the usual hand-written parser. Comment frames such as `': ping\n\n'` are allowed
  because `Sse.encoder` cannot write them, and `startsWith('data:')` without a space is allowed because it also matches
  data URLs.
- `prefer-effect-archive` reports runtime imports of tar and zip codecs: `tar-stream`, `nanotar`, `modern-tar`,
  `tar-js` and `js-untar` (use `Tar`); `jszip`, `adm-zip`, `yauzl`, `yazl`, `unzipper`, `node-stream-zip`,
  `client-zip`, `zip-stream` and `@zip.js/zip.js` (use `Zip`); `archiver` (either); and the zip exports of `fflate`,
  whose gzip, zlib and deflate exports have no `Zip` counterpart. `tar`, `tar-fs` and `extract-zip` are left alone:
  they extract to disk with path-traversal and symlink guards that `Tar` and `Zip` leave to the caller. `Zip` reads and
  writes only stored and deflated entries, without encryption, and is marked experimental.

## Auth, network and system modules

These rules only run in files that import Effect and report without autofixes.

- `prefer-effect-jwt` reports imports of `jose`, `jsonwebtoken`, `jwt-decode`, `jwt-simple`, `fast-jwt`, `hono/jwt` and
  `@tsndr/cloudflare-worker-jwt`, and a token split on `'.'` by hand: `token.split('.')` or `Str.split(token, '.')`
  where the string's name contains `token` or `jwt`, or whose result is destructured into `header`, `payload` or
  `signature`. Use `Jwt.verify` or `Jwt.verifyWithKeySet` from `effect/jose`, which check the signature, `exp` and
  `nbf` before decoding the claims with a Schema, and `Jwt.decodeUnverified` only to choose a key. Encrypted tokens
  in `effect/jose` are `dir`/`A256GCM` only, so keep `jose` for other JWE algorithms with a disable comment. Other
  dotted strings, such as `version.split('.')`, are not reported.
- `prefer-effect-net-address` reports IP addresses parsed or classified by hand: `isIP`, `isIPv4` and `isIPv6` from
  `node:net`; imports of `ipaddr.js`, `ip`, `ip-address`, `is-ip` and similar packages; regular expressions that match a
  dotted quad (`(\d{1,3}\.){3}`, or `25[0-5]` with a `\.`), an anchored special-purpose IPv4 prefix (`^10\.`, `^192\.168\.`), or an
  IPv6 link-local, unique-local or IPv4-mapped prefix; comparisons with `'127.0.0.1'`, `'0.0.0.0'`, `'::1'` or `'::'`;
  and `startsWith` with such a prefix. Parse with `NetAddress.ipFromString` and classify with `NetAddress.isLoopback`,
  `isPrivate`, `isLinkLocal`, `isUniqueLocal`, `isUnspecified`, `isIpv4Mapped` or `IpNetwork.contains`. Patterns
  and comparisons are reported once per top-level statement, so a table of blocked ranges is one finding. Host names
  such as `'localhost'`, config defaults such as `Config.withDefault('127.0.0.1')` and other `:` splits are not
  reported.
- `prefer-effect-user-directories` reports `homedir()` from `node:os`, reads of `HOME`, `USERPROFILE`, `APPDATA`,
  `LOCALAPPDATA` and `XDG_{CONFIG,DATA,CACHE,STATE}_HOME` through `process.env` or `Config.String`,
  `Config.NonEmptyString` and `Config.Redacted`, and imports of
  `env-paths`, `xdg-basedir` and similar packages. Use the `UserDirectories` service from `effect/persistence`:
  `dirs.config`, `dirs.data`, `dirs.cache` and `dirs.state` follow the XDG, macOS and Windows conventions, and
  `dirs.home` returns the home directory. `tmpdir()`, other `node:os` functions and environment records passed to a
  `ConfigProvider` are not reported.
- `prefer-effect-password` reports imports of `argon2`, `@node-rs/argon2`, `argon2-browser`, `pbkdf2`,
  `@noble/hashes/argon2`, `@noble/hashes/pbkdf2` and `crypto-js/pbkdf2`, and calls of `pbkdf2` and `pbkdf2Sync` from
  `node:crypto`. Use the `Password` service from `effect/crypto`: it hashes with Argon2id or PBKDF2 into PHC strings,
  verifies a hash with the costs it states, and reports when a hash needs a rehash. Argon2id needs a `Kdf` layer that
  provides it, such as `NodeCrypto.layerKdf`. To derive a key rather than store a password, use `Kdf`. `bcrypt`,
  `bcryptjs` and `scrypt` are not reported, because `Password` cannot verify their hashes. `Password` is marked
  unstable.

## Exact numbers, money and text diffs

These rules only run in files that import Effect and report without autofixes.

- `prefer-effect-exact-numbers` points arbitrary-precision libraries and numbers handled as text at the Effect module
  that fits:
  - `decimal.js`, `decimal.js-light`, `big.js`, `bignumber.js` and `currency.js` at `BigDecimal`, `fraction.js` and
    `fractional` at `Rational`, and `big-integer`, `bn.js` and `jsbi` at native `bigint` with `effect/BigInt`.
  - `parseFloat(x.toFixed(n))`, `Number.parseFloat(…)`, `Number(…)` and `+x.toFixed(n)` at `Num.round(x, n)`, or
    `BigDecimal.round` for values that must stay exact. Only the globals count: a local `parseFloat`, a
    parameter named `Number` or Effect's imported `Number` module is skipped, and so are a shadowed `String` or `Math`.
  - The text of a number split on `'.'` at `BigDecimal`: `x.toFixed(2).split('.')`, and `String(n)`, `n.toString()`
    and `` `${n}` `` of a numeric expression such as `a / b`, `Math.*()` or `Number(…)`. `version.split('.')` and
    other strings are not reported.
  - Text split on `'/'` into a numerator and denominator, as in `const [num, den] = text.split('/').map(Number)`, at
    `Rational.fromString`. Dates and paths split on `'/'` are not reported.
- `require-big-decimal-money` reports schema fields whose name says they hold money, such as `price`, `unitPrice`,
  `amountCents`, `service_fee`, `balance` or `subtotal`, and whose schema decodes to a plain number:
  `Schema.Number`, `Finite` or `Int`, also wrapped in `optional`, `NullOr` and similar, refined with `.check(…)` or
  piped through modifiers. Use `Schema.BigDecimal`, whose JSON codec encodes a string, or
  `Schema.BigDecimalFromString` in place of `Schema.NumberFromString` and `FiniteFromString`, and calculate with
  `BigDecimal`. Names that end in `Id`, `Rate`, `Percent`, `Count`, `At` and similar are not amounts. `amount` and
  `total` alone do not make a name money, because they as often count results, followers or tickets: `totalPrice` is
  reported, `totalAmount` is not.
- `prefer-effect-text-diff` reports `diff` (jsdiff) exports that `TextDiff` from `effect` replaces: `diffLines`
  (`TextDiff.lines`), `diffChars` (`TextDiff.codePoints`), `diffArrays` (`TextDiff.diff`), `structuredPatch`
  (`TextDiff.hunks`), and `createPatch`, `createTwoFilesPatch` and `formatPatch` (`TextDiff.unified`), by name or
  through a namespace import, and the `fast-diff` and `diff-sequences` packages. Word, sentence, CSS and JSON diffs and
  `applyPatch` or `parsePatch` have no `TextDiff` counterpart and stay allowed.

## anti-slop Effect rules

Adapted from [`dmmulroy/anti-slop`](https://github.com/dmmulroy/anti-slop/tree/main/src/effect/rules) and its fork
[`K-Mistele/anti-slop`](https://github.com/K-Mistele/anti-slop):

- `no-manual-effect-error-tag`: prefer tagged handlers for `_tag` comparisons/switches in broad Effect catches.
- `no-manual-tag-comparison`: prefer Match/Predicate for literal `_tag` comparisons and switches outside those catches,
  plus `kind`, `status` or the discriminants configured with the `discriminants` option. See
  [Effect Match](#effect-match). A `_tag` comparison gets a `P.isTagged(x, 'A')` suggestion, which narrows like the
  comparison; it is not an autofix, because it returns `false` instead of throwing for `null` and would rewrite the
  `else if` chains `prefer-effect-match` reports.
- `no-manual-tagged-construction`: prefer existing constructors over literal string `_tag` objects; direct
  `Match.when`/`Match.not` pattern objects are exempt.
- `no-manual-tagged-type`: report `_tag` written by hand in a type, such as `type Ready = { readonly _tag: 'Ready' }`;
  define the value with a tagged Schema or Data constructor and infer the type, such as `typeof Ready.Type`. Adapted
  from the [`K-Mistele/anti-slop`](https://github.com/K-Mistele/anti-slop/blob/main/src/effect/rules/no-manual-tagged-type.ts)
  fork. Unlike upstream, it only reports `_tag` types that are string literals or unions of them: `string`, a type
  parameter or another type reference describes any tagged value, as in `<A extends { readonly _tag: string }>`,
  which no constructor defines.
  Declaration files and `declare module`/`declare global` blocks are skipped, because they describe values defined
  elsewhere. The filter of `Extract` or `Exclude`, as in `Extract<Payment, { _tag: 'Refund' }>`, is also skipped: it
  selects members of an existing union, which no constructor replaces. A `_tag` type literal passed to any other
  generic, such as `Array<{ _tag: 'A' }>`, is still reported.
- `no-reprovide-ambient-service` (from the fork): reject `Effect.provideService(Tag, service)` when `service` is a
  never-reassigned binding of `yield* Tag` or `yield* Effect.service(Tag)` in the same function. The effect already
  has `Tag` in its R channel, so the provide does nothing. Covers the data-first and curried forms. Unlike upstream, a
  provide inside a nested function or an `Effect.fn` pipeline is not reported: those run later, such as a service
  method built in `Layer.effect`, and providing the captured service there keeps it out of the service interface, as
  the `leakingRequirements` diagnostic requires. A different implementation derived from the ambient one, such as a
  client configured per tenant, is not reported either.
- `no-service-constructor-imports`: reject relative named `make[A-Z]` imports outside `.test`/`.spec` files.
- `prefer-effect-match`: also reports chained literal ternaries comparing the same source expression, while retaining
  the existing Effect-file switch diagnostic. In Effect files it also reports `else if` chains; see
  [Effect Match](#effect-match).
- `prefer-tagged-error-handling`: prefer `Effect.catchTag`/`catchTags` (or `catchReason`/`catchReasons` for an
  error's `reason`) over `Predicate.isTagged` checks, data-first or curried, in broad Effect catches. Adapted from
  [`K-Mistele/anti-slop`](https://github.com/K-Mistele/anti-slop/blob/main/src/effect/rules/prefer-tagged-error-handling.ts),
  a fork of anti-slop; it also recognizes `isTagged` through an Effect import such as `P.isTagged`.
- `prefer-yield-service` (from the fork): reject `const services = yield* Effect.context()` when `services` is passed
  to `Effect.provide`, `Effect.provideContext`, `Layer.provide` or `Layer.succeedContext`. `yield*` each service
  instead. Keeping the context for a runtime bridge, such as `Effect.runForkWith(services)`, is not reported.

All are included in `recommendedRules`, without autofixes. Like upstream, these are syntactic policies: they do not
require Effect imports, infer tagged types, or prove that constructors exist. Catch and pattern exemptions recognize
the literal `Effect`/`Match` identifiers, not aliases or shadowing. Constructor imports are matched by imported name
(including aliases), not return type; package/absolute imports are excluded. The switch rules can overlap with the
existing `prefer-effect-match` diagnostic. The two service rules, like their upstream versions, only recognize `Effect`
and `Layer` imported from `effect`, and follow the provided binding through scope.

## Wrapper and helper rules

These rules report functions that only add an indirection, so the underlying call or value is used directly:

- `no-trivial-wrapper`: a named function whose body returns one call that receives every parameter unchanged and in
  order, such as `function isUser(input) { return Schema.is(User)(input) }` or
  `const logStep = (message) => Effect.logDebug(message)`. With fixed extra arguments, such as
  `function render(value) { return Match.valueTags(value, cases) }`, it only reports Effect APIs, which have a constant
  to hoist (`Match.typeTags`, `Schema.is(User)`). Method calls that need their `this`, such as `set.has(value)`, are
  exempt. Type predicates are exempt unless they wrap an Effect guard on an untyped or `unknown` parameter.
- `no-forwarding-lambda`: a callback of an Effect API that only forwards its parameters, such as
  `Effect.map((user) => toDto(user))`. APIs whose callbacks receive more than one argument, such as the index of `Array`, `Record`,
  `Effect.forEach` and `Stream.map` or the `Exit` of `Effect.acquireRelease`, are exempt, and so are factory calls other than Effect APIs.
  Passing the callee reads it when the callback is created rather than when it runs, so the rule only offers a rewrite
  when every binding the callee reads is a `const`, function, parameter or import that is already initialized there
  and never reassigned.
  A local function with one signature is autofixed; other callees, such as Effect APIs, get a suggestion, because
  TypeScript infers a passed function from its last overload and Effect's dual APIs then stop type-checking.
- `no-single-use-private-function`: a non-exported top-level function, or `Effect.fn` constant, that is referenced
  exactly once and is at most `maxLines` lines long (default `3`). Inline it at its call site. Components, hooks,
  type predicates and recursive functions are exempt.
- `no-constant-thunk`: a top-level function without parameters that always returns the same value, such as
  `function userSchema() { return Schema.Struct({…}) }`. Make it a constant or a static on its class. Fresh object
  and array literals, returned functions, mutable object properties, calls outside pure Effect modules, and eager
  calls such as `pipe` or `Option.map` with a local callback are exempt.

`@2digits/oxlint-config` and `@2digits/eslint-config` turn off `unicorn/consistent-function-scoping`, which asks for these helpers to be hoisted.

## Effect Match

These rules push branching on discriminants and Effect data types into `Match` and the data types' own `match`. None
have autofixes.

- `prefer-effect-match` reports, in files that import Effect, an `if`/`else if` chain of two or more tests that each
  compare the same expression against a literal, such as `order.disposition === 'ship'` followed by
  `else if (order.disposition === 'hold')`. Any other test in the chain, or a nested `if` inside a plain `else` block,
  ends the match.
- `no-manual-tag-comparison` always checks `_tag`, plus the `kind` and `status` discriminants by default. Configured
  discriminants replace that default list, so a project can add its own names or drop `kind`/`status` where they are
  plain fields, such as ESTree's `VariableDeclaration.kind`. Comparisons and switches on them are reported everywhere,
  including broad Effect catch handlers, because `Effect.catchTag` only covers `_tag`. The exported
  `NoManualTagComparisonOptions` type describes the option:

  ```ts
  export default {
    rules: {
      '2digits/no-manual-tag-comparison': [
        'error',
        { discriminants: ['kind', 'status', 'disposition', 'productKind'] },
      ],
    },
  };
  ```

- `prefer-hoisted-match` reports a function with one parameter whose whole body builds a value matcher for that
  parameter: `Match.value(x).pipe(…)`, `pipe(Match.value(x), …)`, `Match.valueTags(x, cases)` or
  `Match.valueTags(cases)(x)`. Hoist a `Match.type<…>().pipe(…)` or `Match.typeTags<…>()({…})` constant instead; case
  handlers already receive the narrowed value. For `Match.valueTags`, a named function whose cases do not reference the
  parameter is left to `no-trivial-wrapper`, so only callbacks, anonymous functions and cases that read the parameter are
  reported here. Functions with more parameters, type parameters, `this`, `async` or generator bodies are skipped.
- `prefer-data-match` reports a ternary on `Exit.isSuccess`/`isFailure`, `Result.isSuccess`/`isFailure` or
  `Option.isSome`/`isNone` (also negated), and an `if` on them whose branch and `else` (or the `return` right after it)
  both return a value. Use `Exit.match`, `Result.match` or `Option.match`. Branches that `yield` or `await` are skipped,
  because a match handler cannot hold them.

## Automatic fixes

### Statement spacing (opt-in)

`padding-line-between-statements` adapts anti-slop's vendored ESLint Stylistic rule. It is excluded from
`recommendedRules`: enable it with an explicit policy. Later matching entries override earlier entries.

```ts
export default {
  rules: {
    '2digits/padding-line-between-statements': [
      'error',
      { blankLine: 'always', prev: '*', next: 'return' },
      { blankLine: 'always', prev: ['const', 'let'], next: '*' },
      { blankLine: 'any', prev: ['const', 'let'], next: ['const', 'let'] },
    ],
  },
};
```

Options accept `always`, `never`, or `any`, statement names (including TypeScript declarations and
`singleline-*`/`multiline-*` variants), arrays, or `{ selector: 'ExpressionStatement', lineMode: 'multiline' }` AST selectors.
Selectors must match statement nodes (for example `ExpressionStatement[expression.type="CallExpression"]`), not their
nested expressions. See the [upstream statement names](https://eslint.style/rules/padding-line-between-statements).
Autofixes preserve trailing comments and avoid collapsing multiple blank-line gaps separated by comments.
The exported `PaddingLineOption` type describes each configuration entry. No options means no diagnostics.

### Other fixes

Run `vpr lint:oxlint:fix` from the repository root to apply fixes from `consistent-schema-pipe`, `prefer-effect-duration`, `prefer-direct-effect-combinators`, `prefer-data-first-call`, `no-empty-effect-callback`,
`no-effect-alchemy-barrel-imports`, `prefer-effect-alchemy-namespace-imports`, `prefer-effect-number`,
`prefer-effect-predicate`,
`no-forwarding-lambda`, `alchemy-no-v1-worker-properties`, and `alchemy-no-deprecated-docker-constraints`.
Fixes skip ambiguous bindings, conflicting properties, and unsupported import references. Oxlint applies one
import-adding fix per file per run, so run it again until nothing changes. `oxlint --fix-suggestions` also applies the
suggestions from `prefer-effect-number`, `prefer-effect-predicate`, `prefer-direct-effect-combinators`,
`no-forwarding-lambda`, `no-manual-tag-comparison` and `prefer-struct-assign`; review those changes.

## Adding a rule

Oxlint's JavaScript plugin API is currently alpha and does not expose type information. Keep rules syntax-safe and leave
semantic Effect checks to `@effect/tsgo` / `@effect/language-service`.

Oxfmt formats imports but does not enforce package-specific import architecture. The Effect language service's
`namespaceImportPackages` and `importAliases` settings guide generated auto-imports only, so the plugin enforces the same
policy for handwritten imports.

1. Add one rule file under `src/rules/alchemy` or `src/rules/effect` with `defineRule` through `defineSyntaxRule` or
   `defineEffectRule`.
2. Register it in `src/rules/index.ts`. `src/index.ts` automatically includes it in `recommendedRules`.
3. Add a matching test file under `test/rules` with valid and invalid `RuleTester` cases.
4. Run `vpr test` and `vpr build` in this package, then `vpr check` from the repository root.

`defineEffectRule` resolves namespace and named imports from `effect`, `@effect/*`, and `alchemy/*` entrypoints, so rules
should match canonical API paths instead of hard-coding local import names.
