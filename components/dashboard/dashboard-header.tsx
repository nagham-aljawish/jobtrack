"use client";

import { Bell, Search, Menu } from "lucide-react";

import { useDashboardMenu } from "@/components/dashboard/dashboard-shell";

type DashboardHeaderProps = {
  userName: string;
  title: string;
  description: string;
};

export default function DashboardHeader({
  userName,
  title,
  description,
}: DashboardHeaderProps) {
  const firstName = userName.trim().split(" ")[0] || "there";
  const { openMenu } = useDashboardMenu();

  return (
    <header className="flex min-h-20 items-center justify-between gap-3 border-b border-border bg-background px-4 py-4 sm:gap-6 sm:px-6 lg:px-8">
      {/* Page Title */}
      <div className="flex min-w-0 items-center gap-3">
        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={openMenu}
          aria-label="Open navigation menu"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-muted transition-colors hover:border-primary/40 hover:text-foreground lg:hidden"
        >
          <Menu size={20} strokeWidth={1.8} />
        </button>

        <div className="min-w-0">
          <h1 className="truncate text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {title}
          </h1>

          <p className="mt-1 truncate text-xs text-muted sm:text-sm">
            {description}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        {/* Search */}
        <button
          type="button"
          aria-label="Search"
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-muted transition-colors hover:border-primary/40 hover:text-foreground sm:h-10 sm:w-10"
        >
          <Search size={18} strokeWidth={1.8} />
        </button>

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-muted transition-colors hover:border-primary/40 hover:text-foreground sm:h-10 sm:w-10"
        >
          <Bell size={18} strokeWidth={1.8} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary" />
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-2 border-l border-border pl-2 sm:gap-3 sm:pl-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/15 text-sm font-semibold text-primary-light">
            {firstName.charAt(0).toUpperCase()}
          </div>

          <div className="hidden sm:block">
            <p className="max-w-32 truncate text-sm font-medium text-foreground">
              {userName}
            </p>

            <p className="text-xs text-muted">Personal Workspace</p>
          </div>
        </div>
      </div>
    </header>
  );
}
