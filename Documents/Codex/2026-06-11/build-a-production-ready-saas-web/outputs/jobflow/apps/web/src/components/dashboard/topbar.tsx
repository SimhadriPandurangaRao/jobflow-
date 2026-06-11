"use client";

import Link from "next/link";
import { SignInButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import { Bell, Search } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Topbar() {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/80 lg:px-6">
      <Link href="/dashboard" className="flex items-center gap-2 font-semibold lg:hidden">
        <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-sm text-primary-foreground">J</span>
        JobFlow
      </Link>
      <div className="relative hidden flex-1 md:block">
        <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input className="max-w-xl pl-9" placeholder="Search jobs, companies, candidates, or applications" />
      </div>
      <div className="ml-auto flex items-center gap-2">
        <Button variant="outline" size="icon" aria-label="Notifications" title="Notifications">
          <Bell className="h-4 w-4" />
        </Button>
        <ThemeToggle />
        <SignedIn>
          <UserButton afterSignOutUrl="/sign-in" />
        </SignedIn>
        <SignedOut>
          <SignInButton mode="modal">
            <Button>Sign in</Button>
          </SignInButton>
        </SignedOut>
      </div>
    </header>
  );
}
