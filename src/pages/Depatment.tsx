
// "use client";

// import React, { useEffect, useState, useRef } from "react";
// import { Button } from "@/components/ui/button";
// import { ArrowLeft, X, Edit2, Trash2, Plus } from "lucide-react";
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
// import { translateToMarathi } from "@/utils/translateToMarathi";
// import API from "@/lib/api"; // Use Axios instance with token/refresh

// /* ================= TYPES ================= */
// interface Department {
//   deptId: string;
//   name: { en: string; mr: string };
//   level: string;
//   description?: string;
// }

// interface SubDepartment {
//   subDeptId: string;
//   name: { en: string; mr: string };
//   level: string;
//   parentDept: Department;
// }

// interface Village {
//   villageId: string;
//   name: { en: string; mr: string };
// }

// interface Mapping {
//   _id: string;
//   villageId: string;
//   name: { en: string; mr: string };
//   level: string;
//   priority: number;
// }

// /* ================= COMPONENT ================= */
// export default function DepartmentPage() {
//   const [view, setView] = useState<"departments" | "subdepartments" | "mappings">("departments");

//   const [departments, setDepartments] = useState<Department[]>([]);
//   const [subDepts, setSubDepts] = useState<SubDepartment[]>([]);
//   const [villages, setVillages] = useState<Village[]>([]);
//   const [mappings, setMappings] = useState<Mapping[]>([]);

//   const [selectedDept, setSelectedDept] = useState<Department | null>(null);
//   const [selectedSubDept, setSelectedSubDept] = useState<SubDepartment | null>(null);

//   const [showDeptModal, setShowDeptModal] = useState(false);
//   const [showSubModal, setShowSubModal] = useState(false);

//   const [editingDept, setEditingDept] = useState<Department | null>(null);
//   const [editingSub, setEditingSub] = useState<SubDepartment | null>(null);
//   const [editingMapping, setEditingMapping] = useState<Mapping | null>(null);

//   const [searchTerm, setSearchTerm] = useState("");
//   const [filteredDepartments, setFilteredDepartments] = useState<Department[]>([]);

//   const [deptForm, setDeptForm] = useState({ nameEn: "", nameMr: "", level: "district", description: "" });
//   const [subForm, setSubForm] = useState({ nameEn: "", nameMr: "", level: "taluka" });
//   const [mappingForm, setMappingForm] = useState({ villageId: "", level: "primary", priority: 1 });

//   const typingTimer = useRef<number | null>(null);

//   const validLevels = ["district", "taluka", "village", "town", "cluster", "block", "local", "urban", "rural"];

//   /* ================= FETCH FUNCTIONS ================= */
//   useEffect(() => {
//     fetchDepartments();
//     fetchVillages();
//   }, []);

//   useEffect(() => {
//     if (!searchTerm.trim()) setFilteredDepartments(departments);
//     else {
//       const term = searchTerm.toLowerCase();
//       setFilteredDepartments(
//         departments.filter(d => d.name.en.toLowerCase().includes(term) || d.name.mr.toLowerCase().includes(term))
//       );
//     }
//   }, [searchTerm, departments]);

//   const fetchDepartments = async () => {
//     try {
//       const res = await API.get("/departments/all");
//       const sorted = (res.data.data || []).sort((a: Department, b: Department) => a.name.en.localeCompare(b.name.en));
//       setDepartments(sorted);
//     } catch (err: any) { console.error("Fetch Departments Error:", err); }
//   };

//   const fetchSubDepartments = async (deptId: string) => {
//     try {
//       const res = await API.get("/sub-departments/all");
//       setSubDepts(res.data.data.filter((s: SubDepartment) => s.parentDept?.deptId === deptId));
//     } catch (err: any) { console.error("Fetch SubDepartments Error:", err); }
//   };

//   const fetchVillages = async () => {
//     try {
//       const res = await API.get("/villages/all");
//       setVillages(res.data.data || []);
//     } catch (err: any) { console.error("Fetch Villages Error:", err); }
//   };

//   const fetchMappings = async (subDeptId: string) => {
//     try {
//       const res = await API.get(`/mappings/subdept/${subDeptId}/villages`);
//       const formatted = (res.data.data || []).map((m: any) => ({
//         _id: m._id,
//         villageId: m.village?.villageId,
//         name: m.village?.name,
//         level: m.level,
//         priority: m.priority,
//       }));
//       setMappings(formatted);
//     } catch (err: any) { console.error("Fetch Mappings Error:", err); }
//   };

//   /* ================= CRUD FUNCTIONS ================= */
//   const submitDepartment = async () => {
//     if (!deptForm.nameEn.trim() || !deptForm.nameMr.trim()) return alert("Enter names");
//     if (!validLevels.includes(deptForm.level)) return alert("Select valid level");

//     const payload = { name: { en: deptForm.nameEn.trim(), mr: deptForm.nameMr.trim() }, level: deptForm.level, description: deptForm.description.trim() || "" };

//     try {
//       if (editingDept) await API.put(`/departments/update/${editingDept.deptId}`, payload);
//       else await API.post("/departments/create", payload);

//       setShowDeptModal(false);
//       setEditingDept(null);
//       setDeptForm({ nameEn: "", nameMr: "", level: "district", description: "" });
//       fetchDepartments();
//     } catch (err: any) { console.error(err); alert(err.response?.data?.message || "Error saving department"); }
//   };

