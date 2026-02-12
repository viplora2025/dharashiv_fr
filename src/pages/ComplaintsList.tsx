// // // //comaplainer form 


// "use client";

// import React, { useEffect, useState } from "react";
// import API from "@/lib/api";
// import axios from "axios"; // Ensure axios is imported or use your API instance
// import { Button } from "@/components/ui/button";
// import { X, Plus, Trash2, Edit2, Search, MapPin, Eye } from "lucide-react";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";

// // --- TYPES ---
// interface NameLoc {
//   en: string;
//   mr: string;
// }

// interface Complainer {
//   _id: string;
//   complainerId: string;
//   name: string;
//   phone: string;
//   taluka: { _id: string; name: NameLoc };
//   village: { _id: string; name: NameLoc };
// }

// export default function ComplainerPage() {
//   const [complainers, setComplainers] = useState<Complainer[]>([]);
//   const [talukas, setTalukas] = useState<any[]>([]);
//   const [villages, setVillages] = useState<any[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [searchTerm, setSearchTerm] = useState("");

//   // Modal & Form State
//   const [showModal, setShowModal] = useState(false);
//   const [editingId, setEditingId] = useState<string | null>(null);
//   const [selectedComplaint, setSelectedComplaint] = useState<any>(null); // State for viewing details
//   const [form, setForm] = useState({
//     name: "",
//     phone: "",
//     taluka: "", 
//     village: "", 
//   });

//   // --- FETCH DATA ---
//   const fetchData = async () => {
//     setLoading(true);
//     try {
//       const [compRes, talRes] = await Promise.all([
//         API.get("/complainers"),
//         API.get("/talukas/get-all"),
//       ]);
//       setComplainers(compRes.data?.data || []);
//       setTalukas(talRes.data?.data || []);
//     } catch (err) {
//       console.error("Fetch Error:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchVillages = async (talukaObjectId: string) => {
//     if (!talukaObjectId) {
//       setVillages([]);
//       return;
//     }
//     try {
//       const res = await API.get(`/villages/by2-taluka/${talukaObjectId}`);
//       setVillages(res.data?.data || []);
//     } catch (err) {
//       console.error("Error fetching villages:", err);
//       setVillages([]);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   // --- HANDLERS ---
//   const handleSubmit = async () => {
//     if (!form.name || !form.phone || !form.taluka || !form.village) {
//       alert("Please fill all fields");
//       return;
//     }
//     try {
//       if (editingId) {
//         await API.put(`/complainers/${editingId}`, form);
//       } else {
//         await API.post("/complainers", form);
//       }
//       setShowModal(false);
//       fetchData();
//     } catch (err: any) {
//       alert(err.response?.data?.message || "Error saving data");
//     }
//   };

//   const deleteItem = async (id: string) => {
//     if (!confirm("Are you sure?")) return;
//     try {
//       await API.delete(`/complainers/${id}`);
//       fetchData();
//     } catch (err) {
//       alert("Delete failed");
//     }
//   };

//    const loadComplaintDetails = async (id: string) => {
//   setLoading(true);
//   try {
//     // 1. Fetch Complainer Profile
//     const profileRes = await API.get(`/complainers/${id}`);
//     const profileData = profileRes.data?.data || profileRes.data;

//     // 2. Fetch all complaints to filter for this user
//     // Note: If your backend has an endpoint like /complaints?complainer={id}, use that instead!
//     const complaintsRes = await API.get("/complaints");
//     const allComplaints = complaintsRes.data?.data || [];

//     // Filter complaints where complainer._id matches the current ID
//     const userComplaints = allComplaints.filter(
//       (c: any) => c.complainer?._id === id
//     );

//     setSelectedComplaint({
//       profile: profileData,
//       complaints: userComplaints
//     });

//     setShowDetailModal(true); // Open the new detail modal
//   } catch (err) {
//     console.error("Error loading details:", err);
//     alert("Failed to load details");
//   } finally {
//     setLoading(false);
//   }
// };


//   const openEditModal = async (item: Complainer) => {
//     setEditingId(item._id);
//     setForm({
//       name: item.name,
//       phone: item.phone,
//       taluka: item.taluka._id,
//       village: item.village._id,
//     });
//     await fetchVillages(item.taluka._id);
//     setShowModal(true);
//   };

