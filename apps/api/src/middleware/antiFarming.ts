import { Request, Response, NextFunction } from "express";

// In-memory guard for MVP. Consider Redis for multi-instance.
const recentMap = new Map<string, { lastAt: number; windowStart: number; windowTotalMs: number }>();

const ONE_MIN = 60_000;

export function antiFarmingWatch(req: Request, res: Response, next: NextFunction) {
  const userId = (req as any).user?.id;
  const { episodeId, watchedMsDelta } = req.body ?? {};
  if (!userId) return res.status(401).json({ error: "Unauthorized" });
  if (!episodeId || typeof watchedMsDelta !== "number" || watchedMsDelta < 0) {
    return res.status(400).json({ error: "Invalid payload" });
  }

  // 1) Minimum meaningful delta: 30s
  if (watchedMsDelta < 30_000) {
    return res.status(429).json({ error: "Delta too small" });
  }

  // 2) Frequency limit: at most one event every 5s per user+episode
  const key = `${userId}:${episodeId}`;
  const now = Date.now();
  const rec = recentMap.get(key) ?? { lastAt: 0, windowStart: now, windowTotalMs: 0 };
  if (now - rec.lastAt < 5_000) {
    return res.status(429).json({ error: "Too frequent" });
  }

  // 3) Hard cap per event: 5 minutes max credited
  if (watchedMsDelta > 5 * 60_000) {
    req.body.watchedMsDelta = 5 * 60_000;
  }

  // 4) Per-minute rolling window: max 10 minutes credited per minute (safety net)
  if (now - rec.windowStart > ONE_MIN) {
    rec.windowStart = now;
    rec.windowTotalMs = 0;
  }
  const candidate = rec.windowTotalMs + req.body.watchedMsDelta;
  if (candidate > 10 * 60_000) {
    return res.status(429).json({ error: "Rate limited: too much watch time submitted" });
  }

  // Update record and continue
  rec.lastAt = now;
  rec.windowTotalMs = candidate;
  recentMap.set(key, rec);
  next();
}
