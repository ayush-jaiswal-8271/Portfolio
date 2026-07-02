"use client";

import React from "react";
import { SectionHeading } from "../ui/SectionHeading";
import { ScrollReveal } from "../ui/ScrollReveal";
import { GlowCard } from "../ui/GlowCard";
import { skills } from "@/lib/constants";
import { SqlPlayground } from "../ui/SqlPlayground";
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
              <GlowCard className="group h-full p-6 hover:-translate-y-1 duration-300">
                <div className="flex items-center gap-3 mb-5">
                  <div className={`p-3 rounded-xl ${iconColors[group.category] ?? "bg-slate-100 text-slate-600"}`}>
                    {icons[group.category]}
                  </div>
                  <h3 className="font-bold text-base font-heading">{group.category}</h3>
                </div>

                <ul className="space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-400">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </GlowCard>
            </ScrollReveal>
          ))}
        </div>

        {/* SQL Data Playground */}
        <ScrollReveal className="mt-12">
          <SqlPlayground />
        </ScrollReveal>
      </div>
    </section>
  );
};
