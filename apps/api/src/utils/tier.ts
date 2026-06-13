import { levelFromXp, tierFromLevel } from "@anivio/shared";

export function computeLevelTier(xp: number) {
  const level = levelFromXp(xp);
  const tier = tierFromLevel(level);
  return { level, tier };
}
