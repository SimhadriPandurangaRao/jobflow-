import { Router } from "express";
import { Prisma, prisma } from "@jobflow/database";
import { jobSearchSchema } from "@jobflow/shared";
import { asyncHandler } from "../middleware/async-handler.js";
import { requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { jobAggregatorService } from "../services/job-aggregator.service.js";

export const jobsRouter = Router();

jobsRouter.get("/sources", (_req, res) => {
  res.json({ sources: jobAggregatorService.listConnectors() });
});

jobsRouter.post(
  "/ingest",
  requireAuth,
  asyncHandler(async (_req, res) => {
    res.status(202).json(await jobAggregatorService.ingestNow());
  }),
);

jobsRouter.get(
  "/",
  requireAuth,
  validate(jobSearchSchema, "query"),
  asyncHandler(async (req, res) => {
    const input = jobSearchSchema.parse(req.query);
    const where: Prisma.JobWhereInput = {
      isActive: true,
      ...(input.q
        ? {
            OR: [
              { title: { contains: input.q, mode: "insensitive" } },
              { description: { contains: input.q, mode: "insensitive" } },
              { company: { name: { contains: input.q, mode: "insensitive" } } },
            ],
          }
        : {}),
      ...(input.location ? { location: { contains: input.location, mode: "insensitive" } } : {}),
      ...(input.company ? { company: { name: { contains: input.company, mode: "insensitive" } } } : {}),
      ...(input.remote ? { workMode: "REMOTE" } : {}),
      ...(input.hybrid ? { workMode: "HYBRID" } : {}),
      ...(input.jobType ? { jobType: input.jobType } : {}),
      ...(input.experienceLevel ? { experienceLevel: input.experienceLevel } : {}),
      ...(input.salaryMin ? { salaryMax: { gte: input.salaryMin } } : {}),
      ...(input.postedWithinDays
        ? { postedAt: { gte: new Date(Date.now() - input.postedWithinDays * 24 * 60 * 60 * 1000) } }
        : {}),
      ...(input.skill ? { skills: { some: { skill: { name: { contains: input.skill, mode: "insensitive" } } } } } : {}),
    };

    const [jobs, total] = await prisma.$transaction([
      prisma.job.findMany({
        where,
        include: {
          company: true,
          skills: { include: { skill: true } },
          applications: {
            where: { userId: req.auth!.userId },
            select: { id: true, stage: true },
          },
        },
        orderBy: [{ postedAt: "desc" }, { createdAt: "desc" }],
        skip: (input.page - 1) * input.limit,
        take: input.limit,
      }),
      prisma.job.count({ where }),
    ]);

    res.json({
      jobs,
      pagination: {
        page: input.page,
        limit: input.limit,
        total,
        pages: Math.ceil(total / input.limit),
      },
    });
  }),
);

jobsRouter.get(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    const job = await prisma.job.findUniqueOrThrow({
      where: { id: String(req.params.id) },
      include: {
        company: true,
        skills: { include: { skill: true } },
        applications: {
          where: { userId: req.auth!.userId },
          include: { notes: true, reminders: true, documents: true },
        },
      },
    });

    res.json({ job });
  }),
);
