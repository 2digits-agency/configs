## @2digits/oxlint-plugin@0.17.2

### Update Oxlint to 1.98.0 and Oxfmt to 0.83.0

Updated Oxlint and its plugin API to 1.98.0 and Oxfmt to 0.83.0.

## @2digits/oxlint-plugin@0.17.1

### Update Effect to 4.2.1

Updated `effect`, `@effect/platform-node` and `@effect/vitest` to 4.2.1. MCP error responses from `@2digits/tlo-mcp`
no longer include Effect causes, because `McpServer` now uses the strict JSON-RPC serializer.

## @2digits/oxlint-plugin@0.17.0

### Remove `prefer-effect-number` in favor of `@effect/tsgo`'s `preferEffectNumber`

`@effect/tsgo` 0.76.0 ships `preferEffectNumber`, which reports the same hand-written arithmetic: clamps, rounding to N
digits, sums and products, increment and decrement callbacks, subtraction comparators, range checks, zero-checked
divisions, `Math.max(...values)` and `Number()`/`parseFloat` results checked with `isNaN`. The `2digits/prefer-effect-number`
rule is removed, so these patterns are no longer reported twice. Enable `preferEffectNumber` through the Effect config of
`@2digits/tsconfig`, and drop `2digits/prefer-effect-number` from your own overrides.

## @2digits/oxlint-plugin@0.16.0

### Update `effect` to 4.2.0

The package now builds on `effect` 4.2.0 and `@effect/platform-node` 4.2.0.

### Use the String and Yaml APIs of Effect 4.2.0

- New `prefer-data-first-call` reports a data-last String API that is called at once, such as
  `Str.includes('x')(text)`, and fixes it to the data-first form Effect 4.2.0 adds: `Str.includes(text, 'x')`. The fix
  needs `effect` 4.2.0 or later.
- `prefer-direct-effect-combinators` reports `Str.trim`, `Str.trimStart` or `Str.trimEnd` followed by `Str.isNonEmpty`
  or `Str.isEmpty`, nested or in a `pipe` or `flow`, and fixes it to `Str.hasNonWhitespace`, new in Effect 4.2.0
  (negated for `isEmpty`).
- `prefer-effect-format-parser` now also reports the `yaml` and `js-yaml` serializers (`YAML.stringify`, `dump`) and
  `js-yaml`'s `loadAll`, since Effect 4.2.0 adds `Yaml.stringify`, `Yaml.stringifyAll` and `Yaml.parseAll`.

### Report cause handlers that ignore their Cause

New `no-cause-blind-catch` reports `Effect.catchCause`, `Effect.matchCause`, `matchCauseEffect` and their Eager
variants whose failure handler ignores the Cause. Such a handler also recovers from defects and from interruptions in
the cause as if they were typed failures, and drops the cause. It suggests `Effect.catch`, `match`, `matchEffect` or
`matchEager`. Handlers right after an `Effect.tapCause` step and test files are exempt.

## @2digits/oxlint-plugin@0.15.1

### Ignore methods and accessors named like data properties

`effect/no-manual-tagged-construction`, `effect/no-overwritten-discriminant` and the Alchemy rules that read object
properties, such as `alchemy-domain-require-view-version`, now only count `key: value` and shorthand properties. A method
or getter named `_tag` or `version` no longer counts as that property. The plugin also builds on `@oxlint/plugins`
1.96.0.

## @2digits/oxlint-plugin@0.15.0

### Add the opt-in `no-non-ascii` rule

- Enable `2digits/no-non-ascii` to report literal symbols and emoji in code, comments, strings, and JSX, including the middle dot, bullets and ellipsis. Its message steers towards real UI components instead of text glyphs for icons, controls, separators, and indicators.
- Letters with accents, currency signs, and other punctuation are allowed.
- The rule is off by default, so the default lint policy is unchanged.

### Update `effect` to 4.1.7

The package now builds on `effect` 4.1.7 and `@effect/platform-node` 4.1.7.

## @2digits/oxlint-plugin@0.14.0

### Update `effect` to 4.1.6

The package now builds on `effect` 4.1.6 and `@effect/platform-node` 4.1.6. TLO MCP also updates `@opentunnel/client`
to 0.7.0.

### Report hand-written Link headers and header appends

`prefer-effect-headers` now also reports splitting, matching or searching text read from a Link header, building a
Link value from data, and joining a header's current value with a new one by a comma in a data-first `Headers.set`,
`HttpClientRequest.setHeader` or `HttpServerResponse.setHeader` that reads the header from its own destination.
Pipeable setters, values copied from another response, and `Cookie` and `Set-Cookie` are not checked. It points to the
helpers Effect 4.1.6 adds: `HttpClientResponse.links` and `link`, `Headers.parseLink`, `Schema.LinkHeaderFromString`,
`Headers.formatLink`, `Headers.append` and the `appendHeader` setters.

## @2digits/oxlint-plugin@0.13.1

### Allow named imports from Effect Atom packages

