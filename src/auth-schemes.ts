import type { ClientOptions } from "./client-options.js";
import type { AuthScheme } from "./core/api-request.js";
import { oauth2RefreshableScheme } from "./core/auth/oauth2-schemes.js";
import { oauth2AuthorizationCodeStrategy } from "./core/auth/oauth2-strategies.js";
import type { RawClient } from "./core/raw-client.js";
import type { Servers } from "./servers.js";

export type AuthSchemes = {
  readonly slackAuth: AuthScheme;
};

export function buildAuthSchemes(
  options: ClientOptions,
  servers: Servers,
  rawClient: RawClient,
): AuthSchemes {
  return {
    slackAuth: oauth2RefreshableScheme(
      "slackAuth",
      options.slackAuth,
      options.slackAuthStrategy ??
        oauth2AuthorizationCodeStrategy({
          authorizationUrl: servers.secondary("/authorize"),
          tokenUrl: servers.default("/oauth.access"),
          rawClient,
          placement: "header",
        }),
      "admin admin.apps:read admin.apps:write admin.conversations:read admin.conversations:write admin.invites:read admin.invites:write admin.teams:read admin.teams:write admin.usergroups:read admin.usergroups:write admin.users:read admin.users:write authorizations:read bot calls:read calls:write channels:history channels:manage channels:read channels:write chat:write chat:write:bot chat:write:user conversations:history conversations:read conversations:write dnd:read dnd:write emoji:read files:read files:write:user groups:history groups:read groups:write identity.basic im:history im:read im:write links:write mpim:history mpim:read mpim:write none pins:read pins:write reactions:read reactions:write reminders:read reminders:write remote_files:read remote_files:share remote_files:write rtm:stream search:read stars:read stars:write team:read tokens.basic usergroups:read usergroups:write users.profile:read users.profile:write users:read users:read.email users:write workflow.steps:execute",
    ),
  };
}
