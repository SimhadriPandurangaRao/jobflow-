import { Router } from "express";
import { z } from "zod";
import { prisma } from "@jobflow/database";
import { applicationCreateSchema, applicationStageSchema } from "@jobflow/shared";
import { asyncHandler } from "../middleware/async-handler.js";
import { requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

export const applicationsRouter = Router();

applicationsRouter.use(requireAuth);

applicationsRouter.get(
  "/",
  asyncHandler(async (req, res) => {
    const applications = await prisma.application.findMany({
      where: { userId: req.auth!.userId },
      include: {
        job: { include: { company: true, skills: { include: { skill: true } } } },
        resume: true,
        notes: true,
        reminders: true,
        documents: true,
      },
      orderBy: { updatedAt: "desc" },
    });

    res.json({ applications });
  }),
);

applicationsRouter.post(
  "/",
  validate(applicationCreateSchema),
  asyncHandler(async (req, res) => {
    const input = applicationCreateSchema.parse(req.body);
    const application = await prisma.application.upsert({
      where: { userId_jobId: { userId: req.auth!.userId, jobId: input.jobId } },
      update: { stage: input.stage, resumeId: input.resumeId },
      create: {
        userId: req.auth!.userId,
        jobId: input.jobId,
        resumeId: input.resumeId,
        stage: input.stage,
      },
      include: { job: { include: { company: true } } },
    });

    res.status(201).json({ application });
  }),
);

applicationsRouter.patch(
  "/:id/stage",
  validate(applicationStageSchema),
  asyncHandler(async (req, res) => {
    const applicationId = String(req.params.id);
    const input = applicationStageSchema.parse(req.body);
    const application = await prisma.application.update({
      where: {
        id: applicationId,
        userId: req.auth!.userId,
      },
      data: {
        stage: input.stage,
        followUpAt: input.followUpAt,
        appliedAt: input.stage === "APPLIED" ? new Date() : undefined,
      },
    });

    res.json({ application });
  }),
);

applicationsRouter.post(
  "/:id/notes",
  validate(z.object({ body: z.string().min(1).max(2000) })),
  asyncHandler(async (req, res) => {
    const applicationId = String(req.params.id);
    await prisma.application.findFirstOrThrow({
      where: { id: applicationId, userId: req.auth!.userId },
    });

    const note = await prisma.applicationNote.create({
      data: {
        applicationId,
        body: String(req.body.body),
      },
    });

    res.status(201).json({ note });
  }),
);

applicationsRouter.post(
  "/:id/reminders",
  validate(z.object({ remindAt: z.coerce.date(), message: z.string().min(1).max(500) })),
  asyncHandler(async (req, res) => {
    const applicationId = String(req.params.id);
    await prisma.application.findFirstOrThrow({
      where: { id: applicationId, userId: req.auth!.userId },
    });

    const reminder = await prisma.applicationReminder.create({
      data: {
        applicationId,
        remindAt: req.body.remindAt,
        message: req.body.message,
      },
    });

    res.status(201).json({ reminder });
  }),
);
