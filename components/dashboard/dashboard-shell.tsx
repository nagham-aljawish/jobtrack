"use client";

import { createContext, useCallback, useContext, useState } from "react";

import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";

type DashboardMenuContextType = {
  openMenu: () => void;
};

const DashboardMenuContext = createContext<DashboardMenuContextType | null>(
  null,
);

export function useDashboardMenu() {
  const context = useContext(DashboardMenuContext);

  if (!context) {
    throw new Error("useDashboardMenu must be used inside DashboardShell");
  }

  return context;
}

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const openMenu = useCallback(() => {
    setMobileOpen(true);
  }, []);

  const closeMenu = useCallback(() => {
    setMobileOpen(false);
  }, []);

  return (
    <DashboardMenuContext.Provider value={{ openMenu }}>
      <div className="flex min-h-screen bg-background">
        <DashboardSidebar mobileOpen={mobileOpen} onClose={closeMenu} />

        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </DashboardMenuContext.Provider>
  );
}
