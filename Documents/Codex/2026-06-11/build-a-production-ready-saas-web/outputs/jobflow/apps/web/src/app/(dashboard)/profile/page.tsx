import { LinkIcon, Plus, Upload } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ProfilePage() {
  return (
    <main>
      <PageHeader
        title="Profile"
        description="Manage personal information, experience, skills, education, resume uploads, portfolio links, and LinkedIn URL."
        actions={
          <Button>
            <Upload className="h-4 w-4" />
            Upload resume
          </Button>
        }
      />
      <section className="grid gap-6 p-4 lg:grid-cols-[1fr_380px] lg:p-6">
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            {["Full name", "Email", "Phone", "Location", "LinkedIn URL", "Portfolio URL"].map((label) => (
              <div key={label} className="space-y-2">
                <Label>{label}</Label>
                <Input placeholder={label} />
              </div>
            ))}
            <div className="space-y-2 md:col-span-2">
              <Label>Professional summary</Label>
              <Textarea placeholder="Describe your target roles, strengths, and career direction." />
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Skills</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {["React", "TypeScript", "Node.js", "PostgreSQL", "System Design", "AI Workflows"].map((skill) => (
                  <Badge key={skill} variant="outline">
                    {skill}
                  </Badge>
                ))}
              </div>
              <Button variant="outline" className="w-full">
                <Plus className="h-4 w-4" />
                Add skill
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Portfolio Links</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {["GitHub", "Portfolio", "Case study"].map((link) => (
                <div key={link} className="flex items-center gap-2 rounded-lg border p-3 text-sm">
                  <LinkIcon className="h-4 w-4 text-primary" />
                  {link}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
