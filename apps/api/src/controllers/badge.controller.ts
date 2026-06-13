import { Request, Response } from "express";
import { User } from "../models/User";
import { checkAndAwardBadges } from "../services/badge.service";

export async function getUserBadges(req: Request, res: Response) {
  const userId = (req as any).user?.id;
  if (!userId) return res.status(401).json({ error: "Unauthorized" });

  const user = await User.findById(userId);
  if (!user) return res.status(404).json({ error: "User not found" });

  return res.json({
    badges: user.badges.sort((a, b) => new Date(b.unlockedAt).getTime() - new Date(a.unlockedAt).getTime())
  });
}

export async function checkBadges(req: Request, res: Response) {
  const userId = (req as any).user?.id;
  if (!userId) return res.status(401).json({ error: "Unauthorized" });

  try {
    const unlockedBadges = await checkAndAwardBadges(String(userId), "manual");
    return res.json({ unlockedBadges });
  } catch (error) {
    console.error("Error checking badges:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
