"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Sidebar } from "@/components/Sidebar";
import { useAuth } from "@/context/AuthContext";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Wait for auth to load
    if (isLoading) return;

    if (!user) {
      router.push("/login"); // Or let middleware handle it
      return;
    }

    // Force redirection to create church if not present
    if (!user.church) {
      router.push("/onboarding/create-church");
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-[var(--primary)] border-t-transparent rounded-full" />
      </div>
    );
  }

  // If we are here and not loading, we assume user is valid.
  // Although the useEffect might fire a redirect, we render null or a loader to prevent flash of content
  if (!user || (!user.church && !isLoading)) return null;

  return (
    <div className="flex h-full min-h-screen bg-[var(--background)]">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-16 flex items-center justify-end px-6 border-b border-[var(--border)] bg-[var(--card)]">
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-semibold text-[var(--foreground)] leading-none">
                {user?.username}
              </p>
              <p className="text-xs text-[var(--muted-foreground)] capitalize mt-1">
                {typeof user?.role === "string" ? user.role : user?.role?.name}
              </p>
            </div>
            <div className="w-10 h-10 rounded-full bg-[var(--primary)]/10 flex items-center justify-center text-[var(--primary)] font-bold">
              {user?.username ? user.username.charAt(0).toUpperCase() : "U"}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
