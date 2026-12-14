import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pagingobjectSchema, type Pagingobject } from "./pagingobject.js";

/** Schema for successful response from stars.list method */
export type StarsListschema = {
  items: unknown[];
  /** @default "True" */
  ok?: "True";
  paging?: Pagingobject;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const starsListschemaSchema: Schema<StarsListschema> = s.object<StarsListschema>(
  {
    items: s.array(s.unknown()),
    ok: s.defaulted(s.literal("True"), "True"),
    paging: s.optional(s.lazy(() => pagingobjectSchema)),
  },
  { additionalProperties: s.json() },
);
