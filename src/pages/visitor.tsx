

// "use client";

// import React, { useEffect, useState, useCallback } from "react";
// import axios from "axios";
// import { Button } from "@/components/ui/button";
// import { X, Loader2, Plus, Ticket, Users, MapPin, Phone, User } from "lucide-react";
// import {
//   Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
// } from "@/components/ui/table";

// /* ================= TYPES & INTERFACES ================= */
// interface Translation {
//   en: string;
//   mr: string;
// }

// // Flexible type: can be a string or an object with en/mr keys
// type MultilingualText = string | Translation;

// interface Visitor {
//   _id: string;
//   visitorName: string;
//   phone: string;
//   issue: string;
//   tokenNo: number;
//   taluka: { name: MultilingualText };
//   village: { name: MultilingualText };
// }

// interface LocationItem {
//   _id: string;
//   name: MultilingualText;
// }

// const API_BASE = "http://localhost:4000/api";

// export default function VisitorRegistration() {
//   const [events, setEvents] = useState<any[]>([]);
//   const [selectedEvent, setSelectedEvent] = useState<any | null>(null);
//   const [visitors, setVisitors] = useState<Visitor[]>([]);
//   const [talukas, setTalukas] = useState<LocationItem[]>([]);
//   const [villages, setVillages] = useState<LocationItem[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [showModal, setShowModal] = useState(false);

//   const [form, setForm] = useState({
//     eventId: "",
//     visitorName: "",
//     phone: "",
//     taluka: "",
//     village: "",
//     issue: "",
//     tokenNo: "",
//   });

//   /* ================= HELPER FUNCTION ================= */
//   // This prevents the "Objects are not valid as a React child" error
//   const formatName = (data: MultilingualText | undefined): string => {
//     if (!data) return "N/A";
//     if (typeof data === "string") return data;
//     return data.en || data.mr || "N/A";
//   };

//   const getAuthConfig = () => {
//     const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
//     return { headers: { Authorization: `Bearer ${token}` } };
//   };

//   /* ================= API CALLS ================= */
//   const loadInitialData = async () => {
//     try {
//       const config = getAuthConfig();
//       const [evRes, talRes] = await Promise.all([
//         axios.get(`${API_BASE}/events`, config),
//         axios.get(`${API_BASE}/talukas/get-all`, config)
//       ]);
//       setEvents(evRes.data.data || []);
//       setTalukas(talRes.data.data || []);
//     } catch (err) {
//       console.error("Initialization Error:", err);
//     }
//   };

//   useEffect(() => { loadInitialData(); }, []);

//   useEffect(() => {
//     const loadVillages = async () => {
//       if (!form.taluka) { setVillages([]); return; }
//       try {
//         const res = await axios.get(`${API_BASE}/villages/by2-taluka/${form.taluka}`, getAuthConfig());
//         setVillages(res.data.data || []);
//       } catch (err) { setVillages([]); }
//     };
//     loadVillages();
//   }, [form.taluka]);

//   const fetchVisitors = useCallback(async (eventId: string) => {
//     setLoading(true);
//     try {
//       const res = await axios.get(`${API_BASE}/visitors/event/${eventId}`, getAuthConfig());
//       setVisitors(res.data.data || []);
//     } catch (err) { setVisitors([]); }
//     finally { setLoading(false); }
//   }, []);

//   const handleRegister = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       await axios.post(`${API_BASE}/visitors`, form, getAuthConfig());
//       setShowModal(false);
//       setForm({ ...form, visitorName: "", phone: "", issue: "", tokenNo: "" });
//       if (selectedEvent) fetchVisitors(selectedEvent._id);
//     } catch (err) {
//       alert("Registration failed. Please check fields.");
//     } finally { setLoading(false); }
//   };

//   return (
//     <div className="p-8 max-w-6xl mx-auto bg-slate-50 min-h-screen">

