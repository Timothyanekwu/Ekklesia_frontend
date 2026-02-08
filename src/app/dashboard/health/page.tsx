"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardContent } from "@/components/ui/Card";

export default function HealthPage() {
  const [status, setStatus] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // There is a /api/health endpoint on the server
    const fetchHealth = async () => {
      try {
        const res = await import("@/lib/api").then((m) =>
          m.api.get<{ success: boolean; data: any }>("/api/health"),
        );
        // The Health endpoint might return raw JSON or the standard ApiResponse
        // Based on index.js, it returns `res.status(200).json({ status: 'ok', timestamp: ... })`
        // But api.get wrap expects ApiResponse? Let's assume standard fetch for this one if api wrapper fails or check response
        setStatus(res);
      } catch (err) {
        setStatus({ status: "error", message: "Failed to connect to server" });
      } finally {
        setIsLoading(false);
      }
    };
    fetchHealth();
  }, []);

  return (
    <div className="space-y-8">
      <PageHeader
        title="System Health"
        description="Monitor server status and connectivity."
      />

      <Card>
        <CardContent className="p-6">
          {isLoading ? (
            <div>Checking server status...</div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div
                  className={`w-4 h-4 rounded-full ${status?.status === "ok" ? "bg-emerald-500" : "bg-red-500"}`}
                />
                <h2 className="text-xl font-semibold">
                  Server Status:{" "}
                  {status?.status === "ok" ? "Online" : "Offline"}
                </h2>
              </div>
              <pre className="bg-[var(--accent)] p-4 rounded-lg overflow-auto text-xs">
                {JSON.stringify(status, null, 2)}
              </pre>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
