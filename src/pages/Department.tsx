

"use client";

import React, { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, X, Edit2, Trash2, Plus, Search } from "lucide-react";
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
  const [activeSearchTerm, setActiveSearchTerm] = useState("");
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
    if (!activeSearchTerm.trim()) setFilteredDepartments(departments);
    else {
      const term = activeSearchTerm.toLowerCase();
      setFilteredDepartments(
        departments.filter(d => d.name.en.toLowerCase().includes(term) || d.name.mr.toLowerCase().includes(term))
      );
    }
  }, [activeSearchTerm, departments]);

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
    <div className="p-6 flex flex-col gap-6 animate-in fade-in duration-500 dark:text-gray-100">

      {/* ================= DEPARTMENTS VIEW ================= */}
      {view === "departments" && (
        <>
          <div className="flex justify-between items-center dark:bg-gray-800 bg-white p-4 rounded-2xl shadow-sm border border-orange-100 dark:border-gray-700">
            <div>
              <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Departments</h1>
              <p className="text-sm text-gray-500 dark:text-gray-300">Manage your organization hierarchy</p>

            </div>


            <div className="flex gap-2">
              {/* Search Bar */}
              <div className="relative w-64">
                <input
                  type="text"
                  placeholder="Search departments..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="h-12 w-full pl-10 pr-4 text-black rounded-2xl 
  border border-gray-300 
  bg-white

  focus:border-orange-500 focus:outline-none

  /* DARK GLASS */
dark:bg-blue-900/60 dark:text-white 
"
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
              <button
                onClick={() => setActiveSearchTerm(searchTerm)}
                className="rounded-xl px-6 dark:bg-blue-900/60 dark:text-white  text-white h-12 bg-orange-500 hover:bg-orange-600 font-bold"
              >
                Search
              </button>

              <Button variant="defaultOrange"
                className="bg-orange-400 hover:bg-orange-400 h-12 text-white rounded-xl px-6 flex gap-2 dark:bg-blue-900/60 dark:text-white"
                onClick={() => {
                  setShowDeptModal(true);
                  setEditingDept(null);
                  setDeptForm({ nameEn: "", nameMr: "", level: "district", description: "" });
                }}
              >
                <Plus size={18} /> Add Department
              </Button>
            </div>
          </div>

          {/* Search Bar */}
          {/* <div className="mb-6 px-1">
            <input
              type="text"
              placeholder="Search departments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white dark:bg-gray-800 border-none shadow-sm rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-orange-500 dark:text-gray-100"
            />
          </div> */}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-1">
            {filteredDepartments.map((d) => (
              <div key={d.deptId} className="group bg-white dark:bg-gray-800 p-5 rounded-[25px] shadow-sm hover:shadow-md transition-all border border-transparent hover:border-orange-200 dark:hover:border-gray-600">
                <div className="flex justify-end items-start mb-3">
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      variant="outlineBlue"
                      size="icon"
                      className="rounded-full h-8 w-8"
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
                    >
                      <Edit2 size={16} />
                    </Button>
                    <Button
                      variant="outlineRed"
                      size="icon"
                      className="rounded-full h-8 w-8"
                      onClick={() => deleteDepartment(d.deptId)}
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>
                <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100">{d.name.en}</h2>
                <p className="text-gray-600 font-medium mb-2 dark:text-gray-300">{d.name.mr}</p>
                <p className="text-xs text-gray-400 line-clamp-3 dark:text-gray-400">{d.description || "No description provided."}</p>
                {/* <Button variant="ghost"
                  className="w-full bg-orange-50 text-orange-600 hover:bg-orange-600 hover:text-white rounded-xl border border-orange-100 dark:border-gray-600 dark:bg-blue-900/60 dark:text-white mt-4"
                  onClick={() => {
                    setSelectedDept(d);
                    fetchSubDepartments(d.deptId);
                    setView("subdepartments");
                  }}
                >
                  Sub Departments
                </Button> */}
              </div>
            ))}
          </div>
        </>
      )}
      {view === "subdepartments" && selectedDept && (
        <div className="bg-white dark:bg-gray-800 rounded-[30px] p-6 shadow-sm border border-orange-50 dark:border-gray-700">
          <div className="flex justify-between items-center mb-6">
            <Button variant="ghost" className="text-orange-600 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-gray-700 rounded-full" onClick={() => setView("departments")}>
              <ArrowLeft className="mr-2" size={18} /> Back to Departments
            </Button>
            <div className="text-center">
              <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">{selectedDept.name.en}</h2>
              <span className="text-xs text-orange-500 font-bold uppercase tracking-widest">Sub-Departments</span>
            </div>
            <Button variant="defaultOrange"
              className="bg-orange-600 hover:bg-orange-700 text-white rounded-xl dark:bg-blue-900/60 dark:text-white"
              onClick={() => {
                setShowSubModal(true);
                setEditingSub(null);
                setSubForm({ nameEn: "", nameMr: "", level: "taluka" });
              }}
            >
              Add Sub-Dept
            </Button>
          </div>

          <div className="overflow-auto">
            <Table>
              <TableHeader className="bg-orange-600 dark:bg-gray-700">
                <TableRow className="hover:bg-orange-600 border-none dark:border-gray-600">
                  <TableHead className="text-white dark:text-gray-200 font-bold text-center">English Name</TableHead>
                  <TableHead className="text-white dark:text-gray-200 font-bold text-center">Marathi Name</TableHead>
                  <TableHead className="text-white dark:text-gray-200 font-bold text-center">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {subDepts.length > 0 ? subDepts.map((s) => (
                  <TableRow key={s.subDeptId} className="hover:bg-orange-50/50 dark:hover:bg-gray-700/50 transition-colors dark:border-gray-700">
                    <TableCell className="font-semibold text-gray-700 dark:text-gray-200">{s.name.en}</TableCell>
                    <TableCell className="text-gray-600 dark:text-gray-300">{s.name.mr}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-3 items-center">
                        <Button size="sm" variant="outline" className="border-orange-200 text-orange-600 hover:bg-orange-600 hover:text-white rounded-lg dark:border-gray-600 dark:text-blue-400 dark:hover:bg-blue-900"
                          onClick={() => {
                            setSelectedSubDept(s);
                            fetchMappings(s.subDeptId);
                            setView("mappings");
                          }}
                        >
                          View Mappings
                        </Button>
                        <Button variant="outlineBlue" size="icon" className="rounded-full h-8 w-8" onClick={() => {
                          setEditingSub(s);
                          setSubForm({ nameEn: s.name.en, nameMr: s.name.mr, level: "taluka" });
                          setShowSubModal(true);
                        }}>
                          <Edit2 size={16} />
                        </Button>
                        <Button variant="outlineRed" size="icon" className="rounded-full h-8 w-8" onClick={() => deleteSubDepartment(s.subDeptId)}>
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow><TableCell colSpan={3} className="text-center py-10 text-gray-400">No sub-departments found.</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      )}

      {view === "mappings" && selectedSubDept && (
        <div className="bg-white dark:bg-gray-800 rounded-[30px] p-6 shadow-sm border border-orange-50 dark:border-gray-700">
          <div className="flex justify-between items-center mb-6">
            <Button variant="ghost" className="text-orange-600 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-gray-700 rounded-full" onClick={() => setView("subdepartments")}>
              <ArrowLeft className="mr-2" size={18} /> Back to Sub-Depts
            </Button>
            <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">{selectedSubDept.name.en} Mappings</h2>
          </div>

          <div className="bg-orange-50 dark:bg-gray-700 p-4 rounded-2xl flex gap-3 flex-wrap items-end mb-6 border border-orange-100 dark:border-gray-600">
            <div className="flex flex-col gap-1 flex-1 min-w-[200px]">
              <label className="text-[10px] font-bold text-orange-700 dark:text-orange-300 ml-2 uppercase">Village</label>
              <select className="bg-white dark:bg-gray-800 dark:text-white border-orange-200 dark:border-gray-600 p-2 rounded-xl text-sm w-full" value={mappingForm.villageId} disabled={!!editingMapping}
                onChange={(e) => setMappingForm({ ...mappingForm, villageId: e.target.value })}>
                <option value="">Select Village</option>
                {villages.map((v) => <option key={v.villageId} value={v.villageId}>{v.name.en} ({v.name.mr})</option>)}
              </select>
            </div>
            <div className="flex flex-col gap-1 w-20">
              <label className="text-[10px] font-bold text-orange-700 dark:text-orange-300 ml-2 uppercase">Priority</label>
              <input type="number" className="bg-white dark:bg-gray-800 dark:text-white border-orange-200 dark:border-gray-600 p-2 rounded-xl text-sm w-full" value={mappingForm.priority}
                onChange={(e) => setMappingForm({ ...mappingForm, priority: Number(e.target.value) })} />
            </div>
            <Button variant="defaultOrange" className="bg-orange-600 hover:bg-orange-700 text-white rounded-xl h-10 px-8 dark:bg-blue-900/60" onClick={createMapping}>
              {editingMapping ? "Update" : "Assign"}
            </Button>
          </div>

          <div className="overflow-auto">
            <Table>
              <TableHeader className="bg-orange-600 dark:bg-gray-700">
                <TableRow className="hover:bg-orange-600 border-none dark:border-gray-600">
                  <TableHead className="text-white dark:text-gray-200 uppercase text-[10px] tracking-wider text-center">Village</TableHead>
                  <TableHead className="text-white dark:text-gray-200 uppercase text-[10px] tracking-wider text-center">Priority</TableHead>
                  <TableHead className="text-white dark:text-gray-200 uppercase text-[10px] tracking-wider text-center">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mappings.length > 0 ? mappings.map(m => (
                  <TableRow key={m._id} className="hover:bg-orange-50/40 dark:hover:bg-gray-700/40 transition-colors">
                    <TableCell className="font-bold text-gray-700 dark:text-gray-200">{m.name?.en?.split("_")[0]}</TableCell>
                    <TableCell className="font-medium text-gray-600 dark:text-gray-300">{m.priority}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="outlineBlue" size="icon" className="rounded-full h-8 w-8"
                          onClick={() => {
                            setEditingMapping(m);
                            setMappingForm({ villageId: m.villageId, level: "primary", priority: m.priority });
                          }}
                        >
                          <Edit2 size={16} />
                        </Button>
                        <Button variant="outlineRed" size="icon" className="rounded-full h-8 w-8" onClick={() => deleteMapping(m._id)}>
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow><TableCell colSpan={3} className="text-center py-10 text-gray-400">No mappings found.</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      )}


      {/* ================= MODALS ================= */}
      {(showDeptModal || showSubModal) && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white dark:bg-gray-800 w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden relative border-[10px] border-white dark:border-gray-700 animate-in zoom-in-95 duration-200">
            <button
              className="absolute top-6 right-6 p-2 bg-slate-100 dark:bg-gray-700 rounded-full text-slate-500 dark:text-gray-300 hover:text-red-500 z-10"
              onClick={() => { setShowDeptModal(false); setShowSubModal(false); setEditingDept(null); setEditingSub(null); }}>
              <X size={18} />
            </button>

            <div className="p-8 pb-0">
              <h2 className="text-2xl font-black italic uppercase tracking-tighter text-black dark:text-white">
                {showDeptModal ? (editingDept ? "Edit Department" : "New Department") : (editingSub ? "Edit Sub-Dept" : "New Sub-Dept")}
              </h2>
              <p className="text-[10px] font-bold tracking-widest mt-1 uppercase text-slate-400 dark:text-gray-500">
                {showDeptModal ? "Manage Department Details" : "Manage Sub-Department Details"}
              </p>
            </div>

            <div className="p-8 space-y-5">
              <div className="space-y-1">
                <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">English Name</label>
                <input
                  className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none text-sm font-bold"
                  placeholder="e.g. Health Department"
                  value={showDeptModal ? deptForm.nameEn : subForm.nameEn}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (showDeptModal) setDeptForm(p => ({ ...p, nameEn: value }));
                    else setSubForm(p => ({ ...p, nameEn: value }));

                    if (typingTimer.current) clearTimeout(typingTimer.current);
                    typingTimer.current = window.setTimeout(async () => {
                      if (!value.trim()) return;
                      const marathi = await translateToMarathi(value);
                      if (showDeptModal) setDeptForm(p => ({ ...p, nameMr: marathi }));
                      else setSubForm(p => ({ ...p, nameMr: marathi }));
                    }, 500);
                  }}
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">Marathi Name</label>
                <input
                  className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none text-sm font-bold"
                  placeholder="मराठी नाव"
                  value={showDeptModal ? deptForm.nameMr : subForm.nameMr}
                  onChange={(e) => showDeptModal ? setDeptForm({ ...deptForm, nameMr: e.target.value }) : setSubForm({ ...subForm, nameMr: e.target.value })}
                />
              </div>

              {showDeptModal && (
                <div className="space-y-1">
                  <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">Description</label>
                  <textarea
                    className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none font-medium text-sm italic h-24 resize-none"
                    placeholder="Details about this department..."
                    value={deptForm.description}
                    onChange={(e) => setDeptForm({ ...deptForm, description: e.target.value })}
                  />
                </div>
              )}

              <Button
                className="w-full py-6 bg-orange-500 hover:bg-orange-600 dark:bg-blue-900/60 dark:hover:bg-blue-900/50 text-white font-black rounded-xl transition-transform active:scale-95 text-sm"
                onClick={showDeptModal ? submitDepartment : submitSubDepartment}>
                SAVE CHANGES
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}