//       {/* EVENT SELECTION */}
//       <div className="mb-10">
//         <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
//           <Ticket className="text-orange-500" /> ACTIVE EVENTS
//         </h2>
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//           {events.map((ev) => (
//             <button
//               key={ev._id}
//               onClick={() => { setSelectedEvent(ev); setForm(f => ({...f, eventId: ev._id})); fetchVisitors(ev._id); }}
//               className={`p-4 rounded-xl text-left border-2 transition-all ${
//                 selectedEvent?._id === ev._id ? "border-orange-500 bg-white shadow-md" : "border-slate-200 bg-white"
//               }`}
//             >
//               <div className="font-bold uppercase text-slate-700">{ev.title}</div>
//               <div className="text-xs text-slate-400">{new Date(ev.eventDate).toLocaleDateString()}</div>
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* VISITOR LIST */}
//       {selectedEvent && (
//         <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
//           <div className="p-6 border-b flex justify-between items-center bg-slate-50/50">
//             <h3 className="font-bold flex items-center gap-2">
//               <Users className="text-orange-500" size={20} /> VISITOR LIST
//             </h3>
//             <Button onClick={() => setShowModal(true)} className="bg-orange-600 hover:bg-orange-700 rounded-lg">
//               <Plus size={18} className="mr-2" /> New Entry
//             </Button>
//           </div>

//           <Table>
//             <TableHeader className="bg-slate-50">
//               <TableRow>
//                 <TableHead className="w-20">Token</TableHead>
//                 <TableHead>Visitor Details</TableHead>
//                 <TableHead>Location</TableHead>
//                 <TableHead>Issue</TableHead>
//               </TableRow>
//             </TableHeader>
//             <TableBody>
//               {visitors.map((v) => (
//                 <TableRow key={v._id}>
//                   <TableCell className="font-black text-orange-600">#{v.tokenNo}</TableCell>
//                   <TableCell>
//                     <div className="font-bold text-slate-700">{v.visitorName}</div>
//                     <div className="text-xs text-slate-400">{v.phone}</div>
//                   </TableCell>
//                   <TableCell className="text-sm">
//                     {/* FIXED: Using formatName to handle objects safely */}
//                     {formatName(v.taluka?.name)} - {formatName(v.village?.name)}
//                   </TableCell>
//                   <TableCell className="text-slate-500 text-sm italic">{v.issue}</TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </div>
//       )}

//       {/* ENTRY MODAL */}
//       {showModal && (
//         <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
//           <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl p-8 relative">
//             <button onClick={() => setShowModal(false)} className="absolute top-6 right-6 text-slate-400 hover:text-slate-600">
//               <X size={24} />
//             </button>

//             <h2 className="text-2xl font-black text-slate-800 mb-6 uppercase italic">Visitor Registration</h2>

//             <form onSubmit={handleRegister} className="space-y-4">
//               <div className="space-y-1">
//                 <label className="text-xs font-bold text-slate-400 ml-1">VISITOR NAME</label>
//                 <input required className="w-full border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none transition-colors"
//                   value={form.visitorName} onChange={e => setForm({...form, visitorName: e.target.value})} />
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-1">
//                   <label className="text-xs font-bold text-slate-400 ml-1">PHONE</label>
//                   <input required className="w-full border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none"
//                     value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
//                 </div>
//                 <div className="space-y-1">
//                   <label className="text-xs font-bold text-slate-400 ml-1">TOKEN NO</label>
//                   <input required type="number" className="w-full border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none"
//                     value={form.tokenNo} onChange={e => setForm({...form, tokenNo: e.target.value})} />
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-1">
//                   <label className="text-xs font-bold text-slate-400 ml-1">TALUKA</label>
//                   <select required className="w-full border-2 border-slate-100 rounded-xl p-3 bg-white outline-none"
//                     value={form.taluka} onChange={e => setForm({...form, taluka: e.target.value, village: ""})}>
//                     <option value="">Select</option>
//                     {talukas.map(t => (
//                       <option key={t._id} value={t._id}>{formatName(t.name)}</option>
//                     ))}
//                   </select>
//                 </div>
//                 <div className="space-y-1">
//                   <label className="text-xs font-bold text-slate-400 ml-1">VILLAGE</label>
//                   <select required disabled={!form.taluka} className="w-full border-2 border-slate-100 rounded-xl p-3 bg-white outline-none disabled:opacity-50"
//                     value={form.village} onChange={e => setForm({...form, village: e.target.value})}>
//                     <option value="">Select</option>
//                     {villages.map(v => (
//                       <option key={v._id} value={v._id}>{formatName(v.name)}</option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               <div className="space-y-1">
//                 <label className="text-xs font-bold text-slate-400 ml-1">ISSUE / REASON</label>
//                 <textarea required rows={3} className="w-full border-2 border-slate-100 rounded-xl p-3 outline-none focus:border-orange-500"
//                   value={form.issue} onChange={e => setForm({...form, issue: e.target.value})} />
//               </div>

