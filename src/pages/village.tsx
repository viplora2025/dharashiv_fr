
// "use client";

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { Button } from "@/components/ui/button";
// import { Edit2, Trash2, X } from "lucide-react";
// import { Table, TableBody, TableCell, TableHead, TableHeader,TableRow,TableActions } from "@/components/ui/table";

// interface Village {
//   _id: string;
//   villageId: string;
//   name: { en: string; mr: string };
//   taluka: { talukaId: string; name: { en: string; mr: string } };
// }

// export default function VillagePage() {
//   const [villages, setVillages] = useState<Village[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [showModal, setShowModal] = useState(false);
//   const [editingVillage, setEditingVillage] = useState<Village | null>(null);
//   const [newVillage, setNewVillage] = useState({ nameEn: '', nameMr: '', talukaId: '' });

//   const fetchVillages = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get("http://localhost:4000/api/villages/all");
//       setVillages(res.data.data || []);
//     } catch (err: any) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchVillages();
//   }, []);

//   const deleteVillage = async (villageId: string) => {
//     if (!window.confirm("Are you sure you want to delete this village?")) return;
//     await axios.delete(`http://localhost:4000/api/villages/delete/${villageId}`);
//     fetchVillages();
//   };

//   const openEditModal = (village: Village) => {
//     setEditingVillage(village);
//     setNewVillage({ nameEn: village.name.en, nameMr: village.name.mr, talukaId: village.taluka.talukaId });
//     setShowModal(true);
//   };

//   const createOrUpdateVillage = async () => {
//     if (!newVillage.nameEn || !newVillage.nameMr || !newVillage.talukaId) return;
//     if (editingVillage) {
//       await axios.put(`http://localhost:4000/api/villages/update/${editingVillage.villageId}`, {
//         name: { en: newVillage.nameEn, mr: newVillage.nameMr }
//       });
//     } else {
//       await axios.post("http://localhost:4000/api/villages/create", {
//         name: { en: newVillage.nameEn, mr: newVillage.nameMr },
//         talukaId: newVillage.talukaId
//       });
//     }
//     setShowModal(false);
//     setEditingVillage(null);
//     setNewVillage({ nameEn: '', nameMr: '', talukaId: '' });
//     fetchVillages();
//   };

//   return (
//     <div className="p-6 w-full flex flex-col gap-4">
//       <div className="flex justify-between items-center">
//         <h1 className="text-2xl font-bold">Village Manager</h1>
//         {/* Use the shared Button component variants from your UI */}
//         <Button variant="defaultOrange" onClick={() => setShowModal(true)}>
//           Add Village
//         </Button>
//       </div>

//       {showModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
//           <div className="bg-white dark:bg-gray-800 p-6 rounded-lg w-96 relative">
//             <button className="absolute top-2 right-2 text-gray-600 dark:text-gray-300" onClick={() => setShowModal(false)}><X /></button>
//             <h2 className="text-xl font-bold mb-4 text-black dark:text-white">
//               {editingVillage ? "Edit Village" : "Create Village"}
//             </h2>

//             <input
//               type="text"
//               placeholder="English Name"
//               value={newVillage.nameEn}
//               onChange={(e) => setNewVillage({ ...newVillage, nameEn: e.target.value })}
//               className="w-full border p-2 mb-2 rounded bg-white dark:bg-gray-700 text-black dark:text-white border-gray-300 dark:border-gray-600"
//             />
//             <input
//               type="text"
//               placeholder="Marathi Name"
//               value={newVillage.nameMr}
//               onChange={(e) => setNewVillage({ ...newVillage, nameMr: e.target.value })}
//               className="w-full border p-2 mb-2 rounded bg-white dark:bg-gray-700 text-black dark:text-white border-gray-300 dark:border-gray-600"
//             />
//             <input
//               type="text"
//               placeholder="Taluka ID"
//               value={newVillage.talukaId}
//               onChange={(e) => setNewVillage({ ...newVillage, talukaId: e.target.value })}
//               className="w-full border p-2 mb-4 rounded bg-white dark:bg-gray-700 text-black dark:text-white border-gray-300 dark:border-gray-600"
//             />

