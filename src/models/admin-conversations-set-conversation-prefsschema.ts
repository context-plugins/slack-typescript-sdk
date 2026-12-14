import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Schema for successful response of admin.conversations.setConversationPrefs */
export type AdminConversationsSetConversationPrefsschema = {
  /** @default "True" */
  ok?: "True";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminConversationsSetConversationPrefsschemaSchema: Schema<AdminConversationsSetConversationPrefsschema> =
  s.object<AdminConversationsSetConversationPrefsschema>(
    {
      ok: s.defaulted(s.literal("True"), "True"),
    },
    { additionalProperties: s.json() },
  );