//               <Button type="submit" className="w-full py-6 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-2xl shadow-lg shadow-orange-200" disabled={loading}>
//                 {loading ? <Loader2 className="animate-spin" /> : "COMPLETE REGISTRATION"}
//               </Button>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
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
  location: string;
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

const API_BASE = "http://localhost:4000/api";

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
                  <span className="truncate">{ev.location || "General Office"}</span>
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
          <Table>
            <TableHeader className="bg-orange-500 sticky top-0 z-10 dark:bg-gray-800">
              <TableRow className="border-none">
                <TableHead className="bg-orange-500 text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0">Token</TableHead>
                <TableHead className="bg-orange-500 text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0">Visitor Info</TableHead>
                <TableHead className="bg-orange-500 text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0">Location</TableHead>
                <TableHead className="bg-orange-500 text-white dark:bg-slate-800 px-6">Reason</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {!selectedEvent ? (
                <TableRow><TableCell colSpan={4} className="py-20 text-center text-slate-300 font-bold uppercase tracking-tighter">Please select an event from above</TableCell></TableRow>
              ) : loading ? (
                <TableRow><TableCell colSpan={4} className="py-20 text-center"><Loader2 className="animate-spin mx-auto text-orange-500" size={32} /></TableCell></TableRow>
              ) : visitors.length === 0 ? (
                <TableRow><TableCell colSpan={4} className="py-20 text-center text-slate-400 font-bold uppercase tracking-widest">No visitors registered yet</TableCell></TableRow>
              ) : (
                visitors.map((v) => (
                  <TableRow key={v._id} className="group dark:border-white/5 hover:bg-orange-50/50 dark:hover:bg-white/5 transition-colors border-b border-gray-100">
                    <TableCell className="px-6 py-4">
                      <span className="bg-orange-50 text-orange-600 px-3 py-1 rounded-lg font-black text-sm">#{v.tokenNo}</span>
                    </TableCell>
                    <TableCell className="px-6">
                      <div className="font-black text-slate-800 dark:text-gray-100 uppercase text-sm tracking-tight">{v.visitorName}</div>
                      <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 mt-0.5">
                        <Phone size={10} /> {v.phone}
                      </div>
                    </TableCell>
                    <TableCell className="px-6">
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-700 dark:text-gray-300 uppercase text-xs">
                          {formatName(v.village?.name)}
                        </span>
                        <span className="text-[9px] font-black text-slate-300 uppercase">
                          {formatName(v.taluka?.name)}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="max-w-[200px] px-6">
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
            <div className="bg-slate-900 dark:bg-black p-8 text-white">
              <h2 className="text-2xl font-black italic uppercase tracking-tighter">Registration</h2>
              <p className="text-slate-400 text-[10px] font-bold tracking-widest mt-1 uppercase">Event: {selectedEvent?.title}</p>
            </div>

            <form onSubmit={handleRegister} className="p-8 space-y-5">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Full Name</label>
                <input required className="w-full bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none font-bold text-sm"
                  value={form.visitorName} onChange={e => setForm({ ...form, visitorName: e.target.value })} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Phone</label>
                  <input required className="w-full bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none font-bold text-sm"
                    value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Token No</label>
                  <input required type="number" className="w-full bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none font-bold text-sm"
                    value={form.tokenNo} onChange={e => setForm({ ...form, tokenNo: e.target.value })} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Taluka</label>
                  <select required className="w-full bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 outline-none font-bold text-xs"
                    value={form.taluka} onChange={e => setForm({ ...form, taluka: e.target.value, village: "" })}>
                    <option value="">Select</option>
                    {talukas.map(t => <option key={t._id} value={t._id}>{formatName(t.name)}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Village</label>
                  <select required disabled={!form.taluka} className="w-full bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 outline-none font-bold text-xs disabled:opacity-40"
                    value={form.village} onChange={e => setForm({ ...form, village: e.target.value })}>
                    <option value="">Select</option>
                    {villages.map(v => <option key={v._id} value={v._id}>{formatName(v.name)}</option>)}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Reason</label>
                <textarea required rows={2} className="w-full bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 outline-none focus:border-orange-500 font-medium text-sm italic"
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