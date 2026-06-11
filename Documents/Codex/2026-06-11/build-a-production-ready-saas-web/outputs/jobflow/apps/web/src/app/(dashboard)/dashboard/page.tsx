import Link from "next/link";
import { ArrowRight, CalendarClock, CheckCircle2, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { MetricCard } from "@/components/dashboard/metric-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { jobs, metrics, notifications, pipeline } from "@/lib/mock-data";

export default function DashboardPage() {
  return (
    <main>
      <PageHeader
        title="Home"
        description="Your live workspace for job discovery, AI matching, applications, reminders, and interview preparation."
        actions={
          <>
            <Button asChild variant="outline">
              <Link href="/resume-optimizer">
                <Sparkles className="h-4 w-4" />
                Optimize resume
              </Link>
            </Button>
            <Button asChild>
              <Link href="/jobs">
                Search jobs
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </>
        }
      />
      <section className="space-y-6 p-4 lg:p-6">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <MetricCard key={metric.label} {...metric} />
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
          <Card>
            <CardHeader>
              <CardTitle>Recommended Jobs</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {jobs.slice(0, 3).map((job) => (
                <div key={job.id} className="rounded-lg border p-4">
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-base font-semibold">{job.title}</h2>
                        <Badge variant="success">{job.matchScore}% match</Badge>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {job.company} · {job.location} · {job.source}
                      </p>
                    </div>
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/jobs/${job.id}`}>View</Link>
                    </Button>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{job.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {job.skills.map((skill) => (
                      <Badge key={skill} variant="outline">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Application Pipeline</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {pipeline.map((item) => (
                  <div key={item.stage}>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span>{item.stage}</span>
                      <span className="font-medium">{item.count}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div className={`h-full rounded-full ${item.color}`} style={{ width: `${Math.min(100, item.count * 7)}%` }} />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Today</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {notifications.map((notification) => (
                  <div key={notification} className="flex gap-3 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary" />
                    <span>{notification}</span>
                  </div>
                ))}
                <div className="rounded-lg border p-3">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <CalendarClock className="h-4 w-4 text-amber-500" />
                    Next follow-up
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">Frontend Architect at CloudKite, tomorrow at 10:00 AM.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>AI Readiness</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            {[
              ["Resume fit", 86],
              ["Profile completeness", 78],
              ["Interview readiness", 64],
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg border p-4">
                <div className="mb-3 flex items-center justify-between text-sm">
                  <span className="font-medium">{label}</span>
                  <span>{value}%</span>
                </div>
                <Progress value={Number(value)} />
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
