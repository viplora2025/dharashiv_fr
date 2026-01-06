


"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { X, Edit2, Trash2, Plus } from "lucide-react";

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
    role: "admin",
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
      const list = Array.isArray(res.data?.data)
        ? res.data.data
        : [];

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
      assignedTaluka: a.assignedTaluka?.map(t => t._id) || [],
    });
    setShowModal(true);
  };

  /* ================= CREATE / UPDATE ================= */
  const createOrUpdate = async () => {
    if (!form.name || !form.phone || !form.email) {
      alert("Name, Phone & Email are required");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        ...form,
        assignedTaluka: form.assignedTaluka,
      };

      if (editing) {
        await api.put(`/admins/${editing._id}`, payload);
      } else {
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
    <div className="p-6 h-screen overflow-y-auto no-scrollbar flex flex-col gap-6 text-gray-900 dark:bg-gray-900 dark:text-gray-100">

      {/* HEADER */}
      <div className="flex justify-between items-center bg-white dark:bg-gray-800 p-6 rounded-[15px] shadow-sm border border-orange-50 dark:border-gray-700">
        <div>
          <h1 className="text-2xl font-black tracking-tight">Admin Management</h1>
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
      <div className="border rounded-lg max-h-[60vh] overflow-auto bg-white dark:bg-gray-800 border-orange-50 dark:border-gray-700">
        <div className="overflow-auto no-scrollbar h-full">
          <Table>
            <TableHeader className="bg-orange-400 sticky top-0 z-10 dark:bg-gray-800">
                  <TableRow className="hover:bg-orange-400 border-none dark:bg-blue-900/60
                dark:border-white/10
                dark:backdrop-blur-xl">
                 <TableHead className="px-6 py-3 text-white bg-orange-400 dark:bg-transparent dark:text-white uppercase text-[10px] tracking-wider">Sr No</TableHead>
                 <TableHead className="px-6 py-3 text-white bg-orange-400 dark:bg-transparent dark:text-white uppercase text-[10px] tracking-wider">Name</TableHead>
                 <TableHead className="px-6 py-3 text-white bg-orange-400 dark:bg-transparent dark:text-white uppercase text-[10px] tracking-wider">Phone</TableHead>
                 <TableHead className="px-6 py-3 text-white bg-orange-400 dark:bg-transparent dark:text-white uppercase text-[10px] tracking-wider">Email</TableHead>
                <TableHead className="px-6 py-3 text-white bg-orange-400 dark:bg-transparent dark:text-white uppercase text-[10px] tracking-wider">Role</TableHead>
                 <TableHead className="px-6 py-3 text-white bg-orange-400 dark:bg-transparent dark:text-white uppercase text-[10px] tracking-wider">Talukas</TableHead>
                 <TableHead className="px-6 py-3 text-white bg-orange-400 dark:bg-transparent dark:text-white uppercase text-[10px] tracking-wider text-right w-25">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>

              {loading && (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-12 font-bold">
                    Loading...
                  </TableCell>
                </TableRow>
              )}

              {!loading && admins.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-12">
                    No admins found
                  </TableCell>
                </TableRow>
              )}

              {!loading && admins.map((a, index) => (
                <TableRow key={a._id}>
                  <TableCell className="font-bold pl-6">{index + 1}</TableCell>
                  <TableCell className="font-bold">{a.name}</TableCell>
                  <TableCell>{a.phone}</TableCell>
                  <TableCell className="break-words whitespace-normal max-w-[220px]">{a.email}</TableCell>
                  <TableCell className="font-semibold uppercase">{a.role}</TableCell>

                  <TableCell>
                    {a.assignedTaluka?.length
                      ? a.assignedTaluka.map(t => t.name.en).join(", ")
                      : "-"}
                  </TableCell>

                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button size="icon" variant="ghost" className="text-blue-500" onClick={() => openEditModal(a)}>
                        <Edit2 size={16} />
                      </Button>

                      <Button size="icon" variant="ghost" className="text-red-500" onClick={() => deleteAdmin(a._id)}>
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
            <button className="absolute top-6 right-6 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full" onClick={() => setShowModal(false)}>
              <X />
            </button>
            <h2 className="text-2xl font-black mb-1 text-gray-800 dark:text-gray-100">{editing ? "Update Admin" : "Create Admin"}</h2>
            <p className="text-gray-400 dark:text-gray-300 mb-6 text-sm uppercase tracking-widest">Admin Details</p>

            <div className="space-y-3 mt-4">
              <div>
                <label className="text-xs font-bold text-black-400 dark:text-gray-400 uppercase ml-1">Full Name</label>
                <input
                  placeholder="Full Name"
                  value={form.name}
                  onChange={(e) => setForm(s => ({ ...s, name: e.target.value }))}
                  className="w-full bg-gray-50 dark:bg-gray-700 border dark:border-gray-600 dark:text-gray-100 rounded-xl h-12 px-4"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-black-400 dark:text-gray-400 uppercase ml-1">Phone Number</label>
                <input
                  placeholder="Phone"
                  value={form.phone}
                  onChange={(e) => setForm(s => ({ ...s, phone: e.target.value }))}
                  className="w-full bg-gray-50 dark:bg-gray-700 border dark:border-gray-600 dark:text-gray-100 rounded-xl h-12 px-4"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-black-400 dark:text-gray-400 uppercase ml-1">Email</label>
                <input
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) => setForm(s => ({ ...s, email: e.target.value }))}
                  className="w-full bg-gray-50 dark:bg-gray-700 border dark:border-gray-600 dark:text-gray-100 rounded-xl h-12 px-4"
                />
              </div>

              {!editing && (
                <input
                  placeholder="Password"
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm(s => ({ ...s, password: e.target.value }))}
                  className="w-full bg-gray-50 dark:bg-gray-700 border dark:border-gray-600 dark:text-gray-100 rounded-xl h-12 px-4"
                />
              )}

              <div>
                <label className="text-xs font-bold text-black-400 dark:text-gray-400 uppercase ml-1">Role</label>
                <select
                  value={form.role}
                  onChange={(e) => setForm(s => ({ ...s, role: e.target.value }))}
                  className="w-full h-11 px-3 rounded-xl border"
                >
                  <option value="admin">Admin</option>
                  <option value="superadmin">Super Admin</option>
                </select>
              </div>

              <div>
  <label className="text-xs font-bold text-black-400 dark:text-gray-400 uppercase ml-1">
    Assign Taluka
  </label>

  <select
  value={form.assignedTaluka[0] ?? ""}
  onChange={(e) =>
    setForm(s => ({
      ...s,
      assignedTaluka: [e.target.value]   // <-- keep as array
    }))
  }
  className="w-full px-3 py-2 rounded-xl border"
>
  <option value="">Select Taluka</option>

  {talukas.map(t => (
    <option key={t._id} value={t._id}>
      {t.name.en}
    </option>
  ))}
</select>

</div>


              <Button
                onClick={createOrUpdate}
                variant="defaultOrange"
                className="w-full bg-orange-600 hover:bg-orange-700 text-white rounded-xl py-6 text-lg font-bold mt-4   dark:bg-blue-900/60 dark:text-white 
"
              >
                {editing ? "Save Changes" : "Add Admin"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
