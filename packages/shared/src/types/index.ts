export type ID = string;

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon?: string;
  unlockedAt?: string;
}

export interface BadgeDefinition {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface UserProfile {
  id: ID;
  username: string;
  email: string;
  xp: number;
  level: number;
  tier: string;
  badges: Badge[];
  theme?: {
    mode?: "dark" | "light";
    accent?: string;
  };
}

export interface Anime {
  id: ID;
  title: string;
  synopsis?: string;
  genres?: string[];
  rating?: number;
  year?: number;
  cover?: string;
  status?: string;
}

export interface Episode {
  id: ID;
  animeId: ID;
  number: number;
  title?: string;
  durationMs?: number;
  hlsUrl?: string;
  downloadUrl?: string;
}

export interface XPEvent {
  type: "watch" | "download" | "share" | "follow" | "signup" | "party";
  delta: number;
  meta?: Record<string, unknown>;
}

export interface ResumeEntry {
  episodeId: ID;
  positionMs: number;
  updatedAt: string;
}

export interface LeaderboardEntry {
  userId: ID;
  username: string;
  xp: number;
  level: number;
  tier: string;
  badges: number;
  watchTimeMs?: number;
}