//   const filteredData = complainers.filter((c) =>
//     c.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     c.phone?.includes(searchTerm)
//   );

//   return (
//     <div className="p-6 flex flex-col gap-6 dark:bg-gray-900 min-h-screen">
//       {/* HEADER */}
//       <div className="flex flex-col md:flex-row justify-between items-center p-6 rounded-3xl bg-white border dark:bg-slate-900/70 dark:border-white/10 shadow-sm">
//         <div>
//           <h1 className="text-2xl font-black dark:text-white">Complainer Directory</h1>
//           <p className="text-sm text-gray-400">Manage citizen profiles</p>
//         </div>
//         <div className="flex gap-3 mt-4 md:mt-0">
//           <div className="relative">
//             <input
//               type="text"
//               placeholder="Search..."
//               className="h-12 pl-10 pr-4 rounded-2xl border bg-gray-50 outline-none focus:border-orange-500 dark:bg-blue-900/20 dark:text-white"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//             <Search className="absolute left-3 top-3 text-gray-400" size={18} />
//           </div>
//           <Button
//             onClick={() => {
//               setEditingId(null);
//               setForm({ name: "", phone: "", taluka: "", village: "" });
//               setVillages([]);
//               setShowModal(true);
//             }}
//             className="rounded-2xl h-12 bg-orange-500 hover:bg-orange-600 font-bold"
//           >
//             <Plus size={20} className="mr-1" /> Add New
//           </Button>
//         </div>
//       </div>

//       {/* TABLE */}
//       <div className="border rounded-2xl overflow-hidden bg-white dark:bg-slate-900/60 shadow-xl">
//         <Table>
//           <TableHeader className="bg-orange-400 dark:bg-gray-800">
//             <TableRow>
//               <TableHead className="text-white font-bold px-6">ID</TableHead>
//               <TableHead className="text-white font-bold px-6">Name</TableHead>
//               <TableHead className="text-white font-bold px-6">Phone</TableHead>
//               <TableHead className="text-white font-bold px-6">Location</TableHead>
//               <TableHead className="text-white font-bold text-right px-6">Actions</TableHead>
//             </TableRow>
//           </TableHeader>
//           <TableBody>
//             {loading ? (
//               <TableRow><TableCell colSpan={5} className="text-center py-10">Loading...</TableCell></TableRow>
//             ) : (
//               filteredData.map((item) => (
//                 <TableRow key={item._id} className="dark:border-white/5 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
//                   <TableCell className="text-xs font-mono text-gray-400 px-6">{item.complainerId}</TableCell>
//                   <TableCell className="font-bold px-6 dark:text-gray-200">{item.name}</TableCell>
//                   <TableCell className="px-6">{item.phone}</TableCell>
//                   <TableCell className="px-6">
//                     <div className="flex items-center gap-2">
//                       <MapPin size={14} className="text-orange-400" />
//                       <div className="flex flex-col text-xs">
//                         <span className="font-bold">{item.taluka?.name?.en}</span>
//                         <span className="text-orange-500 uppercase">{item.village?.name?.en}</span>
//                       </div>
//                     </div>
//                   </TableCell>
//                   <TableCell className="text-right px-6">
//                     <div className="flex justify-end gap-2">
//                       <Button 
//                         variant="outline" 
//                         size="sm" 
//                         onClick={() => loadComplaintDetails(item._id)} 
//                         className="rounded-xl border-orange-500 text-orange-600 hover:bg-orange-50"
//                       >
//                         <Eye size={16} className="mr-1" /> View
//                       </Button>
//                       <Button variant="ghost" size="icon" onClick={() => openEditModal(item)} className="text-blue-500">
//                         <Edit2 size={16} />
//                       </Button>
//                       <Button variant="ghost" size="icon" onClick={() => deleteItem(item._id)} className="text-red-500">
//                         <Trash2 size={16} />
//                       </Button>
//                     </div>
//                   </TableCell>
//                 </TableRow>
//               ))
//             )}
//           </TableBody>
//         </Table>
//       </div>


//       {/* CREATE/EDIT MODAL */}
//       {showModal && (
//         <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50">
//           <div className="bg-white dark:bg-slate-900 p-8 rounded-[32px] w-full max-w-md border dark:border-white/10">
//             <div className="flex justify-between mb-6">
//               <h2 className="text-2xl font-black dark:text-white">{editingId ? "Edit" : "New"} Complainer</h2>
//               <button onClick={() => setShowModal(false)}><X className="text-gray-400" /></button>
//             </div>

