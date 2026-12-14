import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsRepliesErrorEnumSchema,
  type ConversationsRepliesErrorEnum,
} from "./conversations-replies-error-enum.js";

/** Schema for error response from conversations.replies method */
export type ConversationsReplieserrorschema1Error = {
  /** Note: PHP callstack is only visible in dev/qa */
  callstack?: string;
  error: ConversationsRepliesErrorEnum;
  needed?: string;
  /** @default "False" */
  ok?: "False";
  provided?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conversationsReplieserrorschema1ErrorSchema: Schema<ConversationsReplieserrorschema1Error> =
  s.object<ConversationsReplieserrorschema1Error>(
    {
      callstack: s.optional(s.string()),
      error: conversationsRepliesErrorEnumSchema,
      needed: s.optional(s.string()),
      ok: s.defaulted(s.literal("False"), "False"),
      provided: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
