"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useChurch } from "@/context/ChurchContext";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";

import { useAuth } from "@/context/AuthContext";

export default function VerifyPhonePage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const { verifyChurchPhone, resendChurchPhoneOTP } = useChurch();

  const [otp, setOtp] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [authLoading, isAuthenticated, router]);

  if (authLoading) return <div className="p-8 text-center">Loading...</div>;

  const handleVerify = async () => {
    if (!otp) return;
    setStatus("submitting");
    setMessage("");
    try {
      await verifyChurchPhone(otp);
      setStatus("success");
      setMessage("Phone verified successfully!");
      setTimeout(() => {
        router.push("/dashboard"); // Final destination
      }, 2000);
    } catch (err: any) {
      setStatus("error");
      setMessage(err.message || "Verification failed. Invalid OTP.");
    }
  };

  const handleResend = async () => {
    try {
      await resendChurchPhoneOTP();
      setMessage("OTP resent to your phone.");
    } catch (err: any) {
      setMessage(err.message || "Failed to resend OTP.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-900">
      <Card className="max-w-md w-full p-8 shadow-xl text-center">
        <PageHeader
          title="Phone Verification"
          className="mb-6 justify-center"
        />

        <div className="space-y-6">
          <p className="text-gray-600 dark:text-gray-300">
            Enter the OTP sent to your registered phone number.
          </p>

          <Input
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="PRO-123456" // Assuming format
            className="text-center text-lg tracking-widest"
          />

          {message && (
            <p
              className={`text-sm ${status === "success" ? "text-green-600" : status === "error" ? "text-red-600" : "text-blue-600"}`}
            >
              {message}
            </p>
          )}

          <Button
            onClick={handleVerify}
            disabled={status === "submitting" || !otp}
            className="w-full"
          >
            {status === "submitting" ? "Verifying..." : "Verify OTP"}
          </Button>

          <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
            <Button onClick={handleResend} variant="ghost" size="sm">
              Resend Code
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
