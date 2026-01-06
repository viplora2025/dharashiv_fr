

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
  village?: NameMultiLang;
}

interface Taluka {
  _id: string;
  name: NameMultiLang;
}

interface Village {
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
  specification?: string;
  status: Status;
  createdAt: string;

  filedBy?: User;
  complainer?: { name: string; complainerId: string; taluka?: NameMultiLang; village?: NameMultiLang };

  taluka?: Taluka | null;
  village?: Village | null;

  department?: Department | null;
  subDepartment?: Department | null;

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
  const [villages, setVillages] = useState<Village[]>([]);

  const [selectedTaluka, setSelectedTaluka] = useState("");
  const [selectedVillage, setSelectedVillage] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [chatMessage, setChatMessage] = useState("");
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [savingStatus, setSavingStatus] = useState(false);

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};

  /* ========= FETCH TALUKAS ========= */
  const fetchTalukas = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/talukas/get-all", config);
      const list = Array.isArray(res.data?.data) ? res.data.data : Array.isArray(res.data) ? res.data : [];
      setTalukas(list);
    } catch {
      setTalukas([]);
    }
  };

  /* ========= FETCH VILLAGES ========= */
  const fetchVillages = async (talukaId: string) => {
    if (!talukaId) return setVillages([]);
    try {
      const res = await axios.get(`http://localhost:4000/api/villages/by-taluka/${talukaId}`, config);
      const list = Array.isArray(res.data?.data) ? res.data.data : Array.isArray(res.data) ? res.data : [];
      setVillages(list);
    } catch {
      setVillages([]);
    }
  };

  /* ========= FETCH COMPLAINTS ========= */
  const fetchComplaints = async (talukaId?: string, villageId?: string, status?: string) => {
    try {
      const params: Record<string, string> = {};
      if (talukaId) params.taluka = talukaId;
      if (villageId) params.village = villageId;
      if (status) params.status = status;

      const res = await axios.get("http://localhost:4000/api/complaints", { ...config, params });
      const list = Array.isArray(res.data?.data) ? res.data.data : Array.isArray(res.data) ? res.data : [];
      setComplaints(list);
    } catch {
      setComplaints([]);
    }
  };

  /* ========= FETCH FULL DETAILS ========= */
  const loadComplaintDetails = async (id: string) => {
    try {
      setLoadingDetails(true);
      const res = await axios.get(`http://localhost:4000/api/complaints/${id}`, config);
      const full = res?.data?.data ?? res?.data;
      setSelectedComplaint(full);
      fetchComplaintHistory(id);
    } catch (err) {
      console.log("Failed to fetch complaint details", err);
    } finally {
      setLoadingDetails(false);
    }
  };

  /* ========= FETCH CHAT HISTORY ========= */
  const fetchComplaintHistory = async (id: string) => {
    try {
      setLoadingHistory(true);
      const res = await axios.get(`http://localhost:4000/api/complaints/${id}/history`, config);
      const history = Array.isArray(res.data) ? res.data : Array.isArray(res.data?.data) ? res.data.data : [];
      if (selectedComplaint) setSelectedComplaint({ ...selectedComplaint, history });
    } catch {
      if (selectedComplaint) setSelectedComplaint({ ...selectedComplaint, history: [] });
    } finally {
      setLoadingHistory(false);
    }
  };

  /* ========= SEND CHAT ========= */
  const sendChatMessage = async () => {
    if (!chatMessage.trim() || !selectedComplaint) return;
    try {
      await axios.post(
        `http://localhost:4000/api/complaints/${selectedComplaint._id}/chat`,
        { message: chatMessage },
        config
      );
      setChatMessage("");
      fetchComplaintHistory(selectedComplaint._id);
    } catch {
      console.log("Message send failed");
    }
  };

  /* ========= UPDATE STATUS ========= */
  const updateStatus = async (newStatus: Status) => {
    if (!selectedComplaint) return;
    try {
      setSavingStatus(true);
      await axios.put(
        `http://localhost:4000/api/complaints/${selectedComplaint._id}/status`,
        { status: newStatus },
        config
      );
      setSelectedComplaint({ ...selectedComplaint, status: newStatus });
      fetchComplaints(selectedTaluka, selectedVillage, statusFilter);
    } catch {
      console.log("Status update failed");
    } finally {
      setSavingStatus(false);
    }
  };

  /* ========= INITIAL FETCH ========= */
  useEffect(() => {
    fetchTalukas();
    fetchComplaints();
  }, []);

  useEffect(() => {
    setSelectedVillage("");
    fetchVillages(selectedTaluka);
    fetchComplaints(selectedTaluka, "", statusFilter);
  }, [selectedTaluka]);

  useEffect(() => {
    fetchComplaints(selectedTaluka, selectedVillage, statusFilter);
  }, [selectedVillage, statusFilter]);

  /* ================= UI ================= */
  return (
    <div className="min-h-screen p-6 flex flex-col gap-6 dark:bg-gray-900 dark:text-gray-100">

      {/* FILTER CARD */}
      <div className="p-5 rounded-2xl border shadow bg-white dark:bg-gray-800">
        <h2 className="text-2xl font-bold mb-3">Admin Complaint Management</h2>

        <div className="flex flex-wrap gap-3">

          {/* Taluka */}
          <select
            value={selectedTaluka}
            onChange={(e) => setSelectedTaluka(e.target.value)}
            className="border p-2 rounded bg-white dark:bg-gray-700"
          >
            <option value="">Select Taluka</option>
            {talukas.map((t) => (
              <option key={t._id} value={t._id}>
                {t.name.en} {t.name.mr && `/ ${t.name.mr}`}
              </option>
            ))}
          </select>

          {/* Village */}
          <select
            value={selectedVillage}
            onChange={(e) => setSelectedVillage(e.target.value)}
            disabled={!villages.length}
            className="border p-2 rounded bg-white dark:bg-gray-700"
          >
            <option value="">Select Village</option>
            {villages.map((v) => (
              <option key={v._id} value={v._id}>
                {v.name.en} {v.name.mr && `/ ${v.name.mr}`}
              </option>
            ))}
          </select>

          {/* Status */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border p-2 rounded bg-white dark:bg-gray-700"
          >
            <option value="">All Status</option>
            <option value="open">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Rejected</option>
          </select>

         <Button variant={"defaultOrange"}
  className="ml-auto bg-orange-500 hover:bg-orange-600 text-white dark:bg-blue-900/60 dark:text-white"
  onClick={async () => {
    setSelectedComplaint(null);  // Close modal if open
    setSelectedTaluka("");       // Clear Taluka filter
    setSelectedVillage("");      // Clear Village filter
    setStatusFilter("");         // Clear Status filter
    setComplaints([]);           // Clear old complaints for loading effect
    await fetchComplaints();     // Fetch all complaints
  }}
>
  Show All Complaints
</Button>


        </div>
      </div>

      {/* COMPLAINT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
        {complaints.map((c) => (
          <div
            key={c._id}
            className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow hover:shadow-lg cursor-pointer transition"
            onClick={() => loadComplaintDetails(c._id)}
          >
            <h3 className="font-semibold text-lg">{c.subject}</h3>
            {/* <p className="text-xs opacity-70">{c.complaintId}</p> */}
            <p className="text-xs opacity-60">{c.filedBy?.name || "Anonymous"}</p>
            <span
              className={`px-2 py-1 rounded-full text-xs border mt-1 inline-block ${
                {
                  open: "bg-amber-100 text-amber-800 border-amber-300",
                  "in-progress": "bg-blue-100 text-blue-800 border-blue-300",
                  resolved: "bg-emerald-100 text-emerald-800 border-emerald-300",
                  closed: "bg-rose-100 text-rose-700 border-rose-300",
                }[c.status]
              }`}
            >
              {c.status}
            </span>
          </div>
        ))}
      </div>

      {/* POPUP MODAL */}
      {selectedComplaint && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-auto">
          <div className="bg-white dark:bg-gray-900 w-full max-w-3xl rounded-xl shadow-xl overflow-hidden">

            {/* Header */}
            <div className="flex justify-between items-center p-4 bg-gradient-to-r from-orange-500 to-yellow-400 text-white dark:from-blue-950">
              <h2 className="text-lg font-bold">{selectedComplaint.subject}</h2>
              <button
                className="text-white text-xl font-bold hover:text-gray-200"
                onClick={() => setSelectedComplaint(null)}
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="p-6 flex flex-col gap-4">

              {/* Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                {/* <div><b>ID:</b> {selectedComplaint.complaintId}</div> */}
                <div className="flex items-center gap-2">
                  <b>Status:</b>
                  <select
                    value={selectedComplaint.status}
                    onChange={async (e) => {
                      const newStatus = e.target.value as Status;
                      await updateStatus(newStatus);
                    }}
                    className={`px-2 py-1 rounded-full text-xs font-semibold border ${
                      {
                        open: "bg-amber-100 text-amber-800 border-amber-300",
                        "in-progress": "bg-blue-100 text-blue-800 border-blue-300",
                        resolved: "bg-emerald-100 text-emerald-800 border-emerald-300",
                        closed: "bg-rose-100 text-rose-700 border-rose-300",
                      }[selectedComplaint.status]
                    }`}
                  >
                    <option value="open">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                    <option value="closed">Rejected</option>
                  </select>
                </div>
                <div><b>Department:</b> {selectedComplaint.department?.name.en ?? "-"}</div>
                <div><b>Filed By:</b> {selectedComplaint.filedBy?.name ?? "-"}</div>
                <div><b>Phone:</b> {selectedComplaint.filedBy?.phone ?? "-"}</div>
                {/* <div><b>Taluka:</b> {selectedComplaint.filedBy?.taluka?.en ?? selectedComplaint.taluka?.name.en ?? "-"}</div>
                <div><b>Village:</b> {selectedComplaint.filedBy?.village?.en ?? selectedComplaint.village?.name.en ?? "-"}</div> */}
                <div className="col-span-2"><b>Created At:</b> {new Date(selectedComplaint.createdAt).toLocaleString()}</div>
              </div>

              {/* Description */}
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg shadow-sm text-sm">
                <b>Description:</b>
                <p className="mt-1">{selectedComplaint.description}</p>
              </div>

              {/* Media */}
              {selectedComplaint.media?.length ? (
                <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg shadow-sm text-sm flex flex-wrap gap-2">
                  {selectedComplaint.media.map((m, i) => (
                    <a key={i} href={m.url} target="_blank" className="px-2 py-1 bg-blue-100 text-blue-800 rounded hover:bg-blue-200 transition">
                      {m.type} {i + 1}
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-xs opacity-50">No attachments</p>
              )}

              {/* Chat */}
              <div className="flex flex-col gap-2">
                <h3 className="font-semibold text-sm">Chat History</h3>
                <div className="max-h-60 overflow-auto p-2 border rounded flex flex-col gap-2 bg-gray-50 dark:bg-gray-800">
                  {loadingHistory && <p className="text-sm opacity-60">Loading chat…</p>}
                  {!loadingHistory && (!selectedComplaint.history || selectedComplaint.history.length === 0) && (
                    <p className="text-sm opacity-60">No messages yet</p>
                  )}
                  {selectedComplaint.history?.map((m, i) => (
                    <div
                      key={i}
                      className={`p-2 rounded max-w-xs break-words ${
                        m.byRole === "user"
                          ? "bg-white dark:bg-gray-700 self-start"
                          : "bg-blue-500 text-white self-end"
                      }`}
                    >
                      <div className="text-xs opacity-70">{new Date(m.timestamp).toLocaleString()}</div>
                      <div className="text-sm">{m.message}</div>
                    </div>
                  ))}
                </div>

                {/* Send Message */}
                <div className="flex gap-2 mt-2">
                  <input
                    value={chatMessage}
                    onChange={e => setChatMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 p-2 border rounded"
                  />
                  <Button variant={"defaultOrange"}className=" text-white dark:bg-blue-950 dark:text-white" onClick={sendChatMessage}>Send</Button>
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
