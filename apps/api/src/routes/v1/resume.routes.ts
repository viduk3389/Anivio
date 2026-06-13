import { Router } from "express";
import { upsertResume, listResume } from "../../controllers/resume.controller";
import { authMiddleware } from "../../middleware/auth";

const router = Router();

router.post("/", authMiddleware, upsertResume);
router.get("/", authMiddleware, listResume);

export default router;