//   const deleteDepartment = async (deptId: string) => {
//     if (!confirm("Delete department?")) return;
//     await API.delete(`/departments/delete/${deptId}`);
//     fetchDepartments();
//   };

//   const submitSubDepartment = async () => {
//     if (!selectedDept || !subForm.nameEn || !subForm.nameMr) return;
//     const payload = { parentDeptId: selectedDept.deptId, name: { en: subForm.nameEn, mr: subForm.nameMr }, level: subForm.level };
//     try {
//       if (editingSub) await API.put(`/sub-departments/update/${editingSub.subDeptId}`, payload);
//       else await API.post("/sub-departments/create", payload);

//       setShowSubModal(false);
//       setEditingSub(null);
//       setSubForm({ nameEn: "", nameMr: "", level: "taluka" });
//       fetchSubDepartments(selectedDept.deptId);
//     } catch (err: any) { console.error(err); }
//   };

//   const deleteSubDepartment = async (subDeptId: string) => {
//     if (!confirm("Delete sub-department?")) return;
//     try {
//       await API.delete(`/sub-departments/delete/${subDeptId}`);
//       if (selectedDept) fetchSubDepartments(selectedDept.deptId);
//       if (selectedSubDept?.subDeptId === subDeptId) setSelectedSubDept(null);
//     } catch (err: any) { console.error(err); alert(err.response?.data?.message || "Failed"); }
//   };

//   const createMapping = async () => {
//     if (!selectedSubDept) return;
//     try {
//       if (editingMapping) {
//         await API.put(`/mappings/update/${editingMapping._id}`, { level: mappingForm.level, priority: mappingForm.priority });
//         setEditingMapping(null);
//       } else {
//         if (!mappingForm.villageId) return;
//         await API.post("/mappings/create", { subDeptId: selectedSubDept.subDeptId, villageId: mappingForm.villageId, level: mappingForm.level, priority: mappingForm.priority });
//       }
//       setMappingForm({ villageId: "", level: "primary", priority: 1 });
//       fetchMappings(selectedSubDept.subDeptId);
//     } catch (err: any) { console.error(err); }
//   };

//   const deleteMapping = async (id: string) => {
//     if (!id || !confirm("Delete mapping?")) return;
//     await API.delete(`/mappings/delete/${id}`);
//     if (selectedSubDept) fetchMappings(selectedSubDept.subDeptId);
//   };
//   return (
//     <div className="p-6 flex flex-col gap-6 animate-in fade-in duration-500 dark:bg-gray-900 dark:text-gray-100">
      
//       {/* ================= DEPARTMENTS VIEW ================= */}
//       {view === "departments" && (
//         <>
//           <div className="flex justify-between items-center dark:bg-gray-800 bg-white p-4 rounded-2xl shadow-sm border border-orange-100 dark:border-gray-700">
//             <div>
//               <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Departments</h1>
//               <p className="text-sm text-gray-500 dark:text-gray-300">Manage your organization hierarchy</p>
//             </div>
            
//             <Button variant="defaultOrange"
//               className="bg-orange-400 hover:bg-orange-400 text-white rounded-xl px-6 flex gap-2   dark:bg-blue-900/60 dark:text-white 
// "
//               onClick={() => {
//                 setShowDeptModal(true);
//                 setEditingDept(null);
//                 setDeptForm({ nameEn: "", nameMr: "", level: "district", description: "" });
//               }}
//             >
//               <Plus size={18} /> Add Department
//             </Button>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 overflow-y-auto max-h-[calc(100vh-250px)] p-1">
//             {departments.map((d) => (
//               <div key={d.deptId} className="group bg-white dark:bg-gray-800 p-5 rounded-[25px] shadow-sm hover:shadow-md transition-all border border-transparent hover:border-orange-200 dark:hover:border-gray-600 transition-all">
//                 <div className="flex justify-between items-start mb-3">
//                   <div className="bg-orange-100 text-orange-700 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider   dark:bg-blue-900/60 dark:text-white 
//  ">
//                     {d.level}
//                   </div>
//                   <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
//                     <Edit2
//                       className="cursor-pointer text-blue-500 hover:scale-110"
//                       size={18}
//                       onClick={() => {
//                         setEditingDept(d);
//                         setDeptForm({
//                           nameEn: d.name.en,
//                           nameMr: d.name.mr,
//                           level: d.level,
//                           description: d.description || "",
//                         });
//                         setShowDeptModal(true);
//                       }}
//                     />
//                     <Trash2
//                       className="cursor-pointer text-red-500 hover:scale-110"
//                       size={18}
//                       onClick={() => deleteDepartment(d.deptId)}
//                     />
//                   </div>
//                 </div>
//                 <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100">{d.name.en}</h2>
//                 <p className="text-gray-600 font-medium mb-2 dark:text-gray-300">{d.name.mr}</p>
//                 <p className="text-xs text-gray-400 line-clamp-2 mb-4 dark:text-gray-400">{d.description || "No description provided."}</p>

