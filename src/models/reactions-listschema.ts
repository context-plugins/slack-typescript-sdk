import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pagingobjectSchema, type Pagingobject } from "./pagingobject.js";

/** Schema for successful response from reactions.list method */
export type ReactionsListschema = {
  items: unknown[];
  /** @default "True" */
  ok?: "True";
  paging?: Pagingobject;
  responseMetadata?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reactionsListschemaSchema: Schema<ReactionsListschema> = s.object<ReactionsListschema>(
  {
    items: s.array(s.unknown()),
    ok: s.defaulted(s.literal("True"), "True"),
    paging: s.optional(s.lazy(() => pagingobjectSchema)),
    responseMetadata: s.optional(s.unknown()),
    _keysMap: {
      responseMetadata: "response_metadata",
    },
  },
  { additionalProperties: s.json() },
);
