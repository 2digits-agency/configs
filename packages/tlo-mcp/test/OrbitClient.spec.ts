import { describe, expect, it } from '@effect/vitest';
import * as Arr from 'effect/Array';
import * as Effect from 'effect/Effect';
import * as Fiber from 'effect/Fiber';
import * as Layer from 'effect/Layer';
import * as Opt from 'effect/Option';
import * as P from 'effect/Predicate';
import * as Redacted from 'effect/Redacted';
import * as Schema from 'effect/Schema';
import * as Struct from 'effect/Struct';
import * as McpClientError from 'effect/ai/McpClientError';
import * as Sse from 'effect/encoding/Sse';
import * as FetchHttpClient from 'effect/http/FetchHttpClient';
import * as Headers from 'effect/http/Headers';
import * as TestClock from 'effect/testing/TestClock';

import { OrbitClient, OrbitClientLive } from '../src/mcp/OrbitClient.js';
import { OrbitAuth } from '../src/oauth/OrbitAuth.js';
import { OrbitAuthError } from '../src/oauth/session.js';

const Message = Schema.Struct({
  id: Schema.Finite.pipe(Schema.optionalKey),
  method: Schema.String,
  params: Schema.JsonObject.pipe(Schema.optionalKey),
});

const INITIALIZED = 'notifications/initialized';

const TOOLS_LIST = 'tools/list';

const decodeJson = Schema.decodeUnknownEffect(Message.pipe(Schema.fromJsonString));

// GetProject is exposed; DeleteProjectItem exists upstream but is not.
const upstreamTools = [
  {
    name: 'GetProject',
    description: 'Official description',
    inputSchema: { type: 'object', properties: { projectId: { type: 'string' } } },
    annotations: { readOnlyHint: true },
  },
  { name: 'DeleteProjectItem', inputSchema: { type: 'object' }, annotations: { destructiveHint: true } },
];

/**
 * Issues a new token per request, so tests can tell that each request fetched its own.
 */
function countingAuth() {
  let tokens = 0;

  return Layer.succeed(
    OrbitAuth,
    OrbitAuth.of({
      accessToken: Effect.sync(() => Redacted.make(`token-${++tokens}`)),
      login: Effect.void,
      logout: Effect.void,
    }),
  );
}

const auth = countingAuth();

interface Sent {
  readonly method: string;
  readonly authorization: string | undefined;
  readonly session: string | undefined;
  readonly redirect: RequestRedirect | undefined;
}

/**
 * Fake Orbit: completes the 2025-11-25 handshake and tool discovery; `onCall` answers tools/call, and `limit` can
 * answer any other message first, such as with a 429.
 *
 * @param onCall
 * @param limit
 */
function orbit(
  onCall: (id: number | undefined, init: RequestInit | undefined) => Effect.Effect<Response>,
  limit: (method: string) => Response | undefined = () => undefined,
) {
  const sent: Array<Sent> = [];

  const fetch: typeof globalThis.fetch = (_input, init) =>
    Effect.runPromise(
      Effect.gen(function* () {
        const body = init?.body;

        const message = yield* decodeJson(P.isUint8Array(body) ? new TextDecoder().decode(body) : body).pipe(
          Effect.orDie,
        );

        const headers = Headers.fromInput(init?.headers);

        sent.push({
          method: message.method,
          authorization: Opt.getOrUndefined(Headers.get(headers, 'authorization')),
          session: Opt.getOrUndefined(Headers.get(headers, 'mcp-session-id')),
          redirect: init?.redirect,
        });

        if (message.method === 'tools/call') {
          return yield* onCall(message.id, init);
        }

        const limited = limit(message.method);

        if (P.isNotUndefined(limited)) {
          return limited;
        }

        if (message.method === INITIALIZED) {
          return new Response(undefined, { status: 202 });
        }

        const result =
          message.method === 'initialize'
            ? {
                protocolVersion: '2025-11-25',
                capabilities: { tools: {} },
                serverInfo: { name: 'Orbit', version: '1.0.0' },
                instructions: 'Official instructions',
              }
            : { tools: upstreamTools };

        return Response.json(
          { jsonrpc: '2.0', id: message.id, result },
          { headers: { 'mcp-session-id': 'orbit-session' } },
        );
      }),
    );

  return { sent, fetch };
}

