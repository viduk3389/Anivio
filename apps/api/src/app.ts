import express from "express";
import cors from "cors";
import helmet from "helmet";
import v1 from "./routes/v1/index.js";
import { apiLimiter } from "./middleware/rateLimit.js";

const app = express();

/* -------------------- Core Middleware -------------------- */
app.use(helmet());
app.use(express.json());

/* -------------------- CORS Setup -------------------- */
const origins = (process.env.CORS_ORIGINS ?? "*")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow non-browser clients (Postman, curl, server-to-server)
      if (!origin) return callback(null, true);

      // Allow all origins if wildcard is set
      if (origins.includes("*")) return callback(null, true);

      // Allow explicitly listed origins
      if (origins.includes(origin)) return callback(null, true);

      // Block everything else
      return callback(new Error(`CORS blocked: ${origin}`), false);
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: false
  })
);

/* -------------------- Routes -------------------- */
app.use(
  "/v1",
  (req, res, next) =>
    req.method === "OPTIONS" ? next() : apiLimiter(req, res, next),
  v1
);

/* -------------------- Health Check -------------------- */
app.get("/health", (_req, res) => {
  res.status(200).json({ ok: true });
});

export default app;
