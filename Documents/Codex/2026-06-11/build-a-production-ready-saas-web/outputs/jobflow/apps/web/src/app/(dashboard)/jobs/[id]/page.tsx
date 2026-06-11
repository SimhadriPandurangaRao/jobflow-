import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BriefcaseBusiness, ExternalLink, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { jobs } from "@/lib/mock-data";

export default async function JobDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const job = jobs.find((item) => item.id === id);

  if (!job) {
    notFound();
  }

  return (
    <main>
      <PageHeader
        title={job.title}
        description={`${job.company} · ${job.location} · sourced from ${job.source}`}
        actions={
          <>
            <Button asChild variant="outline">
              <Link href="/jobs">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Link>
            </Button>
            <Button>
              <ExternalLink className="h-4 w-4" />
              Apply
            </Button>
          </>
        }
      />
      <section className="grid gap-6 p-4 lg:grid-cols-[1fr_360px] lg:p-6">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Role Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm leading-6 text-muted-foreground">
              <p>{job.summary}</p>
              <p>
                JobFlow normalizes this posting from its original source, maps required skills, and compares the role
                against your resume, profile, and application history.
              </p>
              <div className="flex flex-wrap gap-2">
                {job.skills.map((skill) => (
                  <Badge key={skill} variant="outline">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Skill Gap Analysis</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-3">
              {[
                ["Strengths", "React, Node.js, delivery ownership"],
                ["Gaps", "More scale metrics, deeper cloud evidence"],
                ["Suggested skills", "System design, analytics, cost optimization"],
              ].map(([title, body]) => (
                <div key={title} className="rounded-lg border p-4">
                  <div className="font-medium">{title}</div>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <aside className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                AI Match
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span>Match score</span>
                  <span>{job.matchScore}%</span>
                </div>
                <Progress value={job.matchScore} />
              </div>
              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span>Resume fit</span>
                  <span>81%</span>
                </div>
                <Progress value={81} />
              </div>
              <Button className="w-full">
                <BriefcaseBusiness className="h-4 w-4" />
                Save to tracker
              </Button>
            </CardContent>
          </Card>
        </aside>
      </section>
    </main>
  );
}
