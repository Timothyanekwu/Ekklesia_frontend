"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/Card";

export default function VerifyEmailPage() {
  const router = useRouter();
  const { user, sendEmailVerification, isLoading: authLoading } = useAuth();

  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (user?.isEmailVerified) {
      // If user has a church, go to dashboard, otherwise go to create church onboarding
      if (user.church) {
        router.push("/dashboard");
      } else {
        router.push("/onboarding/create-church");
      }
    }
  }, [user, router]);

  const handleResend = async () => {
    setError("");
    setIsLoading(true);
    try {
      await sendEmailVerification();
      setIsSent(true);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  if (authLoading) {
    return (
      <Card className="text-center">
        <CardContent className="py-12">
          <div className="animate-spin w-8 h-8 border-2 border-[var(--primary)] border-t-transparent rounded-full mx-auto" />
          <p className="mt-4 text-[var(--muted-foreground)]">Loading...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 w-16 h-16 bg-[var(--primary)]/10 rounded-full flex items-center justify-center">
          <svg
            className="w-8 h-8 text-[var(--primary)]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        </div>
        <CardTitle>Verify your email</CardTitle>
        <CardDescription>
          We&apos;ve sent a verification link to{" "}
          <strong>{user?.email || "your email"}</strong>
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {error && (
          <div className="p-3 rounded-lg bg-[var(--destructive)]/10 border border-[var(--destructive)]/20 text-[var(--destructive)] text-sm text-center">
            {error}
          </div>
        )}

        {isSent && (
          <div className="p-3 rounded-lg bg-[var(--primary)]/10 border border-[var(--primary)]/20 text-[var(--primary)] text-sm text-center">
            Verification email sent! Please check your inbox.
          </div>
        )}

        <p className="text-sm text-[var(--muted-foreground)] text-center">
          Click the link in your email to verify your account. If you don&apos;t
          see it, check your spam folder.
        </p>
      </CardContent>

      <CardFooter className="flex flex-col gap-2 text-center">
        <Button
          variant="outline"
          fullWidth
          onClick={handleResend}
          isLoading={isLoading}
        >
          Resend Verification Email
        </Button>

        <Button
          variant="ghost"
          fullWidth
          onClick={() => router.push("/onboarding/create-church")}
          className="mt-2 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
        >
          I&apos;ll do this later
        </Button>
      </CardFooter>
    </Card>
  );
}
