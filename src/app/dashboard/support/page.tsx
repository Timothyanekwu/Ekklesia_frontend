'use client';

import { PageHeader } from '@/components/ui/PageHeader';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

const Icons = {
   Search: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
   MessageCircle: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-blue-500"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>,
   Book: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-purple-500"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>,
   LifeBuoy: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-rose-500"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="4.93" y1="4.93" x2="9.17" y2="9.17"/><line x1="14.83" y1="14.83" x2="19.07" y2="19.07"/><line x1="14.83" y1="9.17" x2="19.07" y2="4.93"/><line x1="14.83" y1="9.17" x2="18.36" y2="5.64"/><line x1="4.93" y1="19.07" x2="9.17" y2="14.83"/></svg>
};

export default function SupportPage() {
  return (
    <div className="space-y-8">
       <PageHeader title="Support Center" description="Get help, read documentation, or contact us.">
          <Button variant="outline">View My Tickets</Button>
       </PageHeader>

      {/* Hero Search */}
      <div className="relative py-12 px-6 rounded-2xl bg-gradient-to-r from-[var(--primary)]/20 via-purple-900/20 to-[var(--background)] border border-[var(--primary)]/20 text-center overflow-hidden">
         {/* Background pattern */}
         <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, var(--muted-foreground) 1px, transparent 0)', backgroundSize: '24px 24px' }} />
         
         <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-2xl font-bold">How can we help you today?</h2>
            <div className="relative">
               <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]">
                  <Icons.Search />
               </div>
               <input 
                  type="text" 
                  placeholder="Search for answers..." 
                  className="w-full h-12 pl-12 pr-4 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:border-[var(--primary)] shadow-lg outline-none transition-all placeholder:text-[var(--muted-foreground)]"
               />
            </div>
         </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
         <Card className="hover:border-[var(--primary)] transition-all cursor-pointer">
            <CardHeader>
               <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center mb-2">
                  <Icons.Book />
               </div>
               <CardTitle>Documentation</CardTitle>
               <CardDescription>Guides and tutorials on how to use ChurchOS.</CardDescription>
            </CardHeader>
            <CardContent>
               <ul className="space-y-2 text-sm text-[var(--muted-foreground)]">
                  <li className="hover:text-[var(--primary)]">Getting Started Guide</li>
                  <li className="hover:text-[var(--primary)]">Managing Members</li>
                  <li className="hover:text-[var(--primary)]">Setting up Events</li>
               </ul>
            </CardContent>
         </Card>

         <Card className="hover:border-[var(--primary)] transition-all cursor-pointer">
            <CardHeader>
               <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center mb-2">
                  <Icons.MessageCircle />
               </div>
               <CardTitle>Community Forum</CardTitle>
               <CardDescription>Connect with other administrators.</CardDescription>
            </CardHeader>
            <CardContent>
               <ul className="space-y-2 text-sm text-[var(--muted-foreground)]">
                  <li className="hover:text-[var(--primary)]">Recent Discussions</li>
                  <li className="hover:text-[var(--primary)]">Feature Requests</li>
                  <li className="hover:text-[var(--primary)]">Tips & Tricks</li>
               </ul>
            </CardContent>
         </Card>

         <Card className="hover:border-[var(--primary)] transition-all cursor-pointer">
             <CardHeader>
               <div className="w-10 h-10 rounded-lg bg-rose-500/10 flex items-center justify-center mb-2">
                  <Icons.LifeBuoy />
               </div>
               <CardTitle>Contact Support</CardTitle>
               <CardDescription>Need direct assistance? Open a ticket.</CardDescription>
            </CardHeader>
            <CardContent>
               <Button className="w-full">Open Ticket</Button>
               <p className="text-xs text-center text-[var(--muted-foreground)] mt-2">Avg. response time: 2 hrs</p>
            </CardContent>
         </Card>
      </div>

      <div className="mt-8">
         <h3 className="text-lg font-semibold mb-4">Frequently Asked Questions</h3>
         <div className="grid md:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
               <div key={i} className="p-4 rounded-xl border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--accent)] transition-colors cursor-pointer">
                  <h4 className="font-medium text-[var(--foreground)] mb-1">How can I import members from CSV?</h4>
                  <p className="text-sm text-[var(--muted-foreground)]">You can navigate to settings and select 'Import Data'...</p>
               </div>
            ))}
         </div>
      </div>
    </div>
  );
}
