## @2digits/tlo-mcp@2.8.3

### Fail startup at once on a Retry-After beyond the startup budget

When Orbit rate limits a startup message with a `Retry-After` longer than the 10-minute startup budget, the gateway now
fails at once with Orbit's 429 instead of timing out after 10 minutes. Other startup 429s are still retried after
`Retry-After`, now at least a minute later, which is also the wait when Orbit omits the header. Tool calls are still
never retried.

### Update Effect to 4.2.1

Updated `effect`, `@effect/platform-node` and `@effect/vitest` to 4.2.1. MCP error responses from `@2digits/tlo-mcp`
no longer include Effect causes, because `McpServer` now uses the strict JSON-RPC serializer.

## @2digits/tlo-mcp@2.8.2

### Update `effect` to 4.2.0

The package now builds on `effect` 4.2.0 and `@effect/platform-node` 4.2.0.

### Keep Effect's tool error classification on composite failures

Composite tools that fail now keep the `website.effect/toolError` entry Effect 4.2.0 adds to a tool result's `_meta`,
next to `tlo-mcp/httpStatus` and `tlo-mcp/retryAfter`, so clients can tell a declared failure from an internal error.

### Update `@yielded/oauth` to 0.1.0-beta.50

The gateway now builds on `@yielded/oauth` 0.1.0-beta.50 and its new discovery, grant and client authentication APIs.

## @2digits/tlo-mcp@2.8.1

### Wait out Orbit rate limits while the gateway starts

When Orbit answers the startup handshake or tool discovery (`initialize`, `notifications/initialized`, `tools/list`) with HTTP 429, the gateway now waits for its `Retry-After` and sends the request again, instead of exiting. Orbit can limit a session to one MCP request per minute, so startup can take a few minutes; it is bounded by 10 minutes per phase. Tool calls are still never replayed.

## @2digits/tlo-mcp@2.8.0

### Expose `CreateTodo`, `UpdateTodo` and `LinkTodo`

The gateway now forwards Orbit's `CreateTodo`, `UpdateTodo` and `LinkTodo` tools, so agents can create cards on a board, edit a card's title, description, owner, due date, priority or label, and link a card to a project task, ticket or other object. Each remains a single Orbit write that Executor approves separately. `GetBoardContext` lists them among the write tools for board changes.

## @2digits/tlo-mcp@2.7.1

### Update `effect` to 4.1.7

The package now builds on `effect` 4.1.7 and `@effect/platform-node` 4.1.7.

## @2digits/tlo-mcp@2.7.0

### Update `effect` to 4.1.6

The package now builds on `effect` 4.1.6 and `@effect/platform-node` 4.1.6. TLO MCP also updates `@opentunnel/client`
to 0.7.0.

### Serve an `orbit-timesheets` skill

The gateway now serves an Agent Skill, `skill://tlo-mcp/orbit-timesheets/SKILL.md`, with the rules for reading and
changing Orbit time: what to read first, which tasks and tickets to book on, and how to write entries without double
writes. Clients with the MCP Skills extension list it with `skills/list`; others can read it as a resource, and the
server instructions point to it.

## @2digits/tlo-mcp@2.6.0

### Update `effect` to 4.1.5

The package now builds on `effect` 4.1.5 and `@effect/platform-node` 4.1.5.

### Keep project prices and task rates exact

`UpdateProject`'s `fixedPrice` and `UpdateProjectTask`'s `rate` are now decimal strings, such as `"1250.50"` and `"95.50"`, decoded as an exact `BigDecimal` instead of a floating-point number. Orbit still receives `BILLING_BUDGET` and `RATE` as JSON numbers. Callers that sent a number must send the amount as a string.

## @2digits/tlo-mcp@2.5.1

### Login and gateway errors keep their underlying cause

`OrbitAuthError` and `GatewayError` now carry the failure they replace as `cause`, so errors such as "Could not read credentials" or "Could not connect OpenTunnel" print the reason underneath them.

### Update `@yielded/oauth` to 0.1.0-beta.49

The gateway now builds on `@yielded/oauth` 0.1.0-beta.49.

## @2digits/tlo-mcp@2.5.0

### Forward `SetTicketOwner` and `LinkTicketToProject`

Agents can now change a ticket's owner, which is not the same as its assignee, and link a ticket to a project or project task, which time logged with `logMinutes` needs. The gateway forwards Orbit's own tools with their schemas and write annotations, so Executor approves each call like the other ticket writes.

