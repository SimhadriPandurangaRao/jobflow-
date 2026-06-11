import { Check, CreditCard } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const plans = [
  {
    name: "Free",
    price: "$0",
    badge: "Current",
    features: ["Basic search", "20 AI requests monthly", "Application tracker"],
  },
  {
    name: "Premium",
    price: "$19",
    badge: "Best value",
    features: ["Unlimited AI usage", "Unlimited resume optimization", "Unlimited cover letters", "Interview preparation", "Priority support"],
  },
];

export default function BillingPage() {
  return (
    <main>
      <PageHeader title="Billing" description="Manage subscriptions, AI usage limits, invoices, and payment methods." />
      <section className="grid gap-6 p-4 lg:grid-cols-2 lg:p-6">
        {plans.map((plan) => (
          <Card key={plan.name} className={plan.name === "Premium" ? "border-primary" : ""}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{plan.name}</CardTitle>
                <Badge variant={plan.name === "Premium" ? "success" : "outline"}>{plan.badge}</Badge>
              </div>
              <div className="pt-3 text-3xl font-semibold">
                {plan.price}
                <span className="text-sm font-normal text-muted-foreground"> / month</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {plan.features.map((feature) => (
                <div key={feature} className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-primary" />
                  {feature}
                </div>
              ))}
              <Button className="w-full" variant={plan.name === "Premium" ? "default" : "outline"}>
                <CreditCard className="h-4 w-4" />
                {plan.name === "Premium" ? "Upgrade" : "Manage plan"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </section>
    </main>
  );
}