//             <div className="space-y-4">
//               <input
//                 className="w-full bg-gray-100 dark:bg-white/5 rounded-2xl h-14 px-5 outline-none focus:ring-2 ring-orange-500 dark:text-white"
//                 placeholder="Full Name"
//                 value={form.name}
//                 onChange={(e) => setForm({ ...form, name: e.target.value })}
//               />
//               <input
//                 className="w-full bg-gray-100 dark:bg-white/5 rounded-2xl h-14 px-5 outline-none focus:ring-2 ring-orange-500 dark:text-white"
//                 placeholder="Phone Number"
//                 value={form.phone}
//                 onChange={(e) => setForm({ ...form, phone: e.target.value })}
//               />

//               <div className="grid grid-cols-2 gap-4">
//                 <select
//                   className="w-full bg-gray-100 dark:bg-white/10 rounded-2xl h-14 px-4 text-sm font-bold dark:text-white"
//                   value={form.taluka}
//                   onChange={(e) => {
//                     const id = e.target.value;
//                     setForm({ ...form, taluka: id, village: "" });
//                     fetchVillages(id);
//                   }}
//                 >
//                   <option value="">Taluka</option>
//                   {talukas.map((t) => (
//                     <option key={t._id} value={t._id}>{t.name.en}</option>
//                   ))}
//                 </select>

//                 <select
//                   className="w-full bg-gray-100 dark:bg-white/10 rounded-2xl h-14 px-4 text-sm font-bold dark:text-white disabled:opacity-50"
//                   value={form.village}
//                   disabled={!form.taluka}
//                   onChange={(e) => setForm({ ...form, village: e.target.value })}
//                 >
//                   <option value="">Village</option>
//                   {villages.map((v) => (
//                     <option key={v._id} value={v._id}>{v.name.en}</option>
//                   ))}
//                 </select>
//               </div>

//               <Button
//                 className="w-full bg-orange-500 h-14 rounded-2xl font-black text-white"
//                 onClick={handleSubmit}
//               >
//                 {editingId ? "Update" : "Create"}
//               </Button>
//             </div>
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
import { X, Plus, Trash2, Edit2, Search, MapPin, Eye, Calendar, Phone, User } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ComplaintDetailModal, type Complaint as ComplaintType, type Status } from "@/components/complaints/ComplaintDetailModal";

// --- TYPES ---
interface NameLoc {
  en: string;
  mr: string;
}

interface Complainer {
  _id: string;
  complainerId: string;
  name: string;
  phone: string;
  taluka: { _id: string; name: NameLoc };
  village: { _id: string; name: NameLoc };
}

