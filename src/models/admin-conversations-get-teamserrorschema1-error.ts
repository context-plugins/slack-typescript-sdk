import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  adminConversationsGetTeamsErrorEnumSchema,
  type AdminConversationsGetTeamsErrorEnum,
} from "./admin-conversations-get-teams-error-enum.js";

/** Schema for error response from admin.conversations.getTeams */
export type AdminConversationsGetTeamserrorschema1Error = {
  error: AdminConversationsGetTeamsErrorEnum;
  /** @default "False" */
  ok?: "False";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminConversationsGetTeamserrorschema1ErrorSchema: Schema<AdminConversationsGetTeamserrorschema1Error> =
  s.object<AdminConversationsGetTeamserrorschema1Error>(
    {
      error: adminConversationsGetTeamsErrorEnumSchema,
      ok: s.defaulted(s.literal("False"), "False"),
    },
    { additionalProperties: s.json() },
  );
