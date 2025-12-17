
import React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type Counts = {
  members?: number;
  events?: number;
  volunteers?: number;
};

const formatNumber = (n = 0) =>
  n >= 1000 ? n.toLocaleString("en-IN") : String(n);

function StatCard({
  title,
  description,
  value,
  variant,
  children,
}: {
  title: string;
  description?: string;
  value: string | number;
  variant?: "softBlue" | "softGreen" | "softYellow";
  children?: React.ReactNode;
}) {
  // Variant classes
  const bgClass = {
    softBlue: "bg-blue-100 dark:bg-blue-900",
    softGreen: "bg-green-100 dark:bg-green-900",
    softYellow: "bg-yellow-100 dark:bg-yellow-900",
  }[variant || "softBlue"];

  const textClass = {
    softBlue: "text-blue-900 dark:text-blue-100",
    softGreen: "text-green-900 dark:text-green-100",
    softYellow: "text-yellow-900 dark:text-yellow-100",
  }[variant || "softBlue"];

  return (
    <Card className={`${bgClass} p-4`}>
      <CardHeader>
        <CardTitle className={`${textClass} font-semibold`}>{title}</CardTitle>
        {description && <CardDescription className={`${textClass}`}>{description}</CardDescription>}
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <div className={`text-2xl font-bold ${textClass}`}>{value}</div>
            {children && <div className={`text-xs mt-1 ${textClass}`}>{children}</div>}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function AdminDashboard({ counts = { members: 10234, volunteers: 524 } }: { counts?: Counts }) {
  return (
    <div className="w-full">
      <section aria-labelledby="stats-heading" className="mb-6">
        <h2 id="stats-heading" className="sr-only">
          Key statistics
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard
            title="Total Members"
            description="All active members"
            value={formatNumber(counts.members)}
            variant="softBlue"
          >
            Updated today
          </StatCard>

          <StatCard
            title="Active Volunteers"
            description="Volunteers participating"
            value={formatNumber(counts.volunteers)}
            variant="softYellow"
          >
            Last 7 days
          </StatCard>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-3 bg-white dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="text-foreground dark:text-white">Recent Complaints</CardTitle>
            <CardDescription className="text-muted-foreground dark:text-gray-300">
              Latest items submitted by constituents
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-foreground dark:text-gray-200">
              No complaints found.
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}



