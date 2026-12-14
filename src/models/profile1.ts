import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Profile1 = {
  avatarHash: string;
  image1024: string;
  image192: string;
  image24: string;
  image32: string;
  image48: string;
  image512: string;
  image72: string;
  imageOriginal: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const profile1Properties: s.Shape<Profile1> = {
  avatarHash: s.string(),
  image1024: s.string(),
  image192: s.string(),
  image24: s.string(),
  image32: s.string(),
  image48: s.string(),
  image512: s.string(),
  image72: s.string(),
  imageOriginal: s.string(),
  _keysMap: {
    avatarHash: "avatar_hash",
    image1024: "image_1024",
    image192: "image_192",
    image24: "image_24",
    image32: "image_32",
    image48: "image_48",
    image512: "image_512",
    image72: "image_72",
    imageOriginal: "image_original",
  },
};

export const profile1InternalSchema: Schema<Profile1> = s.object<Profile1>(profile1Properties, {
  additionalProperties: s.json(),
});

export const profile1Schema: Schema<Profile1> = s.lazySchema(() =>
  s.object<Profile1>(
    {
      ...profile1Properties,
      avatarHash: s.string().check(s.pattern("^[0-9a-f]{12}$")),
      image1024: s.string().check(s.url()),
      image192: s.string().check(s.url()),
      image24: s.string().check(s.url()),
      image32: s.string().check(s.url()),
      image48: s.string().check(s.url()),
      image512: s.string().check(s.url()),
      image72: s.string().check(s.url()),
      imageOriginal: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
