import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt";

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) return res.status(401).json({ error: "Unauthorized" });
  const token = header.slice("Bearer ".length);
  try {
    const payload = verifyToken(token);
    (req as any).user = { id: payload.sub };
    next();
  } catch {
    return res.status(401).json({ error: "Unauthorized" });
  }
}
