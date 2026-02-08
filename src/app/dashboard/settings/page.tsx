"use client";

import { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuth } from "@/context/AuthContext";

const Icons = {
  User: () => (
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
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
  Lock: () => (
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
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  ),
  Bell: () => (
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
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  ),
  Globe: () => (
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
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
};

function SecuritySettings() {
  const { changePassword, deleteAccount, user } = useAuth();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePasswordChange = async () => {
    setLoading(true);
    try {
      await changePassword({ currentPassword, newPassword });
      alert("Password updated!");
      setCurrentPassword("");
      setNewPassword("");
    } catch (e) {
      alert("Failed to update password");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!user?._id || !confirm("Are you sure? This is irreversible.")) return;
    try {
      await deleteAccount(user._id);
    } catch (e) {
      alert("Failed to delete account");
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Security Preferences</CardTitle>
        <CardDescription>
          Manage your password and authentication sessions.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <h3 className="font-medium text-sm text-[var(--muted-foreground)] uppercase">
            Change Password
          </h3>
          <div className="space-y-2">
            <label className="text-sm font-medium">Current Password</label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]"
            />
          </div>
          <Button onClick={handlePasswordChange} disabled={loading}>
            {loading ? "Updating..." : "Update Password"}
          </Button>
        </div>

        <div className="pt-6 border-t border-[var(--border)]">
          <h3 className="font-medium mb-4 text-rose-500">Danger Zone</h3>
          <div className="flex items-center justify-between p-4 rounded-lg border border-rose-900/30 bg-rose-500/5">
            <div>
              <p className="font-medium text-rose-200">Delete Account</p>
              <p className="text-xs text-rose-200/60">
                Permanently delete your account and all data.
              </p>
            </div>
            <Button
              variant="outline"
              onClick={handleDelete}
              className="border-rose-500/50 text-rose-500 hover:bg-rose-500/10"
            >
              Delete
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("general");

  const tabs = [
    { id: "general", label: "General", icon: <Icons.User /> },
    { id: "security", label: "Security", icon: <Icons.Lock /> },
    { id: "notifications", label: "Notifications", icon: <Icons.Bell /> },
    { id: "integrations", label: "Integrations", icon: <Icons.Globe /> },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Settings"
        description="Manage your account preferences and application settings."
      />

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Tabs */}
        <div className="w-full md:w-64 flex-shrink-0 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                      w-full flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-all
                      ${
                        activeTab === tab.id
                          ? "bg-[var(--primary)] text-white shadow-lg shadow-emerald-900/20"
                          : "text-[var(--muted-foreground)] hover:bg-[var(--accent)] hover:text-[var(--foreground)]"
                      }
                   `}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 space-y-6">
          {activeTab === "general" && (
            <Card>
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
                <CardDescription>
                  Update your photo and personal details.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-full bg-[var(--accent)] border-2 border-[var(--primary)] flex items-center justify-center text-3xl font-bold">
                    T
                  </div>
                  <div>
                    <Button variant="outline" size="sm" className="mr-2">
                      Change Photo
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-rose-500 hover:text-rose-600 hover:bg-rose-500/10"
                    >
                      Remove
                    </Button>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Full Name</label>
                    <input
                      className="w-full px-3 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]"
                      defaultValue="Timothy Ankwu"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email</label>
                    <input
                      className="w-full px-3 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]"
                      defaultValue="timothy@example.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Phone</label>
                    <input
                      className="w-full px-3 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)]"
                      defaultValue="+234 81 000 0000"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Role</label>
                    <input
                      className="w-full px-3 py-2 rounded-lg bg-[var(--accent)] border border-[var(--border)] text-[var(--muted-foreground)]"
                      disabled
                      defaultValue="Super Admin"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <Button>Save Changes</Button>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "security" && <SecuritySettings />}
        </div>
      </div>
    </div>
  );
}