### Update `effect`, `@effect/platform-node` and `@yielded/oauth`

The gateway now runs on `effect` and `@effect/platform-node` 4.1.4 and `@yielded/oauth` 0.1.0-beta.48.

### Forward `CloseProjectTask` and `UpdateProject`

Agents can now close a project task, such as one added by mistake, and change a project's dates with `UpdateProject`. The gateway forwards Orbit's own tools with their schemas and write annotations, so Executor approves each call like the other writes.

### Typed ticket and project write tools

The gateway now defines `SetTicketOwner`, `LinkTicketToProject`, `CloseProjectTask` and `UpdateProject` itself instead of forwarding Orbit's untyped schemas, and adds `UpdateProjectTask` the same way. `SetTicketOwner` and `LinkTicketToProject` take a ticket number as well as an api_id, and `LinkTicketToProject` unlinks with `null`. `UpdateProject` and `UpdateProjectTask` take typed, documented fields instead of a `fieldsJson` string; `null` clears a field and `recurring` is a boolean. Moving task dates with `UpdateProjectTask` is what lets a project's end date move earlier. Every api_id parameter checks Orbit's type prefix, so a project api_id passed as a task, or a name passed as a user, is rejected before Orbit is called. Each call is still exactly one Orbit write, so Executor approves each one.

## @2digits/tlo-mcp@2.4.0

### Add `CloseTicketSilently`

The gateway now offers `CloseTicketSilently`, which closes a ticket without notifying the client. Until now agents could only close a ticket with `CloseTicket`, which sends the client a closing message. The tool takes the ticket number or the api_id. Like the other writes, each close is a single Orbit write that Executor approves separately.

## @2digits/tlo-mcp@2.3.0

### Serve behind a public HTTPS URL without OpenTunnel

`tlo-mcp --public-url https://example.com` listens on `0.0.0.0` and reports `https://example.com/mcp` as the endpoint instead of opening an OpenTunnel. Use it on an always-on host that already has HTTPS, such as an Amp Box. This mode needs an existing Orbit session: run `tlo-mcp login` on a Linux machine and copy its `session.json` to the host (macOS keeps the session in the Keychain).

### Update `@opentunnel/client` to 0.6.2

The gateway tunnel now uses `@opentunnel/client` 0.6.2.

### Add `AddProjectTask`

Agents can now add a task to a draft or open project, for example to book time on it. The gateway defines this tool itself instead of forwarding Orbit's, so its parameters are typed and documented:

- `startDate` and `endDate` must be existing `yyyy-MM-dd` dates, and `endDate` may not be before `startDate`.
- `projectId` takes an api_id or a project number.
- `assignees` is a list of api_ids (user, group or division) or unique user names, instead of a comma-separated string.
- `retainerId` is an api_id, or `null` for no retainer. `billingMode` only accepts `ESTIMATE` or `HOURS`, `workloadHours` must be finite and not negative, and `rate` finite and above 0 (use `nonBillable` for unbilled work).

Invalid input is rejected before Orbit is called. The result returns the new task's `taskId`, so time can be booked on it right away. Each call is still exactly one Orbit write, so Executor approves every task separately. When a task ends after the project, Orbit moves the project's end date to the task's end date.

### Show the api_id pattern in tool schemas

Tool input and output schemas now include the 15-character pattern of Orbit api_ids, so clients can check ids before calling.

### Expose `ListRates`

The read-only `ListRates` tool is now forwarded, so agents can pick the matching rate card for `AddProjectTask`.

### Compare gateway keys and OAuth state with Effect's `Mac.timingSafeEqual`

The gateway's bearer-key check and the OAuth callback's `state` check now use `Mac.timingSafeEqual` from `effect/crypto` instead of `node:crypto`. Behavior is unchanged: a mismatched or differently sized value is still rejected.

## @2digits/tlo-mcp@2.2.0

### Add read-only composite tools

The gateway now offers three tools that combine several Orbit reads in one call and return typed `structuredContent`:

- `GetMyWorkday`: your timesheet for a day, week or range of up to 62 days. It lists entries with their locks, planned entries to confirm, gaps, overlaps and entries outside 09:00–17:30. It also returns absences, the running timer and bookable tasks with their remaining budget. Times are in Europe/Amsterdam.
- `GetTicketContext`: a ticket by number or api_id, closed tickets included, with its detail, conversation and your logged time.
- `GetBoardContext`: a board's columns, with their api_ids, and the cards in each column, optionally with card detail.

