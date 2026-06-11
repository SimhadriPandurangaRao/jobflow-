import { Router } from "express";
import { prisma } from "@jobflow/database";
import { asyncHandler } from "../middleware/async-handler.js";

export const healthRouter = Router();

healthRouter.get(
  "/",
  asyncHandler(async (_req, res) => {
    await prisma.$queryRaw`SELECT 1`;
    res.json({
      ok: true,
      service: "jobflow-api",
      timestamp: new Date().toISOString(),
    });
  }),
);
