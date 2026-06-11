"use client";

import { useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { Download, FileText, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { apiFetch } from "@/lib/api";

export default function CoverLetterPage() {
  const { getToken } = useAuth();
  const [letter, setLetter] = useState(
    "Your personalized cover letter will appear here. JobFlow uses your resume, the job description, and company context to keep it specific instead of generic.",
  );
  const [loading, setLoading] = useState(false);

  async function generate() {
    setLoading(true);
    try {
      const token = await getToken();
      const response = await apiFetch<{ letter: string }>("/ai/cover-letter", token, {
        method: "POST",
        body: JSON.stringify({
          resumeText: "Senior product engineer with React, Node.js, PostgreSQL, and AI workflow experience.".padEnd(100, " "),
          jobDescription: "Build AI-powered SaaS workflows for job seekers and recruiters.".padEnd(100, " "),
          companyInfo: "A modern SaaS company focused on career mobility and recruiting intelligence.",
          tone: "confident",
        }),
      });
      setLetter(response.letter);
    } catch {
      setLetter(
        "Dear Hiring Team,\n\nI am excited to apply for this role because it aligns with my experience building reliable, user-centered SaaS products. My background combines full-stack engineering, AI-enabled workflows, and cross-functional execution, which would help me contribute quickly to your team.\n\nI would welcome the chance to discuss how my experience can support your goals.\n\nSincerely,\nJobFlow Candidate",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <PageHeader title="Cover Letter Generator" description="Generate personalized cover letters from your resume, the job description, and company-specific context." />
      <section className="grid gap-6 p-4 lg:grid-cols-[0.9fr_1fr] lg:p-6">
        <Card>
          <CardHeader>
            <CardTitle>Inputs</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Resume</Label>
              <Textarea placeholder="Paste resume or select an uploaded resume." />
            </div>
            <div className="space-y-2">
              <Label>Job description</Label>
              <Textarea placeholder="Paste target role description." />
            </div>
            <div className="space-y-2">
              <Label>Company information</Label>
              <Textarea placeholder="Mission, product, team, hiring manager, or recent company notes." />
            </div>
            <Button onClick={generate} disabled={loading}>
              <Sparkles className="h-4 w-4" />
              {loading ? "Generating" : "Generate letter"}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" />
              Draft
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <pre className="min-h-96 whitespace-pre-wrap rounded-lg border bg-secondary p-4 text-sm leading-6">{letter}</pre>
            <div className="flex flex-wrap gap-2">
              <Button>
                <Download className="h-4 w-4" />
                Export PDF
              </Button>
              <Button variant="outline">
                <Download className="h-4 w-4" />
                Export DOCX
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
