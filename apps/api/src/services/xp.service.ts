import { XPHistory } from "../models/XPHistory";
import { User } from "../models/User";
import { computeLevelTier } from "../utils/tier";
import { XP_RULES } from "@anivio/shared";
import { checkAndAwardBadges } from "./badge.service";

function blocksFromMs(ms: number) {
  const blockMs = 10 * 60 * 1000;
  return Math.floor(ms / blockMs);
}

export async function addXP(userId: string, delta: number, type: string, meta?: Record<string, unknown>) {
  const user = await User.findById(userId);
  if (!user) throw new Error("User not found");
  user.xp = (user.xp ?? 0) + delta;
  const { level, tier } = computeLevelTier(user.xp);
  user.level = level;
  user.tier = tier;
  await user.save();
  await XPHistory.create({ userId: user._id, type, delta, meta });
  
  // Check for new badges
  const unlockedBadges = await checkAndAwardBadges(userId, type);
  
  return { user, unlockedBadges };
}

export function calcWatchXP(watchedMsDelta: number) {
  const n = blocksFromMs(watchedMsDelta);
  let total = 0;
  for (let i = 0; i < n; i++) {
    const mult = XP_RULES.multipliers[Math.min(i, XP_RULES.multipliers.length - 1)];
    total += XP_RULES.basePer10Min * mult;
  }
  return total;
}

export async function handleWatchProgress(userId: string, watchedMsDelta: number, completed?: boolean, inParty?: boolean) {
  let xp = calcWatchXP(watchedMsDelta);
  if (inParty) xp += XP_RULES.watchPartyBonus;
  const { user, unlockedBadges } = await addXP(userId, xp, "watch", { watchedMsDelta, completed, inParty });
  if (completed) {
    user.watchStreak = (user.watchStreak ?? 0) + 1;
    user.lastWatchedAt = new Date();
    await user.save();
  }
  return { user, gained: xp, unlockedBadges };
}
