import { Router } from "express";
import multer from "multer";
import { z } from "zod";
import { prisma } from "@jobflow/database";
import { asyncHandler } from "../middleware/async-handler.js";
import { requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (_req, file, callback) => {
    const allowed = ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "text/plain"];
    callback(null, allowed.includes(file.mimetype));
  },
});

export const resumesRouter = Router();

resumesRouter.use(requireAuth);

resumesRouter.get(
  "/",
  asyncHandler(async (req, res) => {
    const resumes = await prisma.resume.findMany({
      where: { userId: req.auth!.userId },
      orderBy: { createdAt: "desc" },
    });

    res.json({ resumes });
  }),
);

resumesRouter.post(
  "/",
  upload.single("resume"),
  asyncHandler(async (req, res) => {
    const resume = await prisma.resume.create({
      data: {
        userId: req.auth!.userId,
        fileName: req.file?.originalname ?? String(req.body.fileName ?? "pasted-resume.txt"),
        mimeType: req.file?.mimetype ?? "text/plain",
        text: req.body.text,
        fileUrl: req.file ? `memory://${req.file.originalname}` : undefined,
      },
    });

    res.status(201).json({ resume });
  }),
);

resumesRouter.patch(
  "/:id",
  validate(z.object({ status: z.enum(["ACTIVE", "ARCHIVED", "OPTIMIZED"]).optional(), optimizedVersion: z.string().optional() })),
  asyncHandler(async (req, res) => {
    const resume = await prisma.resume.update({
      where: { id: String(req.params.id), userId: req.auth!.userId },
      data: req.body,
    });

    res.json({ resume });
  }),
);
