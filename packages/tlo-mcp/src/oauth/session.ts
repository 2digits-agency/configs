import * as ClientAuth from '@yielded/oauth/ClientAuth';
import type * as Grant from '@yielded/oauth/Grant';
import * as P from 'effect/Predicate';
import * as Redacted from 'effect/Redacted';
import * as Schema from 'effect/Schema';

export const ORBIT_ORIGIN = 'https://api.orbit.teamleader.eu';

export const ORBIT_RESOURCE = `${ORBIT_ORIGIN}/mcp`;

const Secret = Schema.String.check(Schema.isMinLength(1)).pipe(Schema.RedactedFromValue);

export class Session extends Schema.Class<Session, { readonly brand: unique symbol }>('Session')({
  clientId: Schema.String.check(Schema.isMinLength(1)),
  clientSecret: Secret.pipe(Schema.optionalKey),
  accessToken: Secret,
  refreshToken: Secret.pipe(Schema.optionalKey),
  expiresAt: Schema.Finite.pipe(Schema.optionalKey),
}) {
  /**
   * An omitted rotated refresh token preserves the previous grant, not its expiry.
   *
   * @param client
   * @param tokens
   * @param now
   */
  static update(
    client: Pick<Session, 'clientId' | 'clientSecret' | 'refreshToken'>,
    tokens: Grant.TokenSet,
    now: number,
  ) {
    const refreshToken = tokens.refreshToken ?? client.refreshToken;

    return this.make({
      clientId: client.clientId,
      ...(P.isUndefined(client.clientSecret) ? {} : { clientSecret: client.clientSecret }),
      accessToken: tokens.accessToken,
      ...(P.isUndefined(refreshToken) ? {} : { refreshToken }),
      ...(P.isUndefined(tokens.expiresIn) ? {} : { expiresAt: now + tokens.expiresIn * 1000 }),
    });
  }

  static needsRefresh(session: Session, now: number) {
    return P.isUndefined(session.expiresAt) || session.expiresAt <= now + 60_000;
  }
}

export class OrbitAuthError extends Schema.TaggedError<OrbitAuthError, { readonly brand: unique symbol }>()(
  'OrbitAuthError',
  {
    message: Schema.String,
    cause: Schema.Defect().pipe(Schema.optional),
  },
) {}

export function authentication(session: Pick<Session, 'clientSecret'>): ClientAuth.Method {
  return P.isUndefined(session.clientSecret)
    ? ClientAuth.none
    : ClientAuth.secretPost(session.clientSecret.pipe(Redacted.value, Redacted.make));
}
