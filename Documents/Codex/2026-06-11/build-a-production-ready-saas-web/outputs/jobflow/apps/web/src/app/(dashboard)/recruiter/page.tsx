import { Search, Sparkles, UsersRound } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function RecruiterPage() {
  return (
    <main>
      <PageHeader
        title="Recruiter Portal"
        description="Post jobs, search candidates, use AI candidate matching, manage applicants, and run resume search."
      />
      <section className="grid gap-6 p-4 lg:grid-cols-[420px_1fr] lg:p-6">
        <Card>
          <CardHeader>
            <CardTitle>Post Job</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Job title</Label>
              <Input placeholder="Senior Backend Engineer" />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea placeholder="Responsibilities, skills, salary range, and hiring process." />
            </div>
            <Button className="w-full">Publish job</Button>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-4 w-4 text-primary" />
                Candidate Search
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input placeholder="Search skills, title, location, or company history" />
              {["Aarav Mehta", "Maya Thompson", "Elena Garcia"].map((candidate, index) => (
                <div key={candidate} className="flex flex-col gap-3 rounded-lg border p-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="font-medium">{candidate}</div>
                    <p className="mt-1 text-sm text-muted-foreground">Full-stack engineer · React · Node.js · PostgreSQL</p>
                  </div>
                  <Badge variant={index === 0 ? "success" : "warning"}>{92 - index * 6}% match</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UsersRound className="h-4 w-4 text-primary" />
                Applicant Tracking
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-3">
              {["New applicants", "Interview loop", "Offer approval"].map((label, index) => (
                <div key={label} className="rounded-lg border p-4">
                  <div className="text-2xl font-semibold">{[28, 11, 3][index]}</div>
                  <p className="mt-1 text-sm text-muted-foreground">{label}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Button>
            <Sparkles className="h-4 w-4" />
            Run AI candidate matching
          </Button>
        </div>
      </section>
    </main>
  );
}