//                 {/* <Button variant="ghost"
//                   className="w-full bg-orange-50 text-orange-600 hover:bg-orange-600 hover:text-white rounded-xl border border-orange-100  dark:border-gray-600   dark:bg-blue-900/60 dark:text-white 
// "
//                   onClick={() => {
//                     setSelectedDept(d);
//                     fetchSubDepartments(d.deptId);
//                     setView("subdepartments");
//                   }}
//                 >
//                   Sub Departments
//                 </Button> */}
//               </div>
//             ))}
//           </div>
//         </>
//       )}

//       {/* ================= SUBDEPARTMENTS VIEW ================= */}
//       {view === "subdepartments" && selectedDept && (
//         <div className="bg-white rounded-[30px] p-6 shadow-sm border border-orange-50">
//           <div className="flex justify-between items-center mb-6">
//             <Button variant="ghost" className="text-orange-600 hover:bg-orange-50 rounded-full" onClick={() => setView("departments")}>
//               <ArrowLeft className="mr-2" size={18} /> Back to Departments
//             </Button>
//             <div className="text-center">
//               <h2 className="text-xl font-bold text-gray-800">{selectedDept.name.en}</h2>
//               <span className="text-xs text-orange-500 font-bold uppercase tracking-widest">Sub-Departments</span>
//             </div>
//             <Button variant="defaultOrange"
//               className="bg-orange-600 hover:bg-orange-700 text-white rounded-xl"
//               onClick={() => {
//                 setShowSubModal(true);
//                 setEditingSub(null);
//                 setSubForm({ nameEn: "", nameMr: "", level: "taluka" });
//               }}
//             >
//               Add Sub-Dept
//             </Button>
//           </div>

//           {/* <div className="rounded-2xl border border-gray-100 overflow-hidden">
//             <Table>
//               <TableHeader className="bg-orange-600">
//                 <TableRow className="hover:bg-orange-600 border-none">
//                   <TableHead className="text-white font-bold rounded-tl-2xl">English Name</TableHead>
//                   <TableHead className="text-white font-bold">Marathi Name</TableHead>
//                   <TableHead className="text-white font-bold">Level</TableHead>
//                   <TableHead className="text-white font-bold text-right rounded-tr-2xl">Action</TableHead>
//                 </TableRow>
//               </TableHeader>
//               <TableBody>
//                 {subDepts.length > 0 ? subDepts.map((s) => (
//                   <TableRow key={s.subDeptId} className="hover:bg-orange-50/50 transition-colors">
//                     <TableCell className="font-semibold">{s.name.en}</TableCell>
//                     <TableCell>{s.name.mr}</TableCell>
//                     <TableCell><span className="bg-gray-100 px-2 py-1 rounded text-[10px] uppercase font-bold text-gray-500">{s.level}</span></TableCell>
//                     <TableCell className="text-right">
//                       <div className="flex justify-end gap-3 items-center">
//                         <Button size="sm" variant="outline" className="border-orange-200 text-orange-600 hover:bg-orange-600 hover:text-white rounded-lg"
//                           onClick={() => {
//                             setSelectedSubDept(s);
//                             fetchMappings(s.subDeptId);
//                             setView("mappings");
//                           }}
//                         >
//                           View Mappings
//                         </Button>
//                         <Edit2 className="cursor-pointer text-blue-500 w-4 h-4" onClick={() => {
//                           setEditingSub(s);
//                           setSubForm({ nameEn: s.name.en, nameMr: s.name.mr, level: s.level });
//                           setShowSubModal(true);
//                         }} />
//                         <Trash2 className="cursor-pointer text-red-500 w-4 h-4" onClick={() => deleteSubDepartment(s.subDeptId)} />
//                       </div>
//                     </TableCell>
//                   </TableRow>
//                 )) : (
//                   <TableRow><TableCell colSpan={4} className="text-center py-10 text-gray-400">No sub-departments found.</TableCell></TableRow>
//                 )}
//               </TableBody>
//             </Table>
//           </div> */}
// <div className="bg-white rounded-[10px] shadow-sm border border-orange-50 flex flex-col h-[420px]">

//   <div className="overflow-y-auto">
//     <Table>
//       <TableHeader className="bg-orange-600 sticky top-0 z-10">
//         <TableRow className="hover:bg-orange-600 border-none">
//           <TableHead className="px-6 py-3 text-white bg-orange-500 uppercase text-[10px] tracking-wider">
//             English Name
//           </TableHead>

//           <TableHead className="px-6 py-3 text-white bg-orange-500 uppercase text-[10px] tracking-wider">
//             Marathi Name
//           </TableHead>

//           <TableHead className="px-6 py-3 text-white bg-orange-500 uppercase text-[10px] tracking-wider">
//             Level
//           </TableHead>

//           <TableHead className="px-6 py-3 text-white bg-orange-500 uppercase text-[10px] tracking-wider text-right">
//             Actions
//           </TableHead>
//         </TableRow>
//       </TableHeader>

//       <TableBody>
//         {subDepts.length > 0 ? subDepts.map((s) => (
//           <TableRow
//             key={s.subDeptId}
//             className="hover:bg-orange-50/40 border-orange-50 transition-colors group"
//           >

//             {/* English name — remove number */}
//             <TableCell className="font-bold text-gray-700 py-4 pl-8">
//               {s.name.en.split("_")[0]}
//             </TableCell>

