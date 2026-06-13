import { Schema, model, type InferSchemaType } from "mongoose";

const SocialSchema = new Schema(
  {
    youtube: String,
    x: String,
    reddit: String,
    facebook: String
  },
  { _id: false }
);

const ThemeSchema = new Schema(
  {
    mode: { type: String, enum: ["dark", "light"], default: "dark" },
    accent: { type: String }
  },
  { _id: false }
);

const UserSchema = new Schema(
  {
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },

    xp: { type: Number, default: 0 },
    level: { type: Number, default: 0 },
    tier: { type: String, default: "Bronze" },
    watchStreak: { type: Number, default: 0 },
    lastWatchedAt: { type: Date },

    badges: [
      {
        id: { type: String, required: true },
        name: { type: String, required: true },
        description: { type: String },
        icon: { type: String },
        unlockedAt: { type: Date, default: Date.now }
      }
    ],

    watchedEpisodes: [{ type: Schema.Types.ObjectId, ref: "Episode" }],
    downloadedEpisodes: [{ type: Schema.Types.ObjectId, ref: "Episode" }],

    socialLinks: { type: SocialSchema, default: {} },
    theme: { type: ThemeSchema, default: {} }
  },
  { timestamps: true }
);

export type UserDoc = InferSchemaType<typeof UserSchema> & { _id: any };
export const User = model("User", UserSchema);
