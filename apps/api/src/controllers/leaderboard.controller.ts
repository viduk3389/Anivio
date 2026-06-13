import { Request, Response } from "express";
import { Types } from "mongoose";
import { User } from "../models/User";
import { XPHistory } from "../models/XPHistory";

type ByKey = "xp" | "level" | "badges" | "watchTime";

function parseLimit(v: any, def = 20, max = 100) {
  const n = Number(v ?? def);
  if (!Number.isFinite(n) || n <= 0) return def;
  return Math.min(n, max);
}

function decodeCursor(cursor?: string): { key: number; id: string } | null {
  if (!cursor) return null;
  try {
    const json = Buffer.from(cursor, "base64").toString("utf8");
    const obj = JSON.parse(json);
    if (obj && typeof obj.key === "number" && typeof obj.id === "string") return obj;
  } catch {}
  return null;
}

function encodeCursor(key: number, id: string) {
  return Buffer.from(JSON.stringify({ key, id }), "utf8").toString("base64");
}

export async function getLeaderboard(req: Request, res: Response) {
  const by: ByKey = (String(req.query.by ?? "xp") as ByKey);
  const limit = parseLimit(req.query.limit);
  const cursor = decodeCursor(typeof req.query.cursor === "string" ? req.query.cursor : undefined);

  try {
    if (by === "watchTime") {
      // Aggregate from XPHistory (type: watch)
      const match: any = { type: "watch" };
      const pipeline: any[] = [
        { $match: match },
        {
          $group: {
            _id: "$userId",
            watchTimeMs: { $sum: { $ifNull: ["$meta.watchedMsDelta", 0] } }
          }
        },
        { $lookup: { from: "users", localField: "_id", foreignField: "_id", as: "user" } },
        { $unwind: "$user" },
        { $addFields: { badgesCount: { $size: { $ifNull: ["$user.badges", []] } } } },
      ];

      if (cursor) {
        // Sort order: watchTimeMs desc, userId asc
        pipeline.push({
          $match: {
            $or: [
              { watchTimeMs: { $lt: cursor.key } },
              { watchTimeMs: cursor.key, _id: { $gt: new Types.ObjectId(cursor.id) } }
            ]
          }
        });
      }

      pipeline.push(
        { $sort: { watchTimeMs: -1, _id: 1 } },
        { $limit: limit },
        {
          $project: {
            _id: 0,
            userId: "$_id",
            username: "$user.username",
            xp: "$user.xp",
            level: "$user.level",
            tier: "$user.tier",
            badgesCount: 1,
            watchTimeMs: 1
          }
        }
      );

      const docs = await XPHistory.aggregate(pipeline);
      const next = docs.length === limit
        ? encodeCursor(docs[docs.length - 1].watchTimeMs ?? 0, String(docs[docs.length - 1].userId))
        : null;
      return res.json({ items: docs, nextCursor: next });
    }

    // xp | level | badges from Users
    const sortField = by === "badges" ? "badgesCount" : by; // xp, level, or computed badgesCount

    const pipeline: any[] = [
      { $addFields: { badgesCount: { $size: { $ifNull: ["$badges", []] } } } },
      {
        $project: {
          _id: 1,
          username: 1,
          xp: 1,
          level: 1,
          tier: 1,
          badgesCount: 1
        }
      }
    ];

    if (cursor) {
      // Sort: target desc, _id asc
      pipeline.push({
        $match: {
          $or: [
            { [sortField]: { $lt: cursor.key } },
            { [sortField]: cursor.key, _id: { $gt: new Types.ObjectId(cursor.id) } }
          ]
        }
      });
    }

    pipeline.push(
      { $sort: { [sortField]: -1, _id: 1 } },
      { $limit: limit }
    );

    const users = await User.aggregate(pipeline);
    const items = users.map((u: any) => ({
      userId: u._id,
      username: u.username,
      xp: u.xp ?? 0,
      level: u.level ?? 0,
      tier: u.tier ?? "Bronze",
      badgesCount: u.badgesCount ?? 0,
      watchTimeMs: 0
    }));

    const last = items[items.length - 1];
    const key = by === "badges" ? (last?.badgesCount ?? 0) : (by === "level" ? (last?.level ?? 0) : (last?.xp ?? 0));
    const next = items.length === limit && last ? encodeCursor(key, String(last.userId)) : null;

    return res.json({ items, nextCursor: next });
  } catch (err: any) {
    return res.status(500).json({ error: "Leaderboard fetch failed", details: err?.message });
  }
}