//             {/* Create / Update button uses the Button component variant */}
//             <Button variant="defaultOrange" className="w-full" onClick={createOrUpdateVillage}>
//               {editingVillage ? "Update" : "Create"}
//             </Button>
//           </div>
//         </div>
//       )}

//       <div className="border rounded-lg shadow-md bg-white dark:bg-gray-800 overflow-auto max-h-[500px]">
//         <Table>
//           <TableHeader>
//             <TableRow className="sticky top-0 z-20 bg-white dark:bg-gray-800">
//               <TableHead className="text-black dark:text-white">Village ID</TableHead>
//               <TableHead className="text-black dark:text-white">English Name</TableHead>
//               <TableHead className="text-black dark:text-white">Marathi Name</TableHead>
//               <TableHead className="text-black dark:text-white">Taluka</TableHead>
//               <TableHead className="text-black dark:text-white text-right">Actions</TableHead>
//             </TableRow>
//           </TableHeader>
//           <TableBody>
//             {loading && (
//               <TableRow>
//                 <TableCell colSpan={5} align="center">Loading...</TableCell>
//               </TableRow>
//             )}
//             {!loading && villages.length === 0 && (
//               <TableRow>
//                 <TableCell colSpan={5} align="center" className="text-gray-500 dark:text-gray-400">No villages found.</TableCell>
//               </TableRow>
//             )}
//             {!loading && villages.map((village) => (
//               <TableRow key={village._id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
//                 <TableCell className="font-mono text-sm text-black dark:text-white">{village.villageId}</TableCell>
//                 <TableCell className="text-black dark:text-white">{village.name.en}</TableCell>
//                 <TableCell className="text-black dark:text-white">{village.name.mr}</TableCell>
//                 <TableCell className="text-black dark:text-white">{village.taluka?.name?.en}</TableCell>
//                 <TableCell>
//                   <div className="flex justify-end">
//                     <TableActions
//                       align="end"
//                       onEdit={() => openEditModal(village)}
//                       onDelete={() => deleteVillage(village.villageId)}
//                     />
//                   </div>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </div>
//     </div>
//   );
// }



// "use client";

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Button } from "@/components/ui/button";
// import { X } from "lucide-react";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
//   TableActions,
// } from "@/components/ui/table";

// /* ================= TYPES ================= */

// interface Taluka {
//   talukaId: string;
//   name: { en: string; mr: string };
//   createdAt?: string;
// }

// interface Village {
//   villageId: string;
//   name: { en: string; mr: string };
//   talukaId: string;
// }

// /* ================= COMPONENT ================= */

// export default function TalukaPage() {
//   const [view, setView] = useState<"taluka" | "village">("taluka");

//   const [talukas, setTalukas] = useState<Taluka[]>([]);
//   const [villages, setVillages] = useState<Village[]>([]);

//   const [selectedTaluka, setSelectedTaluka] = useState<Taluka | null>(null);

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   /* ---------- Taluka Modal ---------- */
//   const [showTalukaModal, setShowTalukaModal] = useState(false);
//   const [editingTaluka, setEditingTaluka] = useState<Taluka | null>(null);
//   const [talukaForm, setTalukaForm] = useState({ nameEn: "", nameMr: "" });

//   /* ---------- Village Modal ---------- */
//   const [showVillageModal, setShowVillageModal] = useState(false);
//   const [editingVillage, setEditingVillage] = useState<Village | null>(null);
//   const [villageForm, setVillageForm] = useState({ nameEn: "", nameMr: "" });

//   /* ================= FETCH ================= */

//   const fetchTalukas = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get("http://localhost:4000/api/talukas/get-all");
//       setTalukas(res.data.data || []);
//     } catch (err: any) {
//       setError(err.message || "Error fetching talukas");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchVillagesByTaluka = async (talukaId: string) => {
//     try {
//       setLoading(true);
//       const res = await axios.get(
//         `http://localhost:4000/api/villages/by-taluka/${talukaId}`
//       );
//       setVillages(res.data.data || []);
//     } catch (err: any) {
//       setError(err.message || "Error fetching villages");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchTalukas();
//   }, []);

