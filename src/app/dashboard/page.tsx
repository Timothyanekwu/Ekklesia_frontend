'use client';

import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading, logout } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-[var(--primary)] border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[var(--foreground)]">Dashboard</h1>
            <p className="text-[var(--muted-foreground)]">
              Welcome back, {user?.username}!
            </p>
          </div>
          <Button variant="outline" onClick={logout}>
            Sign Out
          </Button>
        </div>

        <div className="grid gap-6">
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-4">Account Details</h2>
            <dl className="space-y-3">
              <div className="flex justify-between">
                <dt className="text-[var(--muted-foreground)]">Username</dt>
                <dd>{user?.username}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[var(--muted-foreground)]">Email</dt>
                <dd className="flex items-center gap-2">
                  {user?.email}
                  {user?.isEmailVerified ? (
                    <span className="text-xs bg-[var(--primary)]/10 text-[var(--primary)] px-2 py-0.5 rounded-full">
                      Verified
                    </span>
                  ) : (
                    <span className="text-xs bg-[var(--destructive)]/10 text-[var(--destructive)] px-2 py-0.5 rounded-full">
                      Not Verified
                    </span>
                  )}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[var(--muted-foreground)]">Phone</dt>
                <dd>{user?.phoneNumber}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[var(--muted-foreground)]">Role</dt>
                <dd className="capitalize">{user?.role}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