`@effect/atom`, `@effect/atom-react`, `@effect/atom-solid` and `@effect/atom-vue` are no longer in the Effect language
service's `namespaceImportPackages`, so `import { useAtomValue } from '@effect/atom-react'` no longer reports
`preferNamespaceImport`. The `no-effect-alchemy-barrel-imports` and `prefer-effect-alchemy-namespace-imports` oxlint
rules also leave imports from `@effect/atom*` alone, as they already did for `@effect-atom/*`.

### Update Oxfmt and Oxlint

Updated Oxfmt to 0.80.0, Oxlint and its plugin API to 1.95.0, and the type-aware linter to 7.0.2008.

## @2digits/oxlint-plugin@0.13.0

### Prefer Effect BigDecimal, Rational, Password and TextDiff

Four new recommended rules for files that import Effect, and new checks in `no-manual-encoding`:

- `require-big-decimal-money` reports schema fields named for money, such as `price`, `amountCents` or `service_fee`, that decode to `Schema.Number`, `Finite` or `Int`. Use `Schema.BigDecimal`, or `Schema.BigDecimalFromString` in place of `NumberFromString`.
- `prefer-effect-exact-numbers` names the Effect module for arbitrary-precision libraries and numbers handled as text: `decimal.js`, `big.js` and `bignumber.js` become `BigDecimal`, `fraction.js` becomes `Rational`, `bn.js` and `jsbi` become native `bigint` with `effect/BigInt`, `parseFloat(x.toFixed(2))` becomes `Num.round`, a number's text split on `'.'` becomes `BigDecimal`, and a fraction split on `'/'` becomes `Rational.fromString`.
- `prefer-effect-password` reports Argon2 and PBKDF2 libraries and `pbkdf2` from `node:crypto`. Use the `Password` service from `effect/crypto`, new in Effect 4.1.5.
- `prefer-effect-text-diff` reports `diff` (jsdiff) exports that `TextDiff` replaces, such as `diffLines` and `structuredPatch`, and the `fast-diff` and `diff-sequences` packages.
- `no-manual-encoding` now reports `=` stripped from `Base64.encode` output (use `Base64.encodeUnpadded`) and Base64 padded to a multiple of four by hand (use `Base64.decodeLenient`).

### Update `effect` to 4.1.5

The package now builds on `effect` 4.1.5 and `@effect/platform-node` 4.1.5.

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

## @2digits/oxlint-plugin@0.12.0

### `preserve-caught-error` covers more Effect error handlers

The rule now also reports:

- `Effect.catchCause` handlers.
- `XError.make(…)` constructions, such as `Schema.TaggedError` classes.
- PascalCase errors without an `Error` suffix, such as `new BadRequest(…)`, when the handler returns them, passes them to `Effect.fail` or `yield*`s them.

A handler is no longer reported when the step right before it logs the failure, such as `Effect.tapError(Effect.logError)`. Only `Effect.map`, `Effect.as*` and `Effect.withSpan` may sit in between. These cases are adapted from anti-slop's `require-cause-when-narrowing`.

### Report hand-written tagged types