//   /* ================= TALUKA CRUD ================= */

//   const openTalukaModal = (taluka?: Taluka) => {
//     if (taluka) {
//       setEditingTaluka(taluka);
//       setTalukaForm({
//         nameEn: taluka.name.en,
//         nameMr: taluka.name.mr,
//       });
//     } else {
//       setEditingTaluka(null);
//       setTalukaForm({ nameEn: "", nameMr: "" });
//     }
//     setShowTalukaModal(true);
//   };

//   const submitTaluka = async () => {
//     if (!talukaForm.nameEn || !talukaForm.nameMr) return;

//     try {
//       setLoading(true);
//       if (editingTaluka) {
//         await axios.put(
//           `http://localhost:4000/api/talukas/update/${editingTaluka.talukaId}`,
//           {
//             name: { en: talukaForm.nameEn, mr: talukaForm.nameMr },
//           }
//         );
//       } else {
//         await axios.post("http://localhost:4000/api/talukas/create", {
//           name: { en: talukaForm.nameEn, mr: talukaForm.nameMr },
//         });
//       }
//       setShowTalukaModal(false);
//       fetchTalukas();
//     } catch (err: any) {
//       setError(err.message || "Error saving taluka");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const deleteTaluka = async (talukaId: string) => {
//     if (!confirm("Delete this taluka?")) return;
//     await axios.delete(
//       `http://localhost:4000/api/talukas/delete/${talukaId}`
//     );
//     fetchTalukas();
//   };

//   /* ================= VILLAGE CRUD ================= */

//   const openVillageModal = (village?: Village) => {
//     if (village) {
//       setEditingVillage(village);
//       setVillageForm({
//         nameEn: village.name.en,
//         nameMr: village.name.mr,
//       });
//     } else {
//       setEditingVillage(null);
//       setVillageForm({ nameEn: "", nameMr: "" });
//     }
//     setShowVillageModal(true);
//   };

//   const submitVillage = async () => {
//     if (!selectedTaluka) return;
//     if (!villageForm.nameEn || !villageForm.nameMr) return;

//     try {
//       setLoading(true);
//       if (editingVillage) {
//         await axios.put(
//           `http://localhost:4000/api/villages/update/${editingVillage.villageId}`,
//           {
//             name: { en: villageForm.nameEn, mr: villageForm.nameMr },
//           }
//         );
//       } else {
//         await axios.post("http://localhost:4000/api/villages/create", {
//           talukaId: selectedTaluka.talukaId,
//           name: { en: villageForm.nameEn, mr: villageForm.nameMr },
//         });
//       }

//       setShowVillageModal(false);
//       fetchVillagesByTaluka(selectedTaluka.talukaId);
//     } catch (err: any) {
//       setError(err.message || "Error saving village");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const deleteVillage = async (villageId: string) => {
//     if (!confirm("Delete this village?")) return;

//     await axios.delete(
//       `http://localhost:4000/api/villages/delete/${villageId}`
//     );
//     if (selectedTaluka) {
//       fetchVillagesByTaluka(selectedTaluka.talukaId);
//     }
//   };

//   /* ================= VIEW HANDLER ================= */

//   const viewVillages = (taluka: Taluka) => {
//     setSelectedTaluka(taluka);
//     fetchVillagesByTaluka(taluka.talukaId);
//     setView("village");
//   };

//   /* ================= UI ================= */

//   return (
//     <div className="p-6 w-full flex flex-col gap-4">

//       {/* ================= HEADER ================= */}
//       <div className="flex justify-between items-center">
//         <h1 className="text-2xl font-bold">
//           {view === "taluka" ? "Taluka Manager" : "Village Manager"}
//         </h1>

//         {view === "taluka" && (
//           <Button variant="defaultOrange" onClick={() => openTalukaModal()}>
//             Add Taluka
//           </Button>
//         )}

