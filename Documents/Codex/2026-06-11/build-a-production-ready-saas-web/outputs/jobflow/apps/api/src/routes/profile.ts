import { Router } from "express";
import { prisma } from "@jobflow/database";
import { profileSchema } from "@jobflow/shared";
import { asyncHandler } from "../middleware/async-handler.js";
import { requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

export const profileRouter = Router();

profileRouter.use(requireAuth);

profileRouter.get(
  "/me",
  asyncHandler(async (req, res) => {
    const user = await prisma.user.findUniqueOrThrow({
      where: { id: req.auth!.userId },
      include: {
        profile: {
          include: {
            skills: { include: { skill: true } },
            experiences: true,
            education: true,
            portfolioLinks: true,
          },
        },
        subscriptions: { orderBy: { createdAt: "desc" }, take: 1 },
      },
    });

    res.json({ user });
  }),
);

profileRouter.put(
  "/me",
  validate(profileSchema),
  asyncHandler(async (req, res) => {
    const input = profileSchema.parse(req.body);

    if (input.name) {
      await prisma.user.update({
        where: { id: req.auth!.userId },
        data: { name: input.name },
      });
    }

    const profile = await prisma.profile.upsert({
      where: { userId: req.auth!.userId },
      update: {
        headline: input.headline,
        phone: input.phone,
        location: input.location,
        preferredLocation: input.preferredLocation,
        openToRemote: input.openToRemote,
        minSalary: input.minSalary,
        currency: input.currency,
        linkedInUrl: input.linkedInUrl,
        portfolioUrl: input.portfolioUrl,
        githubUrl: input.githubUrl,
        summary: input.summary,
      },
      create: {
        userId: req.auth!.userId,
        headline: input.headline,
        phone: input.phone,
        location: input.location,
        preferredLocation: input.preferredLocation,
        openToRemote: input.openToRemote,
        minSalary: input.minSalary,
        currency: input.currency,
        linkedInUrl: input.linkedInUrl,
        portfolioUrl: input.portfolioUrl,
        githubUrl: input.githubUrl,
        summary: input.summary,
      },
    });

    if (input.skills?.length) {
      for (const userSkill of input.skills) {
        const skill = await prisma.skill.upsert({
          where: { name: userSkill.name },
          update: {},
          create: { name: userSkill.name },
        });

        await prisma.userSkill.upsert({
          where: { profileId_skillId: { profileId: profile.id, skillId: skill.id } },
          update: { proficiency: userSkill.proficiency },
          create: {
            profileId: profile.id,
            skillId: skill.id,
            proficiency: userSkill.proficiency,
          },
        });
      }
    }

    res.json({ profile });
  }),
);
