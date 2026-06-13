import { Schema, model, type InferSchemaType } from "mongoose";

const BadgeSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    id: { type: String, required: true },
    name: { type: String, required: true },
    description: { type: String },
    icon: { type: String },
    unlockedAt: { type: Date, default: Date.now }
  },
  { timestamps: false }
);

BadgeSchema.index({ userId: 1, id: 1 }, { unique: true });

export type BadgeDoc = InferSchemaType<typeof BadgeSchema> & { _id: any };
export const Badge = model("Badge", BadgeSchema);
