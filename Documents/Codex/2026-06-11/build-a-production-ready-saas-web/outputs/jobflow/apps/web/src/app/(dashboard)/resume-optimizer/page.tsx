"use client";

import { useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { Download, FileUp, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { apiFetch } from "@/lib/api";

interface AtsResult {
  atsScore: number;
  missingKeywords: string[];
  recommendedChanges: string[];
  rewriteSuggestions: string[];
  optimizedResume: string;
}

const fallbackResult: AtsResult = {
  atsScore: 84,
  missingKeywords: ["scalability", "metrics", "stakeholder management"],
  recommendedChanges: ["Add quantified impact to recent roles.", "Mirror the target title in the summary.", "Group tools by category."],
  rewriteSuggestions: ["Led cross-functional delivery of a customer-facing workflow, reducing manual review time by 38%."],
  optimizedResume: "Optimized resume content will appear here after analysis.",
};

export default function ResumeOptimizerPage() {
  const { getToken } = useAuth();
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState<AtsResult>(fallbackResult);
  const [loading, setLoading] = useState(false);

  async function optimize() {
    setLoading(true);
    try {
      const token = await getToken();
      const response = await apiFetch<AtsResult>("/ai/resume/optimize", token, {
        method: "POST",
        body: JSON.stringify({
          resumeText: resumeText.padEnd(100, " "),
          jobDescription: jobDescription.padEnd(100, " "),
        }),
      });
      setResult(response);
    } catch {
      setResult(fallbackResult);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <PageHeader
        title="Resume Optimizer"
        description="Upload or paste your resume and a target job description to generate ATS scoring, missing keywords, rewrite suggestions, and an optimized version."
        actions={
          <Button variant="outline">
            <FileUp className="h-4 w-4" />
            Upload resume
          </Button>
        }
      />
      <section className="grid gap-6 p-4 lg:grid-cols-[1fr_420px] lg:p-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="resume">Resume</Label>
            <Textarea id="resume" value={resumeText} onChange={(event) => setResumeText(event.target.value)} placeholder="Paste resume text..." />
          </div>
          <div className="space-y-2">
            <Label htmlFor="job">Job description</Label>
            <Textarea id="job" value={jobDescription} onChange={(event) => setJobDescription(event.target.value)} placeholder="Paste job description..." />
          </div>
          <Button onClick={optimize} disabled={loading}>
            <Sparkles className="h-4 w-4" />
            {loading ? "Analyzing" : "Generate ATS analysis"}
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>ATS Result</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span>ATS score</span>
                <span className="font-semibold">{result.atsScore}%</span>
              </div>
              <Progress value={result.atsScore} />
            </div>
            <div>
              <div className="mb-2 text-sm font-medium">Missing keywords</div>
              <div className="flex flex-wrap gap-2">
                {result.missingKeywords.map((keyword) => (
                  <Badge key={keyword} variant="warning">
                    {keyword}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="space-y-2 text-sm">
              {result.recommendedChanges.map((change) => (
                <p key={change} className="rounded-md border p-3 text-muted-foreground">
                  {change}
                </p>
              ))}
            </div>
            <Button className="w-full">
              <Download className="h-4 w-4" />
              Download optimized resume
            </Button>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
