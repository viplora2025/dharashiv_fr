
"use client";

import React, { useEffect, useState } from "react";
import api from "@/lib/api";
import { DashboardOverview } from "@/components/dashboard/DashboardOverview";
import { ComplaintDetailModal, type Complaint, type Status } from "@/components/complaints/ComplaintDetailModal";

const ITEMS_PER_PAGE = 20;

const AdminDashboard: React.FC = () => {
  const [complaints, setComplaints] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Modal State
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [loadingHistory, setLoadingHistory] = useState(false);

  const fetchComplaints = async (page: number) => {
    try {
      setLoading(true);
      const res = await api.get(`/complaints/recent/list/?page=${page}&limit=${ITEMS_PER_PAGE}`);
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

  // === Modal Logic ===

  const loadComplaintDetails = async (id: string) => {
    try {
      const res = await api.get(`/complaints/${id}`);
      const full = res?.data?.data ?? res?.data;
      setSelectedComplaint(full);
      fetchComplaintHistory(id);
    } catch (err) { console.error(err); }
  };

  const fetchComplaintHistory = async (id: string) => {
    try {
      setLoadingHistory(true);
      const res = await api.get(`/complaints/${id}/chat`);
      const history = Array.isArray(res.data) ? res.data : Array.isArray(res.data?.data) ? res.data.data : [];

      setSelectedComplaint((prev) => {
        if (prev) {
          return { ...prev, history };
        }
        return prev;
      });
    } catch {
      setSelectedComplaint((prev) => (prev ? { ...prev, history: [] } : prev));
    } finally {
      setLoadingHistory(false);
    }
  };

  const sendChatMessage = async (message: string, file?: File) => {
    if ((!message.trim() && !file) || !selectedComplaint) return;
    try {
      if (file) {
        const formData = new FormData();
        formData.append("message", message);
        formData.append("media", file);
        await api.post(`/complaints/${selectedComplaint._id}/chat`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await api.post(`/complaints/${selectedComplaint._id}/chat`, { message });
      }
      fetchComplaintHistory(selectedComplaint._id);
    } catch { console.error("Message send failed"); }
  };

  const updateStatus = async (newStatus: Status) => {
    if (!selectedComplaint) return;
    try {
      await api.put(`/complaints/${selectedComplaint._id}/status`, { status: newStatus });
      setSelectedComplaint({ ...selectedComplaint, status: newStatus });
      // Refresh the list to reflect status change
      fetchComplaints(currentPage);
    } catch { console.error("Status update failed"); }
  };

  if (loading && !complaints.length) {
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
        itemsPerPage={ITEMS_PER_PAGE}
        onPageChange={handlePageChange}
        onViewComplaint={loadComplaintDetails}
      />

      {selectedComplaint && (
        <ComplaintDetailModal
          complaint={selectedComplaint}
          onClose={() => setSelectedComplaint(null)}
          onStatusChange={updateStatus}
          onSendMessage={sendChatMessage}
          loadingHistory={loadingHistory}
        />
      )}
    </div>
  );
};

export default AdminDashboard;
