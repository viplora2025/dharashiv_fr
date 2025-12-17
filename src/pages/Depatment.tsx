
"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { ArrowLeft, X, Edit2, Trash2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

/* ================= TYPES ================= */
interface Department {
  deptId: string;
  name: { en: string; mr: string };
  level: string;
  description?: string;
}

interface SubDepartment {
  subDeptId: string;
  name: { en: string; mr: string };
  level: string;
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
  level: string;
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

  const [deptForm, setDeptForm] = useState({
    nameEn: "",
    nameMr: "",
    level: "district",
    description: "",
  });

  const [subForm, setSubForm] = useState({
    nameEn: "",
    nameMr: "",
    level: "taluka",
  });

  const [mappingForm, setMappingForm] = useState({
    villageId: "",
    level: "primary",
    priority: 1,
  });

  /* ================= FETCH ================= */
  useEffect(() => {
    fetchDepartments();
    fetchVillages();
  }, []);

  const fetchDepartments = async () => {
    const res = await axios.get("http://localhost:4000/api/departments/all");
    setDepartments(res.data.data || []);
  };

  const fetchSubDepartments = async (deptId: string) => {
    const res = await axios.get("http://localhost:4000/api/sub-departments/all");
    setSubDepts(res.data.data.filter((s: SubDepartment) => s.parentDept?.deptId === deptId));
  };

  const fetchVillages = async () => {
    const res = await axios.get("http://localhost:4000/api/villages/all");
    setVillages(res.data.data || []);
  };

  const fetchMappings = async (subDeptId: string) => {
    const res = await axios.get(`http://localhost:4000/api/mappings/subdept/${subDeptId}/villages`);
    setMappings(res.data.data || []);
  };

  /* ================= DEPARTMENT CRUD ================= */
  const submitDepartment = async () => {
    if (!deptForm.nameEn || !deptForm.nameMr) return;

    if (editingDept) {
      await axios.put(`http://localhost:4000/api/departments/update/${editingDept.deptId}`, {
        name: { en: deptForm.nameEn, mr: deptForm.nameMr },
        level: deptForm.level,
        description: deptForm.description,
      });
    } else {
      await axios.post("http://localhost:4000/api/departments/create", {
        name: { en: deptForm.nameEn, mr: deptForm.nameMr },
        level: deptForm.level,
        description: deptForm.description,
      });
    }

    setShowDeptModal(false);
    setEditingDept(null);
    setDeptForm({ nameEn: "", nameMr: "", level: "district", description: "" });
    fetchDepartments();
  };

  const deleteDepartment = async (deptId: string) => {
    if (!confirm("Delete department?")) return;
    await axios.delete(`http://localhost:4000/api/departments/delete/${deptId}`);
    fetchDepartments();
  };

  /* ================= SUBDEPARTMENT CRUD ================= */
  const submitSubDepartment = async () => {
    if (!selectedDept) return;
    if (!subForm.nameEn || !subForm.nameMr) return;

    if (editingSub) {
      await axios.put(`http://localhost:4000/api/sub-departments/update/${editingSub.subDeptId}`, {
        name: { en: subForm.nameEn, mr: subForm.nameMr },
        level: subForm.level,
      });
    } else {
      await axios.post("http://localhost:4000/api/sub-departments/create", {
        parentDeptId: selectedDept.deptId,
        name: { en: subForm.nameEn, mr: subForm.nameMr },
        level: subForm.level,
      });
    }

    setShowSubModal(false);
    setEditingSub(null);
    setSubForm({ nameEn: "", nameMr: "", level: "taluka" });
    if (selectedDept) fetchSubDepartments(selectedDept.deptId);
  };

  const deleteSubDepartment = async (id: string) => {
    if (!confirm("Delete subdepartment?")) return;
    await axios.delete(`http://localhost:4000/api/sub-departments/delete/${id}`);
    if (selectedDept) fetchSubDepartments(selectedDept.deptId);
    if (selectedSubDept?.subDeptId === id) setSelectedSubDept(null);
  };

