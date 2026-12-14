import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsMarkErrorEnumSchema,
  type ConversationsMarkErrorEnum,
} from "./conversations-mark-error-enum.js";

/** Schema for error response from conversations.mark method */
export type ConversationsMarkerrorschema1Error = {
  /** Note: PHP callstack is only visible in dev/qa */
  callstack?: string;
  error: ConversationsMarkErrorEnum;
  needed?: string;
  /** @default "False" */
  ok?: "False";
  provided?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conversationsMarkerrorschema1ErrorSchema: Schema<ConversationsMarkerrorschema1Error> =
  s.object<ConversationsMarkerrorschema1Error>(
    {
      callstack: s.optional(s.string()),
      error: conversationsMarkErrorEnumSchema,
      needed: s.optional(s.string()),
      ok: s.defaulted(s.literal("False"), "False"),
      provided: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
