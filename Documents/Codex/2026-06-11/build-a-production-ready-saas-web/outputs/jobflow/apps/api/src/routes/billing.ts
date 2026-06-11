import { Router } from "express";
import { z } from "zod";
import { prisma } from "@jobflow/database";
import { asyncHandler } from "../middleware/async-handler.js";
import { requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

export const billingRouter = Router();

billingRouter.use(requireAuth);

billingRouter.get(
  "/subscription",
  asyncHandler(async (req, res) => {
    const subscription =
      (await prisma.subscription.findFirst({
        where: { userId: req.auth!.userId },
        orderBy: { createdAt: "desc" },
      })) ??
      (await prisma.subscription.create({
        data: {
          userId: req.auth!.userId,
          plan: "FREE",
          status: "ACTIVE",
          aiLimit: 20,
        },
      }));

    const currentPeriodUsage = await prisma.aiUsage.count({
      where: {
        userId: req.auth!.userId,
        createdAt: { gte: subscription.currentPeriodStart },
      },
    });

    res.json({ subscription, currentPeriodUsage });
  }),
);

billingRouter.post(
  "/checkout",
  validate(z.object({ plan: z.enum(["PREMIUM", "ENTERPRISE"]) })),
  asyncHandler(async (req, res) => {
    res.status(201).json({
      checkoutUrl: `${process.env.APP_URL ?? "http://localhost:3000"}/billing?checkout=${req.body.plan.toLowerCase()}`,
      provider: "stripe-placeholder",
    });
  }),
);
