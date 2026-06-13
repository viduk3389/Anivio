export const LEVEL_PER_XP = 1000;

export const TIERS = [
  { name: "Bronze", minLevel: 1, maxLevel: 9 },
  { name: "Silver", minLevel: 10, maxLevel: 24 },
  { name: "Gold", minLevel: 25, maxLevel: 49 },
  { name: "Platinum", minLevel: 50, maxLevel: 99 },
  { name: "Diamond", minLevel: 100, maxLevel: Infinity }
] as const;

export type TierName = typeof TIERS[number]["name"];

export function levelFromXp(xp: number) {
  return Math.floor(xp / LEVEL_PER_XP);
}

export function tierFromLevel(level: number): TierName {
  const t = TIERS.find(t => level >= t.minLevel && level <= t.maxLevel);
  return (t?.name ?? "Bronze") as TierName;
}
