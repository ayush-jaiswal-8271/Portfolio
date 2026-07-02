"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import { ScrollReveal } from "../ui/ScrollReveal";
import { GlowCard } from "../ui/GlowCard";
import { projects } from "@/lib/constants";
import { GithubIcon } from "../ui/Icons";
import { ProjectAnalytics } from "../ui/ProjectAnalytics";
import { Users, User, ArrowUpRight, X, BarChart3, Database, Lightbulb } from "lucide-react";

interface CaseStudyDetails {
  challenge: string;
  queryOrCode: string;
  insights: string[];
}

const projectCaseStudies: Record<string, CaseStudyDetails> = {
  "FloatChat": {
    challenge: "NetCDF geospatial formats are highly nested and slow to parse. Non-technical oceanographers struggled to ask complex queries like 'Find the highest sea temperature anomalies in 2026' without coding knowledge.",
    queryOrCode: `SELECT region, MAX(sea_temp) as peak_temp, AVG(salinity) as avg_salinity
FROM ocean_observations
WHERE observation_year = 2026
GROUP BY region
ORDER BY peak_temp DESC;`,
    insights: [
      "Designed a PostgreSQL schema that maps multi-dimensional NetCDF indices into relational coordinates, resulting in 4.5x faster lookups.",
      "Built visual layers using Leaflet that color-code temperature anomalies dynamically.",
      "Integrated SQL caching mechanisms to support concurrent chat queries."
    ]
  },
  "NeuroDesk AI": {
    challenge: "Analyzing user behavior and background system usage logs generated extremely noisy, high-cardinality event streams, causing buffer overflows in automated summary generation.",
    queryOrCode: `import pandas as pd
# Clean time-series system logs and compute aggregate stats
df = pd.read_csv("system_logs.csv")
df_cleaned = df.dropna(subset=["event_duration"])
df_summary = df_cleaned.groupby("category").agg(
    total_time=("event_duration", "sum"),
    frequency=("event_id", "count")
)
print(df_summary.sort_values(by="total_time", ascending=False))`,
    insights: [
      "Aggregated and downsampled telemetry logs to produce clean CSV exports for reporting.",
      "Reduced CPU parsing overhead of speech/vision pipeline data by 30% through multi-threaded batch loops.",
      "Developed a personal productivity dashboard displaying weekly hours saved."
    ]
  },
  "Face Recognition Authentication System": {
    challenge: "Matching real-time visual face embeddings against local arrays during peak authentication requests caused high request latency (over 1.2s per frame).",
    queryOrCode: `import numpy as np
# Fast cosine similarity matrix operations on pre-computed embeddings
def find_best_match(query_embedding, database_embeddings, threshold=0.75):
    similarities = np.dot(database_embeddings, query_embedding) / (
        np.linalg.norm(database_embeddings, axis=1) * np.linalg.norm(query_embedding)
    )
    best_idx = np.argmax(similarities)
    return (best_idx, similarities[best_idx]) if similarities[best_idx] >= threshold else (-1, 0.0)`,
    insights: [
      "Vectorized matching loops with NumPy to calculate cosine similarity across hundreds of profiles in <10ms.",
      "Designed automatic image preprocessing functions (histogram equalization) to improve low-light match rates.",
      "Implemented a secure local JSON buffer system for logging audit trails of access requests."
    ]
  }
};

