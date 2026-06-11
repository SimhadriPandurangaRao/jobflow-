import { Router } from "express";
import { prisma } from "@jobflow/database";
import { asyncHandler } from "../middleware/async-handler.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

export const adminRouter = Router();

adminRouter.use(requireAuth, requireRole("ADMIN"));

adminRouter.get(
  "/metrics",
  asyncHandler(async (_req, res) => {
    const [users, jobs, applications, premiumSubscriptions, aiRequests] = await prisma.$transaction([
      prisma.user.count(),
      prisma.job.count({ where: { isActive: true } }),
      prisma.application.count(),
      prisma.subscription.count({ where: { plan: "PREMIUM", status: "ACTIVE" } }),
      prisma.aiUsage.count(),
    ]);

    res.json({
      users,
      jobs,
      applications,
      premiumSubscriptions,
      aiRequests,
      estimatedMonthlyRevenue: premiumSubscriptions * 19,
    });
  }),
);

adminRouter.get(
  "/users",
  asyncHandler(async (_req, res) => {
    const users = await prisma.user.findMany({
      include: {
        subscriptions: { orderBy: { createdAt: "desc" }, take: 1 },
        profile: true,
      },
      take: 100,
      orderBy: { createdAt: "desc" },
    });

    res.json({ users });
  }),
);
