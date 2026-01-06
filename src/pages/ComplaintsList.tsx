

"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { X, Plus, Edit2, Trash2 } from "lucide-react";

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
  complainerId: string;
  name: string;
  phone?: string;
  taluka: string;
  village: string;
  createdAt?: string;
  addedBy?: {
    _id: string;
    name: string;
  };
}

/* ================= AXIOS (ADMIN) ================= */
const api = axios.create({
  baseURL: "http://localhost:4000/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/* ================= COMPONENT ================= */
export default function ComplainerPage() {
  const [complainers, setComplainers] = useState<Complainer[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Complainer | null>(null);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    taluka: "",
    village: "",
  });

  /* ================= FETCH ================= */
  const fetchComplainers = async () => {
    try {
      setLoading(true);
      const res = await api.get("/complainers");
      setComplainers(res.data || []);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load complainers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplainers();
  }, []);

  /* ================= MODAL HANDLERS ================= */
  const openCreateModal = () => {
    setEditing(null);
    setForm({ name: "", phone: "", taluka: "", village: "" });
    setShowModal(true);
  };

  const openEditModal = (c: Complainer) => {
    setEditing(c);
    setForm({
      name: c.name,
      phone: c.phone || "",
      taluka: c.taluka,
      village: c.village,
    });
    setShowModal(true);
  };

  /* ================= CREATE / UPDATE ================= */
  const createOrUpdate = async () => {
    if (!form.name || !form.taluka || !form.village) {
      alert("Name, Taluka and Village are required");
      return;
    }

    try {
      setLoading(true);

      if (editing) {
        await api.put(`/complainers/${editing._id}`, form);
      } else {
        await api.post("/complainers", form);
      }

      setShowModal(false);
      setEditing(null);
      fetchComplainers();
    } catch (err: any) {
      alert(err.response?.data?.message || "Save failed");
    } finally {
      setLoading(false);
    }
  };

  /* ================= DELETE ================= */
  const deleteComplainer = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this complainer?"))
      return;

    try {
      setLoading(true);
      await api.delete(`/complainers/${id}`);
      fetchComplainers();
    } catch (err: any) {
      alert(err.response?.data?.message || "Delete failed");
    } finally {
      setLoading(false);
    }
  };

  /* ================= UI ================= */
  return (
    <div className="p-6 h-screen overflow-y-auto no-scrollbar flex flex-col gap-6 text-gray-900 dark:bg-gray-900 dark:text-gray-100 transition-colors duration-300">

      {/* HEADER CARD */}
      <div className="flex justify-between items-center bg-white dark:bg-gray-800 p-6 rounded-[15px] shadow-sm border border-orange-50 dark:border-gray-700">
        <div>
          <h1 className="text-2xl font-black text-gray-800 dark:text-gray-100 tracking-tight">
            Complainer Management
          </h1>

          <p className="text-sm text-gray-400 dark:text-gray-300 font-medium">
            Manage registered complainants & citizen records
          </p>
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <div className="bg-red-50 dark:bg-red-900 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-700 px-4 py-2 rounded-lg">
          {error}
        </div>
      )}

      {/* TABLE CONTAINER */}
      <div className="border rounded-lg max-h-[60vh] overflow-auto bg-white dark:bg-gray-800 border-orange-50 dark:border-gray-700">
        <div className="overflow-auto no-scrollbar h-full">
          <Table>

    <TableHeader className="bg-orange-400 sticky top-0 z-10 dark:bg-gray-800">
             
<TableRow className="hover:bg-orange-400 border-none dark:bg-blue-900/60
    dark:border-white/10
    dark:backdrop-blur-xl">               
     <TableHead className="px-6 py-3 text-white bg-orange-400 dark:bg-transparent dark:text-white uppercase text-[10px] tracking-wider">
  Sr No
