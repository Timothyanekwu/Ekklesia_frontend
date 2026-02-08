'use client';

import { PageHeader } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

const Icons = {
  Plus: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 mr-2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  MapPin: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 mr-1"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  Clock: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 mr-1"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  Calendar: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 mr-2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
};

export default function EventsPage() {
  const currentMonth = "February 2024";
  const days = Array.from({ length: 29 }, (_, i) => i + 1); // Feb 2024 has 29 days
  const events = [
    { day: 4, title: "Sunday Service", type: "service", time: "9:00 AM" },
    { day: 6, title: "Youth Bible Study", type: "youth", time: "6:30 PM" },
    { day: 11, title: "Sunday Service", type: "service", time: "9:00 AM" },
    { day: 14, title: "Valentine's Dinner", type: "social", time: "7:00 PM" },
    { day: 18, title: "Guest Speaker", type: "service", time: "10:00 AM" },
  ];

  return (
    <div className="space-y-8">
       <PageHeader title="Events" description="Schedule services, meetings, and community gatherings.">
          <Button>
             <Icons.Plus /> Create Event
          </Button>
       </PageHeader>

       <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Calendar View */}
          <div className="lg:col-span-2 space-y-6">
             <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">{currentMonth}</h2>
                <div className="flex gap-2">
                   <Button variant="outline" size="sm">Prev</Button>
                   <Button variant="outline" size="sm">Next</Button>
                </div>
             </div>

             <div className="bg-[var(--card)] rounded-xl border border-[var(--border)] p-4">
                <div className="grid grid-cols-7 mb-4 text-center text-sm font-medium text-[var(--muted-foreground)]">
                   {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => <div key={d}>{d}</div>)}
                </div>
                <div className="grid grid-cols-7 gap-2">
                   {/* Padding days for Feb 2024 starts on Thu (approx for mock) - actually Feb 1 2024 was Thursday */}
                   {[...Array(4)].map((_, i) => <div key={`pad-${i}`} className="h-24 md:h-32 rounded-lg bg-[var(--accent)]/30 opacity-30" />)}
                   
                   {days.map((day) => {
                      const dayEvents = events.filter(e => e.day === day);
                      return (
                         <div key={day} className={`
                            group h-24 md:h-32 rounded-lg border border-[var(--border)] p-2 relative hover:bg-[var(--accent)] transition-colors cursor-pointer
                            ${day === 2 ? 'ring-1 ring-[var(--primary)]' : ''} /* Mock current day */
                         `}>
                            <span className="text-sm font-medium text-[var(--muted-foreground)] group-hover:text-[var(--foreground)]">{day}</span>
                            
                            <div className="mt-1 space-y-1">
                               {dayEvents.map((evt, idx) => (
                                  <div key={idx} className={`
                                     text-[10px] px-1.5 py-0.5 rounded truncate font-medium
                                     ${evt.type === 'service' ? 'bg-blue-500/20 text-blue-400' : 
                                       evt.type === 'youth' ? 'bg-purple-500/20 text-purple-400' :
                                       'bg-rose-500/20 text-rose-400'}
                                  `}>
                                     {evt.title}
                                  </div>
                               ))}
                            </div>
                         </div>
                      );
                   })}
                </div>
             </div>
          </div>

          {/* Sidebar: Upcoming & Featured */}
          <div className="space-y-6">
             <Card className="bg-gradient-to-br from-[var(--card)] to-[var(--accent)]/50">
                <CardHeader>
                   <CardTitle className="text-lg">Upcoming Next</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                   <div className="relative pl-4 border-l-2 border-[var(--primary)]">
                      <div className="text-xs font-bold text-[var(--primary)] uppercase tracking-wider mb-1">Tomorrow, 9:00 AM</div>
                      <h3 className="text-xl font-bold">Sunday Worship</h3>
                      <div className="flex items-center gap-4 text-sm text-[var(--muted-foreground)] mt-2">
                         <span className="flex items-center"><Icons.MapPin /> Main Sanctuary</span>
                         <span className="flex items-center"><Icons.Clock /> 2h</span>
                      </div>
                      <Button className="w-full mt-4 bg-[var(--primary)]/10 hover:bg-[var(--primary)]/20 text-[var(--primary)] border-none">
                         View Details
                      </Button>
                   </div>
                </CardContent>
             </Card>

             <Card>
                <CardHeader>
                   <CardTitle className="text-lg">Categories</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-2">
                   {['Worship Service', 'Youth Ministry', 'Outreach', 'Committee Meeting', 'Social'].map((cat) => (
                      <div key={cat} className="flex items-center justify-between p-2 rounded-lg hover:bg-[var(--accent)] cursor-pointer transition-colors">
                         <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-[var(--primary)]" />
                            <span className="text-sm font-medium">{cat}</span>
                         </div>
                         <span className="text-xs text-[var(--muted-foreground)]">12 events</span>
                      </div>
                   ))}
                </CardContent>
             </Card>
          </div>
       </div>
    </div>
  );
}
