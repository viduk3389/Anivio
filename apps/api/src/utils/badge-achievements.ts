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

export async function checkBingeWatcherAchievement(userId: string | Types.ObjectId): Promise<boolean> {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const episodesWatchedToday = await XPHistory.countDocuments({
    userId,
    type: "watch",
    createdAt: { $gte: today, $lt: tomorrow },
    "meta.completed": true
  });

  return episodesWatchedToday >= 10;
}

export async function checkCollectorAchievement(userId: string | Types.ObjectId): Promise<boolean> {
  const user = await User.findById(userId).populate("downloadedEpisodes");
  if (!user) return false;
  
  return user.downloadedEpisodes.length >= 5;
}

export async function checkStreakMasterAchievement(userId: string | Types.ObjectId): Promise<boolean> {
  const user = await User.findById(userId);
  if (!user) return false;
  
  return user.watchStreak >= 5;
}

export async function checkFirstWatchAchievement(userId: string | Types.ObjectId): Promise<boolean> {
  const user = await User.findById(userId);
  if (!user) return false;
  
  return user.watchedEpisodes.length > 0;
}

export async function checkSocialButterflyAchievement(userId: string | Types.ObjectId): Promise<boolean> {
  const hasShared = await XPHistory.exists({
    userId,
    type: "share"
  });
  
  return !!hasShared;
}
