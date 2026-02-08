"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Check, ChevronsUpDown, X, Edit2, Trash2, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

/* ================= TYPES ================= */
interface Taluka {
  _id: string;
  talukaId: string;
  name: { en: string; mr: string };
}

interface Admin {
  _id: string;
  adminId: string;
  name: string;
  phone: string;
  email: string;
  role: "admin" | "superadmin";
  assignedTaluka?: Taluka[];
}

/* ================= AXIOS ================= */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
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
export default function AdminPage() {
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [talukas, setTalukas] = useState<Taluka[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Admin | null>(null);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    role: "admin" as "admin" | "superadmin",
    assignedTaluka: [] as string[],
  });

  /* ================= FETCH ADMINS ================= */
  const fetchAdmins = async () => {
    try {
      setLoading(true);

      const res = await api.get("/admins");

      // safe extraction
      const list = Array.isArray(res.data?.data)
        ? res.data.data
        : Array.isArray(res.data)
          ? res.data
          : [];

      setAdmins(list);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load admins");
    } finally {
      setLoading(false);
    }
  };

  /* ================= FETCH TALUKAS ================= */
  const fetchTalukas = async () => {
    try {
      const res = await api.get("/talukas/get-all");

      // your backend returns -> { message, data: [...] }
      const list = Array.isArray(res.data?.data) ? res.data.data : [];

      setTalukas(list);
    } catch (err) {
      console.error("Failed to fetch Talukas", err);
      setTalukas([]); // fail-safe
    }
  };

  useEffect(() => {
    fetchAdmins();
    fetchTalukas();
  }, []);

  /* ================= OPEN MODALS ================= */
  const openCreateModal = () => {
    setEditing(null);
    setForm({
      name: "",
      phone: "",
      email: "",
      password: "",
      role: "admin",
      assignedTaluka: [],
    });
    setShowModal(true);
  };

  const openEditModal = (a: Admin) => {
    setEditing(a);
    setForm({
      name: a.name,
      phone: a.phone,
      email: a.email,
      password: "",
      role: a.role,
      assignedTaluka: a.assignedTaluka?.map((t) => t._id) || [],
    });
    setShowModal(true);
  };

  /* ================= CREATE / UPDATE ================= */
  /* ================= CREATE / UPDATE ================= */
  const createOrUpdate = async () => {
    if (!form.name || !form.phone || !form.email) {
      alert("Name, Phone & Email are required");
      return;
    }
    if (!editing && !form.password) {
      alert("Password is required for new admins");
      return;
    }

    // Filter out potential empty strings from assignedTaluka
    const cleanAssignedTaluka = form.assignedTaluka.filter(
      (t) => t && t.trim() !== "",
    );

    try {
      setLoading(true);

      if (editing) {
        // Prepare payload for update: Exclude phone, and only include password if set
        const { phone, password, ...rest } = form;
        const updatePayload: any = {
          ...rest,
          assignedTaluka: cleanAssignedTaluka,
        };

        if (password) {
          updatePayload.password = password;
        }

        await api.put(`/admins/${editing._id}`, updatePayload);
      } else {
        // Prepare payload for create: Include everything
        const payload = {
          ...form,
          assignedTaluka: cleanAssignedTaluka,
        };
        await api.post("/admins/register", payload);
      }

      setShowModal(false);
      setEditing(null);
      fetchAdmins();
    } catch (err: any) {
      alert(err.response?.data?.message || "Save failed");
    } finally {
      setLoading(false);
    }
  };

  /* ================= DELETE ADMIN ================= */
  const deleteAdmin = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this admin?")) return;

    try {
      setLoading(true);
      await api.delete(`/admins/${id}`);
      fetchAdmins();
    } catch (err: any) {
      alert(err.response?.data?.message || "Delete failed");
    } finally {
      setLoading(false);
    }
  };

  /* ========================================================= */

  return (
    <div className="p-4 md:p-6 h-screen overflow-y-auto no-scrollbar flex flex-col gap-6 text-gray-900 dark:text-gray-100 ">
      {/* HEADER */}
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-slate-900/70 dark:backdrop-blur-xl p-4 md:p-6 rounded-[25px] shadow-sm border border-orange-50 dark:border-white/10 dark:shadow-[0_0_20px_rgba(0,0,0,0.3)]">
        <div>
          <h1 className="text-2xl font-black tracking-tight">
            Admin Management
          </h1>
          <p className="text-sm text-gray-400 dark:text-gray-300 font-medium">
            Manage SuperAdmins & Admin Users
          </p>
        </div>

        <Button
          onClick={openCreateModal}
          variant="defaultOrange"
          className="bg-orange-400 hover:bg-orange-400 text-white rounded-2xl h-11 px-4 font-bold dark:bg-blue-900/60 dark:text-white"
        >
          <Plus className="mr-2" size={16} /> Add Admin
        </Button>
      </div>

      {/* ERROR */}
      {error && (
        <div className="bg-red-50 dark:bg-red-900 text-red-700 dark:text-red-300 border px-4 py-2 rounded-lg">
          {error}
        </div>
      )}

      {/* TABLE */}
      {/* TABLE */}
      <div className="border rounded-2xl m-1 overflow-hidden bg-white dark:bg-slate-900/60 shadow-xl border-r border-white/20 last:border-r-0">
        <div className="overflow-auto h-full bg-white dark:bg-slate-900/60">
          <Table className="min-w-[1000px]">
            <TableHeader className="bg-orange-500 sticky top-0 z-10 dark:bg-gray-800">
              <TableRow className="border-none">
                <TableHead className="bg-orange-500 w-20 text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0">
                  Sr No
                </TableHead>
                <TableHead className="bg-orange-500 w-40 text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0">
                  Name
                </TableHead>
                <TableHead className="bg-orange-500 w-32 text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0">
                  Phone
                </TableHead>
                <TableHead className="bg-orange-500 text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0">
                  Email
                </TableHead>
                <TableHead className="bg-orange-500 w-40 text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0">
                  Role
                </TableHead>
                <TableHead className="bg-orange-500 w-40 text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0">
                  Talukas
                </TableHead>
                <TableHead className="bg-orange-500 w-28 text-white dark:bg-slate-800 px-6 text-center border-r border-white/20 last:border-r-0">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {loading && (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="text-center py-12 font-bold border-r border-white/20 last:border-r-0"
                  >
                    Loading...
                  </TableCell>
                </TableRow>
              )}

              {!loading && admins.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="text-center py-12 border-r border-white/20 last:border-r-0"
                  >
                    No admins found
                  </TableCell>
                </TableRow>
              )}

              {!loading &&
                admins.map((a, index) => (
                  <TableRow
                    key={a._id}
                    className="dark:border-white/5 hover:bg-orange-50/50 dark:hover:bg-white/5 transition-colors border-b border-gray-100"
                  >
                    <TableCell className="font-bold px-6 text-gray-700 dark:text-gray-300 border-r border-white/20 last:border-r-0">
                      {index + 1}
                    </TableCell>
                    <TableCell className="font-bold px-6 border-r border-white/20 last:border-r-0 whitespace-nowrap">
                      {a.name}
                    </TableCell>
                    <TableCell className="px-6 border-r border-white/20 last:border-r-0 whitespace-nowrap">
                      {a.phone}
                    </TableCell>
                    <TableCell className="break-words whitespace-normal max-w-[220px] px-6 border-r border-white/20 last:border-r-0">
                      {a.email}
                    </TableCell>
                    <TableCell className="font-semibold uppercase px-6 border-r border-white/20 last:border-r-0 whitespace-nowrap">
                      {a.role}
                    </TableCell>

                    <TableCell className="px-6 border-r border-white/20 last:border-r-0 whitespace-nowrap">
                      {a.assignedTaluka?.length ? (
                        <div className="flex items-center gap-2 flex-wrap">
                          {a.assignedTaluka.slice(0, 2).map((t) => (
                            <span
                              key={t._id}
                              className="bg-orange-100 text-orange-700 text-xs font-bold px-3 py-1 rounded-full dark:bg-orange-900/30 dark:text-orange-300"
                            >
                              {t.name.en}
                            </span>
                          ))}
                          {a.assignedTaluka.length > 2 && (
                            <Popover>
                              <PopoverTrigger asChild>
                                <span className="cursor-pointer transition-colors hover:bg-gray-200 dark:hover:bg-gray-700 text-xs font-bold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-full">
                                  +{a.assignedTaluka.length - 2}
                                </span>
                              </PopoverTrigger>
                              <PopoverContent className="w-64 p-4 z-50 bg-white dark:bg-slate-900 border-gray-200 dark:border-gray-700 shadow-xl">
                                <div className="font-bold text-sm mb-3 text-gray-900 dark:text-gray-100 border-b border-gray-100 dark:border-white/10 pb-2">
                                  All Assigned Talukas ({a.assignedTaluka.length})
                                </div>
                                <div className="flex flex-wrap gap-2 max-h-[200px] overflow-y-auto custom-scrollbar">
                                  {a.assignedTaluka.map((t) => (
                                    <span
                                      key={t._id}
                                      className="bg-orange-50 text-orange-700 border border-orange-100 text-xs font-semibold px-2.5 py-1 rounded-md dark:bg-orange-900/20 dark:text-orange-300 dark:border-orange-500/20"
                                    >
                                      {t.name.en}
                                    </span>
                                  ))}
                                </div>
                              </PopoverContent>
                            </Popover>
                          )}
                        </div>
                      ) : (
                        "-"
                      )}
                    </TableCell>

                    <TableCell className="text-right px-6 border-r text-center border-white/20 last:border-r-0">
                      <div className="flex justify-end gap-2">
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-9 w-9 text-orange-500 hover:bg-blue-50  rounded-full whitespace-nowrap"
                          onClick={() => openEditModal(a)}
                        >
                          <Edit2 size={16} />
                        </Button>

                        <Button
                          size="icon"
                          variant="ghost"
                          className="text-red-500"
                          onClick={() => deleteAdmin(a._id)}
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

      {/* MODALS */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-md flex justify-center items-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[35px] w-full max-w-2xl relative shadow-2xl border border-white/20 dark:border-white/10 animate-in zoom-in-95 duration-200">
            <button
              className="absolute top-6 right-6 p-2 bg-gray-50 hover:bg-gray-100 dark:bg-white/5 dark:hover:bg-white/10 rounded-full transition-colors"
              onClick={() => setShowModal(false)}
            >
              <X size={20} className="text-gray-400 dark:text-gray-300" />
            </button>

            <div className="mb-8">
              <h2 className="text-3xl font-black mb-1 text-gray-900 dark:text-white tracking-tight">
                {editing ? "Update Admin" : "Create Admin"}
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-xs font-bold uppercase tracking-widest">
                {editing ? "Modify permissions" : "Add new administrator"}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* FULL NAME */}
              <div className="col-span-1">
                <label className="text-xs font-bold text-gray-500 uppercase ml-1 mb-1.5 block tracking-wider dark:text-gray-400">
                  Full Name
                </label>
                <input
                  placeholder="e.g. Rahul Deshmukh"
                  value={form.name}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, name: e.target.value }))
                  }
                  className="w-full bg-gray-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-orange-500 dark:focus:border-orange-500 rounded-2xl h-12 px-4 text-sm font-bold text-gray-900 dark:text-white outline-none transition-all dark:placeholder-gray-600"
                />
              </div>

              {/* PHONE NUMBER */}
              <div className="col-span-1">
                <label className="text-xs font-bold text-gray-500 uppercase ml-1 mb-1.5 block tracking-wider dark:text-gray-400">
                  Phone Number
                </label>
                <input
                  placeholder="e.g. 9876543210"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, phone: e.target.value }))
                  }
                  className="w-full bg-gray-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-orange-500 dark:focus:border-orange-500 rounded-2xl h-12 px-4 text-sm font-bold text-gray-900 dark:text-white outline-none transition-all dark:placeholder-gray-600"
                />
              </div>

              {/* EMAIL */}
              <div className={!editing ? "col-span-1" : "col-span-1 md:col-span-2"}>
                <label className="text-xs font-bold text-gray-500 uppercase ml-1 mb-1.5 block tracking-wider dark:text-gray-400">
                  Email Address
                </label>
                <input
                  placeholder="e.g. admin@dharashiv.gov.in"
                  value={form.email}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, email: e.target.value }))
                  }
                  className="w-full bg-gray-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-orange-500 dark:focus:border-orange-500 rounded-2xl h-12 px-4 text-sm font-bold text-gray-900 dark:text-white outline-none transition-all dark:placeholder-gray-600"
                />
              </div>

              {/* PASSWORD */}
              {!editing && (
                <div className="col-span-1">
                  <label className="text-xs font-bold text-gray-500 uppercase ml-1 mb-1.5 block tracking-wider dark:text-gray-400">
                    Password
                  </label>
                  <input
                    placeholder="••••••••"
                    type="password"
                    value={form.password}
                    onChange={(e) =>
                      setForm((s) => ({ ...s, password: e.target.value }))
                    }
                    className="w-full bg-gray-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-orange-500 dark:focus:border-orange-500 rounded-2xl h-12 px-4 text-sm font-bold text-gray-900 dark:text-white outline-none transition-all dark:placeholder-gray-600"
                  />
                </div>
              )}

              {/* ROLE */}
              <div className="col-span-1">
                <label className="text-xs font-bold text-gray-500 uppercase ml-1 mb-1.5 block tracking-wider dark:text-gray-400">
                  Role
                </label>
                <div className="relative">
                  <select
                    value={form.role}
                    onChange={(e) =>
                      setForm((s) => ({
                        ...s,
                        role: e.target.value as "admin" | "superadmin",
                      }))
                    }
                    className="w-full bg-gray-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-orange-500 dark:focus:border-orange-500 rounded-2xl h-12 px-4 text-sm font-bold text-gray-900 dark:text-white outline-none appearance-none cursor-pointer"
                  >
                    <option value="admin">Admin</option>
                    <option value="superadmin">Super Admin</option>
                    <option value="staff">Staff</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-50 dark:text-white">
                    <ChevronsUpDown size={14} />
                  </div>
                </div>
              </div>

              {/* ASSIGN TALUKA */}
              <div className="col-span-1">
                <label className="text-xs font-bold text-gray-500 uppercase ml-1 mb-1.5 block tracking-wider dark:text-gray-400">
                  Assign Taluka
                </label>
                <div className="flex flex-col gap-1">
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        className={cn(
                          "w-full justify-between bg-gray-50 dark:bg-slate-800/50 border-2 border-transparent hover:bg-gray-100 dark:hover:bg-slate-800 focus:border-orange-500 dark:focus:border-orange-500 rounded-2xl h-12 px-4 text-sm font-bold text-gray-900 dark:text-white outline-none active:scale-100",
                          !form.assignedTaluka.length &&
                          "text-gray-500 font-normal",
                        )}
                      >
                        <span className="truncate block max-w-[180px] text-left">
                          {form.assignedTaluka.length > 0
                            ? `${form.assignedTaluka.length} selected`
                            : "Select Talukas"}
                        </span>
                        <ChevronsUpDown className="h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[240px] p-0 bg-white dark:bg-slate-900 border-gray-200 dark:border-gray-700 rounded-xl shadow-xl overflow-hidden z-[60]">
                      <Command className="bg-transparent w-full h-auto border-none shadow-none !p-0">
                        <CommandInput
                          placeholder="Search taluka..."
                          className="h-9 text-xs"
                        />
                        <CommandList className="max-h-[200px] overflow-y-auto custom-scrollbar">
                          <CommandEmpty className="py-2 text-xs text-center text-gray-500">
                            No taluka found.
                          </CommandEmpty>
                          <CommandGroup className="p-0">
                            {talukas.map((t) => (
                              <CommandItem
                                key={t._id}
                                value={t.name.en}
                                onSelect={() => {
                                  setForm((prev) => {
                                    const current = prev.assignedTaluka;
                                    return {
                                      ...prev,
                                      assignedTaluka: current.includes(t._id)
                                        ? current.filter((id) => id !== t._id)
                                        : [...current, t._id],
                                    };
                                  });
                                }}
                                className="cursor-pointer aria-selected:bg-orange-50 dark:aria-selected:bg-slate-800/50 hover:bg-orange-50 dark:hover:bg-slate-800/50 py-2.5 px-3 rounded-lg"
                              >
                                <div
                                  className={cn(
                                    "mr-2 flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border transition-colors",
                                    form.assignedTaluka.includes(t._id)
                                      ? "bg-orange-500 border-orange-500 text-white"
                                      : "border-gray-300 dark:border-gray-600 bg-transparent",
                                  )}
                                >
                                  {form.assignedTaluka.includes(t._id) && (
                                    <Check className="h-3 w-3" strokeWidth={3} />
                                  )}
                                </div>
                                <span className="font-medium text-gray-700 dark:text-gray-200">
                                  {t.name.en}
                                </span>
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            </div>

            <Button
              onClick={createOrUpdate}
              disabled={loading}
              variant="defaultOrange"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white rounded-[20px] h-12 text-md font-black shadow-lg shadow-orange-500/20 mt-8 active:scale-95 transition-all"
            >
              {loading
                ? "Processing..."
                : editing
                  ? "Save Changes"
                  : "Create Admin"}
            </Button>
          </div>
        </div>
      )
      }
    </div >
  );
}