export default function ComplainerPage() {
  const [complainers, setComplainers] = useState<Complainer[]>([]);
  const [talukas, setTalukas] = useState<any[]>([]);
  const [villages, setVillages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeSearchTerm, setActiveSearchTerm] = useState("");

  // Modal & Form State
  const [showModal, setShowModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false); // Added this
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedComplaint, setSelectedComplaint] = useState<any>(null); // This holds complainer profile + list of complaints

  // Active Complaint Detail Modal State
  const [activeComplaintDetail, setActiveComplaintDetail] = useState<ComplaintType | null>(null);
  const [loadingComplaintHistory, setLoadingComplaintHistory] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    taluka: "",
    village: "",
  });

  // --- FETCH DATA ---
  const fetchData = async () => {
    setLoading(true);
    try {
      const [compRes, talRes] = await Promise.all([
        API.get("/complainers"),
        API.get("/talukas/get-all"),
      ]);
      setComplainers(compRes.data?.data || []);
      setTalukas(talRes.data?.data || []);
    } catch (err) {
      console.error("Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchVillages = async (talukaObjectId: string) => {
    if (!talukaObjectId) {
      setVillages([]);
      return;
    }
    try {
      const res = await API.get(`/villages/by2-taluka/${talukaObjectId}`);
      setVillages(res.data?.data || []);
    } catch (err) {
      console.error("Error fetching villages:", err);
      setVillages([]);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // --- HANDLERS ---
  const handleSubmit = async () => {
    if (!form.name || !form.phone || !form.taluka || !form.village) {
      alert("Please fill all fields");
      return;
    }
    try {
      if (editingId) {
        await API.put(`/complainers/${editingId}`, form);
      } else {
        await API.post("/complainers", form);
      }
      setShowModal(false);
      fetchData();
    } catch (err: any) {
      alert(err.response?.data?.message || "Error saving data");
    }
  };

  const deleteItem = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    try {
      await API.delete(`/complainers/${id}`);
      fetchData();
    } catch (err) {
      alert("Delete failed");
    }
  };

  const loadComplaintDetails = async (id: string) => {
    setLoading(true);
    try {
      // 1. Fetch Complainer Profile based on your ID response format
      const profileRes = await API.get(`/complainers/${id}`);
      const profileData = profileRes.data?.data || profileRes.data;

      // 2. Fetch all complaints
      const complaintsRes = await API.get("/complaints");
      const allComplaints = complaintsRes.data?.data || [];

      // Filter complaints where complainer._id matches the current ID
      const userComplaints = allComplaints.filter(
        (c: any) => c.complainer?._id === id
      );

      setSelectedComplaint({
        profile: profileData,
        complaints: userComplaints
      });

      setShowDetailModal(true);
    } catch (err) {
      console.error("Error loading details:", err);
    } finally {
      setLoading(false);
    }
  };

  const openEditModal = async (item: Complainer) => {
    setEditingId(item._id);
    setForm({
      name: item.name,
      phone: item.phone,
      taluka: item.taluka._id,
      village: item.village._id,
    });
    await fetchVillages(item.taluka._id);
    setShowModal(true);
  };

  // --- ACTIVE COMPLAINT HANDLERS ---
  const openActiveComplaint = async (id: string) => {
    try {
      const res = await API.get(`/complaints/${id}`);
      const full = res?.data?.data ?? res?.data;
      setShowDetailModal(false); // Close the profile modal
      setActiveComplaintDetail(full);
      fetchActiveComplaintHistory(id);
    } catch (err) {
      console.error("Error loading complaint details:", err);
    }
  };

  const fetchActiveComplaintHistory = async (id: string) => {
    try {
      setLoadingComplaintHistory(true);
      const res = await API.get(`/complaints/${id}/chat`);
      const history = Array.isArray(res.data) ? res.data : Array.isArray(res.data?.data) ? res.data.data : [];

      setActiveComplaintDetail((prev) => {
        if (prev) {
          return { ...prev, history };
        }
        return prev;
      });
    } catch {
      setActiveComplaintDetail((prev) => (prev ? { ...prev, history: [] } : prev));
    } finally {
      setLoadingComplaintHistory(false);
    }
  };

  const handleSendMessage = async (message: string, file?: File) => {
    if ((!message.trim() && !file) || !activeComplaintDetail) return;
    try {
      if (file) {
        const formData = new FormData();
        formData.append("message", message);
        formData.append("media", file);
        await API.post(`/complaints/${activeComplaintDetail._id}/chat`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await API.post(`/complaints/${activeComplaintDetail._id}/chat`, { message });
      }
      // Refresh both full details (for attachments) and history
      const [updatedComplaintRes, historyRes] = await Promise.all([
        API.get(`/complaints/${activeComplaintDetail._id}`),
        API.get(`/complaints/${activeComplaintDetail._id}/chat`)
      ]);

      const updatedComplaint = updatedComplaintRes?.data?.data ?? updatedComplaintRes?.data;
      const updatedHistory = Array.isArray(historyRes.data) ? historyRes.data : Array.isArray(historyRes.data?.data) ? historyRes.data.data : [];

      setActiveComplaintDetail({ ...updatedComplaint, history: updatedHistory });
    } catch { console.error("Message send failed"); }
  };

  const handleStatusChange = async (newStatus: Status) => {
    if (!activeComplaintDetail) return;
    try {
      await API.put(`/complaints/${activeComplaintDetail._id}/status`, { status: newStatus });
      setActiveComplaintDetail({ ...activeComplaintDetail, status: newStatus });

      // Also update the list in the background if possible (optional but good UI)
      if (selectedComplaint && selectedComplaint.complaints) {
        const updatedComplaints = selectedComplaint.complaints.map((c: any) =>
          c._id === activeComplaintDetail._id ? { ...c, status: newStatus } : c
        );
        setSelectedComplaint({ ...selectedComplaint, complaints: updatedComplaints });
      }
    } catch { console.error("Status update failed"); }
  };

  const filteredData = complainers.filter((c) =>
    c.name?.toLowerCase().includes(activeSearchTerm.toLowerCase()) ||
    c.phone?.includes(activeSearchTerm)
  );

  return (
    <div className="p-6 flex flex-col gap-6 min-h-screen">
      {/* ... (existing header and table code remains unchanged) ... */}
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-center p-6 rounded-3xl bg-white border dark:bg-slate-900/70 dark:border-white/10 shadow-sm">
        <div>
          <h1 className="text-2xl font-black text-black dark:text-white">Complainer Directory</h1>
          <p className="text-sm text-gray-400">Manage citizen profiles</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 mt-4 md:mt-0 w-full md:w-auto">
          <div className="relative flex-grow md:flex-grow-0">
            <input
              type="text"
              placeholder="Search..."
              className="h-12 w-full md:w-64 pl-10 pr-4 rounded-2xl border bg-white outline-none text-black focus:border-orange-500 dark:bg-blue-900/20 dark:text-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="absolute left-3 top-3 text-gray-400" size={18} />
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
            className="rounded-[18px] px-6 h-12 flex gap-2 font-bold bg-orange-400 hover:bg-orange-400 text-white active:scale-95 dark:bg-blue-900/60 dark:hover:bg-blue-900/50 dark:text-white"
            onClick={() => setActiveSearchTerm(searchTerm)}
          >
            <span className="font-bold ">
              Search
            </span>
          </Button>

          <Button
            onClick={() => {
              setEditingId(null);
              setForm({ name: "", phone: "", taluka: "", village: "" });
              setVillages([]);
              setShowModal(true);
            }}
            className="rounded-2xl h-12 bg-orange-500 hover:bg-orange-600 font-bold dark:bg-blue-900/60 dark:hover:bg-blue-900/50"
          >
            <Plus size={20} className="mr-1" /> Add New
          </Button>
        </div>
      </div>

      {/* TABLE */}
      <div className="border rounded-2xl overflow-hidden overflow-x-auto bg-white dark:bg-slate-900/60 shadow-xl border-gray-100 dark:border-white/5">
        <Table className="min-w-[1000px]">
          <TableHeader className="bg-orange-400 sticky top-0 z-10 bg-orange-500 dark:bg-gray-800">
            <TableRow className="border-none">
              <TableHead className="bg-orange-500 w-36 dark:bg-slate-800 px-6 border-r border-gray-100 dark:border-white/5 whitespace-nowrap text-center">ID</TableHead>
              <TableHead className="bg-orange-500 dark:bg-slate-800 px-6 border-r border-gray-100 dark:border-white/5 whitespace-nowrap text-center">Name</TableHead>
              <TableHead className="bg-orange-500 dark:bg-slate-800 px-6 border-r border-gray-100 dark:border-white/5 whitespace-nowrap text-center">Phone</TableHead>
              <TableHead className="bg-orange-500 dark:bg-slate-800 px-6 text-nowrap border-r border-gray-100 dark:border-white/5 whitespace-nowrap text-center">Location</TableHead>
              <TableHead className="bg-orange-500 dark:bg-slate-800 px-4 text-center w-32 border-r border-gray-100 dark:border-white/5 whitespace-nowrap">View</TableHead>
              <TableHead className="bg-orange-500 w-36 dark:bg-slate-800 px-6 border-r border-gray-100 dark:border-white/5 whitespace-nowrap text-center">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading && !showDetailModal ? (
              <TableRow><TableCell colSpan={6} className="text-center py-10 font-bold text-orange-500">Loading...</TableCell></TableRow>
            ) : (
              filteredData.map((item) => (
                <TableRow key={item._id} className="dark:border-white/5 hover:bg-orange-50/50 dark:hover:bg-white/5 transition-colors border-b border-gray-100">
                  <TableCell className="text-xs font-bold text-gray-700 dark:text-gray-400 px-6 border-r border-gray-100 dark:border-white/5 whitespace-nowrap">{item.complainerId}</TableCell>
                  <TableCell className="font-bold px-6 text-gray-900 dark:text-gray-100 border-r border-gray-100 dark:border-white/5 whitespace-nowrap">{item.name}</TableCell>
                  <TableCell className="px-6 text-gray-700 dark:text-gray-300 font-medium border-r border-gray-100 dark:border-white/5 whitespace-nowrap">{item.phone}</TableCell>
                  <TableCell className="px-6 border-r border-gray-100 dark:border-white/5 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <MapPin size={14} className="text-orange-400 shrink-0" />
                      <div className="flex flex-col">
                        <span className="font-bold text-gray-700 dark:text-gray-200 text-sm">{item.taluka?.name?.en}</span>
                        <span className="text-orange-500 font-bold dark:text-white uppercase text-[10px]">{item.village?.name?.en}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="px-6 text-center border-r border-gray-100 dark:border-white/5 whitespace-nowrap">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => loadComplaintDetails(item._id)}
                      className="rounded-xl border border-orange-100 bg-white text-orange-600 hover:bg-orange-50 hover:text-orange-600 dark:bg-blue-700/60 dark:text-white dark:border-white/20 dark:hover:bg-blue-600 h-8 px-4 font-bold text-xs"
                    >
                      <Eye size={16} className="mr-1" /> View
                    </Button>
                  </TableCell>
                  <TableCell className="text-center px-6 border-r border-gray-100 dark:border-white/5 whitespace-nowrap">
                    <div className="flex justify-center gap-2">
                      <Button variant="ghost" size="icon" onClick={() => openEditModal(item)} className="text-blue-400 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-500/10 rounded-full transition-colors">
                        <Edit2 size={16} />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => deleteItem(item._id)} className="text-red-500 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10 rounded-full transition-colors">
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* DETAIL CARD MODAL */}
      {showDetailModal && selectedComplaint && (
        <div className="fixed inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-sm flex justify-center items-center z-[60] p-4 animate-in fade-in duration-200">
          <div className="bg-white/95 dark:bg-slate-900/60 backdrop-blur-2xl w-full max-w-2xl rounded-[35px] overflow-hidden shadow-2xl border border-white/20 dark:border-white/10 flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">

            {/* Header Profile Section */}
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 dark:from-slate-800 dark:to-slate-900 p-8 text-white relative shrink-0">
              <button
                onClick={() => setShowDetailModal(false)}
                className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
              <div className="flex items-start gap-6">
                <div className="h-20 w-20 rounded-3xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                  <User size={40} className="text-white" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-orange-100 font-mono text-sm tracking-wider">{selectedComplaint.profile.complainerId}</span>
                  <h2 className="text-3xl font-black capitalize leading-none mb-1">{selectedComplaint.profile.name}</h2>
                  <div className="flex flex-wrap gap-x-4 gap-y-2 mt-2 text-sm text-orange-50">
                    <span className="flex items-center gap-1.5"><MapPin size={14} className="opacity-70" /> {selectedComplaint.profile.village.name.en}, {selectedComplaint.profile.taluka.name.en}</span>
                    <span className="flex items-center gap-1.5"><Phone size={14} className="opacity-70" /> {selectedComplaint.profile.phone}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Complaints List Section */}
            <div className="p-8 overflow-y-auto bg-gray-50/50 dark:bg-slate-800/30 flex-1 custom-scrollbar">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl text-black font-black dark:text-white">History</h3>
                <div className="px-4 py-1.5 bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400 rounded-2xl text-xs font-black uppercase tracking-widest">
                  {selectedComplaint.complaints.length} Records
                </div>
              </div>

              {selectedComplaint.complaints.length > 0 ? (
                <div className="grid gap-4">
                  {selectedComplaint.complaints.map((cmp: any) => (
                    <div
                      key={cmp._id}
                      onClick={() => openActiveComplaint(cmp._id)}
                      className="bg-white dark:bg-slate-900/60 p-6 rounded-[24px] border dark:border-white/5 shadow-sm hover:shadow-md transition-all cursor-pointer hover:border-orange-500/50 group"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex flex-col">
                          <span className="font-mono text-[10px] text-orange-500 font-bold uppercase tracking-tighter">{cmp.complaintId}</span>
                          <div className="flex items-center gap-2 mt-1">
                            <Calendar size={12} className="text-gray-400" />
                            <span className="text-[11px] text-gray-400 font-medium">
                              {new Date(cmp.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                            </span>
                          </div>
                        </div>
                        <span className={`text-[10px] uppercase px-3 py-1 rounded-full font-black ${cmp.status === 'open'
                          ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400'
                          : 'bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400'
                          }`}>
                          {cmp.status}
                        </span>
                      </div>

                      <h4 className="font-black text-gray-800 dark:text-gray-100 text-lg mb-2 leading-snug group-hover:text-orange-500 transition-colors">{cmp.subject}</h4>

                      <div className="flex items-center gap-2 pt-4 border-t dark:border-white/5">
                        <div className="h-6 w-6 rounded-lg bg-gray-100 dark:bg-white/10 flex items-center justify-center">
                          <div className="h-2 w-2 rounded-full bg-orange-500" />
                        </div>
                        <p className="text-xs font-bold text-gray-500 dark:text-gray-400 truncate">
                          {cmp.department.name.en}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-white dark:bg-slate-900/40 rounded-[32px] border-2 border-dashed dark:border-white/5">
                  <p className="text-gray-400 font-bold">No registered complaints found.</p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-6 border-t dark:border-white/5 flex justify-end bg-white/50 dark:bg-slate-900/20 shrink-0">
              <Button
                onClick={() => setShowDetailModal(false)}
                className="rounded-2xl px-10 h-12 bg-gray-900 dark:bg-white dark:text-black font-black hover:opacity-90 transition-opacity"
              >
                Close Profile
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* ACTIVE COMPLAINT DETAIL MODAL */}
      {activeComplaintDetail && (
        <ComplaintDetailModal
          complaint={activeComplaintDetail}
          onClose={() => setActiveComplaintDetail(null)}
          onStatusChange={handleStatusChange}
          onSendMessage={handleSendMessage}
          loadingHistory={loadingComplaintHistory}
        />
      )}

      {/* CREATE/EDIT MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white dark:bg-gray-800 w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden relative border-[10px] border-white dark:border-gray-700 animate-in zoom-in-95 duration-200">
            <button
              className="absolute top-6 right-6 p-2 bg-slate-100 dark:bg-gray-700 rounded-full text-slate-500 dark:text-gray-300 hover:text-red-500 z-10"
              onClick={() => setShowModal(false)}
            >
              <X size={18} />
            </button>

            <div className="p-8 pb-0">
              <h2 className="text-2xl font-black italic uppercase tracking-tighter text-black dark:text-white">
                {editingId ? "Update Complainer" : "New Complainer"}
              </h2>
              <p className="text-[10px] font-bold tracking-widest mt-1 uppercase text-slate-400 dark:text-gray-500">
                {editingId ? "Edit complainer details" : "Register a new complainer"}
              </p>
            </div>

            <div className="p-8 space-y-5">
              <div className="space-y-1">
                <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">Full Name</label>
                <input
                  className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none text-sm font-bold"
                  placeholder="e.g. Rahul Deshmukh"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">Phone Number</label>
                <input
                  className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none text-sm font-bold"
                  placeholder="e.g. 9876543210"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">Taluka</label>
                  <div className="relative">
                    <select
                      className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none text-sm font-bold appearance-none cursor-pointer"
                      value={form.taluka}
                      onChange={(e) => {
                        const id = e.target.value;
                        setForm((prev) => ({ ...prev, taluka: id, village: "" }));
                        fetchVillages(id);
                      }}
                    >
                      <option value="">Select Taluka</option>
                      {talukas.map((t) => (
                        <option key={t._id} value={t._id}>{t.name.en}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">Village</label>
                  <div className="relative">
                    <select
                      className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none text-sm font-bold appearance-none cursor-pointer disabled:opacity-50"
                      value={form.village}
                      disabled={!form.taluka}
                      onChange={(e) => setForm({ ...form, village: e.target.value })}
                    >
                      <option value="">Select Village</option>
                      {villages.map((v) => (
                        <option key={v._id} value={v._id}>{v.name.en}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <Button
                className="w-full py-6 bg-orange-500 hover:bg-orange-600 dark:bg-blue-900/60 dark:hover:bg-blue-900/50 text-white font-black rounded-xl transition-transform active:scale-95 text-sm"
                onClick={handleSubmit}
              >
                {editingId ? "SAVE CHANGES" : "CREATE COMPLAINER"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}