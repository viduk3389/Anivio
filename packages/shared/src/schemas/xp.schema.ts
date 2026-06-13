import { z } from "zod";

export const WatchProgressInput = z.object({
  episodeId: z.string(),
  watchedMsDelta: z.number().int().nonnegative(),
  completed: z.boolean().optional(),
  inParty: z.boolean().optional()
});

export type WatchProgressInput = z.infer<typeof WatchProgressInput>;

export const WatchProgressResponse = z.object({
  newXP: z.number().int(),
  newLevel: z.number().int(),
  newTier: z.string(),
  unlockedBadges: z.array(z.object({ id: z.string(), name: z.string() })).optional()
});
