"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Database, ChevronDown } from "lucide-react";

interface Row {
  [key: string]: string | number;
}

interface QueryDef {
  label: string;
  query: string;
  result: { columns: string[]; rows: Row[] };
}

const QUERIES: QueryDef[] = [
  {
    label: "All Certifications",
    query: `SELECT title, issuer, year
FROM certifications
ORDER BY year DESC;`,
    result: {
      columns: ["title", "issuer", "year"],
      rows: [
        { title: "Data Analytics with Python (Elite)", issuer: "NPTEL / IIT Roorkee", year: 2026 },
        { title: "Data Analytics Job Simulation", issuer: "Deloitte (via Forage)", year: 2025 },
        { title: "Power BI Data Analyst (PL-300)", issuer: "Microsoft", year: 2025 },
        { title: "SQL (Advanced)", issuer: "HackerRank", year: 2025 },
        { title: "Business Analysis", issuer: "IIBA (via Coursera)", year: 2025 },
      ],
    },
  },
  {
    label: "Projects by Team Size",
    query: `SELECT name, team_size, category
FROM projects
ORDER BY team_size DESC;`,
    result: {
      columns: ["name", "team_size", "category"],
      rows: [
        { name: "NeuroDesk AI", team_size: 6, category: "AI / Data Processing" },
        { name: "FloatChat", team_size: 4, category: "Geospatial Analytics" },
        { name: "Face Recognition Auth", team_size: 1, category: "Computer Vision" },
      ],
    },
  },
  {
    label: "Skills by Category",
    query: `SELECT category, COUNT(*) AS num_skills
FROM skills
GROUP BY category
ORDER BY num_skills DESC;`,
    result: {
      columns: ["category", "num_skills"],
      rows: [
        { category: "Programming & Querying", num_skills: 5 },
        { category: "Visualization & Reporting", num_skills: 5 },
        { category: "Data Processes", num_skills: 4 },
        { category: "Soft Skills", num_skills: 4 },
        { category: "Other Tools", num_skills: 3 },
      ],
    },
  },
  {
    label: "Deloitte Certs Only",
    query: `SELECT title, issuer
FROM certifications
WHERE issuer LIKE '%Deloitte%';`,
    result: {
      columns: ["title", "issuer"],
      rows: [
        { title: "Data Analytics Job Simulation", issuer: "Deloitte (via Forage)" },
      ],
    },
  },
];

export const SqlPlayground = () => {
  const [selected, setSelected] = useState<QueryDef>(QUERIES[0]);
  const [ran, setRan] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRun = () => {
    setRan(false);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setRan(true);
    }, 700);
  };

  const handleSelect = (q: QueryDef) => {
    setSelected(q);
    setRan(false);
  };

  return (
    <div className="bg-white dark:bg-slate-900/40 border border-slate-200/60 dark:border-white/5 rounded-2xl overflow-hidden shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-100 dark:border-white/5">
        <div className="p-2 rounded-lg bg-indigo-500/10 text-primary">
          <Database className="w-4 h-4" />
        </div>
        <div>
          <h3 className="font-bold text-base font-heading text-slate-900 dark:text-white">
            Data Playground
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Interactive SQL queries on my portfolio data
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 divide-y lg:divide-y-0 lg:divide-x divide-slate-100 dark:divide-white/5">
        {/* Query selector */}
        <div className="lg:col-span-1 p-4 space-y-1.5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">
            Preset Queries
          </p>
          {QUERIES.map((q) => (
            <button
              key={q.label}
              onClick={() => handleSelect(q)}
              className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                selected.label === q.label
                  ? "bg-primary/10 text-primary"
                  : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5"
              }`}
            >
              {q.label}
            </button>
          ))}
        </div>

        {/* Editor + results */}
        <div className="lg:col-span-4 flex flex-col">
          {/* Code editor area */}
          <div className="relative bg-slate-950 p-5 font-mono text-xs text-slate-200">
            <div className="flex items-center gap-1.5 mb-3">
              <span className="w-3 h-3 rounded-full bg-red-500/60" />
              <span className="w-3 h-3 rounded-full bg-amber-400/60" />
              <span className="w-3 h-3 rounded-full bg-green-500/60" />
              <span className="ml-3 text-[10px] text-slate-500 font-sans uppercase tracking-widest">SQL Editor</span>
            </div>
            <pre className="whitespace-pre overflow-x-auto leading-6">{selected.query}</pre>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleRun}
              disabled={loading}
              className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 bg-primary/90 hover:bg-primary text-white text-xs font-bold rounded-lg shadow-lg shadow-primary/20 transition-all disabled:opacity-60"
            >
              <Play className="w-3 h-3 fill-white" />
              {loading ? "Running…" : "Run Query"}
            </motion.button>
          </div>

          {/* Results table */}
          <div className="p-5 min-h-[180px]">
            <AnimatePresence mode="wait">
              {!ran && !loading && (
                <motion.p
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-xs text-slate-400 dark:text-slate-500 flex items-center gap-2 pt-4"
                >
                  <Play className="w-3.5 h-3.5" />
                  Press <strong>Run Query</strong> to see results
                </motion.p>
              )}

              {loading && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-3 pt-4"
                >
                  <div className="h-4 w-4 rounded-full border-2 border-primary border-t-transparent animate-spin" />
                  <span className="text-xs text-slate-400">Executing query…</span>
                </motion.div>
              )}

              {ran && !loading && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                      Results — {selected.result.rows.length} row{selected.result.rows.length !== 1 ? "s" : ""}
                    </p>
                    <span className="text-[10px] text-green-500 font-semibold">✓ Query executed</span>
                  </div>

                  <div className="overflow-x-auto rounded-lg border border-slate-100 dark:border-white/5">
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="bg-slate-50 dark:bg-white/5">
                          {selected.result.columns.map((col) => (
                            <th
                              key={col}
                              className="px-3 py-2 text-left font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider whitespace-nowrap"
                            >
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                        {selected.result.rows.map((row, idx) => (
                          <motion.tr
                            key={idx}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.06 }}
                            className="hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors"
                          >
                            {selected.result.columns.map((col) => (
                              <td
                                key={col}
                                className="px-3 py-2 text-slate-600 dark:text-slate-300 whitespace-nowrap"
                              >
                                {row[col]}
                              </td>
                            ))}
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
