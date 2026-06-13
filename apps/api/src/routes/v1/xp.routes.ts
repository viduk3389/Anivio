import { Router } from "express";
import { postWatchProgress } from "../../controllers/xp.controller";
import { xpLimiter } from "../../middleware/rateLimit";
import { authMiddleware } from "../../middleware/auth";
import { antiFarmingWatch } from "../../middleware/antiFarming";

const router = Router();

router.post("/watch-progress", authMiddleware, xpLimiter, antiFarmingWatch, postWatchProgress);

export default router;
