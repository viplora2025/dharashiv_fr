//complaint card


"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";

/* ================= TYPES ================= */

type Status = "open" | "in-progress" | "resolved" | "closed";

interface NameMultiLang {
  en: string;
  mr?: string;
}

interface User {
  _id: string;
  appUserId: string;
  name: string;
  phone: string;
  taluka?: NameMultiLang;
}

interface Taluka {
  _id: string;
  name: NameMultiLang;
}

interface Department {
  _id?: string;
  name: NameMultiLang;
}

interface Media {
  type: "image" | "video" | "pdf" | "audio";
  url: string;
}

interface Complaint {
  _id: string;
  complaintId: string;
  subject: string;
  description: string;
  status: Status;
  createdAt: string;
  complainer?: { // Matches your JSON structure
    _id: string;
    name: string;
    taluka?: {
        name: NameMultiLang;
    }
  } | null;
  filedBy?: User; 
  taluka?: Taluka | null;
  department?: Department | null;
  media?: Media[];
  history?: {
    message: string;
    timestamp: string;
    byRole: "user" | "admin" | "superadmin";
  }[];
}

/* ================= COMPONENT ================= */

const AdminComplaintPanel: React.FC = () => {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [talukas, setTalukas] = useState<Taluka[]>([]);
  const [selectedTaluka, setSelectedTaluka] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [chatMessage, setChatMessage] = useState("");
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
      const res = await axios.get(`http://localhost:4000/api/complaints/${id}/history`, config);
      const history = Array.isArray(res.data) ? res.data : Array.isArray(res.data?.data) ? res.data.data : [];
      if (selectedComplaint) setSelectedComplaint({ ...selectedComplaint, history });
    } catch {
      if (selectedComplaint) setSelectedComplaint({ ...selectedComplaint, history: [] });
    } finally { setLoadingHistory(false); }
  };

  const sendChatMessage = async () => {
    if (!chatMessage.trim() || !selectedComplaint) return;
    try {
      await axios.post(`http://localhost:4000/api/complaints/${selectedComplaint._id}/chat`, { message: chatMessage }, config);
      setChatMessage("");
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

  /* ========= HELPERS ========= */
  const handleDownload = (url: string) => {
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "complaint_image.jpg");
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const statusColors: Record<Status, string> = {
    open: "bg-amber-100 text-amber-800 border-amber-300",
    "in-progress": "bg-blue-100 text-blue-800 border-blue-300",
    resolved: "bg-emerald-100 text-emerald-800 border-emerald-300",
    closed: "bg-rose-100 text-rose-700 border-rose-300",
  };

  return (
    <div className="min-h-screen p-6 flex flex-col gap-6 dark:bg-gray-900 dark:text-gray-100">

      {/* FILTER CARD */}
      <div className="p-5 rounded-2xl border shadow bg-white dark:bg-gray-800">
        <h2 className="text-2xl font-bold mb-3">Admin Complaint Management</h2>
        <div className="flex flex-wrap gap-3">
          <select
            value={selectedTaluka}
            onChange={(e) => setSelectedTaluka(e.target.value)}
            className="border p-2 rounded bg-white dark:bg-gray-700"
          >
            <option value="">Select Taluka</option>
            {talukas.map((t) => (
              <option key={t._id} value={t._id}>{t.name.en} {t.name.mr && `/ ${t.name.mr}`}</option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border p-2 rounded bg-white dark:bg-gray-700"
          >
            <option value="">All Status</option>
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>

          <Button 
            variant={"defaultOrange"}
            className="ml-auto bg-orange-500 hover:bg-orange-600 text-white dark:bg-blue-900/60 dark:text-white"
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

      {/* COMPLAINT CARDS - Exactly as requested */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
        {complaints.map((c) => (
          <div
            key={c._id}
            className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow hover:shadow-lg cursor-pointer transition"
            onClick={() => loadComplaintDetails(c._id)}
          >
            <h3 className="font-semibold text-lg">{c.subject}</h3>
            {/* The display logic below looks into 'complainer' for the name and location.
               If the backend doesn't populate taluka inside complainer, it falls back to empty.
            */}
            <p className="text-xs opacity-60">
                {c.complainer?.name || "Anonymous"} 
                {c.complainer?.taluka?.name?.en ? ` | ${c.complainer.taluka.name.en}` : ""}
            </p>
            <span className={`px-2 py-1 rounded-full text-xs border mt-1 inline-block ${statusColors[c.status]}`}>
              {c.status}
            </span>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {selectedComplaint && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-auto">
          <div className="bg-white dark:bg-gray-900 w-full max-w-3xl rounded-xl shadow-xl overflow-hidden">
            
            <div className="flex justify-between items-center p-4 bg-gradient-to-r from-orange-500 to-yellow-400 text-white dark:from-blue-950">
              <h2 className="text-lg font-bold">{selectedComplaint.subject}</h2>
              <button className="text-white text-xl font-bold hover:text-gray-200" onClick={() => setSelectedComplaint(null)}>✕</button>
            </div>

            <div className="p-6 flex flex-col gap-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                <div className="flex items-center gap-2">
                  <b>Status:</b>
                  <select
                    value={selectedComplaint.status}
                    onChange={(e) => updateStatus(e.target.value as Status)}
                    className={`px-2 py-1 rounded-full text-xs font-semibold border ${statusColors[selectedComplaint.status]}`}
                  >
                    <option value="open">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                    <option value="closed">Rejected</option>
                  </select>
                </div>
                <div><b>Department:</b> {selectedComplaint.department?.name.en ?? "-"}({selectedComplaint.department?.name.mr ?? ""})</div>
                <div><b>Complainer:</b>{selectedComplaint.complainer?.name ?? "-"}</div>
                <div><b>Filed By:</b> {selectedComplaint.filedBy?.name ?? "-"}</div>
                <div><b>Phone:</b> {selectedComplaint.filedBy?.phone ?? "-"}</div>
                <div className="col-span-2"><b>Created At:</b> {new Date(selectedComplaint.createdAt).toLocaleString()}</div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg shadow-sm text-sm">
                <b>Description:</b>
                <p className="mt-1">{selectedComplaint.description}</p>
              </div>

              {/* MEDIA WITH DOWNLOAD OPTION */}
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg shadow-sm text-sm flex flex-wrap gap-2">
                {selectedComplaint.media?.length ? (
                  selectedComplaint.media.map((m, i) => (
                    <div key={i} className="flex flex-col gap-1 items-center bg-white dark:bg-gray-700 p-2 rounded border">
                      <a href={m.url} target="_blank" className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                        View {m.type}
                      </a>
                      {m.type === "image" && (
                        <button 
                          onClick={() => handleDownload(m.url)}
                          className="text-[10px] text-orange-600 font-bold hover:underline"
                        >
                          Download Image
                        </button>
                      )}
                    </div>
                  ))
                ) : <p className="text-xs opacity-50">No attachments</p>}
              </div>
              {/* CHAT HISTORY WITH ROLE LABELS */}
              <div className="flex flex-col gap-2">
                <h3 className="font-semibold text-sm">Communication Log</h3>
                <div className="max-h-60 overflow-auto p-3 border rounded flex flex-col gap-4 bg-gray-50 dark:bg-gray-800">
                  {loadingHistory && <p className="text-sm opacity-60">Loading chat…</p>}
                  {selectedComplaint.history?.map((m, i) => (
                    <div key={i} className={`flex flex-col ${m.byRole === "user" ? "items-start" : "items-end"}`}>
                      <span className="text-[10px] font-bold uppercase opacity-60 mb-1">
                        {m.byRole === "user" ? "👤 Complainer" : "🛠 Admin"}
                      </span>
                      <div className={`p-2 rounded-lg max-w-xs break-words shadow-sm ${
                        m.byRole === "user" 
                          ? "bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100" 
                          : "bg-blue-500 text-white"
                      }`}>
                        <div className="text-[9px] opacity-70 mb-1">{new Date(m.timestamp).toLocaleString()}</div>
                        <div className="text-sm">{m.message}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2 mt-2">
                  <input
                    value={chatMessage}
                    onChange={e => setChatMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 p-2 border rounded dark:bg-gray-800"
                  />
                  <Button variant={"defaultOrange"} className="text-white dark:bg-blue-950" onClick={sendChatMessage}>Send</Button>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminComplaintPanel;