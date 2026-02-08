"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent } from "@/components/ui/Card";

const Icons = {
  Search: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
    >
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  Filter: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4 mr-2"
    >
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    </svg>
  ),
  Plus: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4 mr-2"
    >
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  ),
  MoreVertical: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
    >
      <circle cx="12" cy="12" r="1" />
      <circle cx="12" cy="5" r="1" />
      <circle cx="12" cy="19" r="1" />
    </svg>
  ),
  Mail: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4"
    >
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  ),
  Phone: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
};

const mockMembers = [
  {
    id: 1,
    name: "Esther Howard",
    email: "esther.h@example.com",
    role: "Member",
    status: "Active",
    joinDate: "Jan 20, 2024",
  },
  {
    id: 2,
    name: "Cameron Williamson",
    email: "cameron.w@example.com",
    role: "Deacon",
    status: "Active",
    joinDate: "Jan 18, 2024",
  },
  {
    id: 3,
    name: "Brooklyn Simmons",
    email: "brooklyn.s@example.com",
    role: "Visitor",
    status: "New",
    joinDate: "Feb 1, 2024",
  },
  {
    id: 4,
    name: "Leslie Alexander",
    email: "leslie.a@example.com",
    role: "Member",
    status: "Inactive",
    joinDate: "Dec 15, 2023",
  },
  {
    id: 5,
    name: "Jenny Wilson",
    email: "jenny.w@example.com",
    role: "Worship Team",
    status: "Active",
    joinDate: "Nov 02, 2023",
  },
];

export default function MembersPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [members, setMembers] = useState<any[]>([]); // TODO: Define Member type
  const [isLoading, setIsLoading] = useState(true);

  // Fetch members
  React.useEffect(() => {
    const fetchMembers = async () => {
      try {
        // Assuming there is an endpoint to get users by church, or just get all users
        // The list_endpoints says: GET /api/users - Get All Users (Admin)
        // We might need to filter by church if the backend doesn't do it automatically for the logged-in user's church.
        // For now, let's use /api/users.
        const response = await import("@/lib/api").then((m) =>
          m.api.get<{ success: boolean; data: any[] }>("/api/users"),
        );
        if (response.success) {
          setMembers(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch members", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchMembers();
  }, []);

  const filteredMembers = members.filter(
    (member) =>
      member.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.email?.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="space-y-8">
      <PageHeader
        title="Members"
        description="Manage your church directory and member profiles."
      >
        <Button>
          <Icons.Plus /> Add Member
        </Button>
      </PageHeader>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96 group">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)] group-focus-within:text-[var(--primary)] transition-colors">
            <Icons.Search />
          </div>
          <input
            type="text"
            placeholder="Search by name, email, or phone..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-[var(--card)] border border-[var(--border)] focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] outline-none transition-all placeholder:text-[var(--muted-foreground)]"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex gap-2 w-full md:w-auto">
          <Button variant="outline" className="flex-1 md:flex-none">
            <Icons.Filter /> Filter
          </Button>
          <Button variant="outline" className="flex-1 md:flex-none">
            Sort By
          </Button>
        </div>
      </div>

      <div className="grid gap-4">
        {isLoading ? (
          <div className="text-center py-10">Loading members...</div>
        ) : filteredMembers.length === 0 ? (
          <div className="text-center py-10 text-[var(--muted-foreground)]">
            No members found.
          </div>
        ) : (
          filteredMembers.map((member) => (
            <Card
              key={member._id || member.id}
              className="group hover:border-[var(--primary)]/30 transition-all hover:bg-[var(--accent)]/5"
            >
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--primary)] to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-purple-900/20">
                    {member.name?.charAt(0) || "?"}
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--foreground)] group-hover:text-[var(--primary)] transition-colors">
                      {member.name || "Unnamed"}
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-[var(--muted-foreground)] mt-1">
                      <span className="flex items-center gap-1">
                        <Icons.Mail /> {member.email}
                      </span>
                      <span className="hidden md:flex items-center gap-1">
                        <Icons.Phone /> {member.phoneNumber || "N/A"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 md:gap-8">
                  <div className="hidden md:block text-right">
                    <p className="text-sm font-medium text-[var(--foreground)]">
                      {member.role?.name || member.role || "Member"}
                    </p>
                    <p className="text-xs text-[var(--muted-foreground)]">
                      Joined {new Date(member.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div
                    className={`px-3 py-1 rounded-full text-xs font-medium border
                        ${
                          member.isEmailVerified
                            ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                            : "bg-[var(--muted)] text-[var(--muted-foreground)] border-[var(--border)]"
                        }
                     `}
                  >
                    {member.isEmailVerified ? "Verified" : "Unverified"}
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Icons.MoreVertical />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
