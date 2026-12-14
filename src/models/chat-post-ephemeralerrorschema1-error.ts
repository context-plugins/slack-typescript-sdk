import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  chatPostEphemeralErrorEnumSchema,
  type ChatPostEphemeralErrorEnum,
} from "./chat-post-ephemeral-error-enum.js";

/** Schema for error response from chat.postEphemeral method */
export type ChatPostEphemeralerrorschema1Error = {
  /** Note: PHP callstack is only visible in dev/qa */
  callstack?: string;
  error: ChatPostEphemeralErrorEnum;
  /** @default "False" */
  ok?: "False";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const chatPostEphemeralerrorschema1ErrorSchema: Schema<ChatPostEphemeralerrorschema1Error> =
  s.object<ChatPostEphemeralerrorschema1Error>(
    {
      callstack: s.optional(s.string()),
      error: chatPostEphemeralErrorEnumSchema,
      ok: s.defaulted(s.literal("False"), "False"),
    },
    { additionalProperties: s.json() },
  );
