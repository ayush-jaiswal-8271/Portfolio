"use client";

import { useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
import { motion } from "framer-motion";

const techData = [
  { name: "Python", count: 3, percentage: 100, color: "#6366F1" },
  { name: "SQL", count: 2, percentage: 66, color: "#7DD3FC" },
  { name: "NumPy / CV", count: 2, percentage: 66, color: "#C084FC" },
  { name: "Streamlit", count: 1, percentage: 33, color: "#34D399" },
  { name: "Git", count: 3, percentage: 100, color: "#F59E0B" },
];

const capabilityData = [
  { subject: "Data Cleaning", A: 90, fullMark: 100 },
  { subject: "SQL Querying", A: 85, fullMark: 100 },
  { subject: "Python Scripts", A: 95, fullMark: 100 },
  { subject: "Data Viz", A: 80, fullMark: 100 },
  { subject: "Math & Analytics", A: 75, fullMark: 100 },
  { subject: "Reporting", A: 85, fullMark: 100 },
];

export const ProjectAnalytics = () => {
  const [activeTab, setActiveTab] = useState<"tech" | "radar">("tech");

  return (
    <div className="bg-white dark:bg-slate-900/40 border border-slate-200/60 dark:border-white/5 rounded-2xl p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h3 className="font-bold text-lg font-heading text-slate-900 dark:text-white">
            Analytics Overview
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Interactive breakdown of my tools and capabilities
          </p>
        </div>

        {/* Tab buttons */}
        <div className="flex bg-slate-100 dark:bg-slate-800/60 p-1 rounded-xl self-start">
          <button
            onClick={() => setActiveTab("tech")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === "tech"
                ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm"
                : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
            }`}
          >
            Tool Stack
          </button>
          <button
            onClick={() => setActiveTab("radar")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === "radar"
                ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm"
                : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
            }`}
          >
            Capability Radar
          </button>
        </div>
      </div>

      <div className="h-64 w-full">
        {activeTab === "tech" ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={techData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis
                dataKey="name"
                stroke="#94A3B8"
                fontSize={11}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#94A3B8"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                domain={[0, 3]}
                tickCount={4}
              />
              <Tooltip
                cursor={{ fill: "rgba(99, 102, 241, 0.04)" }}
                contentStyle={{
                  backgroundColor: "rgba(15, 23, 42, 0.95)",
                  borderColor: "rgba(255, 255, 255, 0.1)",
                  borderRadius: "8px",
                  fontSize: "12px",
                  color: "#fff",
                }}
                formatter={(value: any) => [`${value} Projects`, "Usage"]}
              />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {techData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="75%" data={capabilityData}>
              <PolarGrid stroke="rgba(148, 163, 184, 0.15)" />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fill: "#94A3B8", fontSize: 10, fontWeight: "500" }}
              />
              <PolarRadiusAxis
                angle={30}
                domain={[0, 100]}
                tick={{ fill: "#94A3B8", fontSize: 9 }}
                axisLine={false}
                tickLine={false}
              />
              <Radar
                name="Skill Level"
                dataKey="A"
                stroke="#6366F1"
                fill="#6366F1"
                fillOpacity={0.2}
              />
            </RadarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};
