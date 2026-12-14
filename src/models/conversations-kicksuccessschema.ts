import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Schema for successful response conversations.kick method */
export type ConversationsKicksuccessschema = {
  /** @default "True" */
  ok?: "True";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conversationsKicksuccessschemaSchema: Schema<ConversationsKicksuccessschema> =
  s.object<ConversationsKicksuccessschema>(
    {
      ok: s.defaulted(s.literal("True"), "True"),
    },
    { additionalProperties: s.json() },
  );
