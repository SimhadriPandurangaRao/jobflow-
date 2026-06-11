import "./types.js";
import compression from "compression";
import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import { pinoHttp } from "pino-http";
import { env } from "./config/env.js";
import { adminRouter } from "./routes/admin.js";
import { aiRouter } from "./routes/ai.js";
import { applicationsRouter } from "./routes/applications.js";
import { billingRouter } from "./routes/billing.js";
import { healthRouter } from "./routes/health.js";
import { jobsRouter } from "./routes/jobs.js";
import { notificationsRouter } from "./routes/notifications.js";
import { profileRouter } from "./routes/profile.js";
import { recruiterRouter } from "./routes/recruiter.js";
import { resumesRouter } from "./routes/resumes.js";
import { errorHandler, notFound } from "./middleware/errors.js";

const app = express();

app.set("trust proxy", 1);
app.use(helmet());
app.use(compression());
app.use(
  cors({
    origin: env.CORS_ORIGIN.split(",").map((origin) => origin.trim()),
    credentials: true,
  }),
);
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true, limit: "2mb" }));
app.use(pinoHttp());
app.use(
  rateLimit({
    windowMs: env.RATE_LIMIT_WINDOW_MS,
    limit: env.RATE_LIMIT_MAX,
    standardHeaders: "draft-7",
    legacyHeaders: false,
  }),
);

app.use("/health", healthRouter);
app.use("/api/jobs", jobsRouter);
app.use("/api/profile", profileRouter);
app.use("/api/applications", applicationsRouter);
app.use("/api/ai", aiRouter);
app.use("/api/resumes", resumesRouter);
app.use("/api/notifications", notificationsRouter);
app.use("/api/billing", billingRouter);
app.use("/api/recruiter", recruiterRouter);
app.use("/api/admin", adminRouter);
app.use(notFound);
app.use(errorHandler);

app.listen(env.PORT, () => {
  console.log(`JobFlow API listening on http://localhost:${env.PORT}`);
});