//             <TableCell className="font-medium text-gray-500">
//               {s.name.mr}
//             </TableCell>

//             <TableCell>
//               <span className="bg-gray-100 px-2 py-1 rounded text-[10px] uppercase font-bold text-gray-500">
//                 {s.level}
//               </span>
//             </TableCell>

//             <TableCell className="text-right pr-6">
//               <div className="flex justify-end gap-2">

//                 {/* View mappings */}
//                 <Button
//                   size="sm"
//                   variant="outline"
//                   className="border-orange-200 text-orange-600 hover:bg-orange-600 hover:text-white rounded-lg"
//                   onClick={() => {
//                     setSelectedSubDept(s);
//                     fetchMappings(s.subDeptId);
//                     setView("mappings");
//                   }}
//                 >
//                   View Mappings
//                 </Button>

//                 {/* Edit */}
//                 <Button
//                   variant="ghost"
//                   size="icon"
//                   className="h-9 w-9 text-blue-500 hover:bg-blue-50 rounded-full"
//                   onClick={() => {
//                     setEditingSub(s);
//                     setSubForm({
//                       nameEn: s.name.en,
//                       nameMr: s.name.mr,
//                       level: s.level,
//                     });
//                     setShowSubModal(true);
//                   }}
//                 >
//                   <Edit2 size={16} />
//                 </Button>

//                 {/* Delete */}
//                 <Button
//                   variant="ghost"
//                   size="icon"
//                   className="h-9 w-9 text-red-500 hover:bg-red-50 rounded-full"
//                   onClick={() => deleteSubDepartment(s.subDeptId)}
//                 >
//                   <Trash2 size={16} />
//                 </Button>

//               </div>
//             </TableCell>
//           </TableRow>
//         )) : (
//           <TableRow>
//             <TableCell colSpan={4} className="text-center py-10 text-gray-400">
//               No sub-departments found.
//             </TableCell>
//           </TableRow>
//         )}
//       </TableBody>
//     </Table>
//   </div>
// </div>


//         </div>
//       )}

//       {/* ================= MAPPINGS VIEW ================= */}
//       {view === "mappings" && selectedSubDept && (
//         <div className="bg-white rounded-[30px] p-6 shadow-sm border border-orange-50">
//           <div className="flex justify-between items-center mb-6">
//             <Button variant="ghost" className="text-orange-600 hover:bg-orange-50 rounded-full" onClick={() => setView("subdepartments")}>
//               <ArrowLeft className="mr-2" size={18} /> Back to Sub-Depts
//             </Button>
//             <h2 className="text-xl font-bold text-gray-800">{selectedSubDept.name.en} Mappings</h2>
//             <div className="w-24"></div>
//           </div>

//           <div className="bg-orange-50 p-4 rounded-2xl flex gap-3 flex-wrap items-end mb-6 border border-orange-100">
//             <div className="flex flex-col gap-1 flex-1 min-w-[200px]">
//               <label className="text-[10px] font-bold text-orange-700 ml-2 uppercase">Village</label>
//               <select className="bg-white border-orange-200 p-2 rounded-xl text-sm" value={mappingForm.villageId} disabled={!!editingMapping}
//                 onChange={(e) => setMappingForm({ ...mappingForm, villageId: e.target.value })}>
//                 <option value="">Select Village</option>
//                 {villages.map((v) => <option key={v.villageId} value={v.villageId}>{v.name.en} ({v.name.mr})</option>)}
//               </select>
//             </div>
//             <div className="flex flex-col gap-1 w-32">
//               <label className="text-[10px] font-bold text-orange-700 ml-2 uppercase">Level</label>
//               <select className="bg-white border-orange-200 p-2 rounded-xl text-sm" value={mappingForm.level}
//                 onChange={(e) => setMappingForm({ ...mappingForm, level: e.target.value })}>
//                 <option value="primary">Primary</option>
//                 <option value="secondary">Secondary</option>
//               </select>
//             </div>
//             <div className="flex flex-col gap-1 w-20">
//               <label className="text-[10px] font-bold text-orange-700 ml-2 uppercase">Priority</label>
//               <input type="number" className="bg-white border-orange-200 p-2 rounded-xl text-sm" value={mappingForm.priority}
//                 onChange={(e) => setMappingForm({ ...mappingForm, priority: Number(e.target.value) })} />
//             </div>
//             <Button  variant="defaultOrange" className="bg-orange-600 hover:bg-orange-700 text-white rounded-xl h-10 px-8" onClick={createMapping}>
//               {editingMapping ? "Update" : "Assign"}
//             </Button>
//           </div>

