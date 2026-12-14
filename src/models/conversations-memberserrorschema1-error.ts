import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsMembersErrorEnumSchema,
  type ConversationsMembersErrorEnum,
} from "./conversations-members-error-enum.js";

/** Schema for error response conversations.members method */
export type ConversationsMemberserrorschema1Error = {
  /** Note: PHP callstack is only visible in dev/qa */
  callstack?: string;
  error: ConversationsMembersErrorEnum;
  /** @default "False" */
  ok?: "False";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conversationsMemberserrorschema1ErrorSchema: Schema<ConversationsMemberserrorschema1Error> =
  s.object<ConversationsMemberserrorschema1Error>(
    {
      callstack: s.optional(s.string()),
      error: conversationsMembersErrorEnumSchema,
      ok: s.defaulted(s.literal("False"), "False"),
    },
    { additionalProperties: s.json() },
  );
