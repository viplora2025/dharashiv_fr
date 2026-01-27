
// "use client";

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Sun, Moon, Search, Edit2, Trash2, X } from "lucide-react";
// import { Button } from "@/components/ui/button";

// /* ================= TYPES ================= */
// interface Event {
//   _id: string;
//   title: string;
//   eventDate: string;
//   startTime: string;
//   endTime: string;
//   address: string | null;
//   maxTokens: number;
//   status: string;
// }

// /* ================= COMPONENT ================= */
// export default function EventPage() {
//   const [events, setEvents] = useState<Event[]>([]);
//   const [search, setSearch] = useState("");
//   const [darkMode, setDarkMode] = useState(true);

//   const [showModal, setShowModal] = useState(false);
//   const [editingEvent, setEditingEvent] = useState<Event | null>(null);

//   const [form, setForm] = useState({
//     title: "",
//     eventDate: "",
//     startTime: "",
//     endTime: "",
//     address: "",
//     maxTokens: 0,
//   });

//   /* ================= FETCH EVENTS ================= */
//   const fetchEvents = async () => {
//     const res = await axios.get("http://localhost:4000/api/events");
//     setEvents(res.data.data || []);
//   };

//   useEffect(() => {
//     fetchEvents();
//   }, []);

//   /* ================= SEARCH ================= */
//   const filteredEvents = events.filter(
//     (e) =>
//       e.title.toLowerCase().includes(search.toLowerCase()) ||
//       (e.address || "").toLowerCase().includes(search.toLowerCase())
//   );

//   /* ================= OPEN MODAL ================= */
//   const openModal = (event?: Event) => {
//     if (event) {
//       setEditingEvent(event);
//       setForm({
//         title: event.title,
//         eventDate: event.eventDate.split("T")[0],
//         startTime: event.startTime,
//         endTime: event.endTime,
//         address: event.address || "",
//         maxTokens: event.maxTokens,
//       });
//     } else {
//       setEditingEvent(null);
//       setForm({
//         title: "",
//         eventDate: "",
//         startTime: "",
//         endTime: "",
//         address: "",
//         maxTokens: 0,
//       });
//     }
//     setShowModal(true);
//   };

//   /* ================= SUBMIT ================= */
//   const submitEvent = async () => {
//     const payload = {
//       ...form,
//       eventDate: new Date(form.eventDate).toISOString(),
//     };

//     if (editingEvent) {
//       await axios.put(
//         `http://localhost:4000/api/events/${editingEvent._id}`,
//         payload
//       );
//     } else {
//       await axios.post("http://localhost:4000/api/events", payload);
//     }

//     setShowModal(false);
//     fetchEvents();
//   };

//   /* ================= DELETE ================= */
//   const deleteEvent = async (id: string) => {
//     if (!confirm("Delete this event?")) return;
//     await axios.delete(`http://localhost:4000/api/events/${id}`);
//     fetchEvents();
//   };

//   /* ================= THEME ================= */
//   const bg = darkMode ? "bg-gray-900 text-white" : "bg-orange-50 text-black";
//   const card = darkMode ? "bg-gray-800" : "bg-white";
//   const border = darkMode ? "border-gray-700" : "border-gray-300";

//   /* ================= UI ================= */
//   return (
//     <div className={`min-h-screen p-6 ${bg}`}>
//       {/* ===== HEADER ===== */}
//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-2xl font-bold">Events</h1>
//         <Button
//           size="icon"
//           variant="outline"
//           className="border-orange-500 text-orange-500"
//           onClick={() => setDarkMode(!darkMode)}
//         >
//           {darkMode ? <Sun /> : <Moon />}
//         </Button>
//       </div>

//       {/* ===== ACTION BAR ===== */}
//       <div className="flex justify-between items-center gap-4 mb-4">
//         <div className="relative w-full max-w-sm">
//           <Search className="absolute left-3 top-2.5 text-orange-500" size={18} />
//           <input
//             className={`w-full pl-10 py-2 rounded border ${border} ${card}`}
//             placeholder="Search events..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />
//         </div>

//         <Button variant="defaultOrange" onClick={() => openModal()}>
//           Add Event
//         </Button>
//       </div>