//           {/* <div className="bg-white rounded-[10px] shadow-sm border border-orange-50 flex flex-col h-[420px]">
//            <div className="overflow-y-auto">
//             <Table>
//               <TableHeader className="bg-orange-600 sticky top-0 z-10">
//                 <TableRow className="hover:bg-orange-600 border-none">
//                   <TableHead className="px-6 py-3 text-white bg-orange-500 uppercase text-[10px]">Village</TableHead>
//                   <TableHead className="px-6 py-3 text-white bg-orange-500 uppercase text-[10px]">Level</TableHead>
//                   <TableHead className="px-6 py-3 text-white bg-orange-500 uppercase text-[10px]">Priority</TableHead>
//                   <TableHead className="px-6 py-3 text-white bg-orange-500 uppercase text-[10px]">Actions</TableHead>
//                 </TableRow>
//               </TableHeader>
//               <TableBody>
//                 {mappings.map((m) => (
//                   <TableRow key={m._id} className="hover:bg-gray-50 transition-colors">
//                     <TableCell className="font-medium text-gray-700">{m.name.en}</TableCell>
//                     <TableCell className="capitalize">{m.level}</TableCell>
//                     <TableCell>{m.priority}</TableCell>
//                     <TableCell className="text-right">
//                       <div className="flex justify-end gap-3">
//                         <Edit2 size={16} className="cursor-pointer text-blue-500" onClick={() => {
//                           setEditingMapping(m);
//                           setMappingForm({ villageId: m.villageId, level: m.level, priority: m.priority });
//                         }} />
//                         <Trash2 size={16} className="cursor-pointer text-red-500" onClick={() => deleteMapping(m._id)} />
//                       </div>
//                     </TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//             </div>
//           </div> */}


//           <div className="bg-white rounded-[10px] shadow-sm border border-orange-50 flex flex-col h-[300px]">

//   <div className="overflow-y-auto">
 
//   <Table>
//     <TableHeader className="bg-orange-600 sticky top-0 z-10">
//       <TableRow className="hover:bg-orange-600 border-none">

//         <TableHead className="px-6 py-3 text-white bg-orange-400 uppercase text-[10px] tracking-wider">
//           Village
//         </TableHead>

//         <TableHead className="px-6 py-3 text-white bg-orange-400 uppercase text-[10px] tracking-wider">
//           Level
//         </TableHead>

//         <TableHead className="px-6 py-3 text-white bg-orange-400 uppercase text-[10px] tracking-wider">
//           Priority
//         </TableHead>

//         <TableHead className="px-6 py-3 text-white bg-orange-500 uppercase text-[10px] tracking-wider text-right">
//           Actions
//         </TableHead>

//       </TableRow>
//     </TableHeader>
//   </Table>



//     <Table>
//       <TableBody>

//         {mappings.length > 0 ? mappings.map(m => (
//           <TableRow
//             key={m._id}
//             className="hover:bg-orange-50/40 transition-colors"
//           >

            
//             <TableCell className="font-bold text-gray-700">
//               {m.name?.en?.split("_")[0]}
//             </TableCell>

//             <TableCell className="capitalize text-gray-600">
//               {m.level}
//             </TableCell>

//             <TableCell className="font-medium">
//               {m.priority}
//             </TableCell>

//             <TableCell className="text-right">
//               <div className="flex justify-end gap-2">

//                 <Button
//                   variant="ghost"
//                   size="icon"
//                   className="h-9 w-9 text-blue-500 hover:bg-blue-50 rounded-full"
//                   onClick={() => {
//                     setEditingMapping(m);
//                     setMappingForm({
//                       villageId: m.villageId,
//                       level: m.level,
//                       priority: m.priority,
//                     });
//                   }}
//                 >
//                   <Edit2 size={16} />
//                 </Button>

//                 <Button
//                   variant="ghost"
//                   size="icon"
//                   className="h-9 w-9 text-red-500 hover:bg-red-50 rounded-full"
//                   onClick={() => deleteMapping(m._id)}
//                 >
//                   <Trash2 size={16} />
//                 </Button>

//               </div>
//             </TableCell>

//           </TableRow>
//         )) : (
//           <TableRow>
//             <TableCell
//               colSpan={4}
//               className="text-center py-10 text-gray-400"
//             >
//               No mappings found.
//             </TableCell>
//           </TableRow>
//         )}

//       </TableBody>
//     </Table>

//   </div>
// </div>


//         </div>
//       )}

//       {/* ================= MODALS ================= */}
//       {(showDeptModal || showSubModal) && (
//         <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 p-4">
//           <div className="bg-white dark:bg-gray-800 p-8 rounded-[35px] w-full max-w-md relative shadow-2xl animate-in zoom-in duration-300">
//             <button className="absolute top-6 right-6 p-2 hover:bg-gray-100  dark:hover:bg-gray-70 rounded-full transition-colors"
//               onClick={() => { setShowDeptModal(false); setShowSubModal(false); setEditingDept(null); setEditingSub(null); }}>
//               <X size={20} className="text-gray-400 dark:text-gray-300" />
//             </button>

//             <h2 className="text-2xl font-bold text-black-800 dark:text-gray-100 mb-6">
//               {showDeptModal ? (editingDept ? "Edit Department" : "New Department") : (editingSub ? "Edit Sub-Dept" : "New Sub-Dept")}
//             </h2>

//             <div className="space-y-4">
//               <div>
//                 <label className="text-xs font-bold text-black-400 dark:text-gray-400 uppercase ml-1">English Name</label>
//                 <input className="w-full bg-gray-50 dark:bg-gray-700 border-transparent focus:bg-white focus:ring-2 focus:ring-orange-500 rounded-xl p-3 text-sm transition-all"
//                   placeholder="e.g. Health Department"
//                   value={showDeptModal ? deptForm.nameEn : subForm.nameEn}
//                   onChange={(e) => {
//                     const value = e.target.value;
//                     if (showDeptModal) setDeptForm(p => ({ ...p, nameEn: value }));
//                     else setSubForm(p => ({ ...p, nameEn: value }));

