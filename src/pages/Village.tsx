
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
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg w-full max-w-md mx-4 relative">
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
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg w-full max-w-md mx-4 relative">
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