describe('orbit MCP client', () => {
  it.effect('exposes only allowlisted tools and authenticates every request without redirects', () => {
    const { sent, fetch } = orbit((id) => {
      const body = JSON.stringify({
        jsonrpc: '2.0',
        id,
        result: { content: [{ type: 'text', text: 'RATE_LIMITED: retry later' }], isError: true },
      });

      return Effect.succeed(
        new Response(Sse.encoder.write(Sse.Event.make({ event: 'message', id: undefined, data: body })), {
          headers: { 'content-type': 'text/event-stream' },
        }),
      );
    });

    return Effect.gen(function* () {
      const client = yield* OrbitClient;

      expect(Arr.map(client.tools, Struct.get('name'))).toStrictEqual(['GetProject']);

      expect(client.instructions).toBe('Official instructions');

      const [tool] = client.tools;

      if (P.isUndefined(tool)) {
        return yield* Effect.die('Missing exposed tool');
      }

      // Tool-reported errors are results, forwarded unchanged.
      const toolResult = yield* client.callTool(tool, { projectId: 'PR-example' });

      expect(toolResult).toMatchObject({
        isError: true,
        content: [{ type: 'text', text: 'RATE_LIMITED: retry later' }],
      });

      expect(sent).toStrictEqual([
        { method: 'initialize', authorization: 'Bearer token-2', session: undefined, redirect: 'error' },
        {
          method: INITIALIZED,
          authorization: 'Bearer token-3',
          session: 'orbit-session',
          redirect: 'error',
        },
        { method: TOOLS_LIST, authorization: 'Bearer token-4', session: 'orbit-session', redirect: 'error' },
        { method: 'tools/call', authorization: 'Bearer token-5', session: 'orbit-session', redirect: 'error' },
      ]);
    }).pipe(
      Effect.provide(OrbitClientLive.pipe(Layer.provide(countingAuth()))),
      Effect.provideService(FetchHttpClient.Fetch, fetch),
      Effect.scoped,
    );
  });

  it.effect('fails startup with the typed Orbit login error before sending anything', () => {
    const { sent, fetch } = orbit(() => Effect.die('Unexpected tool call'));

    const expired = Layer.succeed(
      OrbitAuth,
      OrbitAuth.of({
        accessToken: OrbitAuthError.make({ message: 'Orbit session expired. Run tlo-mcp login.' }),
        login: Effect.void,
        logout: Effect.void,
      }),
    );

    return Effect.gen(function* () {
      const error = yield* Layer.build(OrbitClientLive.pipe(Layer.provide(expired))).pipe(Effect.flip);

      expect(error).toBeInstanceOf(OrbitAuthError);

      expect(error.message).toBe('Orbit session expired. Run tlo-mcp login.');

      expect(sent).toStrictEqual([]);
    }).pipe(Effect.provideService(FetchHttpClient.Fetch, fetch), Effect.scoped);
  });

  it.effect('waits out Orbit rate limits on the startup handshake for Retry-After, and at least a minute', () => {
    // Orbit allows one request per minute: two 429s on the handshake exceed the MCP client's default 60-second deadline.
    // A 59-second Retry-After still waits a minute, as does a 429 without one.
    // The TestClock starts at the epoch, so the date asks for a wait until 300 seconds.
    const limits: Record<string, Array<Record<string, string>>> = {
      [INITIALIZED]: [{ 'retry-after': '90' }, { 'retry-after': '59' }],
      [TOOLS_LIST]: [{}, { 'retry-after': 'Thu, 01 Jan 1970 00:05:00 GMT' }],
    };

    const { sent, fetch } = orbit(
      () => Effect.die('Unexpected tool call'),
      (method) => {
        const headers = limits[method]?.shift();

        return P.isUndefined(headers) ? undefined : new Response(undefined, { status: 429, headers });
      },
    );

    return Effect.gen(function* () {
      const starting = yield* Layer.build(OrbitClientLive.pipe(Layer.provide(countingAuth()))).pipe(Effect.forkScoped);

      yield* TestClock.adjust('149 seconds');

      expect(Arr.map(sent, Struct.get('method'))).toStrictEqual(['initialize', INITIALIZED, INITIALIZED]);

      // The handshake completes at 150 seconds; tools/list then waits a minute without Retry-After.
      yield* TestClock.adjust('1 minute');

      expect(Arr.map(sent, Struct.get('method'))).toStrictEqual([
        'initialize',
        INITIALIZED,
        INITIALIZED,
        INITIALIZED,
        TOOLS_LIST,
      ]);

      // The second tools/list, at 210 seconds, waits until the date Orbit sent.
      yield* TestClock.adjust('90 seconds');

      expect(starting.pollUnsafe()).toBeUndefined();

      yield* TestClock.adjust('1 second');

      yield* Fiber.join(starting);

      expect(Arr.map(sent, Struct.get('method'))).toStrictEqual([
        'initialize',
        INITIALIZED,
        INITIALIZED,
        INITIALIZED,
        TOOLS_LIST,
        TOOLS_LIST,
        TOOLS_LIST,
      ]);

      // Each retry fetches its own token, so one that expired during the wait is refreshed.
      expect(new Set(Arr.map(sent, Struct.get('authorization'))).size).toBe(sent.length);
    }).pipe(Effect.provideService(FetchHttpClient.Fetch, fetch), Effect.scoped);
  });

  it.effect('fails startup with the 429 when Retry-After exceeds the startup budget, without waiting', () => {
    const { sent, fetch } = orbit(
      () => Effect.die('Unexpected tool call'),
      (method) =>
        method === INITIALIZED
          ? new Response(undefined, { status: 429, headers: { 'retry-after': '601' } })
          : undefined,
    );

    return Effect.gen(function* () {
      const starting = yield* Layer.build(OrbitClientLive.pipe(Layer.provide(countingAuth()))).pipe(
        Effect.flip,
        Effect.forkScoped,
      );

      yield* TestClock.adjust('1 second');

      expect(starting.pollUnsafe()).toBeDefined();

      const error = yield* Fiber.join(starting);

      if (!McpClientError.isMcpClientError(error)) {
        return yield* Effect.die(error);
      }

      expect(error.reason).toBeInstanceOf(McpClientError.HttpError);

      expect(error.reason).toMatchObject({ status: 429, retryAfter: '601' });

      expect(Arr.map(sent, Struct.get('method'))).toStrictEqual(['initialize', INITIALIZED]);
    }).pipe(Effect.provideService(FetchHttpClient.Fetch, fetch), Effect.scoped);
  });

  for (const status of [401, 403, 429, 500]) {
    it.effect(`reports HTTP ${status} tool calls without replaying them`, () => {
      const { sent, fetch } = orbit(() =>
        Effect.succeed(new Response(undefined, { status, headers: { 'retry-after': '17' } })),
      );

      return Effect.gen(function* () {
        const client = yield* OrbitClient;

        const [tool] = client.tools;

        if (P.isUndefined(tool)) {
          return yield* Effect.die('Missing exposed tool');
        }

        const error = yield* client.callTool(tool, {}).pipe(Effect.flip);

        expect(error.reason).toBeInstanceOf(McpClientError.HttpError);

        expect(error.reason).toMatchObject({ status, retryAfter: '17' });

        expect(Arr.filter(sent, (request) => request.method === 'tools/call')).toHaveLength(1);
      }).pipe(
        Effect.provide(OrbitClientLive.pipe(Layer.provide(auth))),
        Effect.provideService(FetchHttpClient.Fetch, fetch),
        Effect.scoped,
      );
    });
  }

  it.effect('times out a stalled tool call after 120 seconds and aborts it without replay', () => {
    let aborted = false;

    const { sent, fetch } = orbit((_id, init) =>
      Effect.callback<Response>((resume) => {
        init?.signal?.addEventListener(
          'abort',
          () => {
            aborted = true;

            resume(Effect.die('aborted'));
          },
          { once: true },
        );
      }),
    );

    return Effect.gen(function* () {
      const client = yield* OrbitClient;

      const [tool] = client.tools;

      if (P.isUndefined(tool)) {
        return yield* Effect.die('Missing exposed tool');
      }

      const pending = yield* client.callTool(tool, {}).pipe(Effect.forkScoped);

      yield* TestClock.adjust('119 seconds');

      expect(pending.pollUnsafe()).toBeUndefined();

      yield* TestClock.adjust('1 second');

      const error = yield* Fiber.join(pending).pipe(Effect.flip);

      expect(error.reason).toBeInstanceOf(McpClientError.TimeoutError);

      expect(aborted).toBeTruthy();

      expect(Arr.filter(sent, (request) => request.method === 'tools/call')).toHaveLength(1);
    }).pipe(
      Effect.provide(OrbitClientLive.pipe(Layer.provide(auth))),
      Effect.provideService(FetchHttpClient.Fetch, fetch),
      Effect.scoped,
    );
  });
});
