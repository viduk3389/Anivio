import { Schema, model, type InferSchemaType } from "mongoose";

const EpisodeSchema = new Schema(
  {
    animeId: { type: Schema.Types.ObjectId, ref: "Anime", required: true },
    number: { type: Number, required: true },
    title: String,
    durationMs: Number,
    hlsUrl: String,
    downloadUrl: String
  },
  { timestamps: true }
);

EpisodeSchema.index({ animeId: 1, number: 1 }, { unique: true });

export type EpisodeDoc = InferSchemaType<typeof EpisodeSchema> & { _id: any };
export const Episode = model("Episode", EpisodeSchema);