export const Projects = () => {
  const [selectedProj, setSelectedProj] = useState<string | null>(null);

  const handleCardClick = (title: string, e: React.MouseEvent) => {
    // Avoid opening drawer if user is clicking the github icon / repo link
    if ((e.target as HTMLElement).closest(".github-link")) {
      return;
    }
    const cleanTitle = title.split(" — ")[0];
    setSelectedProj(cleanTitle);
  };

  const activeStudy = selectedProj ? projectCaseStudies[selectedProj] : null;

  return (
    <section id="projects" className="py-24 px-4 bg-black/[0.015] dark:bg-surface-dark relative">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <SectionHeading title="Featured Projects" subtitle="Real-world data analytics and engineering projects" />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {projects.map((project) => {
            const cleanTitle = project.title.split(" — ")[0];
            return (
              <ScrollReveal key={project.title} className="h-full">
                <div onClick={(e) => handleCardClick(project.title, e)} className="cursor-pointer h-full">
                  <GlowCard className="h-full p-6 flex flex-col hover:-translate-y-1 transition-all duration-300">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <h3 className="font-bold text-lg font-heading leading-snug text-slate-900 dark:text-white">
                        {cleanTitle}
                      </h3>
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 shrink-0 whitespace-nowrap">
                        {project.teamSize > 1 ? (
                          <><Users className="w-3 h-3" /> Team of {project.teamSize}</>
                        ) : (
                          <><User className="w-3 h-3" /> Solo</>
                        )}
                      </div>
                    </div>

                    {/* Sub-title */}
                    {project.title.includes(" — ") && (
                      <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
                        {project.title.split(" — ")[1]}
                      </p>
                    )}

                    {/* Description */}
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5 flex-1">
                      {project.description}
                    </p>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 text-xs font-semibold rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                      <span className="text-xs font-semibold text-primary hover:underline">
                        View Case Study →
                      </span>
                      <a
                        href={`https://${project.repo}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="github-link inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors"
                      >
                        <GithubIcon className="w-4 h-4" />
                        GitHub
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </GlowCard>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Analytics widget below the cards */}
        <ScrollReveal className="mt-12">
          <ProjectAnalytics />
        </ScrollReveal>
      </div>

      {/* Case Study Drawer */}
      <AnimatePresence>
        {selectedProj && activeStudy && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProj(null)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            />

            {/* Side Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-2xl bg-white dark:bg-[#0D1525] border-l border-slate-200 dark:border-white/5 shadow-2xl p-6 sm:p-10 overflow-y-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100 dark:border-white/5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">Project Case Study</span>
                  <h3 className="text-2xl font-bold font-heading text-slate-900 dark:text-white mt-1">{selectedProj}</h3>
                </div>
                <button
                  onClick={() => setSelectedProj(null)}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500 dark:text-slate-400 transition"
                  aria-label="Close case study"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Body Content */}
              <div className="space-y-8">
                {/* Challenge */}
                <div className="space-y-3">
                  <h4 className="font-bold text-lg font-heading text-slate-900 dark:text-white flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-amber-500" />
                    The Challenge
                  </h4>
                  <p className="text-sm text-slate-650 dark:text-slate-305 leading-relaxed bg-slate-50 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-100 dark:border-white/5">
                    {activeStudy.challenge}
                  </p>
                </div>

                {/* Analytical Code Snippet */}
                <div className="space-y-3">
                  <h4 className="font-bold text-lg font-heading text-slate-900 dark:text-white flex items-center gap-2">
                    <Database className="w-5 h-5 text-indigo-500" />
                    Data Prep & Analysis Pipeline
                  </h4>
                  <div className="relative rounded-xl overflow-hidden bg-slate-950 text-slate-200 border border-slate-800 font-mono text-xs p-5">
                    <div className="absolute top-2 right-3 text-[10px] text-slate-500 uppercase tracking-widest">
                      {selectedProj === "FloatChat" ? "SQL" : "Python"}
                    </div>
                    <pre className="overflow-x-auto whitespace-pre">{activeStudy.queryOrCode}</pre>
                  </div>
                </div>

                {/* Insights / Outcomes */}
                <div className="space-y-3">
                  <h4 className="font-bold text-lg font-heading text-slate-900 dark:text-white flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-sky-400" />
                    Key Results & Analytical Insights
                  </h4>
                  <ul className="space-y-3">
                    {activeStudy.insights.map((insight, idx) => (
                      <li key={idx} className="flex gap-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        <span>{insight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};
