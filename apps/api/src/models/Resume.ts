import { Schema, model, type InferSchemaType } from "mongoose";

const ResumeSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    episodeId: { type: Schema.Types.ObjectId, ref: "Episode", required: true },
    positionMs: { type: Number, required: true }
  },
  { timestamps: { createdAt: true, updatedAt: true } }
);

ResumeSchema.index({ userId: 1, episodeId: 1 }, { unique: true });

export type ResumeDoc = InferSchemaType<typeof ResumeSchema> & { _id: any };
export const Resume = model("Resume", ResumeSchema);
