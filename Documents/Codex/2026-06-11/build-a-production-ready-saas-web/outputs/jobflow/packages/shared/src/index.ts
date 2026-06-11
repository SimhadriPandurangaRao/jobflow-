import { z } from "zod";

export const applicationStages = [
  "SAVED",
  "APPLIED",
  "SCREENING",
  "INTERVIEW",
  "FINAL_ROUND",
  "OFFER",
  "REJECTED",
] as const;

export const jobSources = [
  "LINKEDIN",
  "INDEED",
  "NAUKRI",
  "FOUNDIT",
  "FRESHERSWORLD",
  "WELLFOUND",
  "GLASSDOOR",
  "HIRIST",
  "REMOTE_CO",
  "WEWORKREMOTELY",
  "GREENHOUSE",
  "LEVER",
  "ASHBY",
  "WORKDAY",
  "COMPANY_CAREERS",
  "MANUAL",
] as const;

export const jobSearchSchema = z.object({
  q: z.string().trim().optional(),
  location: z.string().trim().optional(),
  remote: z.coerce.boolean().optional(),
  hybrid: z.coerce.boolean().optional(),
  company: z.string().trim().optional(),
  skill: z.string().trim().optional(),
  jobType: z
    .enum(["FULL_TIME", "PART_TIME", "CONTRACT", "INTERNSHIP", "FREELANCE", "TEMPORARY"])
    .optional(),
  experienceLevel: z
    .enum(["ENTRY", "JUNIOR", "MID", "SENIOR", "LEAD", "EXECUTIVE"])
    .optional(),
  salaryMin: z.coerce.number().int().positive().optional(),
  postedWithinDays: z.coerce.number().int().min(1).max(90).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),
});

export const profileSchema = z.object({
  name: z.string().min(1).max(120).optional(),
  headline: z.string().max(180).optional(),
  phone: z.string().max(40).optional(),
  location: z.string().max(120).optional(),
  preferredLocation: z.string().max(120).optional(),
  openToRemote: z.boolean().optional(),
  minSalary: z.number().int().positive().optional(),
  currency: z.string().length(3).optional(),
  linkedInUrl: z.string().url().optional(),
  portfolioUrl: z.string().url().optional(),
  githubUrl: z.string().url().optional(),
  summary: z.string().max(2000).optional(),
  skills: z.array(z.object({ name: z.string().min(1), proficiency: z.number().min(1).max(5) })).optional(),
});

export const applicationCreateSchema = z.object({
  jobId: z.string().min(1),
  resumeId: z.string().optional(),
  stage: z.enum(applicationStages).default("SAVED"),
});

export const applicationStageSchema = z.object({
  stage: z.enum(applicationStages),
  followUpAt: z.coerce.date().optional(),
});

export const resumeOptimizeSchema = z.object({
  resumeText: z.string().min(100),
  jobDescription: z.string().min(100),
});

export const coverLetterSchema = z.object({
  resumeText: z.string().min(100),
  jobDescription: z.string().min(100),
  companyInfo: z.string().min(20),
  tone: z.enum(["concise", "confident", "warm", "executive"]).default("confident"),
});

export const interviewPrepSchema = z.object({
  roleTitle: z.string().min(2),
  jobDescription: z.string().min(80),
  companyInfo: z.string().optional(),
  seniority: z.enum(["ENTRY", "JUNIOR", "MID", "SENIOR", "LEAD", "EXECUTIVE"]).default("MID"),
});

export type JobSearchInput = z.infer<typeof jobSearchSchema>;
export type ProfileInput = z.infer<typeof profileSchema>;
export type ResumeOptimizeInput = z.infer<typeof resumeOptimizeSchema>;
export type CoverLetterInput = z.infer<typeof coverLetterSchema>;
export type InterviewPrepInput = z.infer<typeof interviewPrepSchema>;

export type AiProvider = "openai" | "gemini";

export interface MatchInsight {
  matchScore: number;
  resumeFitScore: number;
  missingSkills: string[];
  strengths: string[];
  suggestedSkills: string[];
  summary: string;
}

export interface AtsAnalysis {
  atsScore: number;
  missingKeywords: string[];
  recommendedChanges: string[];
  rewriteSuggestions: string[];
  optimizedResume: string;
}

export interface InterviewPrepResult {
  technicalQuestions: string[];
  hrQuestions: string[];
  companyQuestions: string[];
  mockInterviewPlan: string[];
  feedbackRubric: string[];
}
