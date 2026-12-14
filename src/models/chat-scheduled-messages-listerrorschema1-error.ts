import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  chatScheduledMessagesListErrorEnumSchema,
  type ChatScheduledMessagesListErrorEnum,
} from "./chat-scheduled-messages-list-error-enum.js";

/** Schema for error response from chat.scheduledMessages.list method */
export type ChatScheduledMessagesListerrorschema1Error = {
  /** Note: PHP callstack is only visible in dev/qa */
  callstack?: string;
  error: ChatScheduledMessagesListErrorEnum;
  /** @default "False" */
  ok?: "False";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const chatScheduledMessagesListerrorschema1ErrorSchema: Schema<ChatScheduledMessagesListerrorschema1Error> =
  s.object<ChatScheduledMessagesListerrorschema1Error>(
    {
      callstack: s.optional(s.string()),
      error: chatScheduledMessagesListErrorEnumSchema,
      ok: s.defaulted(s.literal("False"), "False"),
    },
    { additionalProperties: s.json() },
  );
