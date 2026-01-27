
"use client";

import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import {
  Plus,
  Edit2,
  Trash2,
  Search,
  FileText,
  X,
  Calendar,
  Filter,
  MapPin,
  User,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

/* ================= TYPES ================= */
interface Complainer {
  _id: string;
  name: any;
  phone?: string;
  taluka: any;
  village: any;
  createdAt?: string;
}

interface ComplaintSummary {
  _id: string;
  complaintId: string;
  subject: string;
  status: string;
  createdAt: string;
}

/* ================= AXIOS ================= */
const api = axios.create({
  baseURL: "http://localhost:4000/api",
});

api.interceptors.request.use((config) => {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/* ================= SAFE TEXT HELPER ================= */
const safeText = (value: any): string => {
  if (!value) return "";
  if (typeof value === "string" || typeof value === "number") return String(value);
  if (typeof value === "object") {
    if (value.en) return value.en;
    if (value.mr) return value.mr;
    if (value.name) return typeof value.name === 'object' ? (value.name.en || value.name.mr) : value.name;
  }
  return "";
};

export default function ComplainerPage() {
  const [complainers, setComplainers] = useState<Complainer[]>([]);
  const [complaints, setComplaints] = useState<ComplaintSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [search, setSearch] = useState("");
  
  // New Filter States
  const [selectedTaluka, setSelectedTaluka] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [editing, setEditing] = useState<Complainer | null>(null);
  const [selectedComplainer, setSelectedComplainer] = useState<Complainer | null>(null);

  const [form, setForm] = useState({ name: "", phone: "", taluka: "", village: "" });

  const fetchComplainers = async () => {
    try {
      setLoading(true);
      const res = await api.get("/complainers");
      setComplainers(res.data || []);
    } catch (err) {
      console.error("Failed to load complainers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchComplainers(); }, []);

  /* ================= DYNAMIC FILTER OPTIONS ================= */
  const talukaOptions = useMemo(() => {
    const list = complainers.map(c => safeText(c.taluka)).filter(t => t !== "");
    return ["All", ...Array.from(new Set(list))];
  }, [complainers]);

  /* ================= FILTERING LOGIC ================= */
  const filtered = complainers.filter((c) => {
    const name = safeText(c.name) || "Anonymous";
    const taluka = safeText(c.taluka);
    const matchesSearch = name.toLowerCase().includes(search.toLowerCase()) || (c.phone && c.phone.includes(search));
    const matchesTaluka = selectedTaluka === "All" || taluka === selectedTaluka;
    
    return matchesSearch && matchesTaluka;
  });

  /* ================= ACTIONS ================= */
  const openHistoryModal = async (c: Complainer) => {
    setSelectedComplainer(c);
    setShowHistoryModal(true);
    setLoadingHistory(true);
    try {
      const res = await api.get(`/complaints/by-complainer/${c._id}`);
      setComplaints(res.data?.data || []);
    } catch (err) {
      setComplaints([]);
    } finally {
      setLoadingHistory(false);
    }
  };

  const saveComplainer = async () => {
    try {
      setLoading(true);
      editing 
        ? await api.put(`/complainers/${editing._id}`, form)
        : await api.post("/complainers", form);
      setShowModal(false);
      fetchComplainers();
    } catch {
      alert("Save failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* HEADER & FILTERS */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 mb-6 shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-black flex items-center gap-2">
               Complainer Directory
            </h1>
            <p className="text-sm text-gray-500">Filter by taluka or search by name/phone</p>
          </div>

          <div className="flex flex-wrap gap-3 w-full md:w-auto">
            {/* Taluka Filter */}
            <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-xl">
              <Filter size={16} className="text-gray-400" />
              <select 
                className="bg-transparent border-none text-sm focus:ring-0 outline-none"
                value={selectedTaluka}
                onChange={(e) => setSelectedTaluka(e.target.value)}
              >
                {talukaOptions.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <div className="relative flex-1 md:flex-none">
              <Search className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                className="pl-10 h-11 w-full rounded-xl border bg-white dark:bg-gray-900"
                placeholder="Search name or phone..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <Button onClick={() => { setEditing(null); setForm({name:"", phone:"", taluka:"", village:""}); setShowModal(true); }}>
              <Plus size={16} className="mr-2" /> Add New
            </Button>
          </div>
        </div>
      </div>

      {/* DATA TABLE */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50 dark:bg-slate-900">
            <TableRow>
              <TableHead className="w-[80px]">Sr.</TableHead>
              <TableHead>Full Name</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Village / Taluka</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {filtered.length > 0 ? filtered.map((c, i) => {
              const name = safeText(c.name);
              return (
                <TableRow key={c._id} className="hover:bg-gray-50/50">
                  <TableCell className="font-medium text-gray-400">{i + 1}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                        <User size={14} />
                      </div>
                      <span className={!name ? "italic text-gray-400" : "font-semibold"}>
                        {name || "Anonymous"}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>{c.phone || "N/A"}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <MapPin size={14} className="text-blue-500" />
                      <span>{safeText(c.village) || "Unknown"}</span>
                      <span className="text-gray-300 mx-1">|</span>
                      <span className="font-medium">{safeText(c.taluka) || "Unknown"}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm" onClick={() => openHistoryModal(c)}>
                        <FileText size={14} className="mr-1"/> History
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => { setEditing(c); setForm({name: safeText(c.name), phone: c.phone || "", taluka: safeText(c.taluka), village: safeText(c.village)}); setShowModal(true); }}>
                        <Edit2 size={14} />
                      </Button>
                      <Button variant="ghost" size="icon" className="text-red-500" onClick={() => { if(window.confirm("Delete?")) api.delete(`/complainers/${c._id}`).then(fetchComplainers) }}>
                        <Trash2 size={14} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            }) : (
              <TableRow>
                <TableCell colSpan={5} className="h-32 text-center text-gray-400">
                  No complainers found for the selected criteria.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* MODAL FOR COMPLAINT HISTORY (As per your request) */}
      {showHistoryModal && selectedComplainer && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl">
            <div className="p-6 border-b flex justify-between items-center bg-slate-50 dark:bg-slate-900 rounded-t-2xl">
              <div>
                <h2 className="text-xl font-bold">Complaint History</h2>
                <p className="text-sm text-gray-500">{safeText(selectedComplainer.name) || "Anonymous"} • {safeText(selectedComplainer.village)}</p>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setShowHistoryModal(false)}>
                <X />
              </Button>
            </div>

            <div className="p-6 overflow-auto flex-1">
              {loadingHistory ? (
                <div className="space-y-4">
                  {[1,2,3].map(i => <div key={i} className="h-12 bg-gray-100 animate-pulse rounded-lg" />)}
                </div>
              ) : complaints.length === 0 ? (
                <div className="text-center py-12 text-gray-400">This user hasn't filed any complaints yet.</div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Complaint ID</TableHead>
                      <TableHead>Subject</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {complaints.map((c) => (
                      <TableRow key={c._id}>
                        <TableCell className="font-mono font-bold text-blue-600">{c.complaintId}</TableCell>
                        <TableCell>{c.subject}</TableCell>
                        <TableCell>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            c.status === 'Resolved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {c.status}
                          </span>
                        </TableCell>
                        <TableCell className="text-gray-500 flex items-center gap-1">
                          <Calendar size={12} />
                          {new Date(c.createdAt).toLocaleDateString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}



// "use client";

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Button } from "@/components/ui/button";
// import {
//   Plus,
//   Edit2,
//   Trash2,
//   Search,
//   FileText,
//   X,
//   Calendar,
// } from "lucide-react";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";

// /* ================= TYPES ================= */
// interface Complainer {
//   _id: string;
//   name: any;
//   phone?: string;
//   taluka: any;
//   village: any;
//   createdAt?: string;
// }

// interface ComplaintSummary {
//   _id: string;
//   complaintId: string;
//   subject: string;
//   status: string;
//   createdAt: string;
// }

// /* ================= AXIOS ================= */
// const api = axios.create({
//   baseURL: "http://localhost:4000/api",
// });

// api.interceptors.request.use((config) => {
//   const token =
//     typeof window !== "undefined" ? localStorage.getItem("token") : null;
//   if (token) {
//     config.headers = config.headers || {};
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// /* ================= SAFE TEXT ================= */
// const safeText = (value: any): string => {
//   if (!value) return "-";
//   if (typeof value === "string" || typeof value === "number")
//     return String(value);
//   if (typeof value === "object") {
//     if (typeof value.name === "string") return value.name;
//     if (typeof value.name === "object")
//       return value.name.en || value.name.mr || "-";
//     if (typeof value.en === "string") return value.en;
//     if (typeof value.mr === "string") return value.mr;
//   }
//   return "-";
// };

// /* ================= COMPONENT ================= */
// export default function ComplainerPage() {
//   const [complainers, setComplainers] = useState<Complainer[]>([]);
//   const [complaints, setComplaints] = useState<ComplaintSummary[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [loadingHistory, setLoadingHistory] = useState(false);
//   const [error, setError] = useState("");
//   const [search, setSearch] = useState("");

//   const [showModal, setShowModal] = useState(false);
//   const [showHistoryModal, setShowHistoryModal] = useState(false);

//   const [editing, setEditing] = useState<Complainer | null>(null);
//   const [selectedComplainer, setSelectedComplainer] =
//     useState<Complainer | null>(null);

//   const [form, setForm] = useState({
//     name: "",
//     phone: "",
//     taluka: "",
//     village: "",
//   });

//   /* ================= API ================= */
//   const fetchComplainers = async () => {
//     try {
//       setLoading(true);
//       const res = await api.get("/complainers");
//       setComplainers(res.data || []);
//     } catch (err: any) {
//       setError("Failed to load complainers");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchComplaintsByComplainer = async (complainerId: string) => {
//     try {
//       setLoadingHistory(true);
//       const res = await api.get(
//         `/complaints/by-complainer/${complainerId}`
//       );
//       setComplaints(res.data?.data || []);
//     } catch (err) {
//       setComplaints([]);
//     } finally {
//       setLoadingHistory(false);
//     }
//   };

//   useEffect(() => {
//     fetchComplainers();
//   }, []);

//   /* ================= FILTER ================= */
//   const filtered = complainers.filter(
//     (c) =>
//       safeText(c.name).toLowerCase().includes(search.toLowerCase()) ||
//       (c.phone && c.phone.includes(search))
//   );

//   /* ================= ACTIONS ================= */
//   const openCreateModal = () => {
//     setEditing(null);
//     setForm({ name: "", phone: "", taluka: "", village: "" });
//     setShowModal(true);
//   };

//   const openEditModal = (c: Complainer) => {
//     setEditing(c);
//     setForm({
//       name: safeText(c.name),
//       phone: c.phone || "",
//       taluka: safeText(c.taluka),
//       village: safeText(c.village),
//     });
//     setShowModal(true);
//   };

//   const openHistoryModal = (c: Complainer) => {
//     setSelectedComplainer(c);
//     fetchComplaintsByComplainer(c._id);
//     setShowHistoryModal(true);
//   };

//   const saveComplainer = async () => {
//     if (!form.name || !form.taluka || !form.village)
//       return alert("Required fields missing");

//     try {
//       setLoading(true);
//       editing
//         ? await api.put(`/complainers/${editing._id}`, form)
//         : await api.post("/complainers", form);

//       setShowModal(false);
//       fetchComplainers();
//     } catch {
//       alert("Save failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const deleteComplainer = async (id: string) => {
//     if (!window.confirm("Delete this complainer?")) return;
//     try {
//       await api.delete(`/complainers/${id}`);
//       fetchComplainers();
//     } catch {
//       alert("Delete failed");
//     }
//   };

//   /* ================= UI ================= */
//   return (
//     <div className="p-6 min-h-screen bg-gray-50 dark:bg-gray-900">
//       {/* HEADER */}
//       <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 flex justify-between items-center mb-6">
//         <div>
//           <h1 className="text-2xl font-black">Complainer Management</h1>
//           <p className="text-sm text-gray-500">
//             View complaint history & manage complainers
//           </p>
//         </div>

//         <div className="flex gap-3">
//           <div className="relative">
//             <Search className="absolute left-3 top-3 text-gray-400" size={18} />
//             <input
//               className="pl-10 h-11 rounded-xl border"
//               placeholder="Search..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//             />
//           </div>

//           <Button onClick={openCreateModal}>
//             <Plus size={16} className="mr-2" /> Add
//           </Button>
//         </div>
//       </div>

//       {/* TABLE */}
//       <div className="bg-white dark:bg-gray-800 rounded-xl overflow-auto max-h-[70vh]">
//         <Table>
//           <TableHeader className="bg-orange-500">
//             <TableRow>
//               <TableHead className="text-white">#</TableHead>
//               <TableHead className="text-white">Name</TableHead>
//               <TableHead className="text-white">Phone</TableHead>
//               <TableHead className="text-white">Location</TableHead>
//               <TableHead className="text-white">Actions</TableHead>
//             </TableRow>
//           </TableHeader>

//           <TableBody>
//             {filtered.map((c, i) => (
//               <TableRow key={c._id}>
//                 <TableCell>{i + 1}</TableCell>
//                 <TableCell>{safeText(c.name)}</TableCell>
//                 <TableCell>{c.phone || "-"}</TableCell>
//                 <TableCell>
//                   {safeText(c.taluka)} / {safeText(c.village)}
//                 </TableCell>
//                 <TableCell className="flex gap-2">
//                   <Button size="icon" onClick={() => openHistoryModal(c)}>
//                     <FileText size={16} />
//                   </Button>
//                   <Button size="icon" onClick={() => openEditModal(c)}>
//                     <Edit2 size={16} />
//                   </Button>
//                   <Button
//                     size="icon"
//                     variant="destructive"
//                     onClick={() => deleteComplainer(c._id)}
//                   >
//                     <Trash2 size={16} />
//                   </Button>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </div>

//       {/* ================= HISTORY MODAL ================= */}
//       {showHistoryModal && selectedComplainer && (
//         <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
//           <div className="bg-white rounded-xl w-[900px] max-h-[80vh] p-6 overflow-auto">
//             <div className="flex justify-between items-center mb-4">
//               <h2 className="text-xl font-bold">
//                 Complaint History — {safeText(selectedComplainer.name)}
//               </h2>
//               <Button size="icon" onClick={() => setShowHistoryModal(false)}>
//                 <X />
//               </Button>
//             </div>

//             {loadingHistory ? (
//               <p>Loading...</p>
//             ) : complaints.length === 0 ? (
//               <p className="text-gray-500">No complaints found</p>
//             ) : (
//               <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead>ID</TableHead>
//                     <TableHead>Subject</TableHead>
//                     <TableHead>Status</TableHead>
//                     <TableHead>Date</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {complaints.map((c) => (
//                     <TableRow key={c._id}>
//                       <TableCell>{c.complaintId}</TableCell>
//                       <TableCell>{c.subject}</TableCell>
//                       <TableCell>{c.status}</TableCell>
//                       <TableCell className="flex items-center gap-2">
//                         <Calendar size={14} />
//                         {new Date(c.createdAt).toLocaleDateString()}
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
