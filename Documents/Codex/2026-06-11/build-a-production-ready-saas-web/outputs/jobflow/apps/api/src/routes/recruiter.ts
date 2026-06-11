import { Router } from "express";
import { z } from "zod";
import { prisma } from "@jobflow/database";
import { asyncHandler } from "../middleware/async-handler.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

export const recruiterRouter = Router();

recruiterRouter.use(requireAuth, requireRole("RECRUITER", "ADMIN"));

recruiterRouter.get(
  "/jobs",
  asyncHandler(async (req, res) => {
    const jobs = await prisma.job.findMany({
      where: { recruiter: { userId: req.auth!.userId } },
      include: {
        company: true,
        applications: { include: { user: true, resume: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    res.json({ jobs });
  }),
);

recruiterRouter.post(
  "/jobs",
  validate(
    z.object({
      title: z.string().min(2),
      description: z.string().min(80),
      companyId: z.string().optional(),
      location: z.string().optional(),
      workMode: z.enum(["ONSITE", "REMOTE", "HYBRID"]).default("ONSITE"),
      jobType: z.enum(["FULL_TIME", "PART_TIME", "CONTRACT", "INTERNSHIP", "FREELANCE", "TEMPORARY"]).default("FULL_TIME"),
      experienceLevel: z.enum(["ENTRY", "JUNIOR", "MID", "SENIOR", "LEAD", "EXECUTIVE"]).default("MID"),
      salaryMin: z.number().int().optional(),
      salaryMax: z.number().int().optional(),
    }),
  ),
  asyncHandler(async (req, res) => {
    const recruiter = await prisma.recruiter.findUniqueOrThrow({ where: { userId: req.auth!.userId } });
    const job = await prisma.job.create({
      data: {
        ...req.body,
        source: "MANUAL",
        url: `${process.env.APP_URL ?? "http://localhost:3000"}/jobs/internal`,
        recruiterId: recruiter.id,
        companyId: req.body.companyId ?? recruiter.companyId,
      },
    });

    res.status(201).json({ job });
  }),
);

recruiterRouter.get(
  "/candidates",
  asyncHandler(async (_req, res) => {
    const candidates = await prisma.user.findMany({
      where: { role: "JOB_SEEKER" },
      include: {
        profile: { include: { skills: { include: { skill: true } } } },
        resumes: { orderBy: { createdAt: "desc" }, take: 1 },
      },
      take: 50,
      orderBy: { createdAt: "desc" },
    });

    res.json({ candidates });
  }),
);
