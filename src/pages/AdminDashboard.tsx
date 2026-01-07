

"use client";

import React, { useEffect, useState } from "react";
import api from "@/lib/api";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

import { MapContainer, TileLayer, GeoJSON } from "react-leaflet";
import type { LatLngExpression } from "leaflet"; // ✅ Correct

interface Taluka {
  _id: string;
  talukaId?: string;
  name: { en: string; mr?: string };
}

interface Complainer {
  _id: string;
  name: string;
  taluka: string; // name or talukaId
  status?: "open" | "in-progress" | "resolved";
}

const ComplaintsLineChartWithMap: React.FC = () => {
  const [talukas, setTalukas] = useState<Taluka[]>([]);
  const [complainers, setComplainers] = useState<Complainer[]>([]);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(false);
  const [geoJsonData, setGeoJsonData] = useState<any>(null);

  const osmanabadCenter: LatLngExpression = [18.2, 76.0]; // lat,lng of Osmanabad

  /* =========================
        FETCH TALUKAS
  ========================== */
  const fetchTalukas = async () => {
    try {
      const res = await api.get("/talukas/get-all");
      setTalukas(Array.isArray(res.data?.data) ? res.data.data : []);
    } catch (err: any) {
      console.error("Taluka Fetch Error", err);
      if (err?.response?.status === 401) setAuthError(true);
      setTalukas([]);
    }
  };

  /* =========================
        FETCH COMPLAINERS
  ========================== */
  const fetchComplainers = async () => {
    try {
      const res = await api.get("/complainers/");
      setComplainers(Array.isArray(res.data) ? res.data : []);
    } catch (err: any) {
      console.error("Complainer Fetch Error", err);
      if (err?.response?.status === 401) setAuthError(true);
      setComplainers([]);
    }
  };

  /* =========================
        FETCH GEOJSON
        (Save osmanabad.geojson in public folder)
  ========================== */
  const fetchGeoJson = async () => {
    try {
      const res = await fetch("/osmanabad.geojson");
      const data = await res.json();
      setGeoJsonData(data);
    } catch (err) {
      console.error("GeoJSON Fetch Error", err);
    }
  };

  /* =========================
        ON LOAD
  ========================== */
  useEffect(() => {
    (async () => {
      await Promise.all([fetchTalukas(), fetchComplainers()]);
      await fetchGeoJson();
      setLoading(false);
    })();
  }, []);

  /* =========================
        HANDLE LOADING / AUTH ERRORS
  ========================== */
  if (authError)
    return (
      <div className="p-6 text-center">
        <h2 className="text-xl font-semibold text-red-600">
          Session expired — please login again.
        </h2>
      </div>
    );

  if (loading)
    return (
      <div className="p-6 text-center">
        <h2 className="text-lg font-semibold">Loading dashboard...</h2>
      </div>
    );

  /* =========================
        PROCESS DATA FOR LINE CHART
  ========================== */
  const lineChartData = talukas.map((t) => {
    const talukaName = t.name.en.trim().toLowerCase();
    const talukaCode = t.talukaId?.trim().toLowerCase();

    const complaintsForTaluka = complainers.filter((c) => {
      const cTaluka = c.taluka?.toString().trim().toLowerCase();
      return cTaluka === talukaName || cTaluka === talukaCode;
    });

    return {
      name: t.name.en,
      complaints: complaintsForTaluka.length,
    };
  });

  return (
    <div className="p-6 min-h-screen space-y-6">
      <h2 className="text-2xl font-bold mb-3">Dharashiv</h2>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* =========================
              LEFT: LINE CHART
        ========================== */}
        <div className="flex-1 bg-white p-4 rounded-xl shadow">
          <h3 className="text-lg font-semibold mb-2">Complainers Per Taluka</h3>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={lineChartData}
                margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="complaints"
                  stroke="#7c3aed"
                  strokeWidth={3}
                  dot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* =========================
              RIGHT: INTERACTIVE MAP
        ========================== */}

        <div className="flex-1 h-[500px] rounded-xl overflow-hidden shadow">

          <MapContainer
  center={osmanabadCenter}
  zoom={10}
  scrollWheelZoom={true}
  style={{ height: "100%", width: "100%" }}
>
  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

  {geoJsonData && (
    <GeoJSON
      data={geoJsonData}
      style={() => ({
        color: "",   // border color
        weight: 2,           // border thickness
        fillOpacity: 0,      // fully transparent fill
      })}
      onEachFeature={(feature, layer) => {
        if (feature.properties?.name) {
          layer.bindPopup(`<strong>${feature.properties.name}</strong>`);
        }
      }}
    />
  )}
</MapContainer>

        </div>
      </div>
    </div>
  );
};

export default ComplaintsLineChartWithMap;
