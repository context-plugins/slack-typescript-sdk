import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Icons = {
  image36: string;
  image48: string;
  image72: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const iconsProperties: s.Shape<Icons> = {
  image36: s.string(),
  image48: s.string(),
  image72: s.string(),
  _keysMap: {
    image36: "image_36",
    image48: "image_48",
    image72: "image_72",
  },
};

export const iconsInternalSchema: Schema<Icons> = s.object<Icons>(iconsProperties, {
  additionalProperties: s.json(),
});

export const iconsSchema: Schema<Icons> = s.lazySchema(() =>
  s.object<Icons>(
    {
      ...iconsProperties,
      image36: s.string().check(s.url()),
      image48: s.string().check(s.url()),
      image72: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
