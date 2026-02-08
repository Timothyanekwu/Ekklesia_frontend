'use client';

import { PageHeader } from '@/components/ui/PageHeader';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

// --- Icons ---
const Icons = {
  Download: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 mr-2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
  ),
  TrendingUp: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-emerald-500"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
  ),
  TrendingDown: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-rose-500"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>
  ),
  Users: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[var(--primary)]"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
  ),
  DollarSign: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-amber-500"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
  ),
  Activity: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-blue-500"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
  )
};

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <PageHeader title="Analytics" description="Overview of church growth and engagement metrics.">
        <Button variant="outline" className="gap-2">
           <span className="opacity-70 text-xs">Last 30 Days</span>
        </Button>
        <Button>
          <Icons.Download /> Export Report
        </Button>
      </PageHeader>

      {/* KPI Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        {[
          { title: 'Total Attendance', value: '3,240', change: '+12.5%', trend: 'up', icon: <Icons.Users /> },
          { title: 'Tithes & Offerings', value: '$48,200', change: '+8.2%', trend: 'up', icon: <Icons.DollarSign /> },
          { title: 'New Visitors', value: '145', change: '-2.4%', trend: 'down', icon: <Icons.Activity /> },
        ].map((stat, i) => (
          <Card key={i} className="relative overflow-hidden group hover:border-[var(--primary)]/50 transition-colors">
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-[var(--muted-foreground)]">
                {stat.title}
              </CardTitle>
              <div className="p-2 bg-[var(--accent)] rounded-lg">
                {stat.icon}
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center gap-2 mt-1">
                {stat.trend === 'up' ? <Icons.TrendingUp /> : <Icons.TrendingDown />}
                <span className={`text-xs ${stat.trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {stat.change} from last month
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Growth Chart Mockup */}
        <Card className="h-full">
          <CardHeader>
            <CardTitle>Attendance Growth</CardTitle>
            <CardDescription>Sunday service attendance over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px] w-full flex items-end justify-between gap-2 pt-4">
              {[40, 65, 50, 80, 55, 90, 70, 85, 95, 75, 85, 100].map((h, i) => (
                <div key={i} className="group relative flex-1 bg-[var(--accent)] hover:bg-[var(--primary)] rounded-t-sm transition-all duration-300" style={{ height: `${h}%` }}>
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[var(--card)] border border-[var(--border)] px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                    {h * 10} Attendees
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-4 text-xs text-[var(--muted-foreground)]">
              <span>Jan</span>
              <span>Jun</span>
              <span>Dec</span>
            </div>
          </CardContent>
        </Card>

        {/* Demographics Circular Chart Mockup */}
        <Card className="h-full">
          <CardHeader>
            <CardTitle>Demographics</CardTitle>
            <CardDescription>Age distribution of active members</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center p-6">
             {/* CSS-only Donut Chart */}
             <div className="relative w-48 h-48 rounded-full border-[12px] border-[var(--accent)] flex items-center justify-center">
                 {/* This is a visual approximation using conic-gradient */}
                 <div className="absolute inset-0 rounded-full border-[12px] border-transparent border-t-[var(--primary)] border-r-[var(--primary)] rotate-45" style={{ filter: 'drop-shadow(0 0 8px rgba(16, 185, 129, 0.2))' }}></div>
                 <div className="absolute inset-0 rounded-full border-[12px] border-transparent border-l-purple-500 rotate-[120deg]" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 50%, 0 50%)' }}></div>
                 
                 <div className="text-center">
                    <div className="text-3xl font-bold">2.8k</div>
                    <div className="text-xs text-[var(--muted-foreground)]">Total Members</div>
                 </div>
             </div>
             <div className="ml-8 space-y-3">
                <div className="flex items-center gap-2">
                   <div className="w-3 h-3 rounded-full bg-[var(--primary)]" />
                   <span className="text-sm">18-35 (Youth)</span>
                </div>
                <div className="flex items-center gap-2">
                   <div className="w-3 h-3 rounded-full bg-purple-500" />
                   <span className="text-sm">36-50 (Adults)</span>
                </div>
                <div className="flex items-center gap-2">
                   <div className="w-3 h-3 rounded-full bg-[var(--accent)]" />
                   <span className="text-sm">50+ (Seniors)</span>
                </div>
             </div>
          </CardContent>
        </Card>
      </div>

       {/* Insight Cards */}
       <div className="grid gap-6 md:grid-cols-3">
          <Card className="md:col-span-2 bg-gradient-to-r from-blue-900/20 to-[var(--card)] border-blue-900/30">
             <CardHeader>
                <CardTitle className="flex items-center gap-2">
                   <Icons.Activity />
                   <span>AI Insight</span>
                </CardTitle>
             </CardHeader>
             <CardContent>
                <p className="text-sm text-blue-200/80">
                   Attendance has been consistently higher on weeks with youth-led services. Consider increasing the frequency of youth involvement to maintain this momentum.
                </p>
             </CardContent>
          </Card>

           <Card className="bg-gradient-to-r from-amber-900/20 to-[var(--card)] border-amber-900/30">
             <CardHeader>
                <CardTitle className="flex items-center gap-2">
                   <Icons.DollarSign />
                   <span>Giving Goal</span>
                </CardTitle>
             </CardHeader>
             <CardContent>
                <div className="mt-2">
                   <div className="flex justify-between text-sm mb-1">
                      <span>Progress</span>
                      <span>82%</span>
                   </div>
                   <div className="h-2 w-full bg-[var(--accent)] rounded-full overflow-hidden">
                      <div className="h-full bg-amber-500 w-[82%] rounded-full shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
                   </div>
                   <p className="text-xs text-[var(--muted-foreground)] mt-2">Target: $60k/mo</p>
                </div>
             </CardContent>
          </Card>
       </div>
    </div>
  );
}
