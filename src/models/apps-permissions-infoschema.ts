import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { infoSchema, type Info } from "./info.js";

/** Schema for successful response from apps.permissions.info method */
export type AppsPermissionsInfoschema = {
  info: Info;
  /** @default "True" */
  ok?: "True";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appsPermissionsInfoschemaSchema: Schema<AppsPermissionsInfoschema> =
  s.object<AppsPermissionsInfoschema>(
    {
      info: infoSchema,
      ok: s.defaulted(s.literal("True"), "True"),
    },
    { additionalProperties: s.json() },
  );
