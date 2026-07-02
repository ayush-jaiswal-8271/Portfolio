"use client";

import { SectionHeading } from "../ui/SectionHeading";
import { ScrollReveal } from "../ui/ScrollReveal";
import { certifications } from "@/lib/constants";
import { Award, Calendar } from "lucide-react";

export const Certifications = () => {
  return (
    <section id="certifications" className="py-24 px-4 bg-transparent dark:bg-bg-dark">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <SectionHeading title="Certifications" subtitle="10 professional credentials earned in analytics and BI" />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-12">
          {certifications.map((cert) => (
            <ScrollReveal key={cert.title}>
              <div className="flex items-start gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
                <div className="p-3 rounded-xl bg-primary/10 text-primary shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white leading-snug mb-1">
                    {cert.title}
                  </h3>
                  <p className="text-sm font-semibold text-primary dark:text-secondary mb-2">{cert.issuer}</p>
                  {cert.date && cert.date !== cert.issuer && (
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <Calendar className="w-3.5 h-3.5" />
                      {cert.date}
                    </div>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
