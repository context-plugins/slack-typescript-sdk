import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Schema for successful response from conversations.open method when opening channels, ims, mpims
 */
export type ConversationsOpensuccessschema = {
  alreadyOpen?: boolean;
  channel: unknown;
  noOp?: boolean;
  /** @default "True" */
  ok?: "True";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conversationsOpensuccessschemaSchema: Schema<ConversationsOpensuccessschema> =
  s.object<ConversationsOpensuccessschema>(
    {
      alreadyOpen: s.optional(s.boolean()),
      channel: s.unknown(),
      noOp: s.optional(s.boolean()),
      ok: s.defaulted(s.literal("True"), "True"),
      _keysMap: {
        alreadyOpen: "already_open",
        noOp: "no_op",
      },
    },
    { additionalProperties: s.json() },
  );
