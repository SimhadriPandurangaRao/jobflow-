import Link from "next/link";
import { BookmarkPlus, Filter, Search, SlidersHorizontal } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { jobs } from "@/lib/mock-data";

export default function JobsPage() {
  return (
    <main>
      <PageHeader
        title="Job Search"
        description="Search across LinkedIn, Indeed, Naukri, Foundit, Freshersworld, Wellfound, Glassdoor, Hirist, Remote.co, We Work Remotely, Greenhouse, Lever, Ashby, Workday, and company career pages."
        actions={
          <Button variant="outline">
            <SlidersHorizontal className="h-4 w-4" />
            Saved filters
          </Button>
        }
      />
      <section className="grid gap-6 p-4 lg:grid-cols-[320px_1fr] lg:p-6">
        <aside className="jobflow-surface h-fit p-4">
          <div className="mb-4 flex items-center gap-2 font-medium">
            <Filter className="h-4 w-4 text-primary" />
            Filters
          </div>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="keywords">Keywords</Label>
              <Input id="keywords" placeholder="Role, skill, company" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input id="location" placeholder="Remote, Bengaluru, New York" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {["Remote", "Hybrid", "$120k+", "7 days"].map((filter) => (
                <Button key={filter} variant="outline" size="sm" className="justify-start">
                  {filter}
                </Button>
              ))}
            </div>
            <div className="space-y-2">
              <Label>Experience</Label>
              <select className="h-10 w-full rounded-md border bg-background px-3 text-sm">
                <option>Any</option>
                <option>Entry</option>
                <option>Mid</option>
                <option>Senior</option>
                <option>Lead</option>
              </select>
            </div>
            <Button className="w-full">
              <Search className="h-4 w-4" />
              Search jobs
            </Button>
          </div>
        </aside>

        <div className="space-y-4">
          {jobs.map((job) => (
            <Card key={job.id}>
              <CardContent className="p-5">
                <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg font-semibold">{job.title}</h2>
                      <Badge variant={job.matchScore >= 88 ? "success" : "warning"}>{job.matchScore}% AI match</Badge>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {job.company} · {job.location} · {job.source} · {job.posted}
                    </p>
                    <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">{job.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {job.skills.map((skill) => (
                        <Badge key={skill} variant="outline">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="w-full space-y-3 xl:w-56">
                    <div className="text-sm font-medium">{job.salary}</div>
                    <Progress value={job.matchScore} />
                    <div className="flex gap-2">
                      <Button asChild className="flex-1">
                        <Link href={`/jobs/${job.id}`}>Details</Link>
                      </Button>
                      <Button variant="outline" size="icon" aria-label="Save job" title="Save job">
                        <BookmarkPlus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
