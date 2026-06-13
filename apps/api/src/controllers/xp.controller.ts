import { Request, Response } from "express";
import { XpSchemas, XP_RULES } from "@anivio/shared";
import { handleWatchProgress, addXP } from "../services/xp.service";
import { XPHistory } from "../models/XPHistory";

export async function postWatchProgress(req: Request, res: Response) {
  const parse = XpSchemas.WatchProgressInput.safeParse(req.body);
  if (!parse.success) {
    return res.status(400).json({ error: "Invalid payload", details: parse.error.flatten() });
  }
  const { episodeId, watchedMsDelta, completed, inParty } = parse.data;
  const userId = (req as any).user?.id;
  if (!userId) return res.status(401).json({ error: "Unauthorized" });

  const result = await handleWatchProgress(String(userId), watchedMsDelta, completed, inParty);
  return res.json({
    newXP: result.user.xp,
    newLevel: result.user.level,
    newTier: result.user.tier,
    unlockedBadges: result.unlockedBadges
  });
}

export async function postDownloadXP(req: Request, res: Response) {
  const userId = (req as any).user?.id;
  if (!userId) return res.status(401).json({ error: "Unauthorized" });
  const { episodeId } = req.body ?? {};
  if (!episodeId) return res.status(400).json({ error: "episodeId required" });
  const exists = await XPHistory.findOne({ userId, type: "download", "meta.episodeId": episodeId });
  if (exists) return res.status(200).json({ ok: true, skipped: true });
  const { user, unlockedBadges } = await addXP(String(userId), XP_RULES.downloadBonus, "download", { episodeId });
  return res.json({ newXP: user.xp, newLevel: user.level, newTier: user.tier, unlockedBadges });
}

export async function postShareXP(req: Request, res: Response) {
  const userId = (req as any).user?.id;
  if (!userId) return res.status(401).json({ error: "Unauthorized" });
  const { episodeId, platform } = req.body ?? {};
  if (!episodeId || !platform) return res.status(400).json({ error: "episodeId and platform required" });
  const exists = await XPHistory.findOne({ userId, type: "share", "meta.episodeId": episodeId, "meta.platform": platform });
  if (exists) return res.status(200).json({ ok: true, skipped: true });
  const { user, unlockedBadges } = await addXP(String(userId), XP_RULES.shareBonus, "share", { episodeId, platform });
  return res.json({ newXP: user.xp, newLevel: user.level, newTier: user.tier, unlockedBadges });
}

export async function postFollowXP(req: Request, res: Response) {
  const userId = (req as any).user?.id;
  if (!userId) return res.status(401).json({ error: "Unauthorized" });
  const { platform } = req.body ?? {};
  if (!platform) return res.status(400).json({ error: "platform required" });
  const exists = await XPHistory.findOne({ userId, type: "follow", "meta.platform": platform });
  if (exists) return res.status(200).json({ ok: true, skipped: true });
  const { user, unlockedBadges } = await addXP(String(userId), XP_RULES.followBonus, "follow", { platform });
  return res.json({ newXP: user.xp, newLevel: user.level, newTier: user.tier, unlockedBadges });
}
