"use client";

import { useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { Mic, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { apiFetch } from "@/lib/api";
import { interviewQuestions } from "@/lib/mock-data";

interface InterviewResult {
  technicalQuestions: string[];
  hrQuestions: string[];
  companyQuestions: string[];
  mockInterviewPlan: string[];
  feedbackRubric: string[];
}

export default function InterviewPrepPage() {
  const { getToken } = useAuth();
  const [result, setResult] = useState<InterviewResult>({
    technicalQuestions: interviewQuestions,
    hrQuestions: ["Tell me about a conflict you resolved.", "Why this company?", "What are you optimizing for next?"],
    companyQuestions: ["What does success look like in 90 days?", "How does the team use AI today?"],
    mockInterviewPlan: ["Role fit", "Technical deep dive", "Behavioral loop", "Candidate questions"],
    feedbackRubric: ["Structure", "Specificity", "Depth", "Business impact"],
  });
  const [loading, setLoading] = useState(false);

  async function prepare() {
    setLoading(true);
    try {
      const token = await getToken();
      const response = await apiFetch<InterviewResult>("/ai/interview-prep", token, {
        method: "POST",
        body: JSON.stringify({
          roleTitle: "Senior Full-Stack Engineer",
          jobDescription: "Build scalable AI workflow tools across React, Node.js, PostgreSQL, and cloud infrastructure.".padEnd(100, " "),
          companyInfo: "AI productivity SaaS company",
          seniority: "SENIOR",
        }),
      });
      setResult(response);
    } catch {
      setResult((current) => current);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <PageHeader
        title="Interview Prep"
        description="Generate technical questions, HR questions, company-specific prompts, mock interview plans, and AI feedback rubrics."
        actions={
          <Button onClick={prepare} disabled={loading}>
            <Sparkles className="h-4 w-4" />
            {loading ? "Preparing" : "Generate prep"}
          </Button>
        }
      />
      <section className="grid gap-6 p-4 lg:grid-cols-[360px_1fr] lg:p-6">
        <Card>
          <CardHeader>
            <CardTitle>Target Role</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Job description</Label>
              <Textarea placeholder="Paste role description." />
            </div>
            <div className="space-y-2">
              <Label>Company notes</Label>
              <Textarea placeholder="Paste company context." />
            </div>
            <Button variant="outline" className="w-full">
              <Mic className="h-4 w-4" />
              Start mock interview
            </Button>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-2">
          {[
            ["Technical Questions", result.technicalQuestions],
            ["HR Questions", result.hrQuestions],
            ["Company Questions", result.companyQuestions],
            ["Feedback Rubric", result.feedbackRubric],
          ].map(([title, items]) => (
            <Card key={title as string}>
              <CardHeader>
                <CardTitle>{title as string}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {(items as string[]).map((item) => (
                  <p key={item} className="rounded-lg border p-3 text-sm leading-6 text-muted-foreground">
                    {item}
                  </p>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
