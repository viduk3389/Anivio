import { Schema, model, type InferSchemaType } from "mongoose";

const XPHistorySchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, required: true }, // watch | download | share | follow | signup | party
    delta: { type: Number, required: true },
    meta: { type: Schema.Types.Mixed }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export type XPHistoryDoc = InferSchemaType<typeof XPHistorySchema> & { _id: any };
export const XPHistory = model("XPHistory", XPHistorySchema);
