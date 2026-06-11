import { Activity, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { adminRows } from "@/lib/mock-data";

export default function AdminPage() {
  return (
    <main>
      <PageHeader
        title="Admin Panel"
        description="Manage users, subscriptions, analytics, revenue, and platform monitoring from a single control plane."
        actions={
          <Button variant="outline">
            <ShieldCheck className="h-4 w-4" />
            Review audit log
          </Button>
        }
      />
      <section className="space-y-6 p-4 lg:p-6">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {adminRows.map((row) => (
            <Card key={row.label}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground">{row.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold">{row.value}</div>
                <Badge variant={row.trend.startsWith("+") ? "success" : "outline"} className="mt-3">
                  {row.trend}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>User Management</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {["Job seekers", "Recruiters", "Admins"].map((role, index) => (
                <div key={role} className="flex items-center justify-between rounded-lg border p-3">
                  <span>{role}</span>
                  <span className="font-medium">{["121,904", "6,489", "47"][index]}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-primary" />
                Platform Monitoring
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {["Job ingestion workers", "AI provider latency", "Notification queue", "Database replicas"].map((item) => (
                <div key={item} className="flex items-center justify-between rounded-lg border p-3 text-sm">
                  <span>{item}</span>
                  <Badge variant="success">healthy</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
