import React, { useEffect, useState } from "react";
import axios from "axios";

interface Complainer {
  _id: string;
  complainerId: string;
  name: string;
  phone?: string;
  taluka: string;
  village: string;
  addedBy?: {
    name: string;
    phone: string;
  };
}

export default function ComplaintsList() {
  const [complainers, setComplainers] = useState<Complainer[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch complainers (PUBLIC API)
  const fetchComplainers = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        "http://localhost:4000/api/complainers"
      );
      setComplainers(res.data);
    } catch (error) {
      console.error(error);
      alert("Failed to load complainers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplainers();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Complaints List</h1>

      {loading && <p>Loading...</p>}

      {!loading && complainers.length === 0 && (
        <p>No complaints found.</p>
      )}

      {!loading && complainers.length > 0 && (
        <table className="w-full border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">ID</th>
              <th className="border p-2">Name</th>
              <th className="border p-2">Phone</th>
              <th className="border p-2">Taluka</th>
              <th className="border p-2">Village</th>
              <th className="border p-2">Added By</th>
            </tr>
          </thead>
          <tbody>
            {complainers.map((c) => (
              <tr key={c._id}>
                <td className="border p-2">{c.complainerId}</td>
                <td className="border p-2">{c.name}</td>
                <td className="border p-2">{c.phone || "-"}</td>
                <td className="border p-2">{c.taluka}</td>
                <td className="border p-2">{c.village}</td>
                <td className="border p-2">
                  {c.addedBy?.name || "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
