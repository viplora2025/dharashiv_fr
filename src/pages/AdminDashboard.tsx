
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
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchComplaints = async (page: number) => {
    try {
      setLoading(true);
      const res = await api.get(`/complaints/recent/list/?page=${page}&limit=10`);
      if (res.data?.success) {
        setComplaints(res.data.data || []);
        setStats(res.data.stats || null);
        setTotalPages(res.data.totalPages || 1);
      } else {
        console.error("API returned unsuccessful response");
      }
    } catch (err) {
      console.error("Failed to fetch complaints", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints(currentPage);
  }, [currentPage]);

  const handlePageChange = (newPage: number) => {
    if (newPage > 0 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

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

      <DashboardOverview
        complaints={complaints}
        stats={stats}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default AdminDashboard;
