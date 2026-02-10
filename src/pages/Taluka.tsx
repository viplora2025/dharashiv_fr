
"use client";

import React, { useEffect, useRef, useState } from "react";
import API from "@/lib/api";
import { Button } from "@/components/ui/button";
import { X, ArrowLeft, Plus, Trash2, Edit2, Search, Eye } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { transliterateToMarathi } from "@/utils/marathiTransliteration";

interface Taluka {
  talukaId: string;
  name: { en: string; mr: string };
  createdAt?: string;
}

interface Village {
  villageId: string;
  talukaId: string;
  name: { en: string; mr: string };
}

export default function TalukaPage() {
  const [view, setView] = useState<"taluka" | "village">("taluka");
  const [talukas, setTalukas] = useState<Taluka[]>([]);
  const [villages, setVillages] = useState<Village[]>([]);
  const [selectedTaluka, setSelectedTaluka] = useState<Taluka | null>(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeSearchTerm, setActiveSearchTerm] = useState("");

  // Taluka Modal
  const [showTalukaModal, setShowTalukaModal] = useState(false);
  const [editingTaluka, setEditingTaluka] = useState<Taluka | null>(null);
  const [talukaForm, setTalukaForm] = useState({ nameEn: "", nameMr: "" });

  // Village Modal
  const [showVillageModal, setShowVillageModal] = useState(false);
  const [editingVillage, setEditingVillage] = useState<Village | null>(null);
  const [villageForm, setVillageForm] = useState({ nameEn: "", nameMr: "" });


  // Marathi input
  const [showPopup, setShowPopup] = useState(false);

  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [cursorPos, setCursorPos] = useState(0);
  const mrInputRef = useRef<HTMLInputElement>(null);

  // Helper for inserting chars
  function insertAt(str: string, ch: string, pos: number) {
    return str.slice(0, pos) + ch + str.slice(pos);
  }

  function applyMatraAt(str: string, matra: string, pos: number) {
    return pos === 0 ? matra + str : str.slice(0, pos) + matra + str.slice(pos);
  }

  const combinedMap: Record<string, string[]> = {
    "क्‍ष": ["क्ष"],
    "ज्‍ञ": ["ज्ञ"],
    "त्‍र": ["त्र"],
    "श्र": ["श्र"],
  };

  function Key({ ch, isMatra = false }: { ch: string; isMatra?: boolean }) {
    return (
      <button
        className="px-2 py-1 text-sm rounded-lg border hover:bg-orange-100 dark:hover:bg-orange-500/20 transition-colors"
        onMouseDown={(e) => {
          e.preventDefault();
          const curr = showTalukaModal ? talukaForm.nameMr : villageForm.nameMr;
          const updated = isMatra
            ? applyMatraAt(curr, ch, cursorPos)
            : insertAt(curr, ch, cursorPos);

          if (showTalukaModal)
            setTalukaForm((p) => ({ ...p, nameMr: updated }));
          else setVillageForm((p) => ({ ...p, nameMr: updated }));

          const newPos = cursorPos + ch.length;
          setCursorPos(newPos);
          setSuggestions(combinedMap[updated.slice(newPos - 2, newPos)] || []);

          setTimeout(() => {
            const el = mrInputRef.current;
            if (!el) return;
            el.selectionStart = el.selectionEnd = newPos;
            el.focus();
          }, 0);
        }}
      >
        {ch}
      </button>
    );
  }

  // ---------------- API CALLS ----------------
  const fetchTalukas = async () => {
    setLoading(true);
    try {
      const res = await API.get("/talukas/get-all");
      const sorted = (res.data?.data || []).sort((a: Taluka, b: Taluka) =>
        a.name.en.localeCompare(b.name.en, "en", { sensitivity: "base" })
      );
      setTalukas(sorted);
    } catch (err: any) {
      console.error("Fetch Talukas Error:", err.message);
      alert("Error fetching Talukas");
    } finally {
      setLoading(false);
    }
  };

  const fetchVillagesByTaluka = async (talukaId: string) => {
    setLoading(true);
    try {
      const res = await API.get(`/villages/by-taluka/${talukaId}`);
      const sorted = (res.data?.data || []).sort((a: Village, b: Village) =>
        a.name.en.localeCompare(b.name.en, "en", { sensitivity: "base" })
      );
      setVillages(sorted);
    } catch (err: any) {
      console.error("Fetch Villages Error:", err.message);
      alert("Error fetching Villages");
    } finally {
      setLoading(false);
    }
  };

  const submitTaluka = async () => {
    if (!talukaForm.nameEn || !talukaForm.nameMr) return;

    try {
      if (editingTaluka) {
        await API.put(`/talukas/update/${editingTaluka.talukaId}`, {
          name: { en: talukaForm.nameEn, mr: talukaForm.nameMr },
        });
      } else {
        await API.post("/talukas/create", {
          name: { en: talukaForm.nameEn, mr: talukaForm.nameMr },
        });
      }
      setShowTalukaModal(false);
      fetchTalukas();
    } catch (err: any) {
      console.error("Submit Taluka Error:", err.message);
      alert("Error saving Taluka");
    }
  };

  const submitVillage = async () => {
    if (!selectedTaluka) return;

    try {
      if (editingVillage) {
        await API.put(`/villages/update/${editingVillage.villageId}`, {
          name: { en: villageForm.nameEn, mr: villageForm.nameMr },
        });
      } else {
        await API.post("/villages/create", {
          talukaId: selectedTaluka.talukaId,
          name: { en: villageForm.nameEn, mr: villageForm.nameMr },
        });
      }
      setShowVillageModal(false);
      fetchVillagesByTaluka(selectedTaluka.talukaId);
    } catch (err: any) {
      console.error("Submit Village Error:", err.message);
      alert("Error saving Village");
    }
  };

  const deleteItem = async (id: string) => {
    if (!confirm("Are you sure?")) return;

    try {
      const url =
        view === "taluka" ? `/talukas/delete/${id}` : `/villages/delete/${id}`;
      await API.delete(url);

      view === "taluka"
        ? fetchTalukas()
        : fetchVillagesByTaluka(selectedTaluka!.talukaId);
    } catch (err: any) {
      console.error("Delete Error:", err.message);
      alert("Error deleting item");
    }
  };

  useEffect(() => {
    fetchTalukas();
  }, []);

  const filteredTalukas = talukas.filter(
    (t) =>
      t.name.en.toLowerCase().includes(activeSearchTerm.trim().toLowerCase()) ||
      t.name.mr.includes(activeSearchTerm.trim())
  );

  const filteredVillages = villages.filter(
    (v) =>
      v.name.en.toLowerCase().includes(activeSearchTerm.trim().toLowerCase()) ||
      v.name.mr.includes(activeSearchTerm.trim())
  );

  // ---------------- MODAL HANDLERS ----------------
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

  return (
    <div className="p-6 flex flex-col gap-6 animate-in fade-in duration-500 ">

      {/* HEADER */}
      <div className="flex justify-between items-center p-6 rounded-3xl
  bg-white border border-orange-50 shadow-sm border-gray-100 dark:border-gray-100/10

  /* DARK GLASS */
  dark:bg-slate-900/70
  dark:backdrop-blur-xl
  dark:shadow-[0_0_35px_rgba(0,0,0,.6)]
">
        <div className="flex items-center gap-3">
          {view === "village" && (
            <Button
              variant="ghost"
              className="text-orange-600 hover:bg-orange-50 dark:text-gray-300 dark:hover:bg-gray-700 rounded-full font-bold"
              onClick={() => {
                setView("taluka");
                setSelectedTaluka(null);
                setSelectedTaluka(null);
                setSearchTerm("");
                setActiveSearchTerm("");
              }}
            >
              <ArrowLeft className="mr-2" size={18} /> Back
            </Button>
          )}
          <div>
            <h1 className="text-2xl font-black tracking-tight">
              {view === "taluka" ? "Taluka Management" : "Village Management"}
            </h1>
            <p className="text-sm font-medium text-gray-400 dark:text-gray-300">
              {view === "taluka"
                ? "Organize regions and administrative zones"
                : `Managing villages in ${selectedTaluka?.name.en}`}
            </p>
          </div>
        </div>

        {/* SEARCH + ADD */}
        <div className="flex gap-2 items-center">
          <div className="relative w-64">
            <input
              type="text"
              placeholder={`Search ${view === "taluka" ? "Taluka" : "Village"}...`}
              className="h-12 w-full pl-10 pr-4 text-black rounded-2xl 
  border border-gray-300 
  bg-white

  focus:border-orange-500 focus:outline-none

  /* DARK GLASS */
dark:bg-blue-900/60 dark:text-white 
"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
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


          {/* search button */}

          <Button
            variant="defaultOrange"
            className="rounded-[18px] px-6 h-12 flex gap-2 font-bold bg-orange-400 hover:bg-orange-400 text-white active:scale-95 dark:bg-blue-900/60 dark:hover:bg-blue-900/50 dark:text-white"
            onClick={() => setActiveSearchTerm(searchTerm)}
          >
            <span className="font-bold ">
              Search
            </span>
          </Button>

          <Button
            variant="defaultOrange"
            className="rounded-[18px] px-6 h-12 flex gap-2 font-bold bg-orange-400 hover:bg-orange-400 text-white active:scale-95 dark:bg-blue-900/60 dark:hover:bg-blue-900/50 dark:text-white"
            onClick={() => (view === "taluka" ? openTalukaModal() : openVillageModal())}
          >
            <Plus size={20} />{" "}
            <span className="font-bold ">
              Add {view === "taluka" ? "Taluka" : "Village"}
            </span>
          </Button>
        </div>
      </div>

      {/* TABLE */}
      {/* <div className="border rounded-lg max-h-[60vh] overflow-auto bg-white dark:bg-gray-800 border-orange-50 dark:border-gray-700">
        <Table>
          
          <TableHeader className="bg-orange-600 sticky top-0 z-10">
            <TableRow className="hover:bg-orange-600 border-none">
              <TableHead className="px-6 py-3 text-white bg-orange-500 uppercase text-[10px] tracking-wider">
                English Name
              </TableHead>
              <TableHead className="px-6 py-3 text-white bg-orange-500 uppercase text-[10px] tracking-wider">
                Marathi Name
              </TableHead>
              {view === "taluka" && (
                <TableHead className="px-6 py-3 text-white bg-orange-500 uppercase text-[10px] tracking-wider">
                  Created Date
                </TableHead>
              )}
              <TableHead className="px-6 py-3 text-white bg-orange-500 uppercase text-[10px] tracking-wider">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {loading ? (
              <TableRow>
                
                <TableCell colSpan={5} className="text-center py-20 text-orange-500 font-bold animate-pulse">
                  Loading data...
                </TableCell>
              </TableRow>
            ) : (view === "taluka" ? filteredTalukas : filteredVillages).map((item) => (
              <TableRow key={view === "taluka" ? item.talukaId : item.villageId} className="hover:bg-orange-50/40 dark:hover:bg-gray-700 border-orange-50 dark:border-gray-700 transition-colors group">
                <TableCell className="font-bold text-gray-700 dark:text-gray-200 py-4 pl-8">{item.name.en}</TableCell>
                <TableCell className="font-medium text-gray-500 dark:text-gray-400">{item.name.mr}</TableCell>
                {view === "taluka" && (
                  <TableCell className="text-gray-400 text-xs font-medium dark:text-gray-500">
                    {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : "-"}
                  </TableCell>
                )}
                <TableCell className="text-right pr-8">
                  <div className="flex justify-end gap-2 items-center">
                    {view === "taluka" && (
                      <Button
                        variant="ghost"
                        className="w-full bg-orange-50 text-orange-600 hover:bg-orange-600 hover:text-white rounded-xl border border-orange-100 dark:bg-gray-700 dark:text-orange-400 dark:hover:bg-gray-600"
                        onClick={() => {
                          setSelectedTaluka(item as Taluka);
                          fetchVillagesByTaluka((item as Taluka).talukaId);
                          setView("village");
                          setSearchTerm("");
                        }}
                      >
                        View Villages
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-9 w-9 text-blue-500 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-gray-700 rounded-full"
                      onClick={() =>
                        view === "taluka" ? openTalukaModal(item as Taluka) : openVillageModal(item as Village)
                      }
                    >
                      <Edit2 size={16} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-9 w-9 text-red-500 hover:bg-red-50 dark:text-red-400 dark:hover:bg-gray-700 rounded-full"
                      onClick={() => deleteItem(view === "taluka" ? (item as Taluka).talukaId : (item as Village).villageId)}
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div> */}
      {/* TABLE */}
      <div className="border rounded-2xl overflow-hidden overflow-x-auto bg-white dark:bg-slate-900/60 shadow-xl border-gray-100 dark:border-white/5 max-w-7xl mx-auto">
        <Table>
          <TableHeader className="bg-orange-500 sticky top-0 z-10 dark:bg-gray-800">
            <TableRow className="border-none border-gray-100 dark:border-white/5">
              <TableHead className="bg-orange-500 w-28 text-white dark:bg-slate-800 px-6 text-center border-r border-white/20 last:border-r-0">Sr No</TableHead>
              <TableHead className="bg-orange-500 w-48 text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0 text-center">English Name</TableHead>
              <TableHead className="bg-orange-500 w-48 text-white dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0 text-center">Marathi Name</TableHead>



              {view === "taluka" && (
                <TableHead className="bg-orange-500 text-white text-center w-52 dark:bg-slate-800 px-6 border-r border-white/20 last:border-r-0">
                  View
                </TableHead>
              )}

              <TableHead className={`bg-orange-500 ${view === "taluka" ? "w-[150px]" : "w-[100px]"} text-white dark:bg-slate-800 px-4 text-center border-r border-white/20 last:border-r-0`}>
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody >
            {loading ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="text-center py-20 text-orange-500 font-bold animate-pulse dark:text-white border-gray-100 dark:border-white/5"
                >
                  Loading data...
                </TableCell>
              </TableRow>
            ) : (
              (view === "taluka" ? filteredTalukas : filteredVillages).map(
                (item, index) => (
                  <TableRow
                    key={view === "taluka" ? (item as Taluka).talukaId : (item as Village).villageId}
                    className="dark:border-white/5 hover:bg-orange-50/50 dark:hover:bg-white/5 transition-colors border-b border-gray-100 group"
                  >

                    {/* SR NO VALUE */}
                    <TableCell className="font-bold text-center text-gray-600 dark:text-gray-300 px-6 border-gray-100 dark:border-white/5">
                      {index + 1}
                    </TableCell>

                    <TableCell className="font-bold text-gray-700 dark:text-gray-200 py-4 px-6 border-gray-100 dark:border-white/5">
                      {item.name.en}
                    </TableCell>

                    <TableCell className="font-medium text-black dark:text-gray-100 px-6 border-gray-100 dark:border-white/5">
                      {item.name.mr}
                    </TableCell>

                    {view === "taluka" && (
                      <TableCell className="text-center px-6 whitespace-nowrap border-gray-100 dark:border-white/5">
                        <Button
                          variant="outline"
                          className="w-full bg-white text-orange-600 border-orange-600 hover:bg-orange-50 hover:text-orange-600 rounded-xl border border-orange-100 dark:bg-blue-700/60 dark:text-white dark:border-white/20 dark:hover:bg-blue-600"
                          onClick={() => {
                            setSelectedTaluka(item as Taluka);
                            fetchVillagesByTaluka((item as Taluka).talukaId);
                            setView("village");
                            setSearchTerm("");
                          }}
                        >
                          <Eye size={14} className='mr-2' />
                          View Villages
                        </Button>
                      </TableCell>
                    )}

                    <TableCell className="text-center px-6 whitespace-nowrap border-gray-100 dark:border-white/5">
                      <div className="flex justify-center gap-2 items-center">

                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-9 text-blue-400 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-500/10 rounded-full transition-colors"
                          onClick={() =>
                            view === "taluka"
                              ? openTalukaModal(item as Taluka)
                              : openVillageModal(item as Village)
                          }
                        >
                          <Edit2 size={16} />
                        </Button>

                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-9 text-red-500 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10 rounded-full transition-colors"
                          onClick={() =>
                            deleteItem(
                              view === "taluka"
                                ? (item as Taluka).talukaId
                                : (item as Village).villageId
                            )
                          }
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )
              )
            )}
          </TableBody>
        </Table>
      </div>

      {/* MODALS */}
      {/* MODALS */}
      {(showTalukaModal || showVillageModal) && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white dark:bg-gray-800 w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden relative border-[10px] border-white dark:border-gray-700 animate-in zoom-in-95 duration-200">

            <button
              className="absolute top-6 right-6 p-2 bg-slate-100 dark:bg-gray-700 rounded-full text-slate-500 dark:text-gray-300 hover:text-red-500 z-10"
              onClick={() => {
                setShowTalukaModal(false);
                setShowVillageModal(false);
              }}
            >
              <X size={18} />
            </button>

            <div className="p-8 pb-0">
              <h2 className="text-2xl font-black italic uppercase tracking-tighter text-black dark:text-white">
                {editingTaluka || editingVillage ? "Update" : "Create"}
              </h2>
              <p className="text-[10px] font-bold tracking-widest mt-1 uppercase text-slate-400 dark:text-gray-500">
                {showTalukaModal
                  ? "Taluka Details"
                  : `New Village for ${selectedTaluka?.name.en}`}
              </p>
            </div>

            {/* English Input */}
            <div className="p-8 space-y-5">
              <div className="space-y-1">
                <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">
                  English Name
                </label>
                <input
                  className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none text-sm font-bold"
                  placeholder="Type in English..."
                  value={showTalukaModal ? talukaForm.nameEn : villageForm.nameEn}
                  onChange={async (e) => {
                    const val = e.target.value;
                    if (showTalukaModal) setTalukaForm((p) => ({ ...p, nameEn: val }));
                    else setVillageForm((p) => ({ ...p, nameEn: val }));

                    if (val.trim()) {
                      const mr = await transliterateToMarathi(val);
                      if (showTalukaModal) setTalukaForm((p) => ({ ...p, nameMr: mr }));
                      else setVillageForm((p) => ({ ...p, nameMr: mr }));
                    }
                  }}
                />
              </div>

              {/* Marathi Input + Popup */}
              <div className="space-y-1 relative">
                <label className="text-[10px] text-black font-semibold uppercase dark:text-white ml-1">
                  Marathi Name
                </label>
                <input
                  ref={mrInputRef}
                  className="w-full text-black bg-slate-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 border-2 border-slate-100 rounded-xl p-3 focus:border-orange-500 outline-none text-sm font-bold"
                  placeholder="मराठी नाव लिहा…"
                  value={showTalukaModal ? talukaForm.nameMr : villageForm.nameMr}
                  onFocus={() => setShowPopup(true)}
                  onBlur={() => setTimeout(() => setShowPopup(false), 150)}
                  onClick={(e) =>
                    setCursorPos((e.target as HTMLInputElement).selectionStart || 0)
                  }
                  onKeyUp={(e) =>
                    setCursorPos((e.target as HTMLInputElement).selectionStart || 0)
                  }
                  onChange={(e) => {
                    const v = e.target.value;
                    if (showTalukaModal) setTalukaForm((p) => ({ ...p, nameMr: v }));
                    else setVillageForm((p) => ({ ...p, nameMr: v }));
                    setSuggestions([]);
                  }}
                />

                {suggestions.length > 0 && (
                  <div className="flex gap-1 mt-2">
                    {suggestions.map((s) => (
                      <Key key={s} ch={s} />
                    ))}
                  </div>
                )}

                {showPopup && (
                  <div className="grid grid-cols-8 gap-1 mt-2 p-3 border dark:border-white/10 rounded-2xl bg-white dark:bg-slate-800 shadow-xl z-10 absolute left-0 right-0">
                    {/* vowels */}
                    {["अ", "आ", "इ", "ई", "उ", "ऊ", "ए", "ऐ", "ओ", "औ", "अं", "अः"].map(v => <Key key={v} ch={v} />)}
                    {/* consonants */}
                    {["क", "ख", "ग", "घ", "च", "छ", "ज", "झ", "ट", "ठ", "ड", "ढ", "ण", "त", "थ", "द", "ध", "न", "प", "फ", "ब", "भ", "म", "य", "र", "ल", "व", "श", "ष", "स", "ह"].map(c => <Key key={c} ch={c} />)}
                    {/* matras */}
                    {["ा", "ि", "ी", "ु", "ू", "े", "ै", "ो", "ौ", "ृ"].map(m => <Key key={m} ch={m} isMatra />)}
                    <Key ch="्" />
                  </div>
                )}
              </div>

              <Button
                className="w-full py-6 bg-orange-500 hover:bg-orange-600 dark:bg-blue-900/60 dark:hover:bg-blue-900/50 text-white font-black rounded-xl transition-transform active:scale-95 text-sm"
                onClick={showTalukaModal ? submitTaluka : submitVillage}
              >
                SAVE CHANGES
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}



