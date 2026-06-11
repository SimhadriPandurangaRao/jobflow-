import { GoogleGenerativeAI } from "@google/generative-ai";
import OpenAI from "openai";
import type {
  AtsAnalysis,
  CoverLetterInput,
  InterviewPrepInput,
  InterviewPrepResult,
  MatchInsight,
  ResumeOptimizeInput,
} from "@jobflow/shared";
import { prisma } from "@jobflow/database";
import { env } from "../config/env.js";

const openai = env.OPENAI_API_KEY ? new OpenAI({ apiKey: env.OPENAI_API_KEY }) : null;
const gemini = env.GEMINI_API_KEY ? new GoogleGenerativeAI(env.GEMINI_API_KEY) : null;

function fallbackMatch(): MatchInsight {
  return {
    matchScore: 82,
    resumeFitScore: 78,
    missingSkills: ["Distributed systems", "Role-specific domain examples"],
    strengths: ["Relevant technical stack", "Strong delivery experience", "Clear progression"],
    suggestedSkills: ["System design", "Product analytics", "Cloud cost optimization"],
    summary:
      "The candidate appears aligned with the role, with the biggest lift coming from stronger evidence around scale and domain-specific outcomes.",
  };
}

function fallbackAts(input: ResumeOptimizeInput): AtsAnalysis {
  const keywords = ["impact", "metrics", "leadership", "scalability", "collaboration"];
  return {
    atsScore: 74,
    missingKeywords: keywords.filter((keyword) => !input.resumeText.toLowerCase().includes(keyword)),
    recommendedChanges: [
      "Add quantified outcomes to the top three work bullets.",
      "Mirror the job title and priority skills in the resume summary.",
      "Group technical skills by category for faster ATS parsing.",
    ],
    rewriteSuggestions: [
      "Rewrite project bullets using action, scope, and measurable outcome.",
      "Move the most relevant experience to the first half of the first page.",
    ],
    optimizedResume: input.resumeText,
  };
}

function fallbackInterview(input: InterviewPrepInput): InterviewPrepResult {
  return {
    technicalQuestions: [
      `How would you design a resilient system for the ${input.roleTitle} role's core workflow?`,
      "Which tradeoffs would you make between consistency, latency, and cost?",
      "Describe a debugging session where production telemetry changed your hypothesis.",
    ],
    hrQuestions: [
      "Tell me about a time you influenced a decision without direct authority.",
      "What kind of operating environment helps you do your best work?",
      "Why are you interested in this role right now?",
    ],
    companyQuestions: [
      "Which business metric should this role most directly improve?",
      "What does success look like in the first 90 days?",
      "How does the team decide what not to build?",
    ],
    mockInterviewPlan: ["5 minute role fit", "25 minute technical deep dive", "15 minute behavioral loop", "10 minute candidate questions"],
    feedbackRubric: ["Specificity", "Structure", "Technical depth", "Business impact", "Communication clarity"],
  };
}

function extractJson<T>(raw: string, fallback: T): T {
  try {
    const match = raw.match(/\{[\s\S]*\}/);
    return JSON.parse(match?.[0] ?? raw) as T;
  } catch {
    return fallback;
  }
}

async function callOpenAiJson<T>(system: string, user: string, fallback: T): Promise<T> {
  if (!openai) {
    return fallback;
  }

  const response = await openai.chat.completions.create({
    model: env.OPENAI_MODEL,
    temperature: 0.2,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: system },
      { role: "user", content: user },
    ],
  });

  return extractJson(response.choices[0]?.message.content ?? "", fallback);
}

async function callGeminiText(prompt: string): Promise<string | null> {
  if (!gemini) {
    return null;
  }

  const model = gemini.getGenerativeModel({ model: env.GEMINI_MODEL });
  const result = await model.generateContent(prompt);
  return result.response.text();
}

async function trackUsage(userId: string, requestType: "JOB_MATCH" | "RESUME_OPTIMIZATION" | "COVER_LETTER" | "INTERVIEW_COACH", metadata?: object) {
  await prisma.aiUsage.create({
    data: {
      userId,
      requestType,
      metadata,
    },
  });
}

export const aiService = {
  async matchJob(userId: string, resumeText: string, jobDescription: string): Promise<MatchInsight> {
    const fallback = fallbackMatch();
    const result = await callOpenAiJson<MatchInsight>(
      "You are JobFlow's job matching engine. Return only valid JSON with matchScore, resumeFitScore, missingSkills, strengths, suggestedSkills, and summary.",
      `Resume:\n${resumeText}\n\nJob description:\n${jobDescription}`,
      fallback,
    );
    await trackUsage(userId, "JOB_MATCH", { provider: openai ? "openai" : "fallback" });
    return result;
  },

  async optimizeResume(userId: string, input: ResumeOptimizeInput): Promise<AtsAnalysis> {
    const fallback = fallbackAts(input);
    const result = await callOpenAiJson<AtsAnalysis>(
      "You are an ATS resume optimizer. Return only valid JSON with atsScore, missingKeywords, recommendedChanges, rewriteSuggestions, and optimizedResume.",
      `Resume:\n${input.resumeText}\n\nTarget job description:\n${input.jobDescription}`,
      fallback,
    );
    await trackUsage(userId, "RESUME_OPTIMIZATION", { provider: openai ? "openai" : "fallback" });
    return result;
  },

  async generateCoverLetter(userId: string, input: CoverLetterInput) {
    const prompt = `Write a ${input.tone} cover letter using the resume, job description, and company info below. Keep it under 350 words.\n\nResume:\n${input.resumeText}\n\nJob:\n${input.jobDescription}\n\nCompany:\n${input.companyInfo}`;
    const geminiText = await callGeminiText(prompt);
    const text =
      geminiText ??
      "Dear Hiring Team,\n\nI am excited to apply for this role because my experience aligns closely with the team's priorities. I have built production systems, collaborated across functions, and delivered measurable outcomes in environments where quality and speed both matter.\n\nThe role's emphasis on impact, ownership, and thoughtful execution is a strong match for how I work. I would welcome the opportunity to discuss how my background can help your team move faster while maintaining a high bar for users.\n\nSincerely,\nJobFlow Candidate";

    await trackUsage(userId, "COVER_LETTER", { provider: gemini ? "gemini" : "fallback" });
    return {
      letter: text,
      exports: {
        pdf: "/api/exports/cover-letter.pdf",
        docx: "/api/exports/cover-letter.docx",
      },
    };
  },

  async prepareInterview(userId: string, input: InterviewPrepInput): Promise<InterviewPrepResult> {
    const fallback = fallbackInterview(input);
    const result = await callOpenAiJson<InterviewPrepResult>(
      "You are an interview coach. Return only valid JSON with technicalQuestions, hrQuestions, companyQuestions, mockInterviewPlan, and feedbackRubric arrays.",
      JSON.stringify(input),
      fallback,
    );
    await trackUsage(userId, "INTERVIEW_COACH", { provider: openai ? "openai" : "fallback" });
    return result;
  },
};