Added `no-manual-tagged-type` to `recommendedRules`, adapted from [anti-slop](https://github.com/K-Mistele/anti-slop/blob/main/src/effect/rules/no-manual-tagged-type.ts). It reports a `_tag` written by hand in a type, such as `type Ready = { readonly _tag: 'Ready' }`: define the value with a tagged Schema or Data constructor and infer its type, such as `typeof Ready.Type`. Only literal tags are reported, so `{ readonly _tag: string }` constraints stay allowed, declaration files and `declare` blocks are skipped, and so is the filter of `Extract` or `Exclude`, such as `Extract<Payment, { _tag: 'Refund' }>`.

### Prefer tagged error handlers over `Predicate.isTagged`

Added `prefer-tagged-error-handling` to `recommendedRules`. It reports `Predicate.isTagged(error, 'A')` and `Predicate.isTagged('A')(error)` inside a broad Effect catch handler (`Effect.catch`, `Effect.catchIf` or `Effect.catchAll`): use `Effect.catchTag`/`Effect.catchTags`, or `Effect.catchReason`/`Effect.catchReasons` when the check is on the error's `reason`. It complements `no-manual-effect-error-tag`, which reports `_tag` comparisons in the same handlers.

### Compile Schema guards with the Effect JIT compiler

The plugin now enables `effect/schema/SchemaJITCompiler`, so the Schema guards and decoders in its rules compile to JavaScript on first use. If the runtime blocks `new Function`, they keep using the interpreter.

## @2digits/oxlint-plugin@0.11.0

### Update Oxlint to 1.94.0

The config now expects `oxlint` 1.94.0, and the plugin builds on `@oxlint/plugins` 1.94.0.

### Require type arguments on `Function.dual`

Added `require-dual-type-arguments` to `recommendedRules`. In TypeScript files, it reports every `Function.dual` call without type arguments, including `dual` imported from `effect/Function` and calls that pass an existing function, such as `Fn.dual(2, BigDecimal.divideUnsafe)`. Without type arguments, TypeScript does not check the implementation against an overload annotation on the constant: inline parameters become `any`, and the data-last form returns `any`. Pass both signatures instead:

```ts
export const clientOf = Fn.dual<
  (project: ProjectRef) => (clients: ReadonlyArray<Client>) => ClientRef,
  (clients: ReadonlyArray<Client>, project: ProjectRef) => ClientRef
>(2, (clients, project) => …);
```

## @2digits/oxlint-plugin@0.10.0

### Prefer Effect Number helpers

Added `prefer-effect-number` to `recommendedRules`. In files that import Effect, it rewrites hand-written arithmetic to `effect/Number` ([Effect-TS/tsgo#1046](https://github.com/Effect-TS/tsgo/issues/1046)):

- `Math.min(hi, Math.max(lo, x))` and `Math.max(lo, Math.min(hi, x))`, also with `Num.min` and `Num.max` → `Num.clamp(x, { minimum: lo, maximum: hi })`, autofixed. For `NaN`, `Num.clamp` returns `minimum` instead of `NaN`. When more than one operand has effects, the fix is a suggestion because it changes the evaluation order.
- `Math.round(x * 100) / 100`, also with `10 ** n` or `Math.pow(10, n)` as the factor → `Num.round(x, 2)`, autofixed.
- `xs.reduce((a, b) => a + b, 0)` and `Arr.reduce(xs, 0, Num.sum)` → `Num.sumAll(xs)`, autofixed. The product with `1` gets a `Num.multiplyAll` suggestion, because it returns 0 at the first 0, even when `NaN` follows.
- `(n) => n + 1`, `++n` and `n += 1` → `Num.increment`, and the `- 1` forms → `Num.decrement`, autofixed. `n + 1` and `n += 1` are only autofixed with a `number` annotation, because they also concatenate strings. `(n) => n++` returns `n` unchanged and is reported as a likely bug.
- `(a, b) => a - b` in `.sort`, `.toSorted` or `Arr.sort` → `Num.Order`, and `b - a` → `Order.flip(Num.Order)`, autofixed. Only `NaN` sorts differently.
- `x >= lo && x <= hi` → `Num.between(x, { minimum: lo, maximum: hi })`, and `x < lo || x > hi` → `!Num.between(…)`. Autofixed for the `&&` form with a number literal lower bound and a suggestion otherwise, because `Num.Order` orders `NaN`. Both bounds must be number literals or named like `lower` and `upper`, because the rule cannot tell numbers from date strings.
- `b === 0 ? fallback : a / b` → `Opt.getOrElse(Num.divide(a, b), () => fallback)`, autofixed.
- `Math.max(...xs)` and `Number.isNaN(Number(s))` are reported with `Arr.max(xs, Num.Order)` and `Num.parse(s)` as advice, without a fix, because empty arrays, `NaN`, `''` and `'12px'` behave differently.

Fixes import Number as `Num`, Option as `Opt` and Order as `Order`. In JavaScript files, the `Num.increment`, `Num.decrement`, `Num.Order` and `Num.between` fixes are suggestions, because numeric strings and bigints behave differently there.

## @2digits/oxlint-plugin@0.9.0

### Update `effect` to 4.1.4

The Effect rules now run on `effect` 4.1.4.

### Prefer direct Effect combinators

Added `prefer-direct-effect-combinators` to `recommendedRules`. In files that import Effect, it reports Option, Array, Result and Filter chains that one API expresses directly, in nested data-first calls and in `.pipe(...)`, `pipe(...)` and `flow(...)`, whatever the file's import aliases:

- Option: `Opt.filter(Opt.some(x), p)` → `Opt.liftPredicate(x, p)`, `Opt.isSome(Opt.filter(o, p))` → `Opt.exists(o, p)`, `Opt.flatMap(o, (x) => Opt.fromNullishOr(f(x)))` → `Opt.flatMapNullishOr`, `Opt.flatten(Opt.map(o, f))` → `Opt.flatMap(o, f)`, `Opt.getOrElse(Opt.map(o, f), () => d)` → `Opt.match`, and `Opt.getOrElse(o, () => null)` → `Opt.getOrNull(o)`.
- Array: `Opt.isSome(Arr.findFirst(xs, p))` → `Arr.some(xs, p)`, `Arr.head(Arr.filter(xs, p))` → `Arr.findFirst(xs, p)`, `Arr.flatten(Arr.map(xs, f))` → `Arr.flatMap(xs, f)`, `Arr.filter(Opt.isSome)` then `Arr.map((o) => o.value)` → `Arr.getSomes`, and `Arr.length(Arr.filter(xs, p))` → `Arr.countBy(xs, p)`.
- Result: `Result.getOrElse(Result.map(r, f), g)` → `Result.match`, `Result.map` with `Result.mapError` → `Result.mapBoth`, and `Opt.isSome(Result.getSuccess(r))` → `Result.isSuccess(r)`.
- Filter: `(x) => Result.isSuccess(f(x))` → `Filter.toPredicate(f)` and `(x) => Result.getSuccess(f(x))` → `Filter.toOption(f)`.

Rewrites that keep the behavior are autofixed. `Arr.filter` followed by `Arr.head` or an emptiness check is a suggestion, because the direct API stops at the first match, and `Arr.findFirst` → `Arr.some` is a suggestion unless the callback visibly returns a boolean. The README lists every pattern.

## @2digits/oxlint-plugin@0.8.0

### Autofixes and suggestions for new Effect rules

- `prefer-effect-predicate` now autofixes checks that Effect implements the same way, such as `typeof x === 'string'` to `P.isString(x)` and `x == null` to `P.isNullish(x)`, and adds the `effect/Predicate` import when needed. Checks with a different result or type, such as `typeof x === 'object'` or `x instanceof Map`, get a suggestion instead. Negated checks now suggest `!P.isNumber(x)`, which narrows, instead of `P.not(P.isNumber)`.
- `no-forwarding-lambda` autofixes `(x) => parse(x)` to `parse` when `parse` is a local function with one signature, and suggests the rewrite for other callees such as Effect APIs. It offers neither when the callee reads a `let`, a reassigned binding, or a binding that is not initialized yet where the callback is created.
- `no-manual-tag-comparison` suggests `P.isTagged(x, 'A')` for `x._tag === 'A'`.
- `prefer-struct-assign` suggests `Struct.assign(a, b)` for two-object merges and copies.

### Prefer Effect encoding modules for structured text

- Added `prefer-effect-ndjson`: reports `JSON.parse` on each line of text split on line breaks, and `JSON.stringify` results joined with line breaks. Use `Ndjson` from `effect/encoding`.
- Added `prefer-effect-csv`: reports lines split again on `,`, `;` or a tab, and rows of cells joined with one of those and then with line breaks. Use `Csv` from `effect/encoding`, which quotes cells that contain the delimiter, quotes or line breaks. Single comma lists and multi-character separators such as `', '` are allowed.
- Added `prefer-effect-format-parser`: reports parsers from third-party YAML, TOML, INI, JSON5, JSONC, CSV, NDJSON, streaming JSON and XML packages such as `yaml`, `js-yaml`, `smol-toml`, `ini`, `json5`, `jsonc-parser`, `papaparse`, `csv-parse` and `fast-xml-parser`, and names the `effect/encoding` module to use instead. Serializers of packages whose Effect module only parses, such as `YAML.stringify`, stay allowed.

All three run only in files that import Effect and are in `recommendedRules`.

### Prefer Effect Sse, Tar and Zip

Three new rules in `recommendedRules` point Effect files at the `Sse`, `Tar` and `Zip` modules of `effect/encoding`:

- `prefer-effect-sse` reports imports of Server-Sent Events libraries such as `eventsource-parser`, `eventsource`, `@microsoft/fetch-event-source` and `better-sse`, and `new EventSource(…)`. Use `HttpClient` with `Sse.decode` or `Sse.decodeSchema` to read event streams, and `Sse.encode` or `HttpApiSchema.StreamSse` to write them.
- `no-manual-sse` reports event frames built by hand, such as `` `data: ${JSON.stringify(event)}\n\n` ``, and parsers that test lines with `startsWith('data: ')`. Use `Sse.encoder.write` and `Sse.decode`, which handle line breaks inside `data` and field injection through `id` or `event`.
- `prefer-effect-archive` reports imports of tar and zip codecs such as `tar-stream`, `jszip`, `adm-zip`, `yauzl`, `archiver` and the zip exports of `fflate`. Use `Tar` or `Zip`. `tar`, `tar-fs` and `extract-zip`, which extract to disk with path-traversal guards, are not reported.

### Prefer Effect Jwt, NetAddress and UserDirectories

Three new recommended rules for files that import Effect:

- `prefer-effect-jwt` reports JWT libraries such as `jose` and `jsonwebtoken`, and tokens split on `'.'` by hand. Use `Jwt.verify` or `Jwt.verifyWithKeySet` from `effect/jose`.
- `prefer-effect-net-address` reports `net.isIP`, IP address packages, regular expressions that match IP text, and comparisons with loopback or unspecified addresses. Use `NetAddress` and `IpNetwork` from `effect/net`.
- `prefer-effect-user-directories` reports `os.homedir()`, reads of `HOME`, `XDG_*_HOME`, `APPDATA` and similar variables, and packages such as `env-paths`. Use the `UserDirectories` service from `effect/persistence`.

### Add rules for the Effect HTTP modules

Four new recommended rules point hand-written HTTP logic at `effect/http`, in files that import Effect:

- `prefer-effect-cookies` reports `document.cookie`, cookie headers split or matched by hand, cookies built with interpolated attributes such as `` `${name}=${value}; Path=/` ``, and Set-Cookie strings searched for attributes such as `'; Secure'`. Use `HttpServerRequest` cookies, `Cookies.parseHeader`, `Cookies.fromSetCookie`, `Cookies.makeCookie` or `HttpServerResponse.setCookie`.
- `prefer-effect-match-status` reports hand-written 2xx range checks such as `response.status < 200 || response.status >= 300`. Use `HttpClientResponse.filterStatusOk` or `matchStatus`, or `response.ok` on a native fetch `Response`.
- `prefer-effect-url-params` reports query strings built by hand (`` `${base}/tags?search=${q}` ``) and `new URLSearchParams({ … })`. Use `HttpClientRequest.setUrlParams`, the `urlParams` request option, or `UrlParams`. Test files are skipped.
- `prefer-effect-http-method` reports lists and union types of six or more HTTP methods. Use `HttpMethod.HttpMethod`, `HttpMethod.all` or `HttpMethod.isHttpMethod`.

`prefer-effect-http-status` reports status code numbers passed to Effect HTTP APIs, such as `HttpApiSchema.status(404)` or `{ httpApiStatus: 401 }`, and suggests the status name. It is recommended as a warning, so `recommendedRules` and `configs.recommended` now hold `'warn'` for it and `'error'` for every other rule.

### Prefer Effect v4 binary encodings

- `prefer-effect-encoding` now names the Effect v4 `effect/encoding` function to use (`Base64.decodeString`, `Base64Url.decode`, `Hex.encode`, …) instead of the removed v3 `Encoding` module. It also reports `.toString('base64')` on any expression, such as `Buffer.from(bytes).toString('base64')`, which it missed before, and `Uint8Array.fromBase64`, `Uint8Array.fromHex` and `globalThis.atob`/`btoa`. `atob` and `btoa` now point to `Base64.decode` and `Base64.encode` on bytes, since they work on binary strings rather than UTF-8 text. Projects may see new diagnostics.
- Added `no-manual-encoding`: reports hand-written Base64Url conversions (a `replace` chain or `pipe` of `Str.replace` steps that swaps `+`/`-` and `/`/`_`) and hand-written byte hex (`byte.toString(16)` padded to two digits with `'0'`). Use `Base64Url` or `Hex.encode`.
- Added `no-encoding-get-or-throw`: reports `Result.getOrThrow` and `Result.getOrThrowWith` on `Base64`, `Base64Url` and `Hex` decoders, which turns their typed `EncodingError` into an exception, unless a step before it can recover the failure. Use `Effect.fromResult`, `Result.match` or `Result.getOrElse`.

Both new rules are in `recommendedRules`.

### Rebuild every rule on effect-oxlint

All custom rules now use effect-oxlint's `Rule.define`, `Visitor`, `Diagnostic` and `RuleContext`, with `Ref` for per-file state and Effect `Schema` for fixed name lists and rule options. Diagnostics and autofixes are unchanged. The default export is now built with `Plugin.define`, so it also offers `configs.recommended` and `configs.all` for loading the plugin by its package name; `rules` and `recommendedRules` stay as they were.

## @2digits/oxlint-plugin@0.7.1

### Fewer false positives in wrapper rules

- `no-forwarding-lambda` no longer reports `Match` handlers such as `Match.tag('Known', (x) => Opt.some(x))`, where passing a generic function directly loses the inferred type.
- `no-constant-thunk` no longer reports functions that are passed as a value, such as a handler argument that must be a function.

## @2digits/oxlint-plugin@0.7.0

### Report more manual branching that Effect Match handles

- `prefer-effect-match` now also reports `if`/`else if` chains in Effect files that compare the same expression against literals in two or more tests.
- `no-manual-tag-comparison` now also reports literal comparisons and switches on `kind` and `status`. Set the `discriminants` option, such as `{ discriminants: ['kind', 'status', 'disposition'] }`, to replace that list; `_tag` is always checked. `@2digits/oxlint-config` types the option as `NoManualTagComparisonOptions`.
- New `prefer-hoisted-match` reports functions whose whole body is `Match.value(param).pipe(…)` or `Match.valueTags(param, …)` on their own parameter. Hoist a `Match.type` or `Match.typeTags` matcher instead.
- New `prefer-data-match` reports ternaries and `if` statements on `Exit`, `Result` or `Option` guards that produce a value in both branches. Use `Exit.match`, `Result.match` or `Option.match` instead.

### Fix detection of configured globals

`prefer-effect-url`, `prefer-effect-headers`, `prefer-effect-encoding`, and `alchemy-domain-pure-decide` missed globals such as `URL`, `Headers`, `atob`, `Date`, and `fetch` when the Oxlint config declares them through `env` or `globals`, which `@2digits/oxlint-config` does. They now report these, so projects may see new diagnostics.

### Report trivial wrappers and one-off helpers

- Added `no-trivial-wrapper`, `no-forwarding-lambda`, `no-single-use-private-function` and `no-constant-thunk` to `recommendedRules`. They report functions that only forward their parameters to another call, Effect callbacks such as `Effect.map((x) => f(x))`, short private helpers used once, and parameterless functions that always return the same value.
- `@2digits/oxlint-config` and `@2digits/eslint-config` no longer enable `unicorn/consistent-function-scoping`, which asked for the helpers these rules report.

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

### Prefer Effect modules over native logic

- Added `prefer-effect-predicate`: reports `typeof` checks, comparisons with `undefined` or `null`, and `instanceof` on built-ins in Effect files, and names the `Predicate` guard to use.
- Added `prefer-effect-array-ops`: reports `Set`-based deduplication, `xs[0]`, `.length` compared with `0`, and `(x) => x.field` callbacks to `map`, which `@effect/tsgo` does not cover. Use `Arr.dedupe`, `Arr.head`, `Arr.isReadonlyArrayEmpty`/`Arr.isReadonlyArrayNonEmpty`, and `Struct.get`.
- Added `prefer-equal`: reports chains of two or more field-by-field comparisons between the same two values. Use `Equal.equals` or an `Equivalence`.
- Added `prefer-struct-assign`: reports `{ ...a, ...b }` merges and `{ ...value, key }` copies. Use `Struct.assign`. Copies whose overrides are literals or callbacks with untyped parameters are allowed, because `Struct.assign` would widen or lose their types.

All four are in `recommendedRules`.

### Report browser APIs read during render

- Added `no-browser-api-in-render` to the recommended rules. It reports reads of `window`, `document`, `navigator`,
  `localStorage` and `sessionStorage` (also through `globalThis`) in a React component or hook body, or in a
  `useState`, `useReducer` or `useMemo` callback, even behind a `typeof window` or `IS_SERVER` guard. Components are
  PascalCase functions that contain JSX; hooks are `use*` functions.
- Read the value in `useEffect`, or subscribe with `useSyncExternalStore` and a server snapshot. Effects, event handlers,
  other callbacks and `useSyncExternalStore` snapshot functions are not reported.

### Catch React directive and client/server boundary mistakes

- `@2digits/valid-directive` reports misspelled directives such as `'use Client'`, `'use  server'` or `'useClient'`, which silently do nothing, and suggests the correct spelling. Also in `@2digits/oxlint-plugin`.
- `@2digits/no-client-value-import-in-server` reports value imports from a `'use client'` module in files with `'use server'` or `import 'server-only'`, where the import is a client reference instead of the value. It follows path aliases and re-exports, and also checks plain `.ts` modules such as form schemas that the server file imports. Type-only imports are allowed. The rule needs type information.
- `no-restricted-syntax` now reports `export *` in a `'use client'` module, which Next.js does not support. Re-export each name instead. `@2digits/oxlint-plugin` adds `no-export-all-in-client` for the same check.
- `@2digits/eslint-plugin` now declares `typescript` as a peer dependency.

### Update `effect-oxlint` to 0.5.0

The `padding-line-between-statements` rule now runs on `effect-oxlint` 0.5.0, which targets Effect 4.1.

## @2digits/oxlint-plugin@0.6.0

### Report millisecond arithmetic and millisecond-typed parameters

- Added `no-millis-arithmetic`, which reports arithmetic and comparisons on `Duration.toMillis(...)`, `DateTime.toEpochMillis(...)`, `Clock.currentTimeMillis` results and `*Ms`/`*Millis` bindings, and names the `Duration` or `DateTime` function to use instead.
- Added `prefer-effect-duration-types`, which reports `*Ms`/`*Millis` parameters and fields typed as `number` or decoded with `Schema.Number`, and suggests `Duration.Input`, `Duration.Duration`, `Schema.DurationFromMillis` or `Schema.Duration`. Callbacks of non-Effect APIs and ambient declarations are skipped.

## @2digits/oxlint-plugin@0.5.1

### Update Oxlint

- Updated `oxlint` and `@oxlint/plugins` to 1.92.0 and `oxlint-tsgolint` to 7.0.2006.

## @2digits/oxlint-plugin@0.5.0

### Add Alchemy Domain rules

Five rules check the conventions of the `@alchemy.run/domain` agent skill:

- `alchemy-domain-pure-decide`: no time, randomness or I/O in an aggregate's `decide`.
- `alchemy-domain-total-handlers`: no `throw` or `getOrThrow` in `evolve` and `reply`.
- `alchemy-domain-require-view-version`: every `Domain.View` declares its `version`.
- `alchemy-domain-block-file-name`: one block per file, named `<Noun>.<kind>.ts`.
- `alchemy-domain-pure-imports`: block files import only `@alchemy.run/domain`, `effect` and relative files.

The rules only check code that imports `@alchemy.run/domain` and are part of `recommendedRules`.

## @2digits/oxlint-plugin@0.4.5

### Update oxlint to 1.91.0

`@2digits/oxlint-config` now expects `oxlint` 1.91.0, and `@2digits/oxlint-plugin` uses `@oxlint/plugins` 1.91.0.

## @2digits/oxlint-plugin@0.4.4

### Update Effect to 4.1.2

- Updated `effect` and `@effect/platform-node` to `4.1.2`

## @2digits/oxlint-plugin@0.4.3

### Recognize Go JSON Schema modifiers

Apply `Schema.toCodecGoJson` with `.pipe(...)`, consistently with other Schema modifiers. Generic schemas bounded only by `Schema.Constraint` remain unchanged.

### Update Effect to 4.1.1

- Updated `effect` and `@effect/platform-node` to `4.1.1`

## @2digits/oxlint-plugin@0.4.2

### Update Effect dependencies

- Updated Effect and its Node platform integration to 4.0.7.

## @2digits/oxlint-plugin@0.4.1

### Update `@oxlint/plugins` to 1.90.0

## @2digits/oxlint-plugin@0.4.0

### Add `no-effect-as-on-log`

Reports `Effect.as`, `Effect.asSome` and `Effect.asVoid` on `Effect.log*` and `Console.*` log effects, such as
`Effect.logInfo('ignored').pipe(Effect.as(false))`. Use `Effect.gen` to `yield*` the log and return the value instead.
The rule is part of `recommendedRules`.

## @2digits/oxlint-plugin@0.3.6

### Type-check with tsrs

- Type checks now run on [tsrs](https://github.com/oxc-project/tsrs) 0.18.0, the Rust port of the TypeScript 7 compiler, instead of `tsc` and `tsgo`.
- `effect-tsgo patch --tsrs` now patches tsrs on install, so type checks still report Effect diagnostics.

### Fix three misleading lint results

- The default `2digits/padding-line-between-statements` options no longer require a blank line between grouped `case` clauses. `--fix` used to split `case 'a':` from `case 'b':`, which then failed `no-fallthrough`.
- `2digits/avoid-data-tagged-error` now recommends `Schema.TaggedError`; Effect 4 does not export `Schema.TaggedErrorClass`.
- `2digits/no-effect-alchemy-barrel-imports` no longer treats SCREAMING_SNAKE values such as `ALCHEMY_DEV` as modules, so it stops suggesting and autofixing to the nonexistent `alchemy/ALCHEMY_DEV`.

## @2digits/oxlint-plugin@0.3.5

### Update effect to 4.0.6

## @2digits/oxlint-plugin@0.3.4

### Correct development commands to run repository scripts

- Updated development instructions to use `vpr` so checks, builds and fixes run the intended package scripts instead of Vite+ built-in tasks

## @2digits/oxlint-plugin@0.3.3

### Use Effect string helpers inside the lint rules

- Replaced native string calls such as `startsWith`, `replaceAll` and `split` with their `effect/String` counterparts in the Effect rules, the padding-line rule and the shared utils

## @2digits/oxlint-plugin@0.3.2

### Use Effect helpers in rule internals

- Rewrote rule helpers and `utils.ts` to use Effect modules
- Fixed `consistent-schema-pipe` handling

### Make FileState bindings non-optional

- Removed optional-key handling for `bindings` and `hasEffectImport` so they default via constructor defaults instead of nullable access
- Updated rule code to access `state.bindings` directly without optional chaining
- Changed `candidates` from `let` to `const` and use `.clear()` on reset in `preferEffectDurationConstants`
- Rewrote `typeNamePath` identifier case using `Fn.flow(Struct.get('name'), Arr.make)`

## @2digits/oxlint-plugin@0.3.1

### Keep generic Schema calls in `consistent-schema-pipe`

`consistent-schema-pipe` no longer reports or rewrites calls such as `Schema.toCodecJson(schema)` when `schema` is declared as `Schema.Constraint` or as a type parameter that is not bounded by a pipeable Schema type. Those values have no `.pipe`, so the old autofix produced code that failed to type-check.

### Match imported names with effect Match

- Replaced the manual `importedName` if-chain with an `effect/Match`-based implementation

### Use Effect Array helpers directly

- Replaced `effect/Function` pipe wrappers with direct `effect/Array` calls across rules and fixes

### Use Effect modules across rule helpers

- Rule internals now use `effect/Array`, `Option`, `Match`, `Predicate` and `String` instead of hand-written loops, `typeof` checks and if-chains.
- Shared `resolveVariable`, `soleDefinition`, `findAncestor`, `isAnyApi` and `isEqualityOperator` helpers replace copies across rules.
- Fixed hot paths that allocated a new array or matcher on every visited node.

### Express AST helpers with effect Match and Predicate

- Rewrote `staticPropertyName`, `propertyName`, `isFunctionNode` and `isErrorConstructor` with `effect/Match` and `effect/Predicate`
- Replaced four copies of the imported-name lookup with one shared `moduleExportName` helper, and the repeated string-literal checks with a shared `isStringLiteral`
- Fixed `importedName` so string-literal import names (`import { 'foo-bar' as x }`) are recognized again

## @2digits/oxlint-plugin@0.3.0

### Add `no-inline-schema-compile`

- Reported Schema decoders, encoders, and guards such as `Schema.decodeUnknownSync(User)(input)` that are compiled and invoked inside a function body, so the compiled function is rebuilt on every call
- Skipped schemas that depend on function parameters, local bindings, or `this`, because those cannot be hoisted to module scope
- Enabled the rule by default in `recommendedRules` and the 2digits Oxlint config, in files that import Effect

### Add `consistent-schema-pipe`

- Reported Schema modifiers such as `Schema.optionalKey(Schema.String)` and `Schema.fromJsonString(User)` that are called instead of applied with `.pipe(...)`, and fixed them to `Schema.String.pipe(Schema.optionalKey)`; calls that pass options are left alone
- Reported Schema wrappers such as `Array` piped into, fixing `Schema.String.pipe(Schema.Array, Schema.optional)` to `Schema.Array(Schema.String).pipe(Schema.optional)`
- Rewrote inline data-last calls such as `Schema.brand('UserId')(Schema.String)` and `pipe(schema, ...)` from `effect` to `schema.pipe(...)`, merging into existing pipes instead of nesting
- Enabled the rule by default in `recommendedRules` and the 2digits Oxlint config, in files that import Effect

## @2digits/oxlint-plugin@0.2.0

### Add `prefer-effect-duration-constants`

- Reported `const` numbers that hold a duration, such as `TIMEOUT_MS = 30_000`, `ONE_DAY = 24 * 60 * 60 * 1000`, or any numeric constant passed to an Effect duration API, and suggested the matching `Duration` constructor
- Enabled the rule by default in `recommendedRules` and the 2digits Oxlint config, in files that import Effect
- Extended `prefer-effect-duration` to number arithmetic and more Effect v4 APIs: `Schedule.exponential`, `Schedule.during`, `Stream.debounce`, `Stream.timeout`, `TestClock.adjust`, `Effect.cachedWithTTL`, and the `duration` option of `Effect.timeoutOrElse` and `Stream.throttle`

### Use Effect helpers in lint rules

- Rewrote rule internals to use Effect collection helpers and `Match`, so the plugin's own code follows the Effect rules it ships
- Replaced duration arithmetic and constant-name parsing with `effect/Number` and `effect/String` helpers

### Update `@oxlint/plugins` to 1.88.0



### Update `effect` to 4.0.5

## @2digits/oxlint-plugin@0.1.4

### Update effect to 4.0.4

## @2digits/oxlint-plugin@0.1.3

### Update effect to 4.0.3

## @2digits/oxlint-plugin@0.1.2

### Update effect to 4.0.2

- Bumped `effect` and `@effect/platform-node` to 4.0.2

## @2digits/oxlint-plugin@0.1.1

### Update @oxlint/plugins to 1.87.0



### Update effect to 4.0.1

## @2digits/oxlint-plugin@0.1.0

### Diagnose uppercase Effect v4 endpoint header schema keys

- Added the recommended `no-uppercase-http-api-header` diagnostic for direct endpoint header field objects with
  import and lexical binding checks. Native headers, v3 schemas, and ambiguous objects remained excluded.
- Kept the rule diagnostic-only: renaming keys can change contracts or introduce lowercase collisions.
- Added preventive guidance backed by pinned rc.117 runtime controls. The historical agency scan found zero bad
  sites and seven valid schemas; no existing outage was claimed.

### Allow defaults for locally proven function-valued Configs

- Fixed `no-function-config-default` false positives for `Config.succeed(functionLiteral)`, immutable local receiver
  aliases, and the first operation in a proven receiver's pipe.
- Preserved diagnostics for value-config thunks and unknown receivers without offering an eager-evaluation autofix.

### Add anti-slop Effect rules

Add recommended rules for manual tagged error handling, tag comparisons, tagged construction, and relative service
constructor imports. Extend `prefer-effect-match` to detect chained literal ternaries. Adapted from Dillon Mulroy's
MIT-licensed anti-slop project; all new diagnostics are syntax-only and have no automatic fixes.

### Improve statement spacing types

Accept readonly non-empty matcher lists and strengthen statement matching types without changing spacing diagnostics or autofixes.

### Migrate statement spacing to effect-oxlint

Use Effect-based visitors and file-local state for statement spacing while preserving configuration, diagnostics, and autofixes.

### Add configurable statement spacing

Add the opt-in `padding-line-between-statements` rule, adapted from anti-slop's ESLint Stylistic vendor.
Supports TypeScript statements, AST selectors, and comment-aware whitespace autofixes.

### Refactor statement spacing effects

- Routed spacing checks through the Effect rule context without changing diagnostics or autofixes.

## @2digits/oxlint-plugin@0.0.7

### Update @oxlint/plugins to 1.86.0

Update the runtime plugin compatibility helpers from 1.84.0 to 1.86.0 alongside Oxlint.

## @2digits/oxlint-plugin@0.0.6

### Update @oxlint/plugins to 1.84.0

## @2digits/oxlint-plugin@0.0.5

### Satisfy the updated lint rules

- Refactored guard clauses and filter expressions across rule implementations and services to comply with the updated linting rules

## @2digits/oxlint-plugin@0.0.4

### Configure declaration generation with the current Vite+ API

- Replaced `dts.tsgo` with `dts.generator: 'tsgo'` in package builds.

### Update `@oxlint/plugins` to `1.83.0`

## @2digits/oxlint-plugin@0.0.3

### Adopt TypeScript 7 while preserving ESLint compatibility

- Migrated non-ESLint package type checks and declaration builds to TypeScript 7.0.2, replacing native-preview and alias dependencies.
- Retained fast `tsgo` type checks for the ESLint config and plugin while keeping their TypeScript compiler API dependencies on TypeScript 6.0.3 through the named `eslint` catalog.
- Expanded the shared tsconfig's TypeScript peer range to support both TypeScript 6 and 7.

## @2digits/oxlint-plugin@0.0.2

### Add automatic fixes for six rules

Add fixes for Effect duration literals, empty Effect callbacks, barrel and namespace imports, Alchemy Worker property names, and Docker placement constraints. Fixes preserve local bindings and skip unsupported or conflicting code.

## @2digits/oxlint-plugin@0.0.1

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
