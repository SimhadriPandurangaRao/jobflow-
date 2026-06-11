import { CalendarDays, FileText, MessageSquarePlus } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { jobs, pipeline } from "@/lib/mock-data";

export default function ApplicationsPage() {
  return (
    <main>
      <PageHeader
        title="Applications"
        description="Track every application from saved role to offer, including notes, reminders, documents, and follow-up dates."
      />
      <section className="grid gap-4 overflow-x-auto p-4 lg:grid-cols-7 lg:p-6">
        {pipeline.map((stage, index) => (
          <Card key={stage.stage} className="min-w-64">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center justify-between text-sm">
                {stage.stage}
                <Badge variant="outline">{stage.count}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {jobs.slice(0, index % 3 === 0 ? 2 : 1).map((job) => (
                <div key={`${stage.stage}-${job.id}`} className="rounded-lg border p-3">
                  <div className="text-sm font-medium">{job.company}</div>
                  <p className="mt-1 text-xs text-muted-foreground">{job.title}</p>
                  <div className="mt-3 flex items-center gap-2">
                    <Button variant="outline" size="icon" aria-label="Add note" title="Add note">
                      <MessageSquarePlus className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" aria-label="Set follow-up" title="Set follow-up">
                      <CalendarDays className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" aria-label="Attach document" title="Attach document">
                      <FileText className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </section>
    </main>
  );
}