Writes stay separate Orbit tools, so each write is still approved on its own. If Orbit changes its text format, the composite fails with an error instead of returning wrong data.

### Store the gateway key and session in the platform config directory

`tlo-mcp` now resolves its directory with Effect's `UserDirectories`: `~/Library/Application Support/2digits/tlo-mcp` on macOS, and `$XDG_CONFIG_HOME/2digits/tlo-mcp` or `~/.config/2digits/tlo-mcp` elsewhere.

A gateway key or Orbit session that an earlier version stored in `~/.config/2digits/tlo-mcp` keeps being used from there, so upgrading needs no new key and no new login. Startup prints the key path in use, with the matching `pbcopy` command on macOS. On macOS, Orbit credentials stay in the Keychain.

## @2digits/tlo-mcp@2.1.1

### Update Effect to 4.1.2

- Updated `effect` and `@effect/platform-node` to `4.1.2`

## @2digits/tlo-mcp@2.1.0

### Expose only an allowlist of Orbit tools

The gateway now connects to Orbit with Effect's `McpClient` over MCP 2025-11-25 and forwards only 43 tools for
timesheets, time entries, timers, tickets, todos and read-only planning and project lookups. Other Orbit tools are no
longer listed or callable through the gateway.

### Support Effect 4.1 crypto services

Migrate gateway authentication and OAuth PKCE to Effect's Digest and SecureRandom services, provided explicitly by the Node runtime.

Keep browser authorization URLs redacted in child-process diagnostics using Effect 4.1's redacted argument support.

### Update Effect to 4.1.1

- Updated `effect` and `@effect/platform-node` to `4.1.1`

### Update @yielded/oauth to 0.1.0-beta.47

## @2digits/tlo-mcp@2.0.11

### Update Effect dependencies

- Updated Effect and its Node platform integration to 4.0.7.

## @2digits/tlo-mcp@2.0.10

### Type-check with tsrs

