import { Router } from "express";
import { getUserBadges, checkBadges } from "../../controllers/badge.controller";
import { authMiddleware } from "../../middleware/auth";

const router = Router();

router.use(authMiddleware);

router.get("/", getUserBadges);
router.post("/check", checkBadges);

export default router;
