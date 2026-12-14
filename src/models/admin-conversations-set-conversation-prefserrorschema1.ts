import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  adminConversationsSetConversationPrefsErrorEnumSchema,
  type AdminConversationsSetConversationPrefsErrorEnum,
} from "./admin-conversations-set-conversation-prefs-error-enum.js";

/** Schema for error response from admin.conversations.setConversationPrefs */
export type AdminConversationsSetConversationPrefserrorschema1 = {
  error: AdminConversationsSetConversationPrefsErrorEnum;
  /** @default "False" */
  ok?: "False";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminConversationsSetConversationPrefserrorschema1Schema: Schema<AdminConversationsSetConversationPrefserrorschema1> =
  s.object<AdminConversationsSetConversationPrefserrorschema1>(
    {
      error: adminConversationsSetConversationPrefsErrorEnumSchema,
      ok: s.defaulted(s.literal("False"), "False"),
    },
    { additionalProperties: s.json() },
  );
