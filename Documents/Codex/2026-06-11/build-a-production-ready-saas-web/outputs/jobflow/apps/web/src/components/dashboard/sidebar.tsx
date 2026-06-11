"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  BriefcaseBusiness,
  CreditCard,
  FilePenLine,
  Gauge,
  LayoutDashboard,
  MessageSquareText,
  PanelLeft,
  Search,
  ShieldCheck,
  Sparkles,
  UserRound,
  UsersRound,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Home", icon: LayoutDashboard },
  { href: "/jobs", label: "Job Search", icon: Search },
  { href: "/saved", label: "Saved Jobs", icon: BriefcaseBusiness },
  { href: "/applications", label: "Applications", icon: PanelLeft },
  { href: "/resume-optimizer", label: "Resume Optimizer", icon: Sparkles },
  { href: "/cover-letter", label: "Cover Letter", icon: FilePenLine },
  { href: "/interview-prep", label: "Interview Prep", icon: MessageSquareText },
  { href: "/profile", label: "Profile", icon: UserRound },
  { href: "/billing", label: "Billing", icon: CreditCard },
  { href: "/recruiter", label: "Recruiter", icon: UsersRound },
  { href: "/admin", label: "Admin", icon: ShieldCheck },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden min-h-screen w-72 shrink-0 border-r bg-background lg:block">
      <div className="sticky top-0 flex h-screen flex-col">
        <div className="flex h-16 items-center gap-3 border-b px-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <div className="text-base font-semibold">JobFlow</div>
            <div className="text-xs text-muted-foreground">AI Job Command Center</div>
          </div>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {navItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            const Icon = item.icon;
            return (
              <Link
                href={item.href}
                key={item.href}
                className={cn(
                  "flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                  active && "bg-secondary text-foreground",
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t p-4">
          <div className="rounded-lg bg-secondary p-3">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Gauge className="h-4 w-4 text-primary" />
              Scale target
            </div>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              Queue-based ingestion, indexed search, and metered AI usage are ready for a million-user path.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
