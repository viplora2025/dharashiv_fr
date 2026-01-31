
"use client";

import React, { useEffect, useState } from "react";
import api from "@/lib/api";
import { DashboardOverview } from "@/components/dashboard/DashboardOverview";

// Compatible interface for DashboardOverview
interface Complaint {
  _id: string;
  status: string;
  createdAt: string;
  department?: {
    name: { en: string; mr?: string };
  };
  // other fields if needed
}

const AdminDashboard: React.FC = () => {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchComplaints = async () => {
    try {
      const res = await api.get("/complaints");
      const list = Array.isArray(res.data?.data) ? res.data.data : Array.isArray(res.data) ? res.data : [];
      setComplaints(list);
    } catch (err) {
      console.error("Failed to fetch complaints", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="p-6 min-h-screen space-y-6 bg-gray-50/50 dark:bg-black/5">
      <h2 className="text-3xl font-black mb-6 text-gray-900 dark:text-white tracking-tight">Dashboard</h2>

      <DashboardOverview complaints={complaints} />
    </div>
  );
};

export default AdminDashboard;