//         {view === "village" && (
//           <Button variant="defaultOrange" onClick={() => openVillageModal()}>
//             Add Village
//           </Button>
//         )}
//       </div>

//       {/* ================= TALUKA TABLE ================= */}
//       {view === "taluka" && (
//         <div className="border rounded-lg shadow-md bg-white dark:bg-gray-800 overflow-auto max-h-[500px]">
//           <Table>
//             <TableHeader>
//               <TableRow className="sticky top-0 bg-white dark:bg-gray-800">
//                 <TableHead>Taluka ID</TableHead>
//                 <TableHead>English Name</TableHead>
//                 <TableHead>Marathi Name</TableHead>
//                 <TableHead>Created</TableHead>
//                 <TableHead className="text-right">Actions</TableHead>
//               </TableRow>
//             </TableHeader>

//             <TableBody>
//               {!loading &&
//                 talukas.map((t) => (
//                   <TableRow key={t.talukaId}>
//                     <TableCell>{t.talukaId}</TableCell>
//                     <TableCell>{t.name.en}</TableCell>
//                     <TableCell>{t.name.mr}</TableCell>
//                     <TableCell>
//                       {t.createdAt
//                         ? new Date(t.createdAt).toLocaleString()
//                         : "-"}
//                     </TableCell>
//                     <TableCell>
//                       <div className="flex justify-end gap-2">
//                         <Button
//                           size="sm"
//                           variant="outline"
//                           onClick={() => viewVillages(t)}
//                         >
//                           View Villages
//                         </Button>

//                         <TableActions
//                           align="end"
//                           onEdit={() => openTalukaModal(t)}
//                           onDelete={() => deleteTaluka(t.talukaId)}
//                         />
//                       </div>
//                     </TableCell>
//                   </TableRow>
//                 ))}
//             </TableBody>
//           </Table>
//         </div>
//       )}

//       {/* ================= VILLAGE TABLE ================= */}
//       {view === "village" && selectedTaluka && (
//         <div className="border rounded-lg shadow-md bg-white dark:bg-gray-800 p-4">
//           <div className="flex justify-between items-center mb-4">
//             <Button
//               variant="outline"
//               onClick={() => {
//                 setView("taluka");
//                 setVillages([]);
//                 setSelectedTaluka(null);
//               }}
//             >
//               ← Back
//             </Button>

//             <h2 className="text-xl font-bold">
//               Villages of {selectedTaluka.name.en}
//             </h2>
//           </div>

//           <Table>
//             <TableHeader>
//               <TableRow>
//                 <TableHead>Village ID</TableHead>
//                 <TableHead>English Name</TableHead>
//                 <TableHead>Marathi Name</TableHead>
//                 <TableHead className="text-right">Actions</TableHead>
//               </TableRow>
//             </TableHeader>

//             <TableBody>
//               {!loading &&
//                 villages.map((v) => (
//                   <TableRow key={v.villageId}>
//                     <TableCell>{v.villageId}</TableCell>
//                     <TableCell>{v.name.en}</TableCell>
//                     <TableCell>{v.name.mr}</TableCell>
//                     <TableCell>
//                       <TableActions
//                         align="end"
//                         onEdit={() => openVillageModal(v)}
//                         onDelete={() => deleteVillage(v.villageId)}
//                       />
//                     </TableCell>
//                   </TableRow>
//                 ))}
//             </TableBody>
//           </Table>
//         </div>
//       )}

//       {/* ================= TALUKA MODAL ================= */}
//       {showTalukaModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
//           <div className="bg-white dark:bg-gray-800 p-6 rounded-lg w-96 relative">
//             <button
//               className="absolute top-2 right-2"
//               onClick={() => setShowTalukaModal(false)}
//             >
//               <X />
//             </button>

//             <h2 className="text-xl font-bold mb-4">
//               {editingTaluka ? "Edit Taluka" : "Create Taluka"}
//             </h2>

