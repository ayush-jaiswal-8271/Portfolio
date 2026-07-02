"use client";

import React from "react";
import { SectionHeading } from "../ui/SectionHeading";
import { ScrollReveal } from "../ui/ScrollReveal";
import { skills } from "@/lib/constants";
import { Code2, LayoutDashboard, Shuffle, Wrench, Users2 } from "lucide-react";

const icons: Record<string, React.ReactElement> = {
  "Programming & Querying": <Code2 className="w-6 h-6" />,
  "Visualization & Reporting": <LayoutDashboard className="w-6 h-6" />,
  "Data Processes": <Shuffle className="w-6 h-6" />,
  "Other tools": <Wrench className="w-6 h-6" />,
  "Soft skills": <Users2 className="w-6 h-6" />,
};

const iconColors: Record<string, string> = {
  "Programming & Querying": "bg-primary/10 text-primary",
  "Visualization & Reporting": "bg-secondary/10 text-secondary",
  "Data Processes": "bg-accent/10 text-accent",
  "Other tools": "bg-emerald-500/10 text-emerald-500",
  "Soft skills": "bg-amber-500/10 text-amber-500",
};

export const Skills = () => {
  return (
    <section id="skills" className="py-24 px-4 bg-transparent dark:bg-bg-dark">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <SectionHeading title="Skills & Toolkit" subtitle="Technologies and methods I work with daily" />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {skills.map((group) => (
            <ScrollReveal key={group.category} className="h-full">
              <div className="group h-full relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                {/* Glow on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="flex items-center gap-3 mb-5 relative z-10">
                  <div className={`p-3 rounded-xl ${iconColors[group.category] ?? "bg-slate-100 text-slate-600"}`}>
                    {icons[group.category]}
                  </div>
                  <h3 className="font-bold text-base font-heading">{group.category}</h3>
                </div>

                <ul className="space-y-2.5 relative z-10">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-400">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