//       {/* ===== TABLE ===== */}
//       <div className={`rounded-lg border ${border} ${card}`}>
//         <table className="w-full text-sm">
//           <thead>
//             <tr className="border-b">
//               <th className="p-3 text-left">Title</th>
//               <th>Date</th>
//               <th>Time</th>
//               <th>Address</th>
//               <th>Tokens</th>
//               <th>Status</th>
//               <th className="text-right p-3">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredEvents.map((e) => (
//               <tr key={e._id} className="border-b">
//                 <td className="p-3">{e.title}</td>
//                 <td>{new Date(e.eventDate).toLocaleDateString()}</td>
//                 <td>
//                   {e.startTime} – {e.endTime}
//                 </td>
//                 <td>{e.address || "-"}</td>
//                 <td>{e.maxTokens}</td>
//                 <td>{e.status}</td>
//                 <td className="p-3">
//                   <div className="flex justify-end gap-2">
//                     <Button
//                       size="icon"
//                       variant="outline"
//                       className="border-orange-500 text-orange-500"
//                       onClick={() => openModal(e)}
//                     >
//                       <Edit2 />
//                     </Button>
//                     <Button
//                       size="icon"
//                       variant="outline"
//                       className="border-orange-500 text-orange-500"
//                       onClick={() => deleteEvent(e._id)}
//                     >
//                       <Trash2 />
//                     </Button>
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* ===== MODAL ===== */}
//       {showModal && (
//         <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
//           <div className={`w-96 p-6 rounded-lg relative ${card}`}>
//             <button
//               className="absolute top-3 right-3 text-orange-500"
//               onClick={() => setShowModal(false)}
//             >
//               <X />
//             </button>

//             <h2 className="text-xl font-bold mb-4">
//               {editingEvent ? "Edit Event" : "Add Event"}
//             </h2>

//             <input
//               className="w-full border p-2 mb-2"
//               placeholder="Title"
//               value={form.title}
//               onChange={(e) => setForm({ ...form, title: e.target.value })}
//             />

//             <input
//               type="date"
//               className="w-full border p-2 mb-2"
//               value={form.eventDate}
//               onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
//             />

//             <div className="flex gap-2 mb-2">
//               <input
//                 type="time"
//                 className="w-full border p-2"
//                 value={form.startTime}
//                 onChange={(e) =>
//                   setForm({ ...form, startTime: e.target.value })
//                 }
//               />
//               <input
//                 type="time"
//                 className="w-full border p-2"
//                 value={form.endTime}
//                 onChange={(e) =>
//                   setForm({ ...form, endTime: e.target.value })
//                 }
//               />
//             </div>

//             <input
//               className="w-full border p-2 mb-2"
//               placeholder="Address"
//               value={form.address}
//               onChange={(e) => setForm({ ...form, address: e.target.value })}
//             />

//             <input
//               type="number"
//               className="w-full border p-2 mb-4"
//               placeholder="Max Tokens"
//               value={form.maxTokens}
//               onChange={(e) =>
//                 setForm({ ...form, maxTokens: Number(e.target.value) })
//               }
//             />

//             <Button
//               className="w-full"
//               variant="defaultOrange"
//               onClick={submitEvent}
//             >
//               Submit
//             </Button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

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

