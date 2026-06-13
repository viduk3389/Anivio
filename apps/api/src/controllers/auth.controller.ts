import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { User } from "../models/User";
import { signToken } from "../utils/jwt";
import { addXP } from "../services/xp.service";
import { XP_RULES } from "@anivio/shared";

export async function signup(req: Request, res: Response) {
  const { username, email, password } = req.body ?? {};
  if (!username || !email || !password) return res.status(400).json({ error: "Missing fields" });
  const exists = await User.findOne({ $or: [{ email }, { username }] });
  if (exists) return res.status(409).json({ error: "User exists" });
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ username, email, passwordHash });
  await addXP(String(user._id), XP_RULES.signupBonus, "signup", {});
  const token = signToken(String(user._id));
  const fresh = await User.findById(user._id).lean();
  return res.status(201).json({ token, user: fresh });
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body ?? {};
  if (!email || !password) return res.status(400).json({ error: "Missing fields" });
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ error: "Invalid credentials" });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: "Invalid credentials" });
  const token = signToken(String(user._id));
  return res.json({ token, user });
}

export async function me(req: Request, res: Response) {
  const userId = (req as any).user?.id;
  const user = await User.findById(userId).lean();
  if (!user) return res.status(404).json({ error: "Not found" });
  return res.json({ user });
}
