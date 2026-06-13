import { Request, Response } from "express";
import { Resume } from "../models/Resume";

export async function upsertResume(req: Request, res: Response) {
  const userId = (req as any).user?.id;
  if (!userId) return res.status(401).json({ error: "Unauthorized" });
  const { episodeId, positionMs } = req.body ?? {};
  if (!episodeId || typeof positionMs !== "number") {
    return res.status(400).json({ error: "Invalid payload" });
  }
  const doc = await Resume.findOneAndUpdate(
    { userId, episodeId },
    { $set: { positionMs } },
    { upsert: true, new: true }
  ).lean();
  return res.json({ resume: doc });
}

export async function listResume(req: Request, res: Response) {
  const userId = (req as any).user?.id;
  if (!userId) return res.status(401).json({ error: "Unauthorized" });
  const items = await Resume.find({ userId }).sort({ updatedAt: -1 }).limit(20).lean();
  return res.json({ items });
}
