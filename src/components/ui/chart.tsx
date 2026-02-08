"use client";

import React from "react";
import {
  LineChart, Line,
  BarChart, Bar,
  PieChart, Pie, Cell,
  AreaChart, Area,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  RadialBarChart, RadialBar,
  ComposedChart,
  CartesianGrid, XAxis, YAxis, Tooltip, Legend,
  ResponsiveContainer, ScatterChart, Scatter, FunnelChart, Funnel, LabelList
} from "recharts";

const data = [
  { name: "Jan", value: 60, value2: 40, value3: 90 },
  { name: "Feb", value: 80, value2: 55, value3: 110 },
  { name: "Mar", value: 50, value2: 70, value3: 130 },
  { name: "Apr", value: 90, value2: 65, value3: 150 }
];

const pieData = [
  { name: "A", value: 40 }, { name: "B", value: 30 },
  { name: "C", value: 20 }, { name: "D", value: 10 }
];

const radarData = [
  { subject: "Math", A: 120, B: 90 },
  { subject: "Science", A: 98, B: 130 },
  { subject: "English", A: 86, B: 95 },
  { subject: "History", A: 99, B: 80 },
  { subject: "Comp", A: 85, B: 110 }
];

const colors = ["#3b82f6", "#22c55e", "#ef4444", "#a855f7"];

// ======================= 📊 LINE CHART =======================
export const LineGraph = () => (
  <ResponsiveContainer width="100%" height={300}>
    <LineChart data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name"/><YAxis/><Tooltip/><Legend/>
      <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2}/>
    </LineChart>
  </ResponsiveContainer>
);

// ======================= 📊 MULTI LINE =======================
export const MultiLineGraph = () => (
  <ResponsiveContainer width="100%" height={300}>
    <LineChart data={data}>
      <CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name"/><YAxis/><Tooltip/><Legend/>
      <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2}/>
      <Line type="monotone" dataKey="value2" stroke="#ef4444" strokeWidth={2}/>
    </LineChart>
  </ResponsiveContainer>
);

// ======================= 📊 BAR CHART =======================
export const BarGraph = () => (
  <ResponsiveContainer width="100%" height={300}>
    <BarChart data={data}>
      <CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="name"/><YAxis/><Tooltip/><Legend/>
      <Bar dataKey="value" fill="#22c55e"/>
    </BarChart>
  </ResponsiveContainer>
);

// ======================= 📊 STACKED BAR =======================
export const StackedBarGraph = () => (
  <ResponsiveContainer width="100%" height={300}>
    <BarChart data={data}>
      <XAxis dataKey="name"/><YAxis/><Tooltip/><Legend/>
      <Bar dataKey="value" stackId="1" fill="#3b82f6"/>
      <Bar dataKey="value2" stackId="1" fill="#ef4444"/>
      <Bar dataKey="value3" stackId="1" fill="#22c55e"/>
    </BarChart>
  </ResponsiveContainer>
);

// ======================= 🥧 PIE / DONUT =======================
export const PieGraph = () => (
  <ResponsiveContainer width="100%" height={300}>
    <PieChart>
      <Pie data={pieData} dataKey="value" outerRadius={120} label>
        {pieData.map((_, i) => <Cell key={i} fill={colors[i]} />)}
      </Pie>
    </PieChart>
  </ResponsiveContainer>
);

export const DonutChart = () => (
  <ResponsiveContainer width="100%" height={300}>
    <PieChart>
      <Pie data={pieData} dataKey="value" innerRadius={60} outerRadius={120}>
        {pieData.map((_, i) => <Cell key={i} fill={colors[i]} />)}
      </Pie>
    </PieChart>
  </ResponsiveContainer>
);

// ======================= 🟦 AREA =======================
export const AreaGraph = () => (
  <ResponsiveContainer width="100%" height={300}>
    <AreaChart data={data}>
      <defs>
        <linearGradient id="color" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.8}/>
          <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.1}/>
        </linearGradient>
      </defs>
      <XAxis dataKey="name"/><YAxis/><Tooltip/>
      <Area type="monotone" dataKey="value" stroke="#3b82f6" fill="url(#color)"/>
    </AreaChart>
  </ResponsiveContainer>
);

// ======================= 🌀 RADAR =======================
export const RadarGraph = () => (
  <ResponsiveContainer width="100%" height={350}>
    <RadarChart data={radarData}>
      <PolarGrid /><PolarAngleAxis dataKey="subject"/><PolarRadiusAxis/>
      <Radar dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6}/>
      <Radar dataKey="B" stroke="#ef4444" fill="#ef4444" fillOpacity={0.6}/>
    </RadarChart>
  </ResponsiveContainer>
);

// ======================= 🎯 RADIAL PROGRESS =======================
export const RadialProgress = () => (
  <ResponsiveContainer width="100%" height={300}>
    <RadialBarChart innerRadius="60%" outerRadius="100%" data={[{ value:75, fill:"#22c55e" }]}>
      <RadialBar dataKey="value" cornerRadius={10}/>
    </RadialBarChart>
  </ResponsiveContainer>
);

// ======================= 🔥 MIXED & COMPOSED =======================
export const MixedChart = () => (
  <ResponsiveContainer width="100%" height={300}>
    <ComposedChart data={data}>
      <CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="name"/><YAxis/><Tooltip/><Legend/>
      <Area dataKey="value" fill="#3b82f6"/>
      <Bar dataKey="value2" fill="#ef4444"/>
      <Line dataKey="value3" stroke="#22c55e" strokeWidth={2}/>
    </ComposedChart>
  </ResponsiveContainer>
);

// ======================= ⚪ SCATTER =======================
export const ScatterPlot = () => (
  <ResponsiveContainer width="100%" height={300}>
    <ScatterChart>
      <CartesianGrid/><XAxis dataKey="value"/><YAxis dataKey="value2"/><Tooltip/>
      <Scatter data={data} fill="#a855f7"/>
    </ScatterChart>
  </ResponsiveContainer>
);

// ======================= 🔻 FUNNEL =======================
export const FunnelChartGraph = () => (
  <ResponsiveContainer width="100%" height={350}>
    <FunnelChart>
      <Funnel data={pieData} dataKey="value">
        <LabelList dataKey="name" position="right" />
      </Funnel>
    </FunnelChart>
  </ResponsiveContainer>
);
