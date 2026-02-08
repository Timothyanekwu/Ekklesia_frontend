'use client';

import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

// --- Types ---
interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon: React.ReactNode;
}

interface RecentRegistration {
  id: string;
  name: string;
  email: string;
  date: string;
  status: 'active' | 'pending';
}

interface UpcomingEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  attendees: number;
}

// --- Icons (Inline SVGs) ---
const Icons = {
  Users: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[var(--primary)]"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
  ),
  Building: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-blue-500"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M8 10h.01"/><path d="M16 10h.01"/><path d="M8 14h.01"/><path d="M16 14h.01"/></svg>
  ),
  Calendar: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-purple-500"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
  ),
  GraduationCap: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-green-500"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
  ),
  ArrowUpRight: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
  ),
  Plus: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 mr-2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
  ),
  MoreHorizontal: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[var(--muted-foreground)]"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
  )
};

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading || !mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--background)]">
        <div className="animate-spin w-8 h-8 border-2 border-[var(--primary)] border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!isAuthenticated) return null;

  // --- Mock Data ---
  const stats = [
    { title: 'Total Members', value: '2,845', change: '+12% from last month', trend: 'up', icon: <Icons.Users /> },
    { title: 'Active Branches', value: '14', change: '2 new this month', trend: 'up', icon: <Icons.Building /> },
    { title: 'Upcoming Events', value: '8', change: 'Next: Sunday Service', trend: 'neutral', icon: <Icons.Calendar /> },
  ];

  const recentRegistrations: RecentRegistration[] = [
    { id: '1', name: 'Sarah Johnson', email: 'sarah.j@example.com', date: '2 mins ago', status: 'active' },
    { id: '2', name: 'Michael Chen', email: 'm.chen@example.com', date: '1 hour ago', status: 'pending' },
    { id: '3', name: 'Jessica Davis', email: 'jess.davis@example.com', date: '3 hours ago', status: 'active' },
    { id: '4', name: 'David Wilson', email: 'david.w@example.com', date: '5 hours ago', status: 'active' },
  ];

  const upcomingEvents: UpcomingEvent[] = [
    { id: '1', title: 'Sunday Worship Service', date: 'Feb 4, 2024', time: '09:00 AM', location: 'Main Sanctuary', attendees: 450 },
    { id: '2', title: 'Youth Bible Study', date: 'Feb 6, 2024', time: '06:30 PM', location: 'Youth Hall', attendees: 85 },
    { id: '3', title: 'Leadership Summit', date: 'Feb 10, 2024', time: '10:00 AM', location: 'Conference Room A', attendees: 24 },
  ];

  return (
    <div className="space-y-8">
       {/* Page Title (Optional now since layout has context, but good for page name) */}
       <div>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)]">Overview</h1>
       </div>

      {/* Quick Actions Bar */}
      <div className="flex flex-wrap gap-2 md:gap-4 overflow-x-auto pb-2 md:pb-0">
         <Button className="shrink-0">
            <Icons.Plus /> New Member
         </Button>
         <Button variant="outline" className="shrink-0">
             Create Event
         </Button>
         <Button variant="outline" className="shrink-0">
             Add Branch
         </Button>
         <Button variant="outline" className="shrink-0">
             Send Announcement
         </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-3">
        {stats.map((stat, index) => (
          <Card key={index} className="relative overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium text-[var(--muted-foreground)]">
                {stat.title}
              </CardTitle>
              <div className="p-2 bg-[var(--accent)]/10 rounded-full">
                 {stat.icon}
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-[var(--foreground)]">{stat.value}</div>
              <p className="text-xs text-[var(--muted-foreground)] mt-1">
                {stat.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 md:grid-cols-7">
        
        {/* Recent Registrations - Takes up 4 columns */}
        <Card className="md:col-span-4 h-full">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
                 <CardTitle>Recent Registrations</CardTitle>
                 <CardDescription>New members joined this week</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <Icons.MoreHorizontal />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {recentRegistrations.map((reg) => (
                <div key={reg.id} className="flex items-center justify-between group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[var(--primary)]/10 flex items-center justify-center text-[var(--primary)] font-semibold">
                      {reg.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[var(--foreground)] leading-none">{reg.name}</p>
                      <p className="text-sm text-[var(--muted-foreground)] mt-1">{reg.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                     <div className={`px-2.5 py-0.5 rounded-full text-xs font-medium inline-block mb-1
                        ${reg.status === 'active' 
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                            : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                        }`}>
                        {reg.status}
                     </div>
                     <p className="text-xs text-[var(--muted-foreground)]">{reg.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Events - Takes up 3 columns */}
        <Card className="md:col-span-3 h-full">
          <CardHeader>
            <CardTitle>Upcoming Events</CardTitle>
            <CardDescription>What&apos;s happening this week</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
               {upcomingEvents.map((event, i) => (
                   <div key={event.id} className="relative pl-6 pb-6 last:pb-0 border-l border-[var(--border)] last:border-l-0">
                       <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-[var(--primary)] ring-4 ring-[var(--background)]" />
                       <div className="flex flex-col gap-1">
                           <p className="text-sm text-[var(--muted-foreground)] font-medium">{event.date} • {event.time}</p>
                           <h4 className="text-base font-semibold text-[var(--foreground)]">{event.title}</h4>
                           <p className="text-sm text-[var(--muted-foreground)]">{event.location}</p>
                           <div className="flex items-center gap-2 mt-2">
                               <div className="flex -space-x-2 overflow-hidden">
                                   {[...Array(3)].map((_, j) => (
                                       <div key={j} className="inline-block h-6 w-6 rounded-full ring-2 ring-[var(--background)] bg-[var(--muted)] flex items-center justify-center text-[8px]">
                                           U{j+1}
                                       </div>
                                   ))}
                               </div>
                               <span className="text-xs text-[var(--muted-foreground)]">+{event.attendees} attending</span>
                           </div>
                       </div>
                   </div>
               ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
