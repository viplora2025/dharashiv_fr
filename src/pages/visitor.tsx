


"use client";

import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import {
  X, Loader2, Plus, Ticket, Users, MapPin, Calendar, Phone, User, ClipboardList
} from "lucide-react";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

/* ================= TYPES ================= */
interface Translation {
  en: string;
  mr: string;
}

type MultilingualText = string | Translation;

interface Event {
  _id: string;
  title: string;
  eventDate: string;
  address: string;
  status: "Ongoing" | "Announced" | "Completed" | string;
}

interface Visitor {
  _id: string;
  visitorName: string;
  phone: string;
  issue: string;
  tokenNo: number;
  taluka: { name: MultilingualText } | null;
  village: { name: MultilingualText } | null;
}

interface DropdownItem {
  _id: string;
  name: MultilingualText;
}

const API_BASE = import.meta.env.VITE_API_URL;

export default function VisitorManagement() {
  const [events, setEvents] = useState<Event[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [talukas, setTalukas] = useState<DropdownItem[]>([]);
  const [villages, setVillages] = useState<DropdownItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    eventId: "",
    visitorName: "",
    phone: "",
    taluka: "",
    village: "",
    issue: "",
    tokenNo: "",
  });

  /* ================= HELPERS ================= */
  const formatName = (data: MultilingualText | undefined | null): string => {
    if (!data) return "N/A";
    if (typeof data === "string") return data;
    return data.en || data.mr || "N/A";
  };

  const getAuthConfig = () => {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    return { headers: { Authorization: `Bearer ${token}` } };
  };

  /* ================= API CALLS ================= */
  const loadInitialData = async () => {
    try {
      const config = getAuthConfig();
      const [evRes, talRes] = await Promise.all([
        axios.get(`${API_BASE}/events`, config),
        axios.get(`${API_BASE}/talukas/get-all`, config)
      ]);
      setEvents(evRes.data.data || []);
      setTalukas(talRes.data.data || []);
    } catch (err) {
      console.error("Load Error:", err);
    }
  };

  useEffect(() => { loadInitialData(); }, []);

  useEffect(() => {
    const loadVillages = async () => {
      if (!form.taluka) { setVillages([]); return; }
      try {
        const res = await axios.get(`${API_BASE}/villages/by2-taluka/${form.taluka}`, getAuthConfig());
        setVillages(res.data.data || []);
      } catch (err) { setVillages([]); }
    };
    loadVillages();
  }, [form.taluka]);

  const fetchVisitors = useCallback(async (eventId: string) => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE}/visitors/event/${eventId}`, getAuthConfig());
      setVisitors(res.data.data || []);
    } catch (err) {
      setVisitors([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${API_BASE}/visitors`, form, getAuthConfig());
      setShowModal(false);
      setForm({ ...form, visitorName: "", phone: "", issue: "", tokenNo: "" });
      if (selectedEvent) fetchVisitors(selectedEvent._id);
    } catch (err: any) {
      alert(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto bg-slate-50 dark:bg-gray-900 min-h-screen flex flex-col gap-6 text-gray-900 dark:text-gray-100">

      {/* 1. SCROLLABLE EVENT CARDS SECTION (Takes roughly half width or fixed height) */}
      <section className="w-full">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="h-6 w-1.5 bg-orange-500 rounded-full" />
            <h2 className="text-xl font-black text-slate-800 dark:text-white uppercase italic">Select Event</h2>
          </div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Scroll right to view more →</p>
        </div>

        {/* Horizontal Scroll Wrapper */}
        <div className="flex overflow-x-auto pb-4 gap-6 no-scrollbar snap-x snap-mandatory">
          {events.map((ev) => (
            <div
              key={ev._id}
              onClick={() => {
                setSelectedEvent(ev);
                setForm(f => ({ ...f, eventId: ev._id }));
                fetchVisitors(ev._id);
              }}
              className={`flex-none w-[300px] snap-start relative overflow-hidden p-5 rounded-[1.5rem] border-4 transition-all cursor-pointer group ${selectedEvent?._id === ev._id
                ? "border-orange-500 bg-white dark:bg-gray-800 shadow-xl"
                : "border-white dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm hover:border-slate-200 dark:hover:border-gray-600"
                }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`p-2 rounded-xl ${selectedEvent?._id === ev._id ? 'bg-orange-500 text-white' : 'bg-slate-100 dark:bg-gray-700 text-slate-400 dark:text-gray-400'}`}>
                  <Ticket size={20} />
                </div>
                <span className={`text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest ${ev.status === 'Ongoing' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                  }`}>
                  {ev.status || 'Announced'}
                </span>
              </div>

              <h3 className="font-black text-slate-800 dark:text-gray-100 text-base uppercase leading-tight mb-3 truncate">{ev.title}</h3>

              <div className="space-y-1.5 border-t dark:border-gray-700 pt-3 border-slate-50">
                <div className="flex items-center text-xs font-bold text-slate-500 dark:text-gray-400 gap-2">
                  <MapPin size={14} className="text-orange-500" />
                  <span className="truncate">{ev.address
                    || "General Office"}</span>
                </div>
                <div className="flex items-center text-xs font-bold text-slate-500 dark:text-gray-400 gap-2">
                  <Calendar size={14} className="text-orange-500" />
                  {new Date(ev.eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. VISITOR TABLE SECTION (Fills remaining space) */}
      <section className="flex-1 bg-white dark:bg-slate-900/60 rounded-2xl shadow-xl border overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="p-6 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/30 dark:bg-gray-900/50">
          <div className="flex items-center gap-3">
            <div className="bg-slate-900 text-white p-3 rounded-xl shadow-lg">
              <Users size={24} />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-800 dark:text-white uppercase leading-none">
                {selectedEvent ? selectedEvent.title : "Visitor Registry"}
              </h2>
              <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">
                {selectedEvent ? "Live Guest List" : "Select an event to view visitors"}
              </p>
              {selectedEvent && (
                <div className="flex flex-wrap items-center gap-3 mt-2">
                  <div className="flex items-center gap-1 text-[10px] font-bold text-slate-500 dark:text-gray-400 uppercase">
                    <MapPin size={12} className="text-orange-500" />
                    {selectedEvent.address || "General Office"}
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-bold text-slate-500 dark:text-gray-400 uppercase">
                    <Calendar size={12} className="text-orange-500" />
                    {new Date(selectedEvent.eventDate).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
          {selectedEvent && (
            <Button
              onClick={() => setShowModal(true)}
              className="bg-orange-500 hover:bg-orange-600 text-white font-black px-6 py-5 rounded-xl shadow-lg transition-transform active:scale-95 text-xs"
            >
              <Plus size={16} className="mr-2 stroke-[3px]" /> ADD VISITOR
            </Button>
          )}
        </div>

        <div className="overflow-x-auto rounded-2xl m-2">
          <Table className="min-w-[800px]">
            <TableHeader className="bg-orange-500 sticky top-0 z-10 dark:bg-gray-800">
              <TableRow className="border-none">
                <TableHead className="bg-orange-500 text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0">Token</TableHead>
                <TableHead className="bg-orange-500 text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0">Visitor Info</TableHead>
                <TableHead className="bg-orange-500 text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0">Location</TableHead>
                <TableHead className="bg-orange-500 text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0">Reason</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {!selectedEvent ? (
                <TableRow><TableCell colSpan={4} className="py-20 text-center text-slate-300 font-bold uppercase tracking-tighter border-r border-gray-100 dark:border-white/5">Please select an event from above</TableCell></TableRow>
              ) : loading ? (
                <TableRow><TableCell colSpan={4} className="py-20 text-center"><Loader2 className="animate-spin mx-auto text-orange-500" size={32} /></TableCell></TableRow>
              ) : visitors.length === 0 ? (
                <TableRow><TableCell colSpan={4} className="py-20 text-center text-slate-400 font-bold uppercase tracking-widest border-r border-gray-100 dark:border-white/5">No visitors registered yet</TableCell></TableRow>
              ) : (
                visitors.map((v) => (
                  <TableRow key={v._id} className="group dark:border-white/5 hover:bg-orange-50/50 dark:hover:bg-white/5 transition-colors border-b border-gray-100">
                    <TableCell className="px-6 py-4 border-r border-gray-100 dark:border-white/5 whitespace-nowrap">
                      <span className="text-xs font-mono text-gray-700 dark:text-gray-400 font-bold">VIS{v.tokenNo.toString().padStart(4, '0')}</span>
                    </TableCell>
                    <TableCell className="px-6 border-r border-gray-100 dark:border-white/5 whitespace-nowrap">
                      <div className="font-black text-slate-800 dark:text-gray-100 uppercase text-sm tracking-tight">{v.visitorName}</div>
                      <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 mt-0.5">
                        <Phone size={10} /> {v.phone}
                      </div>
                    </TableCell>
                    <TableCell className="px-6 border-r border-gray-100 dark:border-white/5 whitespace-nowrap">
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-700 dark:text-gray-300 uppercase text-xs">
                          {formatName(v.village?.name)}
                        </span>
                        <span className="text-[9px] font-black text-slate-300 uppercase">
                          {formatName(v.taluka?.name)}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="max-w-[200px] px-6 border-r border-gray-100 dark:border-white/5">
                      <p className="text-xs text-slate-500 dark:text-gray-400 italic leading-relaxed truncate">"{v.issue}"</p>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </section>

      {/* 3. MODAL (Keep previous logic) */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white dark:bg-gray-800 w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden relative border-[10px] border-white dark:border-gray-700 animate-in zoom-in-95 duration-200">
            <button onClick={() => setShowModal(false)} className="absolute top-6 right-6 p-2 bg-slate-100 dark:bg-gray-700 rounded-full text-slate-500 dark:text-gray-300 hover:text-red-500 z-10">
              <X size={18} />
            </button>
            <div className="bg-orange-500 p-8 text-white">
              <h2 className="text-2xl font-black italic uppercase tracking-tighter">Registration</h2>
              <p className="text-white/80 text-[10px] font-bold tracking-widest mt-1 uppercase">Event: {selectedEvent?.title}</p>

              <div className="flex gap-4 mt-3 text-white/90">
                <div className="flex items-center gap-1">
                  <MapPin size={12} />
                  <span className="text-[10px] font-bold uppercase tracking-wide">{selectedEvent?.address || "General Office"}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar size={12} />
                  <span className="text-[10px] font-bold uppercase tracking-wide">
                    {selectedEvent?.eventDate ? new Date(selectedEvent.eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : "Date N/A"}
                  </span>
                </div>
              </div>
            </div>

            <form onSubmit={handleRegister} className="p-8 space-y-5 ">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">Full Name</label>
                  <input required
                    placeholder="Enter Your Name"
                    className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none text-sm"
                    value={form.visitorName} onChange={e => setForm({ ...form, visitorName: e.target.value })} />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">Phone</label>
                  <input required
                    placeholder="Enter Your Phone Number"
                    className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none text-sm"
                    value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">Taluka</label>
                  <select required
                    className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 outline-none text-xs"
                    value={form.taluka} onChange={e => setForm({ ...form, taluka: e.target.value, village: "" })}>
                    <option value="">Select</option>
                    {talukas.map(t => <option key={t._id} value={t._id}>{formatName(t.name)}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">Village</label>
                  <select required disabled={!form.taluka}
                    className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 outline-none text-xs disabled:opacity-40"
                    value={form.village} onChange={e => setForm({ ...form, village: e.target.value })}>
                    <option value="">Select</option>
                    {villages.map(v => <option key={v._id} value={v._id}>{formatName(v.name)}</option>)}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">Reason</label>
                <textarea required rows={2}
                  placeholder="Enter Your Reason"
                  className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 outline-none focus:border-orange-500 font-medium text-sm italic"
                  value={form.issue} onChange={e => setForm({ ...form, issue: e.target.value })} />
              </div>

              <Button type="submit" className="w-full py-6 bg-orange-500 hover:bg-orange-600 text-white font-black rounded-xl shadow-lg shadow-orange-100 transition-transform active:scale-95" disabled={loading}>
                {loading ? <Loader2 className="animate-spin" /> : "COMPLETE REGISTRATION"}
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}