//                     if (typingTimer.current) clearTimeout(typingTimer.current);
//                     typingTimer.current = setTimeout(async () => {
//                       if (!value.trim()) return;
//                       const marathi = await translateToMarathi(value);
//                       if (showDeptModal) setDeptForm(p => ({ ...p, nameMr: marathi }));
//                       else setSubForm(p => ({ ...p, nameMr: marathi }));
//                     }, 500);
//                   }}
//                 />
//               </div>

//               <div>
//                 <label className="text-xs font-bold text-black-400 dark:text-gray-400 uppercase ml-1">Marathi Name</label>
//                 <input className="w-full bg-gray-50 dark:bg-gray-700 border-transparent focus:bg-white focus:ring-2 focus:ring-orange-500 rounded-xl p-3 text-sm transition-all"
//                   placeholder="मराठी नाव"
//                   value={showDeptModal ? deptForm.nameMr : subForm.nameMr}
//                   onChange={(e) => showDeptModal ? setDeptForm({ ...deptForm, nameMr: e.target.value }) : setSubForm({ ...subForm, nameMr: e.target.value })}
//                 />
//               </div>

//               {showDeptModal && (
//                 <div>
//                   <label className="text-xs font-bold text-black-400 dark:text-gray-400 uppercase ml-1">Description</label>
//                   <textarea className="w-full bg-gray-50 dark:bg-gray-700 border-transparent focus:bg-white focus:ring-2 focus:ring-orange-500 rounded-xl p-3 text-sm transition-all h-24"
//                     placeholder="Details about this department..."
//                     value={deptForm.description}
//                     onChange={(e) => setDeptForm({ ...deptForm, description: e.target.value })}
//                   />
//                 </div>
//               )}

//               <div>
//                 {/* <label className="text-xs font-bold text-black-400 uppercase ml-1">Level</label>
//                 <select className="w-full bg-gray-50 border-transparent focus:bg-white focus:ring-2 focus:ring-orange-500 rounded-xl p-3 text-sm transition-all"
//                   value={showDeptModal ? deptForm.level : subForm.level}
//                   onChange={(e) => showDeptModal ? setDeptForm({ ...deptForm, level: e.target.value }) : setSubForm({ ...subForm, level: e.target.value })}>
//                   {showDeptModal ? (
//                     <>
//                       <option value="district">District</option>
//                       <option value="taluka">Taluka</option> */}
//                       {/* Note: State/Central removed to match your Model Schema Enum */}
//                    {/* </>
//                   ) : (
//                     <>
//                       <option value="taluka">Taluka</option>
//                       <option value="village">Village</option>
//                       <option value="town">Town</option>
//                     </>
//                   )}
//                 </select>*/}
//                 <label className="text-xs font-bold text-black-400 dark:text-gray-400 uppercase ml-1">Level</label>
// <select
//   className="w-full bg-gray-50 dark:bg-gray-700 border-transparent focus:bg-white focus:ring-2 focus:ring-orange-500 rounded-xl p-3 text-sm transition-all"
//   value={deptForm.level}
//   onChange={(e) =>
//     setDeptForm({ ...deptForm, level: e.target.value })
//   }
// >
//   {validLevels.map((lvl) => (
//     <option key={lvl} value={lvl}>
//       {lvl.charAt(0).toUpperCase() + lvl.slice(1)}
//     </option>
//   ))}
// </select>

//               </div>

//               <Button  variant="defaultOrange" className="w-full bg-orange-600 hover:bg-orange-700 hover:bg-orange-700 text-white rounded-xl py-6 text-lg font-bold mt-4 dark:bg-white dark:text-black"
//                 onClick={showDeptModal ? submitDepartment : submitSubDepartment}>
//                 Save Changes
//               </Button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
"use client";

import React, { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, X, Edit2, Trash2, Plus } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { translateToMarathi } from "@/utils/translateToMarathi";
import API from "@/lib/api";

/* ================= TYPES ================= */
interface Department {
  deptId: string;
  name: { en: string; mr: string };
  description?: string;
}

interface SubDepartment {
  subDeptId: string;
  name: { en: string; mr: string };
  parentDept: Department;
}

interface Village {
  villageId: string;
  name: { en: string; mr: string };
}

interface Mapping {
  _id: string;
  villageId: string;
  name: { en: string; mr: string };
  priority: number;
}