- Type checks now run on [tsrs](https://github.com/oxc-project/tsrs) 0.18.0, the Rust port of the TypeScript 7 compiler, instead of `tsc` and `tsgo`.
- `effect-tsgo patch --tsrs` now patches tsrs on install, so type checks still report Effect diagnostics.

### Update @yielded/oauth to 0.1.0-beta.46

## @2digits/tlo-mcp@2.0.9

### Update @effect/platform-node to 4.0.6



### Update effect to 4.0.6



### Update @opentunnel/client to 0.6.1



### Update @yielded/oauth to 0.1.0-beta.44

## @2digits/tlo-mcp@2.0.8

### Update `@opentunnel/client` to 0.5.5

- Bumped the `@opentunnel/client` catalog dependency from 0.5.4 to 0.5.5

### Document running the gateway outside this repository

- Replaced repository-specific startup and login commands with `npx @2digits/tlo-mcp` and global installation instructions

### Clarify background gateway setup

- Added supervisor guidance for interactive login, tunnel readiness, failure restarts and clean shutdown
- Added a standalone Pitchfork configuration and login-start instructions

### Correct development commands to run repository scripts

- Updated development instructions to use `vpr` so checks, builds and fixes run the intended package scripts instead of Vite+ built-in tasks

### Model the Orbit session as a schema class

- Changed `Session` from a `Schema.Struct` to a `Schema.Class`, so sessions are now created with `Session.make` instead of a plain object literal
- Moved `updateSession` and `needsRefresh` onto the class as the `Session.update` and `Session.needsRefresh` static methods

## @2digits/tlo-mcp@2.0.7

### Update `@opentunnel/client` to 0.5.4



### Use Effect string helpers in the Orbit client and OAuth store

- Replaced native string calls with `effect/String` helpers when checking the `text/event-stream` content type, quoting security values, trimming session output and writing the lock file
- The content-type check now treats a missing header as an empty string

## @2digits/tlo-mcp@2.0.6

### Tidy Effect usage in the gateway, Orbit client and OAuth store

- Shared the Orbit 401/403 handler, the browser command options and the callback query-parameter check instead of copying them.
- Hoisted gateway and OAuth callback responses, the request body limit and the text encoder so they are no longer rebuilt per request.
- The credential lock now maps file-system errors with `catchTag` instead of a hand-written error guard.

## @2digits/tlo-mcp@2.0.5

### Update @effect/language-service to 0.87.5



### Update @opentunnel/client to 0.5.2



### Use effect Crypto in gateway authentication

- Replaced Node `crypto` hashing with `effect/Crypto` and `effect/encoding/Hex` in gateway key loading and authentication

## @2digits/tlo-mcp@2.0.4

### Write Schema chains in pipe style

- Applied Schema modifiers such as `optionalKey`, `NullOr`, `RedactedFromValue`, and `fromJsonString` with `.pipe(...)`, and called `Schema.Array(...)` directly, without changing runtime behavior

## @2digits/tlo-mcp@2.0.3

### Update `@effect/platform-node` to 4.0.5



### Brand tagged errors

- Added unique brands to CLI setup and package-manager errors, and to MCP gateway, Orbit client, and OAuth session errors, preventing structurally identical values from satisfying those error types

### Use namespace imports for Effect and OAuth modules

- Replaced barrel imports with direct namespace imports in gateway, Orbit client, and OAuth code without changing runtime behavior

### Update `@yielded/oauth` to 0.1.0-beta.42



### Update `effect` to 4.0.5

## @2digits/tlo-mcp@2.0.2

### Update @effect/platform-node to 4.0.4



### Update effect to 4.0.4



### Update @opentunnel/client to 0.5.1



### Update @yielded/oauth to 0.1.0-beta.38

## @2digits/tlo-mcp@2.0.1

### Update effect to 4.0.3



### Update @effect/platform-node to 4.0.3



### Update @yielded/oauth to 0.1.0-beta.37



### Update @opentunnel/client to 0.5.0

- Removed the local `@opentunnel/client` and `@opentunnel/protocol` 0.2.2 patches, which no longer apply

## @2digits/tlo-mcp@2.0.0

### Add deployable Orbit OAuth discovery proxy

Add a stateless Vercel adapter for MCP clients that cannot discover Orbit authentication correctly.
Each client retains its own Orbit login; no shared account or server-side token storage is required.

### Update @yielded/oauth to 0.1.0-beta.30

- Bumped `@yielded/oauth` to 0.1.0-beta.30

### Update effect to 4.0.2

- Bumped `effect` and `@effect/platform-node` to 4.0.2

### One-command personal Orbit gateway

Running `tlo-mcp` now sets up local Orbit login, an API-key-protected HTTP MCP endpoint and an OpenTunnel connection,
then prints a credential-free prompt for connecting Executor Cloud. Requires Node.js 24+.

The stdio server, library exports, Amp plugin and Vercel adapter have been removed. Existing clients must connect
to the printed HTTPS endpoint using the separate gateway API key; Orbit OAuth credentials remain local.

## @2digits/tlo-mcp@1.0.0

### Remove the legacy cookie adapter

- Removed the `legacy` command, hand-written cookie tools and their exported services, schemas and layers.
- Removed support for `TLO_SESSION_TOKEN`, `TLO_COOKIES` and `TLO_BASE_URL`. Existing integrations must run `tlo-mcp login`, start `tlo-mcp` without arguments and migrate to official Orbit tool names and schemas.

### Authenticate with Orbit using local OAuth

- Added `tlo-mcp login` with browser authorization, PKCE and automatic token refresh, plus `tlo-mcp logout` to remove local credentials.
- Bounded browser startup and registration timeouts, and allowed later discovery attempts after temporary failures.

### Encode week requests in the requested timezone

- Aligned `getWeek` dates with the supplied timezone, defaulting to `Europe/Amsterdam` instead of the host timezone.

### Reject invalid TLO calendar dates

- Rejected impossible dates and out-of-range times in `TloDateString` instead of silently normalizing them.
- Returned typed schema failures when `TloDate` conversion failed.

### Preserve codec types in TLO response envelopes

- Retained encoded representations and encoding/decoding service requirements in `TloResponse`.

### Store Orbit credentials securely

- Added macOS Keychain storage and private atomic credential files on other platforms.
- Serialized credential updates and distinguished existing locks from filesystem permission failures.

### Decode valid JSON before checking legacy error envelopes

- Restricted malformed legacy error parsing to complete envelopes after JSON decoding failed, preventing false errors from ordinary response strings.

### Validate the legacy base URL during configuration loading

- Rejected malformed `TLO_BASE_URL` values before sending requests, preserving the default URL and configured trailing slashes.

### Expose official Orbit tools over local stdio

- Added paginated tool discovery and JSON/SSE response handling, preserving upstream schemas, annotations, instructions and results.
- Scoped HTTP requests to release resources on interruption and timeout, without automatically replaying tool calls.

### Honor explicit CLI arguments

- Routed arguments passed to `run` through `Command.runWith` instead of ignoring them.

### Classify legacy HTTP 401 responses as authentication failures

- Returned `TloAuthError` for HTTP 401 while preserving HTTP 403 and other failure classifications without replaying requests.

### Use the official Orbit proxy as the default MCP server

- Replaced the default cookie adapter with the OAuth-backed proxy. Run `tlo-mcp login` before starting `tlo-mcp`.
- Moved the previous cookie-based tools to `tlo-mcp legacy`; existing cookie configurations must add the `legacy` argument.

### Add `@yielded/oauth` 0.1.0-beta.23



### Update @effect/language-service to 0.87.4



### Update @yielded/oauth to 0.1.0-beta.28

## @2digits/tlo-mcp@0.1.38

### Update @effect/platform-node to 4.0.1



### Update effect to 4.0.1

## @2digits/tlo-mcp@0.1.37

### Update Effect to 4.0.0



### Update `@effect/platform-node` to 4.0.0



### Fix Effect 4 module imports

- Replaced removed `effect/unstable` import paths with the Effect 4 entrypoints.

### Update `@effect/language-service` to 0.87.3

## @2digits/tlo-mcp@0.1.36

### Update effect to 4.0.0-rc.117



### Update @effect/platform-node to 4.0.0-rc.117

## @2digits/tlo-mcp@0.1.35

### Update Effect to 4.0.0-rc.116



### Satisfy the updated lint rules

- Refactored guard clauses and filter expressions across rule implementations and services to comply with the updated linting rules

## @2digits/tlo-mcp@0.1.34

### Keep MCP diagnostics on stderr with current Effect APIs

- Replaced the removed `consolePretty` stderr option with `Logger.LogToStderr`, keeping stdout reserved for MCP protocol messages.

### Update `@effect/platform-node` to `4.0.0-rc.115`



### Fix Teamleader environment configuration with current Effect APIs

- Replaced `Config.string` and `Config.redacted` with `Config.String` and `Config.Redacted`, preserving default values and session-token redaction.

### Configure declaration generation with the current Vite+ API

- Replaced `dts.tsgo` with `dts.generator: 'tsgo'` in package builds.

### Update `effect` to `4.0.0-rc.115`

## @2digits/tlo-mcp@0.1.33

### Adopt TypeScript 7 while preserving ESLint compatibility

- Migrated non-ESLint package type checks and declaration builds to TypeScript 7.0.2, replacing native-preview and alias dependencies.
- Retained fast `tsgo` type checks for the ESLint config and plugin while keeping their TypeScript compiler API dependencies on TypeScript 6.0.3 through the named `eslint` catalog.
- Expanded the shared tsconfig's TypeScript peer range to support both TypeScript 6 and 7.

## @2digits/tlo-mcp@0.1.32

### Update `effect` to 4.0.0-rc.112



### Update `@effect/platform-node` to 4.0.0-rc.112

## @2digits/tlo-mcp@0.1.31

### Update `effect` to 4.0.0-rc.111



### Update `@effect/platform-node` to 4.0.0-rc.111

## @2digits/tlo-mcp@0.1.30

### Update `effect` to 4.0.0-rc.110



### Update `@effect/platform-node` to 4.0.0-rc.110

## @2digits/tlo-mcp@0.1.29

### Upgrade the Effect runtime to v4 RC 108

Both command-line applications now run on `effect`, `@effect/platform-node`, and `@effect/vitest` version
`4.0.0-rc.108`. The upgrade removes the former independently versioned Effect packages and adopts the consolidated
Effect v4 module layout.

### Update the 2DIGITS configuration CLI

- Migrate CLI commands and flags to Effect v4's consolidated CLI modules while preserving the existing command-line
  options and setup workflows.
- Run filesystem, path, terminal, and process operations through the Effect v4 Node services.
- Migrate package-manager command execution to the v4 child-process service, including streamed output, exit-code
  handling, and command failures.
- Structure setup and package-manager workflows as named generator-based Effect operations, with typed operation errors
  and exhaustive matching for setup choices and optional configuration.
- Use Effect's collection and predicate modules for dependency checks, workspace discovery, and task aggregation while
  preserving the CLI's existing public service methods.
- Preserve unknown `turbo.json` fields while decoding, updating, and formatting configuration through the v4 Schema
  APIs.
- Update service construction and layer wiring to Effect v4 without changing the setup behavior for Prettier, ESLint,
  project detection, or Turborepo.
- Update the test runtime and child-process test doubles for Effect v4; the CLI's 85 service tests continue to cover
  package-manager commands, configuration migration, workspace discovery, and generated scripts.
- Provide the process spawner and command recorder from one shared test layer so package-manager commands are spawned
  and observed through the same service instance.

### Update the Teamleader Orbit MCP server

- Migrate the MCP server, toolkit, tools, and standard-input transport to Effect v4's consolidated AI modules and
  current MCP protocol support.
- Migrate Teamleader HTTP requests to the v4 HTTP client modules while preserving session-token redaction, cookies,
  response decoding, and typed network/API/parse errors.
- Keep request, response-decoding, and error-classification business logic in named generator-based Effect operations,
  using exhaustive matching for Teamleader's normal and malformed error responses.
- Apply defaults in the board and time services instead of duplicating them in MCP transport handlers, and use Effect's
  collection, record, string, predicate, and matching modules for response transformations and request construction.
- Preserve ISO date input behavior and Teamleader's compact date conversion while moving schemas to the v4 Schema
  APIs.
- Reject non-finite numeric IDs, counts, budgets, durations, and pagination values at schema boundaries instead of
  allowing values that cannot be represented safely by the Teamleader JSON API.
- Construct decoded domain models and typed API errors through the v4 Schema class factories, preserving validation
  and Effect language-service support.
- Update service and layer construction for board, time, configuration, and HTTP services.
- Continue supporting the existing project, task, board, message, and time-entry tools with the same external MCP tool
  names and parameters.
- Add focused client-boundary coverage for successful responses, API failures, malformed Teamleader errors, and invalid
  JSON responses.

### Update Effect v4 to RC 109



### Adopt Effect's TypeScript tooling

- Switched type checking to the stable TypeScript 7 native compiler, patched once at the workspace root with `effect-tsgo`.
- Enabled the full Effect diagnostic profile, including stricter errors and test-specific overrides.

## @2digits/tlo-mcp@0.1.28

### Declare service shapes as properties

- Rewrote `BoardServiceShape`, `TimeServiceShape` and `TeamLeaderClientShape` members as `readonly` function properties, so their parameters type-check contravariantly
- Fixed `TimeServiceShape.getWeek` to return the `Activity` class type instead of `typeof Activity.Type`

## @2digits/tlo-mcp@0.1.27

### Update @effect/platform-node to 0.108.1



### Update @effect/rpc to 0.76.2

## @2digits/tlo-mcp@0.1.26

### Update @effect/cli to 0.77.0



### Update @effect/platform to 0.97.1



### Update effect to 3.22.1



### Update @effect/experimental to 0.61.1



### Update @effect/rpc to 0.76.1



### Update @effect/language-service to 0.87.1

## @2digits/tlo-mcp@0.1.25

### Update Effect ecosystem dependencies

- Updated `@effect/platform` to 0.97.0

# @2digits/tlo-mcp

## 0.1.24

### Patch Changes

- bfb16bd: Update Effect ecosystem dependencies

  - Updated `effect` to 3.22.0
  - Updated `@effect/cli` to 0.76.0, `@effect/platform` to 0.96.3, and `@effect/platform-node` to 0.108.0
  - Updated `@effect/ai` to 0.37.0, `@effect/experimental` to 0.61.0, and `@effect/rpc` to 0.76.0
  - Updated `@effect/language-service` to 0.87.0 and `@effect/vitest` to 0.30.0

## 0.1.23

### Patch Changes

- 7916d9c: Update @effect/language-service to 0.86.6

## 0.1.22

### Patch Changes

- 3103077: Update @effect/language-service to 0.86.4

## 0.1.21

### Patch Changes

- e88c38d: Update Effect ecosystem dependencies

  - Updated `effect` to 3.21.4
  - Updated `@effect/platform` to 0.96.2

## 0.1.20

### Patch Changes

- 433d415: Update Effect ecosystem dependencies

  - Updated `effect` to 3.21.3
  - Updated `@effect/cli` to 0.75.2
  - Updated `@effect/platform-node` to 0.107.0
  - Updated `@effect/ai` to 0.36.0
  - Added fully qualified Effect service and error tags in `@2digits/cli`

## 0.1.19

### Patch Changes

- cb2b172: Update @effect/language-service to 0.86.2

## 0.1.18

### Patch Changes

- 44b9d5a: Update Effect ecosystem dependencies

  - Updated `effect` to 3.21.2
  - Updated `@effect/platform` to 0.96.1
  - Updated `@effect/rpc` to 0.75.1

## 0.1.17

### Patch Changes

- 211e03f: Update Effect ecosystem dependencies

  - Updated `effect` to 3.21.1
  - Updated `@effect/cli` to 0.75.1

## 0.1.16

### Patch Changes

- 8be7864: Update @effect/language-service to 0.85.1

## 0.1.15

### Patch Changes

- cd7f884: Update @effect/language-service to 0.84.1
- 1b758b7: Update @effect/language-service to 0.84.2

## 0.1.14

### Patch Changes

- c5af9ba: Update @effect/language-service to 0.83.1

## 0.1.13

### Patch Changes

- 85ba774: Update @effect/language-service to 0.83.0
- 85ba774: Update TypeScript to 6.0.2

## 0.1.12

### Patch Changes

- 48fa6c3: Update Effect ecosystem dependencies
  - Updated `effect` to 3.21.0
  - Updated `@effect/cli` to 0.75.0, `@effect/platform` to 0.96.0, `@effect/platform-node` to 0.106.0
  - Updated `@effect/ai` to 0.35.0, `@effect/experimental` to 0.60.0, `@effect/rpc` to 0.75.0
  - Updated `@effect/vitest` to 0.29.0

## 0.1.11

### Patch Changes

- 180fa00: Update Effect ecosystem dependencies
  - Updated `effect` to 3.20.0
  - Updated `@effect/cli` to 0.74.0, `@effect/platform` to 0.95.0, `@effect/platform-node` to 0.105.0
  - Updated `@effect/ai` to 0.34.0, `@effect/experimental` to 0.59.0, `@effect/rpc` to 0.74.0
  - Updated `@effect/vitest` to 0.28.0

## 0.1.10

### Patch Changes

- 7355a63: Update @effect/language-service to 0.79.0

## 0.1.9

### Patch Changes

- 706014f: Update @effect/language-service to 0.77.0

## 0.1.8

### Patch Changes

- d22e0ed: Update @effect/language-service to 0.76.0

## 0.1.7

### Patch Changes

- d643f5d: Update effect to 3.19.19 and @effect/language-service to 0.75.1
  - Updated `effect` to 3.19.19
  - Updated `@effect/language-service` to 0.75.1

## 0.1.6

### Patch Changes

- a33b04c: Update Effect dependencies to latest patch versions
  - Updated `effect` to `3.19.18`
  - Updated `@effect/rpc` to `0.73.2`

## 0.1.5

### Patch Changes

- 590eea0: Update Effect dependencies to latest versions
  - Updated `effect` to 3.19.17
  - Updated `@effect/platform` to 0.94.5
  - Updated `@effect/rpc` to 0.73.1

## 0.1.4

### Patch Changes

- 6cf78c5: Update Effect dependencies
  - Updated `@effect/platform` to 0.94.4

## 0.1.3

### Patch Changes

- 0877a3c: Update Effect dependencies
  - Updated `effect` to 3.19.16
  - Updated `@effect/cli` to 0.73.2
  - Updated `@effect/platform` to 0.94.3

## 0.1.2

### Patch Changes

- 6aec756: Update Effect dependencies
  - Updated `@effect/cli` to 0.73.1
  - Updated `@effect/platform` to 0.94.2
  - Updated `@effect/platform-node` to 0.104.1
  - Updated `effect` to 3.19.15

## 0.1.1

### Patch Changes

- 74fbec6: Enable tsgo for declaration file generation
  - Updated tsdown configs to use `dts: { tsgo: true }` for faster .d.ts generation

## 0.1.0

### Minor Changes

- bc95b2e: Add `get_board_todos` tool to search kanban board todos

  - Added `getBoardTodos` method to `BoardService` calling `/ajax/board/GetTodos` endpoint
  - New MCP tool `get_board_todos` with `boardId` (required), `query`, `boardListId`, and `limit` parameters
  - Query filter performs case-insensitive partial match on todo name (client-side)
  - Added `TodoSummary` schema and `todoSummaryFromRaw` transformer
  - Exported `TodoSummary`, `todoSummaryFromRaw`, and `GetBoardTodosParams` from package index

- ba8d11a: Add MCP server binary for Claude Desktop integration

  - Added `tlo-mcp` CLI binary using `@effect/cli` with stdio transport
  - Created 7 MCP tools: `get_projects`, `get_messages`, `set_task_state`, `get_week_activities`, `create_activity`, `update_activity`, `delete_activity`
  - Configuration via environment variables: `TLO_SESSION_TOKEN`, `TLO_BASE_URL`, `TLO_COOKIES`
  - Added `TloErrorSchema` union for tool failure responses with `failureMode: 'return'`
  - Added `@effect/experimental` and `@effect/rpc` dependencies for MCP server support

- ba8d11a: Refactor architecture and enable @effect/language-service build-time diagnostics

  - Extracted `TloConfig` and `TloHttpClient` into dedicated service modules
  - Added `TloConfigLive` layer with `TloConfigFromEnv` for configuration
  - Converted all imports to namespace style (`import * as Effect from 'effect/Effect'`)
  - Added `Effect.fn` span names to all service and handler methods for tracing
  - Enabled deterministic key patterns for service tags (e.g., `@2digits/tlo-mcp/services/BoardService`)
  - Added `prepare` script to patch TypeScript for build-time Effect diagnostics
  - Simplified `TloErrorSchema` to use tagged error classes directly
  - Removed `@typescript/native-preview` dependency

- ba8d11a: Add new MCP tools and improve tool descriptions for AI agents
  - Added 6 new tools: `get_project_details`, `get_tasks`, `get_tasks_for_user`, `get_todo_detail`, `move_todo`, `post_message`
  - Enhanced all 13 tool descriptions with workflow context, ID relationships, and usage hints
  - Added parameter examples (e.g., duration: 60=1h, 90=1.5h) and source references (e.g., "from get_projects")
  - Documented data hierarchy: FOLDER → PROJECT → TASK → ACTIVITY
  - Replaced incorrect CLI README with TLO-MCP documentation

### Patch Changes

- ba8d11a: Add TeamLeader Orbit API client package

  - Added Effect-based HTTP client for TLO's private AJAX API
  - Implemented `TimeService` with `getWeek`, `createActivity`, `updateActivity`, `deleteActivity`
  - Implemented `BoardService` with `getProjects`, `getMessages`, `setTaskState`
  - Created typed schemas for API requests/responses (`ActivityRaw`, `ProjectRaw`, `MessageRaw`)
  - Added tagged errors (`TloApiError`, `TloAuthError`, `TloNetworkError`, `TloParseError`)
  - Provided `TloLive` layer for easy service composition

- ba8d11a: Refactor internal implementation and simplify build config

  - Replaced custom `toUrlParams()` helper with `@effect/platform/UrlParams.fromInput()`
  - Fixed ternary expressions to follow preferred `x === undefined ? undefined : value` pattern
  - Simplified package.json exports to ESM-only shorthand
  - Removed unused dependencies (`@effect/cli`, `@effect/platform-node`, `nypm`, `pkg-types`, `unplugin-replace`)
  - Converted arrow functions to named functions for `mapHttpError()` and `mapParseError()`
  - Removed unused vitest setup file reference

- ba8d11a: Fix date parameter validation for MCP tools

  - Replaced `IsoDateString` (plain string) with `IsoDate` (`Schema.Date`) to validate ISO 8601 format at schema boundary
  - Invalid date strings like `"not-a-date"` now fail with clear error instead of producing `"NaN-NaN-NaN"` API requests
  - Removed redundant `new Date()` conversions in handlers since schema now provides `Date` objects
  - Affected tools: `get_tasks_for_user`, `get_week_activities`, `create_activity`, `update_activity`

- ba8d11a: Fix MCP server schema compatibility with @effect/ai

  - Replaced `Schema.optionalWith` with `Schema.optional` in tool definitions to avoid unsupported transformations
  - Added plain struct versions of error schemas for MCP tool failure responses
  - Applied defaults manually in handlers instead of schema layer
  - Wrapped array responses in object structures (`{ projects }`, `{ messages }`, `{ activities }`)

- ba8d11a: Simplify API response handling and add unit tests
  - Changed response parsing to expect raw data instead of `TloResponse` wrapper envelope
  - Added `isErrorResponse()` helper to detect API errors from response body
  - Fixed `ActivityRaw` schema to properly handle nullable fields with `Schema.NullOr()`
  - Added `RecordCount` optional field to `GetProjectsResponse`
  - Removed unused `SetTaskStateResponse` and `TloAuthError` from response handling
  - Replaced `tsx` dev dependency with `@effect/platform-node` for integration tests
  - Added unit tests for `BoardService`, `TimeService`, and error types
  - Added integration tests with real API calls
