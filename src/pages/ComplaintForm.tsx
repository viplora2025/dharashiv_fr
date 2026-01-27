"use client";

import React, { useEffect, useState } from "react";
import API from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Edit2, Search, X } from "lucide-react";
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
  name: string;
  phone: string;
  taluka: string;
  village: string;
  createdAt?: string;
}

/* ================= COMPONENT ================= */

export default function ComplainerPage() {
  const [complainers, setComplainers] = useState<Complainer[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  // modal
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
    setLoading(true);
    try {
      const res = await API.get("/complainers");
      const list = res.data?.complainers || [];
      setComplainers(Array.isArray(list) ? list : []);
    } catch (err) {
      console.error("Fetch Complainer Error", err);
      setComplainers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplainers();
  }, []);

  /* ================= FILTER ================= */

  const filtered = complainers.filter((c) =>
    [c.name, c.phone, c.village, c.taluka]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  /* ================= SUBMIT ================= */

  const submitForm = async () => {
    if (!form.name || !form.phone) return alert("Name & Phone required");

    try {
      if (editing) {
        await API.put(`/complainers/${editing._id}`, form);
      } else {
        await API.post("/complainers", form);
      }
      setShowModal(false);
      setEditing(null);
      setForm({ name: "", phone: "", taluka: "", village: "" });
      fetchComplainers();
    } catch (err) {
      console.error("Save Error", err);
      alert("Error saving complainer");
    }
  };

  /* ================= DELETE ================= */

  const deleteComplainer = async (id: string) => {
    if (!confirm("Delete this complainer?")) return;
    try {
      await API.delete(`/complainers/${id}`);
      setComplainers((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      console.error("Delete Error", err);
      alert("Delete failed");
    }
  };

  /* ================= UI ================= */

  return (
    <div className="p-6 flex flex-col gap-6">

      {/* HEADER */}
      <div className="flex justify-between items-center bg-white dark:bg-slate-900/70 p-6 rounded-3xl shadow">
        <div>
          <h1 className="text-2xl font-black">Complainer Management</h1>
          <p className="text-sm text-gray-400">Manage registered complainers</p>
        </div>

        <div className="flex gap-3">
          <div className="relative w-64">
            <Search className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              className="h-12 w-full pl-10 pr-4 rounded-2xl border"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <Button
            variant="defaultOrange"
            className="h-12 px-6 rounded-2xl font-bold"
            onClick={() => setShowModal(true)}
          >
            <Plus size={18} /> Add
          </Button>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white dark:bg-slate-900/60 rounded-xl border overflow-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Sr</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Village</TableHead>
              <TableHead>Taluka</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-16">
                  Loading...
                </TableCell>
              </TableRow>
            ) : filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-16">
                  No data found
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((c, i) => (
                <TableRow key={c._id}>
                  <TableCell>{i + 1}</TableCell>
                  <TableCell className="font-semibold">{c.name}</TableCell>
                  <TableCell>{c.phone}</TableCell>
                  <TableCell>{c.village}</TableCell>
                  <TableCell>{c.taluka}</TableCell>
                  <TableCell className="text-right flex gap-2 justify-end">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => {
                        setEditing(c);
                        setForm(c);
                        setShowModal(true);
                      }}
                    >
                      <Edit2 size={16} />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => deleteComplainer(c._id)}
                    >
                      <Trash2 size={16} className="text-red-500" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-xl w-full max-w-md relative">
            <button
              className="absolute top-4 right-4"
              onClick={() => {
                setShowModal(false);
                setEditing(null);
              }}
            >
              <X />
            </button>

            <h2 className="text-xl font-black mb-6">
              {editing ? "Edit Complainer" : "Add Complainer"}
            </h2>

            {["name", "phone", "village", "taluka"].map((f) => (
              <input
                key={f}
                placeholder={f.toUpperCase()}
                className="w-full mb-3 h-12 px-4 rounded-lg border"
                value={(form as any)[f]}
                onChange={(e) =>
                  setForm((p) => ({ ...p, [f]: e.target.value }))
                }
              />
            ))}

            <Button
              className="w-full mt-4 h-12 rounded-xl font-bold"
              onClick={submitForm}
            >
              Save
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
