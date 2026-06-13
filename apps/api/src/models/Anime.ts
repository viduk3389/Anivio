import { Schema, model, type InferSchemaType } from "mongoose";

const AnimeSchema = new Schema(
  {
    title: { type: String, required: true },
    synopsis: String,
    genres: [String],
    rating: Number,
    year: Number,
    cover: String,
    status: String,
    externalId: String // id from AniList/Jikan
  },
  { timestamps: true }
);

export type AnimeDoc = InferSchemaType<typeof AnimeSchema> & { _id: any };
export const Anime = model("Anime", AnimeSchema);