//             <input
//               className="w-full border p-2 mb-2 rounded"
//               placeholder="English Name"
//               value={talukaForm.nameEn}
//               onChange={(e) =>
//                 setTalukaForm({ ...talukaForm, nameEn: e.target.value })
//               }
//             />

//             <input
//               className="w-full border p-2 rounded"
//               placeholder="Marathi Name"
//               value={talukaForm.nameMr}
//               onChange={(e) =>
//                 setTalukaForm({ ...talukaForm, nameMr: e.target.value })
//               }
//             />

//             <Button className="w-full mt-4" onClick={submitTaluka}>
//               Submit
//             </Button>
//           </div>
//         </div>
//       )}

//       {/* ================= VILLAGE MODAL ================= */}
//       {showVillageModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
//           <div className="bg-white dark:bg-gray-800 p-6 rounded-lg w-96 relative">
//             <button
//               className="absolute top-2 right-2"
//               onClick={() => setShowVillageModal(false)}
//             >
//               <X />
//             </button>

//             <h2 className="text-xl font-bold mb-4">
//               {editingVillage ? "Edit Village" : "Create Village"}
//             </h2>

//             <input
//               className="w-full border p-2 mb-2 rounded"
//               placeholder="English Name"
//               value={villageForm.nameEn}
//               onChange={(e) =>
//                 setVillageForm({ ...villageForm, nameEn: e.target.value })
//               }
//             />

//             <input
//               className="w-full border p-2 rounded"
//               placeholder="Marathi Name"
//               value={villageForm.nameMr}
//               onChange={(e) =>
//                 setVillageForm({ ...villageForm, nameMr: e.target.value })
//               }
//             />

//             <Button className="w-full mt-4" onClick={submitVillage}>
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
import axios from "axios";
import { Button } from "@/components/ui/button";
import { X,ArrowLeft } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableActions,
} from "@/components/ui/table";

/* ================= TYPES ================= */

interface Taluka {
  talukaId: string;
  name: { en: string; mr: string };
  createdAt?: string;
}

interface Village {
  villageId: string;
  name: { en: string; mr: string };
  talukaId: string;
}

/* ================= COMPONENT ================= */