/* ================= COMPONENT ================= */
export default function DepartmentPage() {
  const [view, setView] = useState<"departments" | "subdepartments" | "mappings">("departments");

  const [departments, setDepartments] = useState<Department[]>([]);
  const [subDepts, setSubDepts] = useState<SubDepartment[]>([]);
  const [villages, setVillages] = useState<Village[]>([]);
  const [mappings, setMappings] = useState<Mapping[]>([]);

  const [selectedDept, setSelectedDept] = useState<Department | null>(null);
  const [selectedSubDept, setSelectedSubDept] = useState<SubDepartment | null>(null);

  const [showDeptModal, setShowDeptModal] = useState(false);
  const [showSubModal, setShowSubModal] = useState(false);

  const [editingDept, setEditingDept] = useState<Department | null>(null);
  const [editingSub, setEditingSub] = useState<SubDepartment | null>(null);
  const [editingMapping, setEditingMapping] = useState<Mapping | null>(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [filteredDepartments, setFilteredDepartments] = useState<Department[]>([]);

  const [deptForm, setDeptForm] = useState({ nameEn: "", nameMr: "", level: "district", description: "" });
  const [subForm, setSubForm] = useState({ nameEn: "", nameMr: "", level: "taluka" });
  const [mappingForm, setMappingForm] = useState({ villageId: "", level: "primary", priority: 1 });

  const typingTimer = useRef<number | null>(null);

  /* ================= FETCH FUNCTIONS ================= */
  useEffect(() => {
    fetchDepartments();
    fetchVillages();
  }, []);

  useEffect(() => {
    if (!searchTerm.trim()) setFilteredDepartments(departments);
    else {
      const term = searchTerm.toLowerCase();
      setFilteredDepartments(
        departments.filter(d => d.name.en.toLowerCase().includes(term) || d.name.mr.toLowerCase().includes(term))
      );
    }
  }, [searchTerm, departments]);

  const fetchDepartments = async () => {
    try {
      const res = await API.get("/departments/all");
      const sorted = (res.data.data || []).sort((a: Department, b: Department) => a.name.en.localeCompare(b.name.en));
      setDepartments(sorted);
    } catch (err: any) { console.error("Fetch Departments Error:", err); }
  };

  const fetchSubDepartments = async (deptId: string) => {
    try {
      const res = await API.get("/sub-departments/all");
      setSubDepts(res.data.data.filter((s: SubDepartment) => s.parentDept?.deptId === deptId));
    } catch (err: any) { console.error("Fetch SubDepartments Error:", err); }
  };

  const fetchVillages = async () => {
    try {
      const res = await API.get("/villages/all");
      setVillages(res.data.data || []);
    } catch (err: any) { console.error("Fetch Villages Error:", err); }
  };

  const fetchMappings = async (subDeptId: string) => {
    try {
      const res = await API.get(`/mappings/subdept/${subDeptId}/villages`);
      const formatted = (res.data.data || []).map((m: any) => ({
        _id: m._id,
        villageId: m.village?.villageId,
        name: m.village?.name,
        priority: m.priority,
      }));
      setMappings(formatted);
    } catch (err: any) { console.error("Fetch Mappings Error:", err); }
  };

  /* ================= CRUD FUNCTIONS ================= */
  const submitDepartment = async () => {
    if (!deptForm.nameEn.trim() || !deptForm.nameMr.trim()) return alert("Enter names");

    const payload = { 
        name: { en: deptForm.nameEn.trim(), mr: deptForm.nameMr.trim() }, 
        level: deptForm.level, 
        description: deptForm.description.trim() || "" 
    };

    try {
      if (editingDept) await API.put(`/departments/update/${editingDept.deptId}`, payload);
      else await API.post("/departments/create", payload);

      setShowDeptModal(false);
      setEditingDept(null);
      setDeptForm({ nameEn: "", nameMr: "", level: "district", description: "" });
      fetchDepartments();
    } catch (err: any) { console.error(err); alert(err.response?.data?.message || "Error saving department"); }
  };

  const deleteDepartment = async (deptId: string) => {
    if (!confirm("Delete department?")) return;
    await API.delete(`/departments/delete/${deptId}`);
    fetchDepartments();
  };

  const submitSubDepartment = async () => {
    if (!selectedDept || !subForm.nameEn || !subForm.nameMr) return;
    const payload = { parentDeptId: selectedDept.deptId, name: { en: subForm.nameEn, mr: subForm.nameMr }, level: subForm.level };
    try {
      if (editingSub) await API.put(`/sub-departments/update/${editingSub.subDeptId}`, payload);
      else await API.post("/sub-departments/create", payload);

      setShowSubModal(false);
      setEditingSub(null);
      setSubForm({ nameEn: "", nameMr: "", level: "taluka" });
      fetchSubDepartments(selectedDept.deptId);
    } catch (err: any) { console.error(err); }
  };

  const deleteSubDepartment = async (subDeptId: string) => {
    if (!confirm("Delete sub-department?")) return;
    try {
      await API.delete(`/sub-departments/delete/${subDeptId}`);
      if (selectedDept) fetchSubDepartments(selectedDept.deptId);
      if (selectedSubDept?.subDeptId === subDeptId) setSelectedSubDept(null);
    } catch (err: any) { console.error(err); alert(err.response?.data?.message || "Failed"); }
  };

  const createMapping = async () => {
    if (!selectedSubDept) return;
    try {
      if (editingMapping) {
        await API.put(`/mappings/update/${editingMapping._id}`, { priority: mappingForm.priority });
        setEditingMapping(null);
      } else {
        if (!mappingForm.villageId) return;
        await API.post("/mappings/create", { 
            subDeptId: selectedSubDept.subDeptId, 
            villageId: mappingForm.villageId, 
            level: mappingForm.level, 
            priority: mappingForm.priority 
        });
      }
      setMappingForm({ villageId: "", level: "primary", priority: 1 });
      fetchMappings(selectedSubDept.subDeptId);
    } catch (err: any) { console.error(err); }
  };

  const deleteMapping = async (id: string) => {
    if (!id || !confirm("Delete mapping?")) return;
    await API.delete(`/mappings/delete/${id}`);
    if (selectedSubDept) fetchMappings(selectedSubDept.subDeptId);
  };

  return (
    <div className="p-6 flex flex-col gap-6 animate-in fade-in duration-500 dark:bg-gray-900 dark:text-gray-100">
      
      {/* ================= DEPARTMENTS VIEW ================= */}
      {view === "departments" && (
        <>
          <div className="flex justify-between items-center dark:bg-gray-800 bg-white p-4 rounded-2xl shadow-sm border border-orange-100 dark:border-gray-700">
            <div>
              <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Departments</h1>
              <p className="text-sm text-gray-500 dark:text-gray-300">Manage your organization hierarchy</p>
            </div>
            
            <Button variant="defaultOrange"
              className="bg-orange-400 hover:bg-orange-400 text-white rounded-xl px-6 flex gap-2 dark:bg-blue-900/60 dark:text-white"
              onClick={() => {
                setShowDeptModal(true);
                setEditingDept(null);
                setDeptForm({ nameEn: "", nameMr: "", level: "district", description: "" });
              }}
            >
              <Plus size={18} /> Add Department
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 overflow-y-auto max-h-[calc(100vh-250px)] p-1">
            {departments.map((d) => (
              <div key={d.deptId} className="group bg-white dark:bg-gray-800 p-5 rounded-[25px] shadow-sm hover:shadow-md transition-all border border-transparent hover:border-orange-200 dark:hover:border-gray-600">
                <div className="flex justify-end items-start mb-3">
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Edit2
                      className="cursor-pointer text-blue-500 hover:scale-110"
                      size={18}
                      onClick={() => {
                        setEditingDept(d);
                        setDeptForm({
                          nameEn: d.name.en,
                          nameMr: d.name.mr,
                          level: "district",
                          description: d.description || "",
                        });
                        setShowDeptModal(true);
                      }}
                    />
                    <Trash2
                      className="cursor-pointer text-red-500 hover:scale-110"
                      size={18}
                      onClick={() => deleteDepartment(d.deptId)}
                    />
                  </div>
                </div>
                <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100">{d.name.en}</h2>
                <p className="text-gray-600 font-medium mb-2 dark:text-gray-300">{d.name.mr}</p>
                <p className="text-xs text-gray-400 line-clamp-3 dark:text-gray-400">{d.description || "No description provided."}</p>
                {/* Sub Department Button Removed Here */}
              </div>
            ))}
          </div>
        </>
      )}

      {/* ================= MODALS ================= */}
      {(showDeptModal) && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-[35px] w-full max-w-md relative shadow-2xl animate-in zoom-in duration-300">
            <button className="absolute top-6 right-6 p-2 hover:bg-gray-100 dark:hover:bg-gray-70 rounded-full transition-colors"
              onClick={() => { setShowDeptModal(false); setEditingDept(null); }}>
              <X size={20} className="text-gray-400 dark:text-gray-300" />
            </button>

            <h2 className="text-2xl font-bold text-black-800 dark:text-gray-100 mb-6">
              {editingDept ? "Edit Department" : "New Department"}
            </h2>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-black-400 dark:text-gray-400 uppercase ml-1">English Name</label>
                <input className="w-full bg-gray-50 dark:bg-gray-700 border-transparent focus:bg-white focus:ring-2 focus:ring-orange-500 rounded-xl p-3 text-sm transition-all"
                  placeholder="e.g. Health Department"
                  value={deptForm.nameEn}
                  onChange={(e) => {
                    const value = e.target.value;
                    setDeptForm(p => ({ ...p, nameEn: value }));

                    if (typingTimer.current) clearTimeout(typingTimer.current);
                    typingTimer.current = window.setTimeout(async () => {
                      if (!value.trim()) return;
                      const marathi = await translateToMarathi(value);
                      setDeptForm(p => ({ ...p, nameMr: marathi }));
                    }, 500);
                  }}
                />
              </div>

              <div>
                <label className="text-xs font-bold text-black-400 dark:text-gray-400 uppercase ml-1">Marathi Name</label>
                <input className="w-full bg-gray-50 dark:bg-gray-700 border-transparent focus:bg-white focus:ring-2 focus:ring-orange-500 rounded-xl p-3 text-sm transition-all"
                  placeholder="मराठी नाव"
                  value={deptForm.nameMr}
                  onChange={(e) => setDeptForm({ ...deptForm, nameMr: e.target.value })}
                />
              </div>

              <div>
                <label className="text-xs font-bold text-black-400 dark:text-gray-400 uppercase ml-1">Description</label>
                <textarea className="w-full bg-gray-50 dark:bg-gray-700 border-transparent focus:bg-white focus:ring-2 focus:ring-orange-500 rounded-xl p-3 text-sm transition-all h-24"
                  placeholder="Details about this department..."
                  value={deptForm.description}
                  onChange={(e) => setDeptForm({ ...deptForm, description: e.target.value })}
                />
              </div>

              <Button variant="defaultOrange" className="w-full bg-orange-600 hover:bg-orange-700 text-white rounded-xl py-6 text-lg font-bold mt-4 dark:bg-white dark:text-black"
                onClick={submitDepartment}>
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}