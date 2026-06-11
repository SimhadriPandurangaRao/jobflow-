import Link from "next/link";
import { CalendarPlus, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { jobs } from "@/lib/mock-data";

export default function SavedJobsPage() {
  return (
    <main>
      <PageHeader title="Saved Jobs" description="Review saved roles, set reminders, and move the strongest fits into your application pipeline." />
      <section className="space-y-4 p-4 lg:p-6">
        {jobs.slice(0, 3).map((job) => (
          <Card key={job.id}>
            <CardContent className="flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-semibold">{job.title}</h2>
                  <Badge variant="success">{job.matchScore}% match</Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {job.company} · {job.salary} · {job.workMode}
                </p>
              </div>
              <div className="flex gap-2">
                <Button asChild>
                  <Link href={`/jobs/${job.id}`}>Open</Link>
                </Button>
                <Button variant="outline" size="icon" aria-label="Set reminder" title="Set reminder">
                  <CalendarPlus className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" aria-label="Remove saved job" title="Remove saved job">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>
    </main>
  );
}