  /* ================= MAPPING ================= */
  const createMapping = async () => {
    if (!selectedSubDept || !mappingForm.villageId) return;

    try {
      if (editingMapping) {
        await axios.put(`http://localhost:4000/api/mappings/update/${editingMapping._id}`, {
          level: mappingForm.level,
          priority: mappingForm.priority,
        });
        setEditingMapping(null);
      } else {
        await axios.post("http://localhost:4000/api/mappings/create", {
          subDeptId: selectedSubDept.subDeptId,
          ...mappingForm,
        });
      }

      setMappingForm({ villageId: "", level: "primary", priority: 1 });
      fetchMappings(selectedSubDept.subDeptId);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteMapping = async (id: string) => {
    if (!confirm("Delete mapping?")) return;
    await axios.delete(`http://localhost:4000/api/mappings/delete/${id}`);
    if (selectedSubDept) fetchMappings(selectedSubDept.subDeptId);
  };

  return (
    <div className="p-6 flex flex-col gap-6">

      {/* ================= DEPARTMENTS ================= */}
      {view === "departments" && (
        <>
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">Departments</h1>
            <Button
              variant="defaultOrange"
              onClick={() => {
                setShowDeptModal(true);
                setEditingDept(null);
                setDeptForm({ nameEn: "", nameMr: "", level: "district", description: "" });
              }}
            >
              Add Department
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-h-[400px] overflow-y-auto">
            {departments.map((d) => (
              <div key={d.deptId} className="border p-4 rounded shadow">
                <h2 className="font-bold">{d.name.en}</h2>
                <p>{d.name.mr}</p>
                <p className="text-sm text-gray-500">{d.description}</p>

                <div className="flex gap-2 mt-4">
                  <Button
                    size="sm"
                    variant="defaultOrange"
                    onClick={() => {
                      setSelectedDept(d);
                      fetchSubDepartments(d.deptId);
                      setView("subdepartments");
                    }}
                  >
                    SubDepartments
                  </Button>

                  <Edit2
                    className="cursor-pointer text-blue-500"
                    size={20}
                    onClick={() => {
                      setEditingDept(d);
                      setDeptForm({
                        nameEn: d.name.en,
                        nameMr: d.name.mr,
                        level: d.level,
                        description: d.description || "",
                      });
                      setShowDeptModal(true);
                    }}
                  />

                  <Trash2
                    className="cursor-pointer text-red-500"
                    size={20}
                    onClick={() => deleteDepartment(d.deptId)}
                  />
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ================= SUBDEPARTMENTS ================= */}
      {view === "subdepartments" && selectedDept && (
        <>
          <div className="flex justify-between items-center">
            <Button variant="outline" onClick={() => setView("departments")}>
              <ArrowLeft /> Back
            </Button>
            <h2 className="text-xl font-bold">{selectedDept.name.en} - SubDepartments</h2>
            <Button
              variant="defaultOrange"
              onClick={() => {
                setShowSubModal(true);
                setEditingSub(null);
                setSubForm({ nameEn: "", nameMr: "", level: "taluka" });
              }}
            >
              Add SubDepartment
            </Button>
          </div>

          <div className="max-h-[400px] overflow-y-auto border rounded">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>English</TableHead>
                  <TableHead>Marathi</TableHead>
                  <TableHead>Level</TableHead>
                  <TableHead align="right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {subDepts.map((s) => (
                  <TableRow key={s.subDeptId}>
                    <TableCell>{s.name.en}</TableCell>
                    <TableCell>{s.name.mr}</TableCell>
                    <TableCell>{s.level}</TableCell>
                    <TableCell className="flex justify-end gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setSelectedSubDept(s);
                          fetchMappings(s.subDeptId);
                          setView("mappings");
                        }}
                      >
                        View Mappings
                      </Button>
                      <Edit2
                        className="cursor-pointer text-blue-500"
                        size={16}
                        onClick={() => {
                          setEditingSub(s);
                          setSubForm({
                            nameEn: s.name.en,
                            nameMr: s.name.mr,
                            level: s.level,
                          });
                          setShowSubModal(true);
                        }}
                      />
                      <Trash2
                        className="cursor-pointer text-red-500"
                        size={16}
                        onClick={() => deleteSubDepartment(s.subDeptId)}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </>
      )}

      {/* ================= MAPPINGS ================= */}
      {view === "mappings" && selectedSubDept && (
        <>
          <div className="flex justify-between items-center">
            <Button variant="outline" onClick={() => setView("subdepartments")}>
              <ArrowLeft /> Back
            </Button>
            <h2 className="text-xl font-bold">Mappings - {selectedSubDept.name.en}</h2>
          </div>

          {/* Assign Mapping */}
          <div className="flex gap-2 flex-wrap my-4">
            <select
              className="border p-2"
              value={mappingForm.villageId}
              onChange={(e) => setMappingForm({ ...mappingForm, villageId: e.target.value })}
            >
              <option value="">Select Village</option>
              {villages.map((v) => (
                <option key={v.villageId} value={v.villageId}>
                  {v.name.en} ({v.name.mr})
                </option>
              ))}
            </select>

            <select
              className="border p-2"
              value={mappingForm.level}
              onChange={(e) => setMappingForm({ ...mappingForm, level: e.target.value })}
            >
              <option value="primary">Primary</option>
              <option value="secondary">Secondary</option>
            </select>

            <input
              type="number"
              className="border p-2 w-20"
              value={mappingForm.priority}
              onChange={(e) =>
                setMappingForm({ ...mappingForm, priority: Number(e.target.value) })
              }
            />

            <Button variant="defaultOrange" onClick={createMapping}>
              {editingMapping ? "Update Mapping" : "Assign"}
            </Button>
          </div>

          {/* Mappings Table */}
          <div className="max-h-[350px] overflow-y-auto border rounded">
            <Table>
              <TableHeader className="sticky top-0 bg-white">
                <TableRow>
                  <TableHead>Village</TableHead>
                  <TableHead>Level</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead align="right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mappings.map((m) => (
                  <TableRow key={m._id}>
                    <TableCell>{m.name.en}</TableCell>
                    <TableCell>{m.level}</TableCell>
                    <TableCell>{m.priority}</TableCell>
                    <TableCell className="flex justify-end gap-2">
                      <Edit2
                        size={16}
                        className="cursor-pointer text-blue-500"
                        onClick={() => {
                          setEditingMapping(m);
                          setMappingForm({
                            villageId: m.villageId,
                            level: m.level,
                            priority: m.priority,
                          });
                        }}
                      />
                      <Trash2
                        size={16}
                        className="cursor-pointer text-red-500"
                        onClick={() => deleteMapping(m._id)}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </>
      )}

      {/* ================= MODALS ================= */}
      {(showDeptModal || showSubModal) && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg w-96 relative max-h-[90vh] overflow-y-auto">
            <button
              className="absolute top-2 right-2"
              onClick={() => {
                setShowDeptModal(false);
                setShowSubModal(false);
                setEditingDept(null);
                setEditingSub(null);
              }}
            >
              <X />
            </button>

            <h2 className="font-bold mb-4">{showDeptModal ? "Department" : "SubDepartment"}</h2>

            <input
              className="border p-2 w-full mb-2"
              placeholder="English Name"
              value={showDeptModal ? deptForm.nameEn : subForm.nameEn}
              onChange={(e) =>
                showDeptModal
                  ? setDeptForm({ ...deptForm, nameEn: e.target.value })
                  : setSubForm({ ...subForm, nameEn: e.target.value })
              }
            />
            <input
              className="border p-2 w-full mb-2"
              placeholder="Marathi Name"
              value={showDeptModal ? deptForm.nameMr : subForm.nameMr}
              onChange={(e) =>
                showDeptModal
                  ? setDeptForm({ ...deptForm, nameMr: e.target.value })
                  : setSubForm({ ...subForm, nameMr: e.target.value })
              }
            />

            {showDeptModal && (
              <textarea
                className="border p-2 w-full mb-2"
                placeholder="Description"
                value={deptForm.description}
                onChange={(e) => setDeptForm({ ...deptForm, description: e.target.value })}
              />
            )}

            <select
              className="border p-2 w-full mb-4"
              value={showDeptModal ? deptForm.level : subForm.level}
              onChange={(e) =>
                showDeptModal
                  ? setDeptForm({ ...deptForm, level: e.target.value })
                  : setSubForm({ ...subForm, level: e.target.value })
              }
            >
              {showDeptModal ? (
                <>
                  <option value="district">District</option>
                  <option value="state">State</option>
                  <option value="central">Central</option>
                </>
              ) : (
                <>
                  <option value="taluka">Taluka</option>
                  <option value="village">Village</option>
                </>
              )}
            </select>

            <Button
              className="w-full"
              variant="defaultOrange"
              onClick={showDeptModal ? submitDepartment : submitSubDepartment}
            >
              Submit
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}



