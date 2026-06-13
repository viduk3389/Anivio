export const BADGE_DEFINITIONS = {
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
