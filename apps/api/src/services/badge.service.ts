import { User } from "../models/User";
import { XPHistory } from "../models/XPHistory";
import { Types } from "mongoose";

// Badge definitions - temporarily defined here to avoid shared package build issues
const BADGE_DEFINITIONS = {
  FIRST_WATCH: {
    id: "first_watch",
    name: "First Watch",
    description: "Watched your first episode",
    icon: "🎬"
  },
  BINGE_WATCHER: {
    id: "binge_watcher", 
    name: "Binge Watcher",
    description: "Watched 10+ episodes in one day",
    icon: "🍿"
  },
  SOCIAL_BUTTERFLY: {
    id: "social_butterfly",
    name: "Social Butterfly", 
    description: "Shared an episode on social media",
    icon: "🦋"
  },
  COLLECTOR: {
    id: "collector",
    name: "Collector",
    description: "Downloaded 5 episodes",
    icon: "📚"
  },
  STREAK_MASTER: {
    id: "streak_master",
    name: "Streak Master",
    description: "Maintained a 5-episode streak",
    icon: "🔥"
  }
} as const;

type BadgeDefinition = typeof BADGE_DEFINITIONS[keyof typeof BADGE_DEFINITIONS];

export async function checkAndAwardBadges(userId: string | Types.ObjectId, action: string): Promise<BadgeDefinition[]> {
  const user = await User.findById(userId).populate("watchedEpisodes downloadedEpisodes");
  if (!user) return [];

  const unlockedBadges: BadgeDefinition[] = [];
  const existingBadgeIds = user.badges.map(b => b.id);

  // Check First Watch badge
  if (!existingBadgeIds.includes(BADGE_DEFINITIONS.FIRST_WATCH.id)) {
    if (user.watchedEpisodes.length > 0) {
      unlockedBadges.push(BADGE_DEFINITIONS.FIRST_WATCH);
    }
  }

  // Check Binge Watcher badge (10+ episodes in one day)
  if (!existingBadgeIds.includes(BADGE_DEFINITIONS.BINGE_WATCHER.id)) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const episodesWatchedToday = await XPHistory.countDocuments({
      userId: typeof userId === 'string' ? new Types.ObjectId(userId) : userId,
      type: "watch",
      createdAt: { $gte: today, $lt: tomorrow },
      "meta.completed": true
    });

    if (episodesWatchedToday >= 10) {
      unlockedBadges.push(BADGE_DEFINITIONS.BINGE_WATCHER);
    }
  }

  // Check Social Butterfly badge
  if (!existingBadgeIds.includes(BADGE_DEFINITIONS.SOCIAL_BUTTERFLY.id) && action === "share") {
    unlockedBadges.push(BADGE_DEFINITIONS.SOCIAL_BUTTERFLY);
  }

  // Check Collector badge (5 downloaded episodes)
  if (!existingBadgeIds.includes(BADGE_DEFINITIONS.COLLECTOR.id)) {
    if (user.downloadedEpisodes.length >= 5) {
      unlockedBadges.push(BADGE_DEFINITIONS.COLLECTOR);
    }
  }

  // Check Streak Master badge (5 episode streak)
  if (!existingBadgeIds.includes(BADGE_DEFINITIONS.STREAK_MASTER.id)) {
    if (user.watchStreak >= 5) {
      unlockedBadges.push(BADGE_DEFINITIONS.STREAK_MASTER);
    }
  }

  // Add new badges to user
  if (unlockedBadges.length > 0) {
    for (const badge of unlockedBadges) {
      user.badges.push({
        id: badge.id,
        name: badge.name,
        description: badge.description,
        icon: badge.icon,
        unlockedAt: new Date()
      });
    }
    await user.save();
  }

  return unlockedBadges;
}

export async function checkFirstWatchBadge(userId: string | Types.ObjectId): Promise<BadgeDefinition | null> {
  const user = await User.findById(userId);
  if (!user) return null;

  const hasFirstWatch = user.badges.some(b => b.id === BADGE_DEFINITIONS.FIRST_WATCH.id);
  if (hasFirstWatch) return null;

  if (user.watchedEpisodes.length > 0) {
    user.badges.push({
      id: BADGE_DEFINITIONS.FIRST_WATCH.id,
      name: BADGE_DEFINITIONS.FIRST_WATCH.name,
      description: BADGE_DEFINITIONS.FIRST_WATCH.description,
      icon: BADGE_DEFINITIONS.FIRST_WATCH.icon,
      unlockedAt: new Date()
    });
    await user.save();
    return BADGE_DEFINITIONS.FIRST_WATCH;
  }

  return null;
}
