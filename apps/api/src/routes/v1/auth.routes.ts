import { Router } from "express";
import { signup, login, me } from "../../controllers/auth.controller";
import { authMiddleware } from "../../middleware/auth";
import { loginLimiter } from "../../middleware/rateLimit";

const router = Router();

router.post("/signup", signup);
router.post("/login", loginLimiter, login);
router.get("/me", authMiddleware, me);

export default router;
