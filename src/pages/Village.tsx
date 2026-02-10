
"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
const API_BASE = import.meta.env.VITE_API_URL;
import { X, ArrowLeft } from "lucide-react";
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
    const res = await axios.get(`${API_BASE}/talukas/get-all`);
    setTalukas(res.data.data || []);
    setLoading(false);
  };

  const fetchVillagesByTaluka = async (talukaId: string) => {
    setLoading(true);
    const res = await axios.get(
      `${API_BASE}/villages/by-taluka/${talukaId}`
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
        `${API_BASE}/talukas/update/${editingTaluka.talukaId}`,
        { name: { en: talukaForm.nameEn, mr: talukaForm.nameMr } }
      );
    } else {
      await axios.post(`${API_BASE}/talukas/create`, {
        name: { en: talukaForm.nameEn, mr: talukaForm.nameMr },
      });
    }

    setShowTalukaModal(false);
    fetchTalukas();
  };

  const deleteTaluka = async (talukaId: string) => {
    if (!confirm("Delete this taluka?")) return;
    await axios.delete(`${API_BASE}/talukas/delete/${talukaId}`);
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
        `${API_BASE}/villages/update/${editingVillage.villageId}`,
        { name: { en: villageForm.nameEn, mr: villageForm.nameMr } }
      );
    } else {
      await axios.post(`${API_BASE}/villages/create`, {
        talukaId: selectedTaluka.talukaId,
        name: { en: villageForm.nameEn, mr: villageForm.nameMr },
      });
    }

    setShowVillageModal(false);
    fetchVillagesByTaluka(selectedTaluka.talukaId);
  };

  const deleteVillage = async (villageId: string) => {
    if (!confirm("Delete this village?")) return;
    await axios.delete(`${API_BASE}/villages/delete/${villageId}`);
    fetchVillagesByTaluka(selectedTaluka!.talukaId);
  };

  /* ================= UI ================= */

  return (
    <div className="p-4 md:p-6 w-full flex flex-col gap-4 bg-transparent min-h-screen">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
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
                <TableHead className="text-black dark:text-white text-center">English Name</TableHead>
                <TableHead className="text-black dark:text-white text-center">Marathi Name</TableHead>
                <TableHead className="text-black dark:text-white text-center">Created</TableHead>
                <TableHead className="text-center text-black dark:text-white">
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
                  <TableHead className="text-black dark:text-white text-center">English Name</TableHead>
                  <TableHead className="text-black dark:text-white text-center">Marathi Name</TableHead>
                  <TableHead className="text-center text-black dark:text-white">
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
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white dark:bg-gray-800 w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden relative border-[10px] border-white dark:border-gray-700 animate-in zoom-in-95 duration-200">
            <button
              className="absolute top-6 right-6 p-2 bg-slate-100 dark:bg-gray-700 rounded-full text-slate-500 dark:text-gray-300 hover:text-red-500 z-10"
              onClick={() => setShowTalukaModal(false)}
            >
              <X size={18} />
            </button>

            <div className="p-8 pb-0">
              <h2 className="text-2xl font-black italic uppercase tracking-tighter text-black dark:text-white">
                {editingTaluka ? "Edit Taluka" : "Create Taluka"}
              </h2>
              <p className="text-[10px] font-bold tracking-widest mt-1 uppercase text-slate-400 dark:text-gray-500">
                {editingTaluka ? "Update taluka details" : "Add a new taluka"}
              </p>
            </div>

            <div className="p-8 space-y-5">
              <div className="space-y-1">
                <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">English Name</label>
                <input
                  className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none text-sm font-bold"
                  placeholder="e.g. Tuljapur"
                  value={talukaForm.nameEn}
                  onChange={(e) => setTalukaForm({ ...talukaForm, nameEn: e.target.value })}
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">Marathi Name</label>
                <input
                  className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none text-sm font-bold"
                  placeholder="e.g. तुळजापूर"
                  value={talukaForm.nameMr}
                  onChange={(e) => setTalukaForm({ ...talukaForm, nameMr: e.target.value })}
                />
              </div>

              <Button
                className="w-full py-6 bg-orange-500 hover:bg-orange-600 dark:bg-blue-900/60 dark:hover:bg-blue-900/50 text-white font-black rounded-xl transition-transform active:scale-95 text-sm"
                onClick={submitTaluka}
              >
                {editingTaluka ? "SAVE CHANGES" : "CREATE TALUKA"}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* VILLAGE MODAL */}
      {showVillageModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white dark:bg-gray-800 w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden relative border-[10px] border-white dark:border-gray-700 animate-in zoom-in-95 duration-200">
            <button
              className="absolute top-6 right-6 p-2 bg-slate-100 dark:bg-gray-700 rounded-full text-slate-500 dark:text-gray-300 hover:text-red-500 z-10"
              onClick={() => setShowVillageModal(false)}
            >
              <X size={18} />
            </button>

            <div className="p-8 pb-0">
              <h2 className="text-2xl font-black italic uppercase tracking-tighter text-black dark:text-white">
                {editingVillage ? "Edit Village" : "Create Village"}
              </h2>
              <p className="text-[10px] font-bold tracking-widest mt-1 uppercase text-slate-400 dark:text-gray-500">
                {editingVillage ? "Update village details" : "Add a new village"}
              </p>
            </div>

            <div className="p-8 space-y-5">
              <div className="space-y-1">
                <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">English Name</label>
                <input
                  className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none text-sm font-bold"
                  placeholder="e.g. Mangrul"
                  value={villageForm.nameEn}
                  onChange={(e) => setVillageForm({ ...villageForm, nameEn: e.target.value })}
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">Marathi Name</label>
                <input
                  className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none text-sm font-bold"
                  placeholder="e.g. मंगळूर"
                  value={villageForm.nameMr}
                  onChange={(e) => setVillageForm({ ...villageForm, nameMr: e.target.value })}
                />
              </div>

              <Button
                className="w-full py-6 bg-orange-500 hover:bg-orange-600 dark:bg-blue-900/60 dark:hover:bg-blue-900/50 text-white font-black rounded-xl transition-transform active:scale-95 text-sm"
                onClick={submitVillage}
              >
                {editingVillage ? "SAVE CHANGES" : "CREATE VILLAGE"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
