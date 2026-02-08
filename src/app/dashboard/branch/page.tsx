"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useChurch, Branch } from "@/context/ChurchContext";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";

export default function BranchPage() {
  const { branches, refreshChurch, isLoading } = useChurch();
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    refreshChurch();
  }, [refreshChurch]);

  const filteredBranches = branches.filter((branch) =>
    branch.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const hqBranch = branches.find((b) => b.isHQ);
  const otherBranches = filteredBranches.filter((b) => !b.isHQ);

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <PageHeader
          title="Branches"
          description="Manage your church locations"
        />
        <div className="space-x-4">
          {!hqBranch && (
            <Link href="/dashboard/branch/create-hq">
              <Button variant="primary">Create HQ</Button>
            </Link>
          )}
          <Link href="/dashboard/branch/new">
            <Button variant="outline">Add Branch</Button>
          </Link>
        </div>
      </div>

      <div className="relative mb-6">
        <input
          type="text"
          placeholder="Search branches..."
          className="w-full p-2 border rounded-md dark:bg-gray-800 dark:border-gray-700"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {isLoading ? (
        <div>Loading branches...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hqBranch &&
            (searchTerm === "" ||
              hqBranch.name
                .toLowerCase()
                .includes(searchTerm.toLowerCase())) && (
              <Card className="p-6 border-l-4 border-l-blue-500 relative overflow-hidden">
                <div className="absolute top-2 right-2 bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full uppercase font-bold">
                  HQ
                </div>
                <h3 className="text-xl font-bold mb-2">{hqBranch.name}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {hqBranch.address}
                </p>
                <div className="text-sm text-gray-500">
                  Contact: {hqBranch.contact}
                </div>
              </Card>
            )}

          {otherBranches.map((branch) => (
            <Card key={branch._id} className="p-6">
              <h3 className="text-xl font-bold mb-2">{branch.name}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {branch.address}
              </p>
              <div className="text-sm text-gray-500">
                Contact: {branch.contact}
              </div>
            </Card>
          ))}

          {branches.length === 0 && (
            <div className="col-span-full text-center py-10 text-gray-500">
              No branches found. Start by creating your Headquarters.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
