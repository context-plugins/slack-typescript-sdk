import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Schema for successful response from conversations.replies method */
export type ConversationsRepliessuccessschema = {
  hasMore?: boolean;
  messages: unknown[];
  /** @default "True" */
  ok?: "True";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conversationsRepliessuccessschemaSchema: Schema<ConversationsRepliessuccessschema> =
  s.object<ConversationsRepliessuccessschema>(
    {
      hasMore: s.optional(s.boolean()),
      messages: s.array(s.unknown()),
      ok: s.defaulted(s.literal("True"), "True"),
      _keysMap: {
        hasMore: "has_more",
      },
    },
    { additionalProperties: s.json() },
  );
