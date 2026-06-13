import { Schema, model, type InferSchemaType } from "mongoose";

const MemberSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    joinedAt: { type: Date, default: Date.now }
  },
  { _id: false }
);

const WatchSessionSchema = new Schema(
  {
    roomId: { type: String, required: true, unique: true },
    hostId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    episodeId: { type: Schema.Types.ObjectId, ref: "Episode", required: true },
    members: { type: [MemberSchema], default: [] },
    state: {
      playing: { type: Boolean, default: false },
      positionMs: { type: Number, default: 0 }
    }
  },
  { timestamps: true }
);

export type WatchSessionDoc = InferSchemaType<typeof WatchSessionSchema> & { _id: any };
export const WatchSession = model("WatchSession", WatchSessionSchema);
