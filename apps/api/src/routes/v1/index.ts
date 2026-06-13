import { Router, type Request, type Response } from "express";
import xpRoutes from "./xp.routes";
import authRoutes from "./auth.routes";
import resumeRoutes from "./resume.routes";
import leaderboardRoutes from "./leaderboard.routes";
import badgeRoutes from "./badge.routes";

const router = Router();

router.get("/", (_req: Request, res: Response) => res.json({ version: "v1" }));

router.use("/xp", xpRoutes);
router.use("/auth", authRoutes);
router.use("/resume", resumeRoutes);
router.use("/leaderboard", leaderboardRoutes);
router.use("/badges", badgeRoutes);

export default router;
