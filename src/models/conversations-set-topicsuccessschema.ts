import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Schema for successful response from conversations.setTopic method */
export type ConversationsSetTopicsuccessschema = {
  channel: unknown;
  /** @default "True" */
  ok?: "True";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conversationsSetTopicsuccessschemaSchema: Schema<ConversationsSetTopicsuccessschema> =
  s.object<ConversationsSetTopicsuccessschema>(
    {
      channel: s.unknown(),
      ok: s.defaulted(s.literal("True"), "True"),
    },
    { additionalProperties: s.json() },
  );
