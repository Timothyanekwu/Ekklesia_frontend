"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useChurch } from "@/context/ChurchContext";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";

export default function CreateHQPage() {
  const router = useRouter();
  const { createHQ, isLoading } = useChurch();
  const [formData, setFormData] = useState({
    name: "Headquarters",
    address: "",
    contact: "",
  });
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createHQ(formData);
      router.push("/dashboard/branch");
    } catch (err: any) {
      setError(err.message || "Failed to create HQ");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <PageHeader
        title="Set up Headquarters"
        description="Define your main church location"
      />
      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="text-red-600 bg-red-50 p-3 rounded">{error}</div>
          )}

          <Input
            label="Branch Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />

          <Input
            label="Address"
            value={formData.address}
            onChange={(e) =>
              setFormData({ ...formData, address: e.target.value })
            }
            required
          />

          <Input
            label="Contact Info (Phone/Email)"
            value={formData.contact}
            onChange={(e) =>
              setFormData({ ...formData, contact: e.target.value })
            }
            required
          />

          <div className="flex justify-end gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
            >
              Cancel
            </Button>
            <Button type="submit" isLoading={isLoading}>
              Create HQ
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
