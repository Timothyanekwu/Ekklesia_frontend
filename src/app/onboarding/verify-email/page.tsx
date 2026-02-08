"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useChurch } from "@/context/ChurchContext";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const router = useRouter();
  const { verifyChurchEmail, resendChurchEmailVerification } = useChurch();

  const [status, setStatus] = useState<
    "verifying" | "success" | "error" | "waiting"
  >("waiting");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (token) {
      verifyToken(token);
    } else {
      setStatus("waiting");
    }
  }, [token]);

  const verifyToken = async (tokenToVerify: string) => {
    setStatus("verifying");
    try {
      await verifyChurchEmail(tokenToVerify);
      setStatus("success");
      setTimeout(() => {
        router.push("/onboarding/verify-phone"); // Next step in flow?
      }, 2000);
    } catch (err: any) {
      setStatus("error");
      setMessage(err.message || "Verification failed.");
    }
  };

  const handleResend = async () => {
    try {
      await resendChurchEmailVerification();
      setMessage("Verification email sent! Please check your inbox.");
    } catch (err: any) {
      setMessage(err.message || "Failed to send email.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-900">
      <Card className="max-w-md w-full p-8 shadow-xl text-center">
        <PageHeader
          title="Email Verification"
          className="mb-6 justify-center"
        />

        {status === "verifying" && (
          <div className="text-gray-600 dark:text-gray-300">
            Verifying your email...
          </div>
        )}

        {status === "success" && (
          <div className="text-green-600 font-medium space-y-4">
            <p>Email verified successfully!</p>
            <p className="text-sm text-gray-500">Redirecting...</p>
          </div>
        )}

        {status === "error" && (
          <div className="space-y-4">
            <p className="text-red-600">{message}</p>
            <Button onClick={handleResend} variant="outline">
              Resend Verification Email
            </Button>
          </div>
        )}

        {status === "waiting" && (
          <div className="space-y-6">
            <p className="text-gray-600 dark:text-gray-300">
              Please check your email for the verification link.
            </p>
            <Button onClick={handleResend} variant="outline">
              Resend Verification Email
            </Button>
            <div className="text-sm text-gray-400 mt-4">
              Already clicked the link?{" "}
              <span
                className="cursor-pointer underline"
                onClick={() => window.location.reload()}
              >
                Refresh page
              </span>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <VerifyEmailContent />
    </Suspense>
  );
}