</TableHead>

                <TableHead className="px-6 py-3 text-white bg-orange-400 dark:bg-transparent dark:text-white uppercase text-[10px] tracking-wider">
                  Name
                </TableHead>
                <TableHead className="px-6 py-3 text-white bg-orange-400 dark:bg-transparent dark:text-white uppercase text-[10px] tracking-wider">
                  Phone
                </TableHead>
                <TableHead className="px-6 py-3 text-white bg-orange-400 dark:bg-transparent dark:text-white uppercase text-[10px] tracking-wider">
                  Taluka
                </TableHead>
                <TableHead className="px-6 py-3 text-white bg-orange-400 dark:bg-transparent dark:text-white uppercase text-[10px] tracking-wider">
                  Village
                </TableHead>
                <TableHead className="px-6 py-3 text-white bg-orange-400 dark:bg-transparent dark:text-white uppercase text-[10px] tracking-wider">
                  Created
                </TableHead>
                <TableHead className="px-6 py-3 text-white bg-orange-400 dark:bg-transparent dark:text-white uppercase text-[10px] tracking-wider text-right">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {loading && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-16 text-orange-500 dark:text-white font-bold">
                    Loading...
                  </TableCell>
                </TableRow>
              )}

              {!loading && complainers.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-16 text-gray-500 dark:text-gray-400">
                    No complainers found
                  </TableCell>
                </TableRow>
              )}

              {!loading &&
                complainers.map((c, index) => (
                  <TableRow
                    key={c._id}
                    className="hover:bg-orange-50/40 dark:hover:bg-gray-700 transition-colors"
                  >
                      <TableCell className="font-bold pl-8">
        {index + 1}
      </TableCell>
                    <TableCell className="font-bold text-gray-700 dark:text-gray-100 py-4 pl-8">
                      {c.name}
                    </TableCell>

                    <TableCell className="font-medium text-gray-500 dark:text-gray-300">
                      {c.phone || "-"}
                    </TableCell>

                    <TableCell>{c.taluka}</TableCell>
                    <TableCell>{c.village}</TableCell>

                    <TableCell className="text-xs text-gray-500 dark:text-gray-400">
                      {c.createdAt
                        ? new Date(c.createdAt).toLocaleString()
                        : "-"}
                    </TableCell>

                    <TableCell className="text-right pr-6">
                      <div className="flex justify-end gap-2">

                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-9 w-9 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900 rounded-full dark:text-blue-500"
                          onClick={() => openEditModal(c)}
                        >
                          <Edit2 size={16} />
                        </Button>

                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-9 w-9 text-red-500 hover:bg-red-50 dark:hover:bg-red-900 rounded-full"
                          onClick={() => deleteComplainer(c._id)}
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex justify-center items-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 p-10 rounded-[10px] w-full max-w-md relative shadow-2xl">

            <button
              className="absolute top-6 right-6 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full"
              onClick={() => setShowModal(false)}
            >
              <X />
            </button>

            <h2 className="text-2xl font-black mb-1 text-gray-800 dark:text-gray-100">
              {editing ? "Update Complainer" : "Create Complainer"}
            </h2>

            <p className="text-gray-400 dark:text-gray-300 mb-6 text-sm uppercase tracking-widest">
              Complainer Details
            </p>

            <div className="space-y-4">

              {/* NAME */}
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-100">
                  Complainer Name <span className="text-red-500">*</span>
                </label>

                <input
                  placeholder="Enter complainer name"
                  value={form.name}
                  onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
                  className="w-full bg-gray-50 dark:bg-gray-700 border dark:border-gray-600 dark:text-gray-100 rounded-xl h-12 px-4"
                />
              </div>

              {/* PHONE */}
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-100">
                  Mobile Number
                </label>

                <input
                  placeholder="Enter phone number"
                  value={form.phone}
                  onChange={(e) => setForm((s) => ({ ...s, phone: e.target.value }))}
                  className="w-full bg-gray-50 dark:bg-gray-700 border dark:border-gray-600 dark:text-gray-100 rounded-xl h-12 px-4"
                />
              </div>

              {/* TALUKA */}
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-100">
                  Taluka <span className="text-red-500">*</span>
                </label>

                <input
                  placeholder="Enter taluka"
                  value={form.taluka}
                  onChange={(e) => setForm((s) => ({ ...s, taluka: e.target.value }))}
                  className="w-full bg-gray-50 dark:bg-gray-700 border dark:border-gray-600 dark:text-gray-100 rounded-xl h-12 px-4"
                />
              </div>

              {/* VILLAGE */}
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-100">
                  Village <span className="text-red-500">*</span>
                </label>

                <input
                  placeholder="Enter village"
                  value={form.village}
                  onChange={(e) => setForm((s) => ({ ...s, village: e.target.value }))}
                  className="w-full bg-gray-50 dark:bg-gray-700 border dark:border-gray-600 dark:text-gray-100 rounded-xl h-12 px-4"
                />
              </div>

              {/* SUBMIT BUTTON */}
              <Button
                variant="defaultOrange"
                className="w-full bg-orange-600 hover:bg-orange-700 text-white rounded-2xl h-12 font-black mt-4"
                onClick={createOrUpdate}
              >
                {editing ? "Save Changes" : "Create Complainer"}
              </Button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
