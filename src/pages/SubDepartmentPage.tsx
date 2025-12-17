"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { useParams, useRouter } from "next/navigation";

interface SubDepartment {
  subDeptId: string;
  name: { en: string; mr: string };
  level: string;
}

export default function SubDepartmentPage() {
  const router = useRouter();
  const params = useParams();
  const deptId = params.deptId;

  const [subDepartments, setSubDepartments] = useState<SubDepartment[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingSubDept, setEditingSubDept] = useState<SubDepartment | null>(null);
  const [form, setForm] = useState({ nameEn: "", nameMr: "", level: "district" });

  const fetchSubDepartments = async () => {
    try {
      const res = await axios.get(`http://localhost:4000/api/subdepartments/all`);
      const filtered = res.data.data.filter(
        (sub: any) => sub.parentDept.deptId === deptId
      );
      setSubDepartments(filtered);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchSubDepartments();
  }, []);

  const createOrUpdateSubDepartment = async () => {
    if (!form.nameEn.trim() || !form.nameMr.trim()) return;
    try {
      if (editingSubDept) {
        await axios.put(
          `http://localhost:4000/api/subdepartments/update/${editingSubDept.subDeptId}`,
          {
            name: { en: form.nameEn, mr: form.nameMr },
            level: form.level,
          }
        );
      } else {
        await axios.post(`http://localhost:4000/api/subdepartments/create`, {
          parentDeptId: deptId,
          name: { en: form.nameEn, mr: form.nameMr },
          level: form.level,
        });
      }
      setShowModal(false);
      setEditingSubDept(null);
      setForm({ nameEn: "", nameMr: "", level: "district" });
      fetchSubDepartments();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteSubDepartment = async (subDeptId: string) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await axios.delete(`http://localhost:4000/api/subdepartments/delete/${subDeptId}`);
      fetchSubDepartments();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6 flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">SubDepartments of {deptId}</h1>
        <Button
          className="bg-orange-500 hover:bg-orange-600 text-white"
          onClick={() => setShowModal(true)}
        >
          Create SubDepartment
        </Button>
      </div>

      {/* ===== Modal ===== */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg w-96 relative">
            <button
              className="absolute top-2 right-2 text-gray-600"
              onClick={() => setShowModal(false)}
            >
              <X />
            </button>
            <h2 className="text-xl font-bold mb-4">
              {editingSubDept ? "Edit SubDepartment" : "Create SubDepartment"}
            </h2>
            <input
              type="text"
              placeholder="English Name"
              value={form.nameEn}
              onChange={(e) => setForm((s) => ({ ...s, nameEn: e.target.value }))}
              className="w-full border p-2 mb-2 rounded"
            />
            <input
              type="text"
              placeholder="Marathi Name"
              value={form.nameMr}
              onChange={(e) => setForm((s) => ({ ...s, nameMr: e.target.value }))}
              className="w-full border p-2 mb-2 rounded"
            />
            <select
              value={form.level}
              onChange={(e) => setForm((s) => ({ ...s, level: e.target.value }))}
              className="w-full border p-2 mb-4 rounded"
            >
              <option value="district">District</option>
              <option value="taluka">Taluka</option>
              <option value="cluster">Cluster</option>
              <option value="village">Village</option>
              <option value="town">Town</option>
            </select>
            <Button
              className="bg-orange-500 hover:bg-orange-600 text-white w-full"
              onClick={createOrUpdateSubDepartment}
            >
              {editingSubDept ? "Update" : "Create"}
            </Button>
          </div>
        </div>
      )}

      {/* ===== SubDepartments Cards ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 overflow-auto max-h-[600px]">
        {subDepartments.map((sub) => (
          <div key={sub.subDeptId} className="border rounded-lg p-4 shadow">
            <h2 className="text-xl font-bold">{sub.name.en}</h2>
            <p className="text-gray-600">{sub.name.mr}</p>
            <p className="text-gray-400 mt-1 font-mono">{sub.subDeptId}</p>
            <p className="text-gray-500 mt-1">{sub.level}</p>

            <div className="flex justify-end gap-2 mt-2">
              <Button
                className="bg-orange-500 hover:bg-orange-600 text-white"
                onClick={() => {
                  setEditingSubDept(sub);
                  setForm({
                    nameEn: sub.name.en,
                    nameMr: sub.name.mr,
                    level: sub.level,
                  });
                  setShowModal(true);
                }}
              >
                Edit
              </Button>
              <Button
                className="bg-orange-500 hover:bg-orange-600 text-white"
                onClick={() => deleteSubDepartment(sub.subDeptId)}
              >
                Delete
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
