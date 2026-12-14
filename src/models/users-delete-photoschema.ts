import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Schema for successful response from users.deletePhoto method */
export type UsersDeletePhotoschema = {
  /** @default "True" */
  ok?: "True";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usersDeletePhotoschemaSchema: Schema<UsersDeletePhotoschema> = s.object<UsersDeletePhotoschema>(
  {
    ok: s.defaulted(s.literal("True"), "True"),
  },
  { additionalProperties: s.json() },
);