export default function TalukaPage() {
  const [view, setView] = useState<"taluka" | "village">("taluka");

  const [talukas, setTalukas] = useState<Taluka[]>([]);
  const [villages, setVillages] = useState<Village[]>([]);
  const [selectedTaluka, setSelectedTaluka] = useState<Taluka | null>(null);

  const [loading, setLoading] = useState(false);

  /* ---------- Taluka Modal ---------- */
  const [showTalukaModal, setShowTalukaModal] = useState(false);
  const [editingTaluka, setEditingTaluka] = useState<Taluka | null>(null);
  const [talukaForm, setTalukaForm] = useState({ nameEn: "", nameMr: "" });

  /* ---------- Village Modal ---------- */
  const [showVillageModal, setShowVillageModal] = useState(false);
  const [editingVillage, setEditingVillage] = useState<Village | null>(null);
  const [villageForm, setVillageForm] = useState({ nameEn: "", nameMr: "" });

  /* ================= FETCH ================= */

  const fetchTalukas = async () => {
    setLoading(true);
    const res = await axios.get("http://localhost:4000/api/talukas/get-all");
    setTalukas(res.data.data || []);
    setLoading(false);
  };

  const fetchVillagesByTaluka = async (talukaId: string) => {
    setLoading(true);
    const res = await axios.get(
      `http://localhost:4000/api/villages/by-taluka/${talukaId}`
    );
    setVillages(res.data.data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchTalukas();
  }, []);

  /* ================= TALUKA CRUD ================= */

  const openTalukaModal = (taluka?: Taluka) => {
    if (taluka) {
      setEditingTaluka(taluka);
      setTalukaForm({ nameEn: taluka.name.en, nameMr: taluka.name.mr });
    } else {
      setEditingTaluka(null);
      setTalukaForm({ nameEn: "", nameMr: "" });
    }
    setShowTalukaModal(true);
  };

  const submitTaluka = async () => {
    if (!talukaForm.nameEn || !talukaForm.nameMr) return;

    if (editingTaluka) {
      await axios.put(
        `http://localhost:4000/api/talukas/update/${editingTaluka.talukaId}`,
        { name: { en: talukaForm.nameEn, mr: talukaForm.nameMr } }
      );
    } else {
      await axios.post("http://localhost:4000/api/talukas/create", {
        name: { en: talukaForm.nameEn, mr: talukaForm.nameMr },
      });
    }

    setShowTalukaModal(false);
    fetchTalukas();
  };

  const deleteTaluka = async (talukaId: string) => {
    if (!confirm("Delete this taluka?")) return;
    await axios.delete(`http://localhost:4000/api/talukas/delete/${talukaId}`);
    fetchTalukas();
  };

  /* ================= VILLAGE CRUD ================= */

  const openVillageModal = (village?: Village) => {
    if (village) {
      setEditingVillage(village);
      setVillageForm({ nameEn: village.name.en, nameMr: village.name.mr });
    } else {
      setEditingVillage(null);
      setVillageForm({ nameEn: "", nameMr: "" });
    }
    setShowVillageModal(true);
  };

  const submitVillage = async () => {
    if (!selectedTaluka) return;

    if (editingVillage) {
      await axios.put(
        `http://localhost:4000/api/villages/update/${editingVillage.villageId}`,
        { name: { en: villageForm.nameEn, mr: villageForm.nameMr } }
      );
    } else {
      await axios.post("http://localhost:4000/api/villages/create", {
        talukaId: selectedTaluka.talukaId,
        name: { en: villageForm.nameEn, mr: villageForm.nameMr },
      });
    }

    setShowVillageModal(false);
    fetchVillagesByTaluka(selectedTaluka.talukaId);
  };

  const deleteVillage = async (villageId: string) => {
    if (!confirm("Delete this village?")) return;
    await axios.delete(`http://localhost:4000/api/villages/delete/${villageId}`);
    fetchVillagesByTaluka(selectedTaluka!.talukaId);
  };

  /* ================= UI ================= */

  return (
<div className="p-6 w-full flex flex-col gap-4 bg-transparent min-h-screen">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-black dark:text-white">
          {view === "taluka" ? "Taluka Manager" : "Village Manager"}
        </h1>

        {view === "taluka" ? (
          <Button variant="defaultOrange" onClick={() => openTalukaModal()}>
            Add Taluka
          </Button>
        ) : (
          <Button variant="defaultOrange" onClick={() => openVillageModal()}>
            Add Village
          </Button>
        )}
      </div>

      {/* TALUKA TABLE */}
      {view === "taluka" && (
<div className="border rounded-lg bg-white dark:bg-gray-800 overflow-auto max-h-[70vh]
  scrollbar-thin scrollbar-thumb-gray-400 dark:scrollbar-thumb-gray-600
  scrollbar-track-transparent">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50 dark:bg-gray-700">
                <TableHead className="text-black dark:text-white">English Name</TableHead>
                <TableHead className="text-black dark:text-white">Marathi Name</TableHead>
                <TableHead className="text-black dark:text-white">Created</TableHead>
                <TableHead className="text-right text-black dark:text-white">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {!loading &&
                talukas.map((t) => (
                  <TableRow
                    key={t.talukaId}
                    className="hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <TableCell className="text-black dark:text-white">
                      {t.name.en}
                    </TableCell>
                    <TableCell className="text-black dark:text-white">
                      {t.name.mr}
                    </TableCell>
                    <TableCell className="text-gray-600 dark:text-gray-300">
                      {t.createdAt
                        ? new Date(t.createdAt).toLocaleString()
                        : "-"}
                    </TableCell>
                    <TableCell>
                      <div className="flex justify-end gap-2">
                        <Button
                        className="dark:text-white"
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setSelectedTaluka(t);
                            fetchVillagesByTaluka(t.talukaId);
                            setView("village");
                          }}
                        >
                          View Villages
                        </Button>

                        <TableActions
                          align="end"
                          onEdit={() => openTalukaModal(t)}
                          onDelete={() => deleteTaluka(t.talukaId)}
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </div>
      )}

      {/* VILLAGE TABLE */}
      {view === "village" && selectedTaluka && (
        <div className=" rounded-lg bg-white dark:bg-gray-800 p-4">
          <div className="flex justify-between items-center mb-4">
            {/* <Button
            className="text-sm font-bold"
              variant="outline"
              onClick={() => {
                setView("taluka");
                setVillages([]);
                setSelectedTaluka(null);
              }}
            >
              ← Back
            </Button> */}
            <Button variant="outline" className="dark:text-white" onClick={() => setView("taluka")}>
              <ArrowLeft /> Back
            </Button>

            <h2 className="text-xl font-bold text-black dark:text-white text-center w-full ">
              Villages of {selectedTaluka.name.en}
            </h2>
          </div>
<div
  className="overflow-auto max-h-[60vh]
    scrollbar-thin scrollbar-thumb-gray-400 dark:scrollbar-thumb-gray-600
    scrollbar-track-transparent"
>
 

          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50 dark:bg-gray-700">
                <TableHead className="text-black dark:text-white">English Name</TableHead>
                <TableHead className="text-black dark:text-white">Marathi Name</TableHead>
                <TableHead className="text-right text-black dark:text-white">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {!loading &&
                villages.map((v) => (
                  <TableRow
                    key={v.villageId}
                    className="hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <TableCell className="text-black dark:text-white">
                      {v.name.en}
                    </TableCell>
                    <TableCell className="text-black dark:text-white">
                      {v.name.mr}
                    </TableCell>
                    <TableCell>
                      <TableActions
                        align="end"
                        onEdit={() => openVillageModal(v)}
                        onDelete={() => deleteVillage(v.villageId)}
                      />
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </div>
        </div>
      )}

      {/* TALUKA MODAL */}
      {showTalukaModal && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg w-96 relative">
            <button className="absolute top-2 right-2" onClick={() => setShowTalukaModal(false)}>
              <X className="text-black dark:text-white" />
            </button>

            <h2 className="text-xl font-bold mb-4 text-black dark:text-white">
              {editingTaluka ? "Edit Taluka" : "Create Taluka"}
            </h2>

            <input
              className="w-full border p-2 mb-2 rounded bg-white dark:bg-gray-700 text-black dark:text-white"
              placeholder="English Name"
              value={talukaForm.nameEn}
              onChange={(e) => setTalukaForm({ ...talukaForm, nameEn: e.target.value })}
            />

            <input
              className="w-full border p-2 rounded bg-white dark:bg-gray-700 text-black dark:text-white"
              placeholder="Marathi Name"
              value={talukaForm.nameMr}
              onChange={(e) => setTalukaForm({ ...talukaForm, nameMr: e.target.value })}
            />

            <Button variant="defaultOrange" className="w-full mt-4" onClick={submitTaluka}>
              Submit
            </Button>
          </div>
        </div>
      )}

      {/* VILLAGE MODAL */}
      {showVillageModal && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg w-96 relative">
            <button className="absolute top-2 right-2" onClick={() => setShowVillageModal(false)}>
              <X className="text-black dark:text-white" />
            </button>

            <h2 className="text-xl font-bold mb-4 text-black dark:text-white">
              {editingVillage ? "Edit Village" : "Create Village"}
            </h2>

            <input
              className="w-full border p-2 mb-2 rounded bg-white dark:bg-gray-700 text-black dark:text-white"
              placeholder="English Name"
              value={villageForm.nameEn}
              onChange={(e) => setVillageForm({ ...villageForm, nameEn: e.target.value })}
            />

            <input
              className="w-full border p-2 rounded bg-white dark:bg-gray-700 text-black dark:text-white"
              placeholder="Marathi Name"
              value={villageForm.nameMr}
              onChange={(e) => setVillageForm({ ...villageForm, nameMr: e.target.value })}
            />

            <Button variant="defaultOrange" className="w-full mt-4" onClick={submitVillage}>
              Submit
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
