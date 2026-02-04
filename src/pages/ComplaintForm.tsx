//complaint card


"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { ComplaintDetailModal, type Complaint, type Status, type Taluka } from "@/components/complaints/ComplaintDetailModal";

/* ================= TYPES ================= */
// Imported from ComplaintDetailModal

/* ================= COMPONENT ================= */

const AdminComplaintPanel: React.FC = () => {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [talukas, setTalukas] = useState<Taluka[]>([]);
  const [selectedTaluka, setSelectedTaluka] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [loadingHistory, setLoadingHistory] = useState(false);

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};

  /* ========= API CALLS ========= */
  const fetchTalukas = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/talukas/get-all", config);
      const list = Array.isArray(res.data?.data) ? res.data.data : Array.isArray(res.data) ? res.data : [];
      setTalukas(list);
    } catch { setTalukas([]); }
  };

  const fetchComplaints = async (talukaId?: string, status?: string) => {
    try {
      const params: Record<string, string> = {};
      // Logic: Sending talukaId to backend for filtering
      if (talukaId) params.talukaId = talukaId;
      if (status) params.status = status;
      const res = await axios.get("http://localhost:4000/api/complaints", { ...config, params });
      const list = Array.isArray(res.data?.data) ? res.data.data : Array.isArray(res.data) ? res.data : [];
      setComplaints(list);
    } catch { setComplaints([]); }
  };

  const loadComplaintDetails = async (id: string) => {
    try {
      const res = await axios.get(`http://localhost:4000/api/complaints/${id}`, config);
      const full = res?.data?.data ?? res?.data;
      setSelectedComplaint(full);
      fetchComplaintHistory(id);
    } catch (err) { console.log(err); }
  };

  const fetchComplaintHistory = async (id: string) => {
    try {
      setLoadingHistory(true);
      const res = await axios.get(`http://localhost:4000/api/complaints/${id}/chat`, config);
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

  const sendChatMessage = async (message: string) => {
    if (!message.trim() || !selectedComplaint) return;
    try {
      await axios.post(`http://localhost:4000/api/complaints/${selectedComplaint._id}/chat`, { message }, config);
      fetchComplaintHistory(selectedComplaint._id);
    } catch { console.log("Message send failed"); }
  };

  const updateStatus = async (newStatus: Status) => {
    if (!selectedComplaint) return;
    try {
      await axios.put(`http://localhost:4000/api/complaints/${selectedComplaint._id}/status`, { status: newStatus }, config);
      setSelectedComplaint({ ...selectedComplaint, status: newStatus });
      fetchComplaints(selectedTaluka, statusFilter);
    } catch { console.log("Status update failed"); }
  };

  useEffect(() => {
    fetchTalukas();
    fetchComplaints();
  }, []);

  useEffect(() => {
    fetchComplaints(selectedTaluka, statusFilter);
  }, [selectedTaluka, statusFilter]);

  const statusColors: Record<string, string> = {
    open: "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-900/40 dark:text-amber-300 dark:border-amber-700",
    "in-progress": "bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/40 dark:text-blue-300 dark:border-blue-700",
    resolved: "bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-900/40 dark:text-emerald-300 dark:border-emerald-700",
    closed: "bg-rose-100 text-rose-700 border-rose-300 dark:bg-rose-900/40 dark:text-rose-300 dark:border-rose-700",
  };

  return (
    <div className="min-h-screen p-6 flex flex-col gap-6 animate-in fade-in duration-500">

      {/* FILTER CARD */}
      <div className="p-6 rounded-[25px] border shadow-sm bg-white dark:bg-slate-900/70 dark:backdrop-blur-xl dark:border-white/10 dark:shadow-[0_0_20px_rgba(0,0,0,0.2)]">
        <h2 className="text-2xl font-black mb-4 text-gray-900 dark:text-white tracking-tight">Admin Complaint Management</h2>
        <div className="flex flex-wrap gap-4">
          {/* <select
            value={selectedTaluka}
            onChange={(e) => setSelectedTaluka(e.target.value)}
            className="h-12 border-2 border-transparent bg-gray-50 dark:bg-slate-800/50 rounded-2xl px-4 text-sm font-bold text-gray-700 dark:text-white focus:border-orange-500 outline-none transition-all cursor-pointer"
          >
            <option value="">Select Taluka</option>
            {talukas.map((t) => (
              <option key={t._id} value={t._id} className="dark:bg-slate-800 bg-white">{t.name.en} {t.name.mr && `/ ${t.name.mr}`}</option>
            ))}
          </select> */}

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-12 border-2 border-transparent bg-gray-50 dark:bg-slate-800/50 rounded-2xl px-4 text-sm font-bold text-gray-700 dark:text-white focus:border-orange-500 outline-none transition-all cursor-pointer"
          >
            <option value="">All Status</option>
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>

          <Button
            variant={"defaultOrange"}
            className="ml-auto bg-orange-500 hover:bg-orange-600 text-white rounded-[20px] h-12 px-6 font-bold shadow-lg shadow-orange-500/20"
            onClick={() => {
              setSelectedTaluka("");
              setStatusFilter("");
              fetchComplaints("", "");
            }}
          >
            Show All Complaints
          </Button>
        </div>
      </div>

      {/* COMPLAINT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {complaints.map((c) => (
          <div
            key={c._id}
            className="bg-white dark:bg-slate-900/70 dark:backdrop-blur-xl p-4 rounded-[25px] shadow-sm hover:shadow-xl cursor-pointer transition-all duration-300 border border-transparent hover:border-orange-500/30 dark:border-white/10 dark:hover:border-orange-500/50 group"
            onClick={() => loadComplaintDetails(c._id)}
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100 mb-1 leading-snug group-hover:text-orange-500 transition-colors line-clamp-2">{c.subject}</h3>

              <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border whitespace-nowrap shrink-0 ${statusColors[c.status]}`}>
                {c.status}
              </span>
            </div>


            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-3">
              <span className="opacity-70">by</span>
              <span className="text-gray-900 dark:text-gray-200 font-bold">{c.complainer?.name || "Anonymous"}</span>
            </p>
            {c.complainer?.taluka?.name?.en && (
              <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5 font-medium uppercase tracking-wide">
                {c.complainer.taluka.name.en}
              </p>
            )}

            {/* date */}
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-3">
              <span className="opacity-70">Date:</span>
              <span className="text-gray-900 dark:text-gray-200 font-bold">{new Date(c.createdAt).toLocaleDateString()}</span>
            </p>

            {/* Address */}
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-3">
              <span className="opacity-70">Address:</span>
              {/* map village + taluka */}
              <span className="text-gray-900 dark:text-gray-200 font-bold">
                {(() => {
                  const village = c.complainer?.village?.name?.en || c.village?.name?.en;
                  const taluka = c.complainer?.taluka?.name?.en || c.taluka?.name?.en;
                  if (village && taluka) return `${village}, ${taluka}`;
                  if (village) return village;
                  if (taluka) return taluka;
                  return "Not Mentioned";
                })()}
              </span>
            </p>
          </div>
        ))}
      </div>

      {/* MODAL */}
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

export default AdminComplaintPanel;