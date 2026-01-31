//complaint card


"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";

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
  specification: string;
  description: string;
  status: Status;
  createdAt: string;
  complainer?: { // Matches your JSON structure
    _id: string;
    complainerId?: string;
    name: string;
    phone?: string;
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
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [selectedComplaint?.history, loadingHistory]);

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
    open: "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-900/40 dark:text-amber-300 dark:border-amber-700",
    "in-progress": "bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/40 dark:text-blue-300 dark:border-blue-700",
    resolved: "bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-900/40 dark:text-emerald-300 dark:border-emerald-700",
    closed: "bg-rose-100 text-rose-700 border-rose-300 dark:bg-rose-900/40 dark:text-rose-300 dark:border-rose-700",
  };

  const statusIconColors: Record<Status, string> = {
    open: "text-amber-800 dark:text-amber-300",
    "in-progress": "text-blue-800 dark:text-blue-300",
    resolved: "text-emerald-800 dark:text-emerald-300",
    closed: "text-rose-700 dark:text-rose-300",
  };

  return (
    <div className="min-h-screen p-6 flex flex-col gap-6 animate-in fade-in duration-500">

      {/* FILTER CARD */}
      <div className="p-6 rounded-[25px] border shadow-sm bg-white dark:bg-slate-900/70 dark:backdrop-blur-xl dark:border-white/10 dark:shadow-[0_0_20px_rgba(0,0,0,0.2)]">
        <h2 className="text-2xl font-black mb-4 text-gray-900 dark:text-white tracking-tight">Admin Complaint Management</h2>
        <div className="flex flex-wrap gap-4">
          <select
            value={selectedTaluka}
            onChange={(e) => setSelectedTaluka(e.target.value)}
            className="h-12 border-2 border-transparent bg-gray-50 dark:bg-slate-800/50 rounded-2xl px-4 text-sm font-bold text-gray-700 dark:text-white focus:border-orange-500 outline-none transition-all cursor-pointer"
          >
            <option value="">Select Taluka</option>
            {talukas.map((t) => (
              <option key={t._id} value={t._id} className="dark:bg-slate-800 bg-white">{t.name.en} {t.name.mr && `/ ${t.name.mr}`}</option>
            ))}
          </select>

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
            className="bg-white dark:bg-slate-900/70 dark:backdrop-blur-xl p-6 rounded-[25px] shadow-sm hover:shadow-xl cursor-pointer transition-all duration-300 border border-transparent hover:border-orange-500/30 dark:border-white/10 dark:hover:border-orange-500/50 group"
            onClick={() => loadComplaintDetails(c._id)}
          >
            <div className="flex justify-between items-start mb-2">
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${statusColors[c.status]}`}>
                {c.status}
              </span>
              <span className="text-[10px] font-mono text-gray-400 dark:text-gray-500">#{c.complaintId?.slice(-6)}</span>
            </div>

            <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100 mb-1 leading-snug group-hover:text-orange-500 transition-colors line-clamp-2">{c.subject}</h3>

            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-3">
              <span className="opacity-70">by</span>
              <span className="text-gray-900 dark:text-gray-200 font-bold">{c.complainer?.name || "Anonymous"}</span>
            </p>
            {c.complainer?.taluka?.name?.en && (
              <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5 font-medium uppercase tracking-wide">
                {c.complainer.taluka.name.en}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* MODAL */}
      {selectedComplaint && (
        <div className="fixed inset-0 bg-black/60 dark:bg-black/90 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 w-full max-w-4xl rounded-[35px] shadow-2xl overflow-hidden border border-white/20 dark:border-white/10 animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">

            <div className="flex justify-between items-center p-6 pb-2 bg-orange-500 dark:bg-slate-800 border-b dark:border-white/5">
              <div>
                <div className="flex items-center gap-4">
                  <h3 className="text-xl font-bold text-white">{selectedComplaint.complainer?.name}</h3>
                  <p className="font-semibold text-white text-s font-mono mt-1 opacity-80">Phone: {selectedComplaint.complainer?.phone ?? "-"}</p>
                </div>
                <div className="flex items-center gap-4">
                  <p className="text-orange-100 text-xs font-mono mt-1 opacity-80">ID: {selectedComplaint.complaintId}</p>
                  <p className="text-orange-100 text-xs font-mono mt-1 opacity-80">Date: {new Date(selectedComplaint.createdAt).toLocaleDateString()}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div>
                  <div className="mt-1 relative">
                    <select
                      value={selectedComplaint.status}
                      onChange={(e) => updateStatus(e.target.value as Status)}
                      className={`pl-3 pr-8 py-1.5 rounded-full text-xs font-bold border outline-none cursor-pointer appearance-none ${statusColors[selectedComplaint.status]}`}
                    >
                      <option value="open">Pending</option>
                      <option value="in-progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                      <option value="closed">Closed</option>
                    </select>
                    {/* down arrow button for select the option */}
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg className={`w-4 h-4 ${statusIconColors[selectedComplaint.status]}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>

                  </div>
                </div>
                <button
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
                  onClick={() => setSelectedComplaint(null)}
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-8 overflow-y-auto custom-scrollbar bg-gray-50 dark:bg-slate-900/50">
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">

                {/* LEFT COL: DATA */}
                <div className="lg:col-span-3 space-y-6">
                  {/* INFO GRID */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-white dark:bg-slate-800 p-4 rounded-[20px] shadow-sm border border-orange-200 dark:border-white/5">
                      <label className="text-[10px] font-bold uppercase text-gray-400 tracking-wider">Filed By</label>
                      <p className="font-bold text-gray-800 dark:text-gray-100 text-sm mt-1">
                        {selectedComplaint.filedBy?.name ?? "-"}                      </p>
                    </div>

                    <div className="bg-white dark:bg-slate-800 p-4 rounded-[20px] shadow-sm border border-orange-200 dark:border-white/5">
                      <label className="text-[10px] font-bold uppercase text-gray-400 tracking-wider">Department</label>
                      <p className="font-bold text-gray-800 dark:text-gray-100 text-sm mt-1">
                        {selectedComplaint.department?.name.en ?? "-"}
                        <span className="opacity-50 text-[10px] ml-1">({selectedComplaint.department?.name.mr ?? ""})</span>
                      </p>
                    </div>


                  </div>

                  <div className="flex gap-4">
                    {/* Subject */}

                    <div className="bg-white dark:bg-slate-800 w-1/2 p-4 rounded-[20px] shadow-sm border border-orange-200 dark:border-white/5">
                      <label className="text-[10px] font-bold uppercase text-gray-400 tracking-wider">Subject</label>
                      <p className="font-bold text-gray-800 dark:text-gray-100 text-sm mt-1">
                        {selectedComplaint.subject ?? "-"}                      </p>
                    </div>

                    {/* specification */}

                    <div className="bg-white dark:bg-slate-800 w-1/2 p-4 rounded-[20px] shadow-sm border border-orange-200 dark:border-white/5">
                      <label className="text-[10px] font-bold uppercase text-gray-400 tracking-wider">Specification</label>
                      <p className="font-bold text-gray-800 dark:text-gray-100 text-sm mt-1">
                        {selectedComplaint.specification ?? "-"}</p>
                    </div>
                  </div>

                  {/* DESCRIPTION */}
                  <div className="bg-white dark:bg-slate-800 p-6 rounded-[25px] shadow-sm border border-orange-200 dark:border-white/5">
                    <label className="text-[10px] font-bold uppercase text-gray-400 tracking-wider mb-2 block">Description</label>
                    <p className="text-gray-700 dark:text-gray-200 text-sm leading-relaxed">{selectedComplaint.description}</p>
                  </div>

                  {/* MEDIA */}
                  {selectedComplaint.media && selectedComplaint.media.length > 0 && (
                    <div className="bg-white dark:bg-slate-800 p-6 rounded-[25px] shadow-sm border border-orange-200 dark:border-white/5">
                      <label className="text-[10px] font-bold uppercase text-gray-400 tracking-wider mb-3 block">Attachments</label>
                      <div className="flex flex-wrap gap-4">
                        {selectedComplaint.media.map((m, i) => (
                          <div key={i} className="group relative bg-gray-50 dark:bg-slate-900/50 p-3 rounded-2xl border border-gray-100 dark:border-white/10 flex flex-col items-center gap-2 w-32">
                            <div className="h-10 w-10 bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400 rounded-full flex items-center justify-center font-bold text-[10px] uppercase">
                              {m.type}
                            </div>
                            <a href={m.url} target="_blank" className="text-blue-500 hover:text-blue-600 text-xs font-bold underline decoration-2 decoration-blue-200 dark:decoration-blue-800">
                              Open File
                            </a>
                            {m.type === "image" && (
                              <button
                                onClick={() => handleDownload(m.url)}
                                className="text-[10px] text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                              >
                                Download
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* RIGHT COL: CHAT */}
                <div className="lg:col-span-2 flex flex-col h-[500px] bg-white dark:bg-slate-800 rounded-[25px] shadow-sm border border-orange-200 dark:border-white/5 overflow-hidden">
                  <div className="p-4 border-b dark:border-white/5 bg-gray-50/50 dark:bg-white/5">
                    <h3 className="font-bold text-gray-800 dark:text-white">Communication Log</h3>
                  </div>

                  <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 bg-gray-50/30 dark:bg-transparent custom-scrollbar">
                    {loadingHistory && (
                      <div className="flex justify-center p-4"><span className="loader"></span></div>
                    )}

                    {selectedComplaint.history?.map((m, i) => (
                      <div key={i} className={`flex flex-col ${m.byRole === "user" ? "items-start" : "items-end"}`}>
                        <span className="text-[10px] font-bold uppercase opacity-60 mb-1">
                          {m.byRole === "user" ? "👤 Complainer" : "🛠 Admin"}
                        </span>
                        <div className={`p-2 rounded-lg max-w-xs break-words shadow-sm ${m.byRole === "user"
                          ? "bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100"
                          : "bg-orange-500 text-white"
                          }`}>
                          <div className="text-[9px] opacity-70 mb-1">{new Date(m.timestamp).toLocaleString()}</div>
                          <div className="text-sm">{m.message}</div>
                        </div>
                      </div>
                    ))}
                    {!loadingHistory && selectedComplaint.history?.length === 0 && (
                      <div className="text-center text-gray-400 text-xs py-10">No messages yet.</div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>

                  <div className="p-3 border-t dark:border-white/5 bg-white dark:bg-slate-800">
                    <div className="flex gap-2 w-full items-center">
                      <input
                        value={chatMessage}
                        onChange={e => setChatMessage(e.target.value)}
                        placeholder="Type a reply..."
                        className="flex-1 min-w-0 bg-gray-100 text-black dark:bg-slate-900/50 border-transparent focus:bg-white focus:border-orange-500 dark:focus:border-orange-500 rounded-xl px-4 py-3 text-sm font-medium outline-none transition-all dark:text-white dark:placeholder-gray-500"
                        onKeyDown={(e) => e.key === 'Enter' && sendChatMessage()}
                      />
                      <Button
                        variant={"defaultOrange"}
                        size="icon"
                        className="h-11 w-11 shrink-0 rounded-xl bg-orange-500 hover:bg-orange-600 text-white shadow-md dark:shadow-none flex items-center justify-center"
                        onClick={sendChatMessage}
                        disabled={!chatMessage.trim()}
                      >
                        <Send size={20} />
                      </Button>
                    </div>
                  </div>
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