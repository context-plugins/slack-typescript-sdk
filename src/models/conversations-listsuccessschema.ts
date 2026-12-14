import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetadataSchema, type ResponseMetadata } from "./response-metadata.js";

/** Schema for successful response from conversations.list method */
export type ConversationsListsuccessschema = {
  channels: unknown[];
  /** @default "True" */
  ok?: "True";
  responseMetadata?: ResponseMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const conversationsListsuccessschemaProperties: s.Shape<ConversationsListsuccessschema> = {
  channels: s.array(s.unknown()),
  ok: s.defaulted(s.literal("True"), "True"),
  responseMetadata: s.optional(s.lazy(() => responseMetadataSchema)),
  _keysMap: {
    responseMetadata: "response_metadata",
  },
};

export const conversationsListsuccessschemaInternalSchema: Schema<ConversationsListsuccessschema> =
  s.object<ConversationsListsuccessschema>(conversationsListsuccessschemaProperties, {
    additionalProperties: s.json(),
  });

export const conversationsListsuccessschemaSchema: Schema<ConversationsListsuccessschema> = s.lazySchema(() =>
  s.object<ConversationsListsuccessschema>(
    {
      ...conversationsListsuccessschemaProperties,
      channels: s.array(s.unknown()).check(s.uniqueItems()),
    },
    { additionalProperties: s.json() },
  ),
);
