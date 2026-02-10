
"use client";

import React, { useEffect, useState } from "react";
import API from "@/lib/api";
import { Button } from "@/components/ui/button";
import {
  Plus,
  Edit2,
  Trash2,
  Search,
  X,
  ChevronDown
} from "lucide-react";

/* ================= TYPES ================= */
interface Event {
  _id: string;
  title: string;
  eventDate: string;
  startTime: string;
  endTime: string;
  address: string | null;
  maxTokens: number;
  status: "Announced" | "Ongoing" | "Completed" | "Cancelled";
}

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

/* ================= COMPONENT ================= */
export default function EventPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeSearchTerm, setActiveSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);

  const [form, setForm] = useState({
    title: "",
    eventDate: "",
    startTime: "",
    endTime: "",
    address: "",
    maxTokens: 0,
  });

  /* ================= FETCH ================= */
  const fetchEvents = async () => {
    try {
      const res = await API.get("/events");
      setEvents(res.data?.data || []);
    } catch (error) {
      console.error("Failed to fetch events", error);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  /* ================= FILTER ================= */
  const filteredEvents = events.filter(
    (e) =>
      e.title.toLowerCase().includes(activeSearchTerm.toLowerCase()) ||
      (e.address || "").toLowerCase().includes(activeSearchTerm.toLowerCase())
  );

  /* ================= MODAL ================= */
  const openModal = (event?: Event) => {
    if (event) {
      setEditingEvent(event);
      setForm({
        title: event.title,
        eventDate: event.eventDate.split("T")[0],
        startTime: event.startTime,
        endTime: event.endTime,
        address: event.address || "",
        maxTokens: event.maxTokens,
      });
    } else {
      setEditingEvent(null);
      setForm({
        title: "",
        eventDate: "",
        startTime: "",
        endTime: "",
        address: "",
        maxTokens: 0,
      });
    }
    setShowModal(true);
  };

  /* ================= SUBMIT ================= */
  const submitEvent = async () => {
    const payload = {
      ...form,
      eventDate: new Date(form.eventDate).toISOString(),
    };

    try {
      if (editingEvent) {
        await API.put(`/events/${editingEvent._id}`, payload);
      } else {
        await API.post("/events", payload);
      }
      setShowModal(false);
      fetchEvents();
    } catch (error) {
      console.error("Failed to save event", error);
      alert("Failed to save event");
    }
  };

  /* ================= DELETE ================= */
  const deleteEvent = async (id: string) => {
    if (!confirm("Delete this event?")) return;
    try {
      await API.delete(`/events/${id}`);
      fetchEvents();
    } catch (error) {
      console.error("Failed to delete event", error);
    }
  };

  /* ================= STATUS UPDATE ================= */
  const updateStatus = async (
    id: string,
    status: Event["status"]
  ) => {
    try {
      await API.put(`/events/${id}`, { status });
      fetchEvents();
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  /* ================= UI ================= */
  return (
    <div className="p-6 flex flex-col gap-6 animate-in fade-in duration-500">

      {/* ================= HEADER ================= */}
      <div
        className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-6 rounded-[25px]
        bg-white border border-orange-50 shadow-sm
        dark:bg-slate-900/70 dark:backdrop-blur-xl dark:border-white/10 dark:shadow-[0_0_20px_rgba(0,0,0,0.2)]"
      >
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Event Management</h1>
          <p className="text-sm font-medium text-gray-400 dark:text-gray-300">
            Manage public events and ceremonies
          </p>
        </div>

        {/* ================= SEARCH + ADD ================= */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full md:w-auto">
          {/* Search Bar */}
          <div className="relative w-full sm:w-64">
            <input
              type="text"
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="h-12 w-full pl-10 pr-10 text-black rounded-2xl 
              border border-gray-300 
              bg-white
              focus:border-orange-500 focus:outline-none
              dark:bg-blue-900/60 dark:text-white dark:border-white/10"
            />

            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-300" size={18} />
            {searchTerm && (
              <button
                onClick={() => {
                  setSearchTerm("");
                  setActiveSearchTerm("");
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-300"
              >
                <X size={18} />
              </button>
            )}
          </div>

          {/* search button */}
          <Button
            variant="defaultOrange"
            className="rounded-[18px] px-6 h-12 flex gap-2 font-bold bg-orange-400 hover:bg-orange-400 text-white active:scale-95 dark:bg-blue-600 dark:hover:bg-blue-500 dark:text-white"
            onClick={() => setActiveSearchTerm(searchTerm)}
          >
            <span className="font-bold ">
              Search
            </span>
          </Button>



          <Button
            variant="defaultOrange"
            className="rounded-xl px-4 h-12 font-bold shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:scale-[1.02] transition-all bg-orange-500 hover:bg-orange-600 text-white dark:bg-blue-600 dark:hover:bg-blue-500 dark:shadow-none"
            onClick={() => openModal()}
          >
            <Plus size={18} className="mr-2" /> Add Event
          </Button>
        </div>
      </div>



      {/* ================= TABLE ================= */}
      <div className="border rounded-2xl overflow-hidden overflow-x-auto bg-white dark:bg-slate-900/60 shadow-xl border-gray-100 dark:border-white/5">
        <Table className="w-full table-auto">
          <TableHeader className="bg-orange-500 sticky top-0 z-10 dark:bg-gray-800">
            <TableRow className="border-none border-gray-100 dark:border-white/5">
              <TableHead className="bg-orange-500 min-w-[200px] text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0">Event Name</TableHead>
              <TableHead className="bg-orange-500 min-w-[140px] text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0">Date</TableHead>
              <TableHead className="bg-orange-500 min-w-[160px] text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0">Time</TableHead>
              <TableHead className="bg-orange-500 min-w-[200px] text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0">Address</TableHead>
              <TableHead className="bg-orange-500 min-w-[100px] text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0">Tokens</TableHead>
              <TableHead className="bg-orange-500 min-w-[150px] text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0">Status</TableHead>
              <TableHead className="bg-orange-500 w-[100px] text-white dark:bg-slate-800 px-6 text-center border-r border-white/20 last:border-r-0">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {filteredEvents.map((e) => (
              <TableRow
                key={e._id}
                className="dark:border-white/5 hover:bg-orange-50/50 dark:hover:bg-white/5 transition-colors border-b border-gray-100 group"
              >
                <TableCell className="font-bold text-gray-800 dark:text-gray-100 border-r border-gray-100 dark:border-white/5 px-6 py-4">
                  {e.title}
                </TableCell>
                <TableCell className="font-medium text-gray-600 dark:text-gray-300 border-r border-gray-100 dark:border-white/5 px-6 py-4">
                  {new Date(e.eventDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                </TableCell>
                <TableCell className="text-gray-500 dark:text-gray-400 font-medium border-r border-gray-100 dark:border-white/5 px-6 py-4 whitespace-nowrap">
                  {e.startTime} – {e.endTime}
                </TableCell>
                <TableCell className="text-gray-600 dark:text-gray-300 border-r border-gray-100 dark:border-white/5 px-6 py-4">
                  <div className="max-w-[200px] truncate" title={e.address || ""}>{e.address || "-"}</div>
                </TableCell>
                <TableCell className="border-r border-gray-100 dark:border-white/5 px-6 py-4">
                  <span className="bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300 px-3 py-1 rounded-full text-xs font-bold">
                    {e.maxTokens}
                  </span>
                </TableCell>

                {/* STATUS */}
                <TableCell className="border-r border-gray-100 dark:border-white/5 px-6 py-4">
                  <div className="relative w-fit">
                    <select
                      value={e.status}
                      onChange={(ev) => updateStatus(e._id, ev.target.value as Event["status"])}
                      className={`appearance-none pl-3 pr-8 py-1.5 rounded-full text-xs font-black uppercase tracking-wide border-2 bg-transparent cursor-pointer outline-none transition-colors
                          ${e.status === 'Ongoing' ? 'border-green-500 text-green-600 dark:text-green-400' :
                          e.status === 'Completed' ? 'border-blue-500 text-blue-600 dark:text-blue-400' :
                            e.status === 'Cancelled' ? 'border-red-500 text-red-600 dark:text-red-400' :
                              'border-orange-400 text-orange-600 dark:text-orange-400'
                        }`}
                    >
                      {["Announced", "Ongoing", "Completed", "Cancelled"].map((s) => (
                        <option key={s} value={s} className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                          {s}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={14}
                      className={`absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none ${e.status === 'Ongoing' ? 'text-green-600 dark:text-green-400' :
                        e.status === 'Completed' ? 'text-blue-600 dark:text-blue-400' :
                          e.status === 'Cancelled' ? 'text-red-600 dark:text-red-400' :
                            'text-orange-600 dark:text-orange-400'
                        }`}
                    />
                  </div>
                </TableCell>

                {/* ACTIONS */}
                <TableCell className="border-r border-gray-100 dark:border-white/5 px-6 py-4 text-center">
                  <div className="flex gap-2 justify-center">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-500/20 rounded-full"
                      onClick={() => openModal(e)}
                    >
                      <Edit2 size={16} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/20 rounded-full"
                      onClick={() => deleteEvent(e._id)}
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {filteredEvents.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-12 text-gray-400 font-medium border-gray-100 dark:border-white/5">
                  No events found matching your search.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* ================= MODAL ================= */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg p-8 rounded-[35px] shadow-2xl relative border border-white/20 dark:border-white/10 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
            <button
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
              onClick={() => setShowModal(false)}
            >
              <X className="text-gray-400 dark:text-gray-300" size={20} />
            </button>

            <h2 className="text-3xl font-black mb-1 text-gray-900 dark:text-white">
              {editingEvent ? "Update Event" : "New Event"}
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-8">
              {editingEvent ? "Modify event details" : "Schedule a new upcoming event"}
            </p>

            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 ml-1">Event Title</label>
                <input
                  placeholder="e.g. Annual Sports Meet"
                  className="w-full bg-gray-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-orange-500 dark:focus:border-orange-500 rounded-2xl h-12 px-4 font-bold text-gray-900 dark:text-white outline-none transition-all dark:placeholder-gray-600"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 ml-1">Date</label>
                  <input
                    type="date"
                    className="w-full bg-gray-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-orange-500 dark:focus:border-orange-500 rounded-2xl h-12 px-4 font-medium text-gray-900 dark:text-white outline-none transition-all"
                    value={form.eventDate}
                    onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 ml-1">Tokens</label>
                  <input
                    type="number"
                    placeholder="Count"
                    className="w-full bg-gray-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-orange-500 dark:focus:border-orange-500 rounded-2xl h-12 px-4 font-medium text-gray-900 dark:text-white outline-none transition-all"
                    value={form.maxTokens}
                    onChange={(e) => setForm({ ...form, maxTokens: Number(e.target.value) })}
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-1 space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 ml-1">Start Time</label>
                  <input
                    type="time"
                    className="w-full bg-gray-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-orange-500 dark:focus:border-orange-500 rounded-2xl h-12 px-4 font-medium text-gray-900 dark:text-white outline-none transition-all"
                    value={form.startTime}
                    onChange={(e) => setForm({ ...form, startTime: e.target.value })}
                  />
                </div>
                <div className="flex-1 space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 ml-1">End Time</label>
                  <input
                    type="time"
                    className="w-full bg-gray-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-orange-500 dark:focus:border-orange-500 rounded-2xl h-12 px-4 font-medium text-gray-900 dark:text-white outline-none transition-all"
                    value={form.endTime}
                    onChange={(e) => setForm({ ...form, endTime: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 ml-1">Location</label>
                <input
                  placeholder="Venue Address"
                  className="w-full bg-gray-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-orange-500 dark:focus:border-orange-500 rounded-2xl h-12 px-4 font-medium text-gray-900 dark:text-white outline-none transition-all"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                />
              </div>

              <Button
                variant="defaultOrange"
                className="w-full h-14 rounded-[20px] font-black text-lg shadow-xl shadow-orange-500/20 mt-4 bg-orange-500 hover:bg-orange-600 text-white dark:bg-blue-600 dark:hover:bg-blue-500 dark:shadow-none"
                onClick={submitEvent}
              >
                {editingEvent ? "Save Changes" : "Create Event"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