/* ================= COMPONENT ================= */
export default function EventPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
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
    const res = await API.get("/events");
    setEvents(res.data?.data || []);
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  /* ================= FILTER ================= */
  const filteredEvents = events.filter(
    (e) =>
      e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (e.address || "").toLowerCase().includes(searchTerm.toLowerCase())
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

    if (editingEvent) {
      await API.put(`/events/${editingEvent._id}`, payload);
    } else {
      await API.post("/events", payload);
    }

    setShowModal(false);
    fetchEvents();
  };

  /* ================= DELETE ================= */
  const deleteEvent = async (id: string) => {
    if (!confirm("Delete this event?")) return;
    await API.delete(`/events/${id}`);
    fetchEvents();
  };

  /* ================= STATUS UPDATE ================= */
  const updateStatus = async (
    id: string,
    status: Event["status"]
  ) => {
    await API.patch(`/events/${id}/status`, { status });
    fetchEvents();
  };

  /* ================= UI ================= */
  return (
    <div className="p-6 flex flex-col gap-6 dark:bg-gray-900 dark:text-gray-100">

      {/* ================= HEADER ================= */}
      <div
        className="flex justify-between items-center p-6 rounded-3xl
        bg-white border border-orange-50 shadow-sm
        dark:bg-slate-900/70 dark:backdrop-blur-xl"
      >
        <div>
          <h1 className="text-2xl font-black">Event Management</h1>
          <p className="text-sm text-gray-400 dark:text-gray-300">
            Manage public events
          </p>
        </div>
      </div>

      {/* ================= SEARCH + ADD ================= */}
      <div className="flex justify-between items-center gap-4">
        <div className="relative w-72">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={18}
          />
          <input
            className="h-12 w-full pl-10 pr-4 rounded-2xl border
            focus:border-orange-500 focus:outline-none
            dark:bg-blue-900/60"
            placeholder="Search event..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <Button
          variant="defaultOrange"
          className="rounded-[18px] px-6 h-12 font-bold"
          onClick={() => openModal()}
        >
          <Plus size={20} /> Add Event
        </Button>
      </div>

      {/* ================= TABLE ================= */}
      <div className="border rounded-lg overflow-auto bg-white dark:bg-slate-900/60">
        <table className="w-full text-sm">
          <thead className="bg-orange-400 dark:bg-blue-900/60">
            <tr>
              {[
                "Event Name",
                "Date",
                "Time",
                "Address",
                "Tokens",
                "Status",
                "Actions",
              ].map((h) => (
                <th
                  key={h}
                  className="px-6 py-3 text-left text-white uppercase text-[10px]"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {filteredEvents.map((e) => (
              <tr
                key={e._id}
                className="border-b hover:bg-orange-50/40 dark:hover:bg-gray-700"
              >
                <td className="px-6 py-4 font-bold">{e.title}</td>
                <td>{new Date(e.eventDate).toLocaleDateString()}</td>
                <td>{e.startTime} – {e.endTime}</td>
                <td>{e.address || "-"}</td>
                <td>{e.maxTokens}</td>

                {/* STATUS */}
                <td>
                  <select
                    value={e.status}
                    onChange={(ev) =>
                      updateStatus(
                        e._id,
                        ev.target.value as Event["status"]
                      )
                    }
                    className="border rounded px-2 py-1 bg-transparent"
                  >
                    {[
                      "Announced",
                      "Ongoing",
                      "Completed",
                      "Cancelled",
                    ].map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>

                {/* ACTIONS */}
                <td className="px-6">
                  <div className="flex gap-2 justify-end">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-orange-500"
                      onClick={() => openModal(e)}
                    >
                      <Edit2 size={16} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-orange-500"
                      onClick={() => deleteEvent(e._id)}
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================= MODAL ================= */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl w-full max-w-md relative">
            <button
              className="absolute top-4 right-4 text-orange-500"
              onClick={() => setShowModal(false)}
            >
              <X />
            </button>

            <h2 className="text-2xl font-black mb-6">
              {editingEvent ? "Update Event" : "Create Event"}
            </h2>

            <input
              placeholder="Event Name"
              className="w-full border p-3 mb-3 rounded-xl"
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
            />

            <input
              type="date"
              className="w-full border p-3 mb-3 rounded-xl"
              value={form.eventDate}
              onChange={(e) =>
                setForm({ ...form, eventDate: e.target.value })
              }
            />

            <div className="flex gap-2 mb-3">
              <input
                type="time"
                className="w-full border p-3 rounded-xl"
                value={form.startTime}
                onChange={(e) =>
                  setForm({ ...form, startTime: e.target.value })
                }
              />
              <input
                type="time"
                className="w-full border p-3 rounded-xl"
                value={form.endTime}
                onChange={(e) =>
                  setForm({ ...form, endTime: e.target.value })
                }
              />
            </div>

            <input
              placeholder="Address"
              className="w-full border p-3 mb-3 rounded-xl"
              value={form.address}
              onChange={(e) =>
                setForm({ ...form, address: e.target.value })
              }
            />

            <input
              type="number"
              placeholder="Max Tokens"
              className="w-full border p-3 mb-6 rounded-xl"
              value={form.maxTokens}
              onChange={(e) =>
                setForm({
                  ...form,
                  maxTokens: Number(e.target.value),
                })
              }
            />

            <Button
              variant="defaultOrange"
              className="w-full h-14 rounded-xl font-black"
              onClick={submitEvent}
            >
              Save Event
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
