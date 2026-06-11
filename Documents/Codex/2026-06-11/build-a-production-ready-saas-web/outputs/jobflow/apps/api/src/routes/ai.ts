import { Router } from "express";
import { z } from "zod";
import { coverLetterSchema, interviewPrepSchema, resumeOptimizeSchema } from "@jobflow/shared";
import { asyncHandler } from "../middleware/async-handler.js";
import { requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { aiService } from "../services/ai.service.js";

export const aiRouter = Router();

aiRouter.use(requireAuth);

aiRouter.post(
  "/match",
  validate(z.object({ resumeText: z.string().min(100), jobDescription: z.string().min(100) })),
  asyncHandler(async (req, res) => {
    const result = await aiService.matchJob(req.auth!.userId, req.body.resumeText, req.body.jobDescription);
    res.json(result);
  }),
);

aiRouter.post(
  "/resume/optimize",
  validate(resumeOptimizeSchema),
  asyncHandler(async (req, res) => {
    res.json(await aiService.optimizeResume(req.auth!.userId, resumeOptimizeSchema.parse(req.body)));
  }),
);

aiRouter.post(
  "/cover-letter",
  validate(coverLetterSchema),
  asyncHandler(async (req, res) => {
    res.json(await aiService.generateCoverLetter(req.auth!.userId, coverLetterSchema.parse(req.body)));
  }),
);

aiRouter.post(
  "/interview-prep",
  validate(interviewPrepSchema),
  asyncHandler(async (req, res) => {
    const result = await aiService.prepareInterview(req.auth!.userId, interviewPrepSchema.parse(req.body));
    res.json(result);
  }),
);
