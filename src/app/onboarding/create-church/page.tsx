"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useChurch, CreateChurchData } from "@/context/ChurchContext";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";

const STEPS = ["Church Details", "Contact Info", "Address", "Settings"];

import { useAuth } from "@/context/AuthContext";
// ... imports

export default function CreateChurchPage() {
  const router = useRouter();
  const {
    user,
    isAuthenticated,
    isLoading: authLoading,
    refreshUser,
  } = useAuth();
  const { createChurch, validateChurchName, isLoading, error } = useChurch();

  const [activeStep, setActiveStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const [formData, setFormData] = useState<CreateChurchData>({
    name: "",
    website: "",
    foundedYear: new Date().getFullYear(),
    contact: { email: "", phone: "" },
    address: { street: "", city: "", state: "", country: "", postalCode: "" },
    settings: { currency: "USD", timezone: "UTC", language: "en" },
  });

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [authLoading, isAuthenticated, router]);

  if (authLoading) return <div className="p-8 text-center">Loading...</div>;

  const handleInputChange = (field: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNestedChange = (
    section: "contact" | "address" | "settings",
    field: string,
    value: string | number,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [section]: { ...prev[section], [field]: value },
    }));
  };

  const handleNext = async () => {
    setServerError(null);
    if (activeStep === 0) {
      if (!formData.name) {
        setServerError("Church name is required.");
        return;
      }
      setIsSubmitting(true);
      try {
        const isAvailable = await validateChurchName(formData.name);
        if (!isAvailable) {
          setServerError("Church name is already taken.");
          setIsSubmitting(false);
          return;
        }
      } catch (err: any) {
        setServerError(err.message || "Failed to validate church name.");
        setIsSubmitting(false);
        return;
      }
      setIsSubmitting(false);
    }

    if (activeStep < STEPS.length - 1) {
      setActiveStep((prev) => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (activeStep > 0) {
      setActiveStep((prev) => prev - 1);
    }
  };

  const handleSubmit = async () => {
    setServerError(null);
    setIsSubmitting(true);
    try {
      await createChurch(formData);
      // Refresh user profile to get the updated church reference
      // This prevents dashboard from redirecting back to onboarding
      await refreshUser();
      router.push("/dashboard");
    } catch (err: any) {
      setServerError(err.message || "Failed to create church.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-900">
      <Card className="w-full max-w-2xl p-8 shadow-xl">
        <PageHeader
          title="Create Your Church"
          description={`Step ${activeStep + 1} of ${STEPS.length}: ${
            STEPS[activeStep]
          }`}
          className="mb-8 text-center"
        />

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2.5 mb-8 dark:bg-gray-700">
          <div
            className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
            style={{ width: `${((activeStep + 1) / STEPS.length) * 100}%` }}
          ></div>
        </div>

        {serverError && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {serverError}
          </div>
        )}
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        <div className="space-y-6">
          {activeStep === 0 && (
            <>
              <Input
                label="Church Name"
                placeholder="e.g. Grace Chapel"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                required
              />
              <Input
                label="Website (Optional)"
                placeholder="https://..."
                value={formData.website || ""}
                onChange={(e) => handleInputChange("website", e.target.value)}
              />
              <Input
                label="Founded Year"
                type="number"
                placeholder="YYYY"
                value={formData.foundedYear?.toString() || ""}
                onChange={(e) =>
                  handleInputChange("foundedYear", parseInt(e.target.value))
                }
              />
            </>
          )}

          {activeStep === 1 && (
            <>
              <Input
                label="Contact Email"
                type="email"
                placeholder="contact@church.com"
                value={formData.contact.email || ""}
                onChange={(e) =>
                  handleNestedChange("contact", "email", e.target.value)
                }
                required
              />
              <Input
                label="Contact Phone"
                type="tel"
                placeholder="+1 234 567 890"
                value={formData.contact.phone || ""}
                onChange={(e) =>
                  handleNestedChange("contact", "phone", e.target.value)
                }
                required
              />
            </>
          )}

          {activeStep === 2 && (
            <>
              <Input
                label="Street Address"
                placeholder="e.g. 123 Main St"
                value={formData.address.street || ""}
                onChange={(e) =>
                  handleNestedChange("address", "street", e.target.value)
                }
              />
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="City"
                  placeholder="City"
                  value={formData.address.city || ""}
                  onChange={(e) =>
                    handleNestedChange("address", "city", e.target.value)
                  }
                />
                <Input
                  label="State/Province"
                  placeholder="State"
                  value={formData.address.state}
                  onChange={(e) =>
                    handleNestedChange("address", "state", e.target.value)
                  }
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Country"
                  placeholder="Country"
                  value={formData.address.country}
                  onChange={(e) =>
                    handleNestedChange("address", "country", e.target.value)
                  }
                  required
                />
                <Input
                  label="Postal Code"
                  placeholder="Zip Code"
                  value={formData.address.postalCode || ""}
                  onChange={(e) =>
                    handleNestedChange("address", "postalCode", e.target.value)
                  }
                />
              </div>
            </>
          )}

          {activeStep === 3 && (
            <>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Currency
                </label>
                <select
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                  value={formData.settings?.currency}
                  onChange={(e) =>
                    handleNestedChange("settings", "currency", e.target.value)
                  }
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                  <option value="NGN">NGN (₦)</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Timezone
                </label>
                <select
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                  value={formData.settings?.timezone}
                  onChange={(e) =>
                    handleNestedChange("settings", "timezone", e.target.value)
                  }
                >
                  <option value="UTC">UTC</option>
                  <option value="America/New_York">New York</option>
                  <option value="Europe/London">London</option>
                  <option value="Africa/Lagos">Lagos</option>
                  {/* Add more as needed */}
                </select>
              </div>
            </>
          )}
        </div>

        <div className="mt-8 flex justify-between">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={activeStep === 0 || isSubmitting}
            className={activeStep === 0 ? "invisible" : ""}
          >
            Back
          </Button>
          <Button onClick={handleNext} disabled={isSubmitting || isLoading}>
            {isSubmitting || isLoading
              ? "Processing..."
              : activeStep === STEPS.length - 1
                ? "Create Church"
                : "Next"}
          </Button>
        </div>
      </Card>
    </div>
  );
}
