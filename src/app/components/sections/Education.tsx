"use client";

import { SectionHeading } from "../ui/SectionHeading";
import { ScrollReveal } from "../ui/ScrollReveal";
import { education } from "@/lib/constants";
import { Award } from "lucide-react";

export const Education = () => {
  return (
    <section id="education" className="py-24 px-4 bg-black/[0.015] dark:bg-surface-dark">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <SectionHeading title="Education" subtitle="My academic timeline" />
        </ScrollReveal>

        <div className="relative mt-12 ml-4 md:ml-8">
          {/* Vertical line */}
          <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-800" />

          <div className="space-y-10">
            {education.map((item, index) => (
              <ScrollReveal key={item.degree} className="relative pl-8 md:pl-12">
                {/* Timeline dot */}
                <div className="absolute -left-[9px] top-5 w-[18px] h-[18px] rounded-full bg-white dark:bg-slate-900 border-2 border-primary flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
                  <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-primary/10 text-primary mb-3">
                    {item.years}
                  </span>
                  <h3 className="text-xl font-bold font-heading text-slate-900 dark:text-white mb-1">
                    {item.degree}
                  </h3>
                  <p className="text-base font-semibold text-slate-600 dark:text-slate-300 mb-3">
                    {item.institution}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <Award className="w-4 h-4 text-secondary" />
                    <span>Result: <strong className="text-slate-700 dark:text-slate-300">{item.details}</strong></span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
