
"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Edit2, Trash2, X } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableActions } from "@/components/ui/table";

interface Taluka {
  _id?: string;
  talukaId: string;
  name: { en: string; mr: string };
  createdAt?: string;
}

export default function TalukaPage() {
  const [talukas, setTalukas] = useState<Taluka[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingTaluka, setEditingTaluka] = useState<Taluka | null>(null);
  const [form, setForm] = useState({ nameEn: "", nameMr: "" });

  const fetchTalukas = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:4000/api/talukas/get-all");
      setTalukas(res.data.data || []);
    } catch (err: any) {
      setError(err.message || "Error fetching talukas");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTalukas();
  }, []);

  const openEditModal = (t: Taluka) => {
    setEditingTaluka(t);
    setForm({ nameEn: t.name.en, nameMr: t.name.mr });
    setShowModal(true);
  };

  const createOrUpdateTaluka = async () => {
    if (!form.nameEn.trim() || !form.nameMr.trim()) return;
    try {
      setLoading(true);
      if (editingTaluka) {
        await axios.put(`http://localhost:4000/api/talukas/update/${editingTaluka.talukaId}`, {
          name: { en: form.nameEn, mr: form.nameMr },
        });
      } else {
        await axios.post("http://localhost:4000/api/talukas/create", {
          name: { en: form.nameEn, mr: form.nameMr },
        });
      }
      setShowModal(false);
      setEditingTaluka(null);
      setForm({ nameEn: "", nameMr: "" });
      fetchTalukas();
    } catch (err: any) {
      setError(err.message || "Error saving taluka");
    } finally {
      setLoading(false);
    }
  };

  const deleteTaluka = async (talukaId: string) => {
    if (!window.confirm("Are you sure you want to delete this taluka?")) return;
    try {
      setLoading(true);
      await axios.delete(`http://localhost:4000/api/talukas/delete/${talukaId}`);
      fetchTalukas();
    } catch (err: any) {
      setError(err.message || "Error deleting taluka");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 w-full flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Taluka Manager</h1>
        <Button variant="defaultOrange" onClick={() => setShowModal(true)}>
          Add Taluka
        </Button>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg w-96 relative">
            <button className="absolute top-2 right-2 text-gray-600 dark:text-gray-300" onClick={() => setShowModal(false)}>
              <X />
            </button>

            <h2 className="text-xl font-bold mb-4 text-black dark:text-white">
              {editingTaluka ? "Edit Taluka" : "Create Taluka"}
            </h2>

            <input
              type="text"
              placeholder="English Name"
              value={form.nameEn}
              onChange={(e) => setForm((s) => ({ ...s, nameEn: e.target.value }))}
              className="w-full border p-2 mb-2 rounded bg-white dark:bg-gray-700 text-black dark:text-white border-gray-300 dark:border-gray-600"
            />

            <input
              type="text"
              placeholder="Marathi Name"
              value={form.nameMr}
              onChange={(e) => setForm((s) => ({ ...s, nameMr: e.target.value }))}
              className="w-full border p-2 mb-4 rounded bg-white dark:bg-gray-700 text-black dark:text-white border-gray-300 dark:border-gray-600"
            />

            <Button variant="defaultOrange" className="w-full" onClick={createOrUpdateTaluka}>
              {editingTaluka ? "Update" : "Create"}
            </Button>
          </div>
        </div>
      )}

      <div className="border rounded-lg shadow-md bg-white dark:bg-gray-800 overflow-auto max-h-[500px]">
        <Table>
          <TableHeader>
            <TableRow className="sticky top-0 z-20 bg-white dark:bg-gray-800">
              <TableHead className="text-black dark:text-white">Taluka ID</TableHead>
              <TableHead className="text-black dark:text-white">English Name</TableHead>
              <TableHead className="text-black dark:text-white">Marathi Name</TableHead>
              <TableHead className="text-black dark:text-white">Created</TableHead>
              <TableHead className="text-black dark:text-white text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {loading && (
              <TableRow>
                <TableCell colSpan={5} align="center">Loading...</TableCell>
              </TableRow>
            )}

            {!loading && talukas.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center" className="text-gray-500 dark:text-gray-400">No talukas found.</TableCell>
              </TableRow>
            )}

            {!loading &&
              talukas.map((t) => (
                <TableRow key={t.talukaId} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <TableCell className="font-mono text-sm text-black dark:text-white">{t.talukaId}</TableCell>
                  <TableCell className="text-black dark:text-white">{t.name.en}</TableCell>
                  <TableCell className="text-black dark:text-white">{t.name.mr}</TableCell>
                  <TableCell className="text-sm text-gray-500 dark:text-gray-400">{t.createdAt ? new Date(t.createdAt).toLocaleString() : "-"}</TableCell>
                  <TableCell>
                    <div className="flex justify-end">
                      <TableActions align="end" onEdit={() => openEditModal(t)} onDelete={() => deleteTaluka(t.talukaId)} />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
// "use client";

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Button } from "@/components/ui/button";
// import { ArrowLeft, X } from "lucide-react";

// interface Taluka {
//   talukaId: string;
//   name: { en: string; mr: string };
//   createdAt?: string;
// }

// interface Village {
//   villageId: string;
//   name: { en: string; mr: string };
//   taluka?: { talukaId: string; name: { en: string; mr: string } };
// }

// export default function TalukaPage() {
//   const [view, setView] = useState<"talukas" | "villages">("talukas");

//   const [talukas, setTalukas] = useState<Taluka[]>([]);
//   const [villages, setVillages] = useState<Village[]>([]);

//   const [selectedTaluka, setSelectedTaluka] = useState<Taluka | null>(null);

//   const [showTalukaModal, setShowTalukaModal] = useState(false);
//   const [showVillageModal, setShowVillageModal] = useState(false);

//   const [editingTaluka, setEditingTaluka] = useState<Taluka | null>(null);
//   const [editingVillage, setEditingVillage] = useState<Village | null>(null);

//   const [talukaForm, setTalukaForm] = useState({ nameEn: "", nameMr: "" });
//   const [villageForm, setVillageForm] = useState({ nameEn: "", nameMr: "" });

//   /* ================= FETCH ================= */
//   useEffect(() => {
//     fetchTalukas();
//   }, []);

//   const fetchTalukas = async () => {
//     try {
//       const res = await axios.get("http://localhost:4000/api/talukas/get-all");
//       setTalukas(res.data.data || []);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const fetchVillages = async (talukaId: string) => {
//     try {
//       const res = await axios.get(`http://localhost:4000/api/villages/by-taluka/${talukaId}`);
//       setVillages(res.data.data || []);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   /* ================= TALUKA CRUD ================= */
//   const submitTaluka = async () => {
//     if (!talukaForm.nameEn || !talukaForm.nameMr) return;

//     try {
//       if (editingTaluka) {
//         await axios.put(`http://localhost:4000/api/talukas/update/${editingTaluka.talukaId}`, {
//           name: { en: talukaForm.nameEn, mr: talukaForm.nameMr },
//         });
//       } else {
//         await axios.post("http://localhost:4000/api/talukas/create", {
//           name: { en: talukaForm.nameEn, mr: talukaForm.nameMr },
//         });
//       }

//       setShowTalukaModal(false);
//       setEditingTaluka(null);
//       setTalukaForm({ nameEn: "", nameMr: "" });
//       fetchTalukas();
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const deleteTaluka = async (id: string) => {
//     if (!confirm("Delete Taluka?")) return;
//     try {
//       await axios.delete(`http://localhost:4000/api/talukas/delete/${id}`);
//       fetchTalukas();
//       if (selectedTaluka?.talukaId === id) setSelectedTaluka(null);
//       setView("talukas");
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   /* ================= VILLAGE CRUD ================= */
//   const submitVillage = async () => {
//     if (!villageForm.nameEn || !villageForm.nameMr || !selectedTaluka) return;

//     try {
//       if (editingVillage) {
//         await axios.put(`http://localhost:4000/api/villages/update/${editingVillage.villageId}`, {
//           name: { en: villageForm.nameEn, mr: villageForm.nameMr },
//         });
//       } else {
//         await axios.post("http://localhost:4000/api/villages/create", {
//           name: { en: villageForm.nameEn, mr: villageForm.nameMr },
//           talukaId: selectedTaluka.talukaId,
//         });
//       }

//       setShowVillageModal(false);
//       setEditingVillage(null);
//       setVillageForm({ nameEn: "", nameMr: "" });
//       fetchVillages(selectedTaluka.talukaId);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const deleteVillage = async (id: string) => {
//     if (!confirm("Delete Village?")) return;
//     try {
//       await axios.delete(`http://localhost:4000/api/villages/delete/${id}`);
//       if (selectedTaluka) fetchVillages(selectedTaluka.talukaId);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   /* ================= VIEW HANDLER ================= */
//   const viewVillages = (taluka: Taluka) => {
//     setSelectedTaluka(taluka);
//     fetchVillages(taluka.talukaId);
//     setView("villages");
//   };

//   return (
//     <div className="p-6 flex flex-col gap-6">
//       {/* ================= TALUKAS ================= */}
//       {view === "talukas" && (
//         <>
//           <div className="flex justify-between items-center">
//             <h1 className="text-2xl font-bold">Talukas</h1>
//             <Button
//               variant="defaultOrange"
//               onClick={() => {
//                 setShowTalukaModal(true);
//                 setEditingTaluka(null);
//                 setTalukaForm({ nameEn: "", nameMr: "" });
//               }}
//             >
//               Add Taluka
//             </Button>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-h-[400px] overflow-y-auto">
//             {talukas.map((t) => (
//               <div key={t.talukaId} className="border p-4 rounded shadow">
//                 <h2 className="font-bold">{t.name.en}</h2>
//                 <p>{t.name.mr}</p>

//                 <div className="flex gap-2 mt-4">
//                   <Button size="sm" variant="defaultOrange" onClick={() => viewVillages(t)}>
//                     View Villages
//                   </Button>
//                   <Button
//                     size="sm"
//                     onClick={() => {
//                       setEditingTaluka(t);
//                       setTalukaForm({ nameEn: t.name.en, nameMr: t.name.mr });
//                       setShowTalukaModal(true);
//                     }}
//                   >
//                     Edit
//                   </Button>
//                   <Button size="sm" variant="destructive" onClick={() => deleteTaluka(t.talukaId)}>
//                     Delete
//                   </Button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </>
//       )}

//       {/* ================= VILLAGES ================= */}
//       {view === "villages" && selectedTaluka && (
//         <>
//           <div className="flex justify-between items-center">
//             <Button variant="outline" onClick={() => setView("talukas")}>
//               <ArrowLeft /> Back
//             </Button>
//             <h2 className="text-xl font-bold">{selectedTaluka.name.en} - Villages</h2>
//             <Button
//               variant="defaultOrange"
//               onClick={() => {
//                 setShowVillageModal(true);
//                 setEditingVillage(null);
//                 setVillageForm({ nameEn: "", nameMr: "" });
//               }}
//             >
//               Add Village
//             </Button>
//           </div>

//           <div className="max-h-[400px] overflow-y-auto border rounded">
//             {villages.length > 0 ? (
//               villages.map((v) => (
//                 <div
//                   key={v.villageId}
//                   className="border p-4 m-2 rounded flex justify-between items-center"
//                 >
//                   <div>
//                     <h3 className="font-semibold">{v.name.en}</h3>
//                     <p>{v.name.mr}</p>
//                     <p className="text-xs text-gray-500">{v.villageId}</p>
//                   </div>
//                   <div className="flex gap-2">
//                     <Button
//                       size="sm"
//                       onClick={() => {
//                         setEditingVillage(v);
//                         setVillageForm({ nameEn: v.name.en, nameMr: v.name.mr });
//                         setShowVillageModal(true);
//                       }}
//                     >
//                       Edit
//                     </Button>
//                     <Button
//                       size="sm"
//                       variant="destructive"
//                       onClick={() => deleteVillage(v.villageId)}
//                     >
//                       Delete
//                     </Button>
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <p className="p-4 text-gray-500">No villages found.</p>
//             )}
//           </div>
//         </>
//       )}

//       {/* ================= TALUKA MODAL ================= */}
//       {showTalukaModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
//           <div className="bg-white p-6 rounded-lg w-96 relative">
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
//               type="text"
//               placeholder="English Name"
//               value={talukaForm.nameEn}
//               onChange={(e) => setTalukaForm({ ...talukaForm, nameEn: e.target.value })}
//               className="border p-2 w-full mb-2"
//             />
//             <input
//               type="text"
//               placeholder="Marathi Name"
//               value={talukaForm.nameMr}
//               onChange={(e) => setTalukaForm({ ...talukaForm, nameMr: e.target.value })}
//               className="border p-2 w-full mb-4"
//             />
//             <Button className="w-full" variant="defaultOrange" onClick={submitTaluka}>
//               {editingTaluka ? "Update" : "Create"}
//             </Button>
//           </div>
//         </div>
//       )}

//       {/* ================= VILLAGE MODAL ================= */}
//       {showVillageModal && selectedTaluka && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
//           <div className="bg-white p-6 rounded-lg w-96 relative">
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
//               type="text"
//               placeholder="English Name"
//               value={villageForm.nameEn}
//               onChange={(e) => setVillageForm({ ...villageForm, nameEn: e.target.value })}
//               className="border p-2 w-full mb-2"
//             />
//             <input
//               type="text"
//               placeholder="Marathi Name"
//               value={villageForm.nameMr}
//               onChange={(e) => setVillageForm({ ...villageForm, nameMr: e.target.value })}
//               className="border p-2 w-full mb-4"
//             />
//             <Button className="w-full" variant="defaultOrange" onClick={submitVillage}>
//               {editingVillage ? "Update" : "Create"}
//             </Button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }




// // "use client";

// // import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Button } from "@/components/ui/button";
// import { ArrowLeft, X, Edit2, Trash2 } from "lucide-react";

// /* ================= TYPES ================= */
// interface Taluka {
//   talukaId: string;
//   name: { en: string; mr: string };
// }

// interface Village {
//   villageId: string;
//   name: { en: string; mr: string };
// }

// /* ================= COMPONENT ================= */
// export default function TalukaPage() {
//   const [view, setView] = useState<"talukas" | "villages">("talukas");

//   const [talukas, setTalukas] = useState<Taluka[]>([]);
//   const [villages, setVillages] = useState<Village[]>([]);

//   const [selectedTaluka, setSelectedTaluka] = useState<Taluka | null>(null);

//   const [showTalukaModal, setShowTalukaModal] = useState(false);
//   const [showVillageModal, setShowVillageModal] = useState(false);

//   const [editingTaluka, setEditingTaluka] = useState<Taluka | null>(null);
//   const [editingVillage, setEditingVillage] = useState<Village | null>(null);

//   const [talukaForm, setTalukaForm] = useState({ nameEn: "", nameMr: "" });
//   const [villageForm, setVillageForm] = useState({ nameEn: "", nameMr: "" });

//   /* ================= FETCH ================= */
//   useEffect(() => {
//     fetchTalukas();
//   }, []);

//   const fetchTalukas = async () => {
//     const res = await axios.get("http://localhost:4000/api/talukas/get-all");
//     setTalukas(res.data.data || []);
//   };

//   const fetchVillages = async (talukaId: string) => {
//     const res = await axios.get(
//       `http://localhost:4000/api/villages/by-taluka/${talukaId}`
//     );
//     setVillages(res.data.data || []);
//   };

//   /* ================= TALUKA CRUD ================= */
//   const submitTaluka = async () => {
//     if (!talukaForm.nameEn || !talukaForm.nameMr) return;

//     if (editingTaluka) {
//       await axios.put(
//         `http://localhost:4000/api/talukas/update/${editingTaluka.talukaId}`,
//         {
//           name: { en: talukaForm.nameEn, mr: talukaForm.nameMr },
//         }
//       );
//     } else {
//       await axios.post("http://localhost:4000/api/talukas/create", {
//         name: { en: talukaForm.nameEn, mr: talukaForm.nameMr },
//       });
//     }

//     setShowTalukaModal(false);
//     setEditingTaluka(null);
//     setTalukaForm({ nameEn: "", nameMr: "" });
//     fetchTalukas();
//   };

//   const deleteTaluka = async (talukaId: string) => {
//     if (!confirm("Delete this Taluka?")) return;
//     await axios.delete(
//       `http://localhost:4000/api/talukas/delete/${talukaId}`
//     );
//     fetchTalukas();
//     setView("talukas");
//   };

//   /* ================= VILLAGE CRUD ================= */
//   const submitVillage = async () => {
//     if (!selectedTaluka || !villageForm.nameEn || !villageForm.nameMr) return;

//     if (editingVillage) {
//       await axios.put(
//         `http://localhost:4000/api/villages/update/${editingVillage.villageId}`,
//         {
//           name: { en: villageForm.nameEn, mr: villageForm.nameMr },
//         }
//       );
//     } else {
//       await axios.post("http://localhost:4000/api/villages/create", {
//         name: { en: villageForm.nameEn, mr: villageForm.nameMr },
//         talukaId: selectedTaluka.talukaId,
//       });
//     }

//     setShowVillageModal(false);
//     setEditingVillage(null);
//     setVillageForm({ nameEn: "", nameMr: "" });
//     fetchVillages(selectedTaluka.talukaId);
//   };

//   const deleteVillage = async (villageId: string) => {
//     if (!confirm("Delete this Village?")) return;
//     await axios.delete(
//       `http://localhost:4000/api/villages/delete/${villageId}`
//     );
//     if (selectedTaluka) fetchVillages(selectedTaluka.talukaId);
//   };

//   /* ================= VIEW HANDLER ================= */
//   const viewVillages = (taluka: Taluka) => {
//     setSelectedTaluka(taluka);
//     fetchVillages(taluka.talukaId);
//     setView("villages");
//   };

//   /* ================= UI ================= */
//   return (
//     <div className="p-6 flex flex-col gap-6">

//       {/* ================= TALUKAS ================= */}
//       {view === "talukas" && (
//         <>
//           <div className="flex justify-between items-center">
//             <h1 className="text-2xl font-bold">Talukas</h1>
//             <Button
//               variant="defaultOrange"
//               onClick={() => {
//                 setEditingTaluka(null);
//                 setTalukaForm({ nameEn: "", nameMr: "" });
//                 setShowTalukaModal(true);
//               }}
//             >
//               Add Taluka
//             </Button>
//           </div>

//          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-h-[420px] overflow-y-auto pr-1">

//             {talukas.map((t) => (
//               <div
//                 key={t.talukaId}
//                 className="border p-4 rounded shadow"
//               >
//                 <h2 className="font-bold">{t.name.en}</h2>
//                 <p>{t.name.mr}</p>

//                 <div className="flex gap-3 mt-4 items-center">
//                   <Button
//                     size="sm"
//                     variant="defaultOrange"
//                     onClick={() => viewVillages(t)}
//                   >
//                     View Villages
//                   </Button>

//                   <Edit2
//                     size={18}
//                     className="cursor-pointer text-blue-500 hover:text-blue-600"
//                     onClick={() => {
//                       setEditingTaluka(t);
//                       setTalukaForm({
//                         nameEn: t.name.en,
//                         nameMr: t.name.mr,
//                       });
//                       setShowTalukaModal(true);
//                     }}
//                   />

//                   <Trash2
//                     size={18}
                    
//                     className="cursor-pointer text-red-500 hover:text-red-600"
//                     onClick={() => deleteTaluka(t.talukaId)}
//                   />
//                 </div>
//               </div>
//             ))}
//           </div>
//         </>
//       )}

//       {/* ================= VILLAGES ================= */}
//       {view === "villages" && selectedTaluka && (
//         <>
//           <div className="flex justify-between items-center">
//             <Button
//               variant="defaultOrange"
//               onClick={() => setView("talukas")}
//             >
//               <ArrowLeft /> Back
//             </Button>

//             <h2 className="text-xl font-bold">
//               {selectedTaluka.name.en} – Villages
//             </h2>

//             <Button
//               variant="defaultOrange"
//               onClick={() => {
//                 setEditingVillage(null);
//                 setVillageForm({ nameEn: "", nameMr: "" });
//                 setShowVillageModal(true);
//               }}
//             >
//               Add Village
//             </Button>
//           </div>

// <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-h-[420px] overflow-y-auto pr-1">
//             {villages.length === 0 && (
//               <p className="text-gray-500">No villages found.</p>
//             )}

//             {villages.map((v) => (
//               <div
//                 key={v.villageId}
//                 className="border p-4 rounded shadow flex justify-between items-center"
//               >
//                 <div>
//                   <h3 className="font-semibold">{v.name.en}</h3>
//                   <p>{v.name.mr}</p>
//                 </div>

//                 <div className="flex gap-3">
//                   <Edit2
//                     size={18}
//                     className="cursor-pointer text-blue-500 hover:text-blue-600"
//                     onClick={() => {
//                       setEditingVillage(v);
//                       setVillageForm({
//                         nameEn: v.name.en,
//                         nameMr: v.name.mr,
//                       });
//                       setShowVillageModal(true);
//                     }}
//                   />
//                   <Trash2
//                     size={18}
//                     className="cursor-pointer text-red-500 hover:text-red-600"
//                     onClick={() => deleteVillage(v.villageId)}
//                   />
//                 </div>
//               </div>
//             ))}
//           </div>
//         </>
//       )}

//       {/* ================= TALUKA MODAL ================= */}
//       {showTalukaModal && (
//         <Modal
//           title={editingTaluka ? "Edit Taluka" : "Create Taluka"}
//           onClose={() => setShowTalukaModal(false)}
//           onSubmit={submitTaluka}
//         >
//           <input
//             className="border p-2 w-full mb-2"
//             placeholder="English Name"
//             value={talukaForm.nameEn}
//             onChange={(e) =>
//               setTalukaForm({ ...talukaForm, nameEn: e.target.value })
//             }
//           />
//           <input
//             className="border p-2 w-full"
//             placeholder="Marathi Name"
//             value={talukaForm.nameMr}
//             onChange={(e) =>
//               setTalukaForm({ ...talukaForm, nameMr: e.target.value })
//             }
//           />
//         </Modal>
//       )}

//       {/* ================= VILLAGE MODAL ================= */}
//       {showVillageModal && (
//         <Modal
//           title={editingVillage ? "Edit Village" : "Create Village"}
//           onClose={() => setShowVillageModal(false)}
//           onSubmit={submitVillage}
//         >
//           <input
//             className="border p-2 w-full mb-2"
//             placeholder="English Name"
//             value={villageForm.nameEn}
//             onChange={(e) =>
//               setVillageForm({ ...villageForm, nameEn: e.target.value })
//             }
//           />
//           <input
//             className="border p-2 w-full"
//             placeholder="Marathi Name"
//             value={villageForm.nameMr}
//             onChange={(e) =>
//               setVillageForm({ ...villageForm, nameMr: e.target.value })
//             }
//           />
//         </Modal>
//       )}
//     </div>
//   );
// }

// /* ================= MODAL COMPONENT ================= */
// function Modal({
//   title,
//   children,
//   onClose,
//   onSubmit,
// }: any) {
//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
//       <div className="bg-white p-6 rounded-lg w-96 relative">
//         <button
//           className="absolute top-2 right-2"
//           onClick={onClose}
//         >
//           <X />
//         </button>

//         <h2 className="text-xl font-bold mb-4">{title}</h2>

//         {children}

//         <Button
//           variant="defaultOrange"
//           className="w-full mt-4"
//           onClick={onSubmit}
//         >
//           Submit
//         </Button>
//       </div>
//     </div>
//   );
// }
