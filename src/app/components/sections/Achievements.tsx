"use client";

import { SectionHeading } from "../ui/SectionHeading";
import { ScrollReveal } from "../ui/ScrollReveal";
import { achievements, trainings } from "@/lib/constants";
import { Trophy, BookOpen, CheckCircle2 } from "lucide-react";

export const Achievements = () => {
  return (
    <section id="achievements" className="py-24 px-4 bg-transparent dark:bg-bg-dark">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <SectionHeading title="Achievements & Trainings" subtitle="Competitions, activities and specialized workshops" />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {/* Achievements */}
          <ScrollReveal className="h-full">
            <div className="h-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-sm">
              <div className="flex items-center gap-4 mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500">
                  <Trophy className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-heading">Achievements</h3>
                  <p className="text-sm text-slate-500">Hackathons & activities</p>
                </div>
              </div>
              <ul className="space-y-4">
                {achievements.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          {/* Trainings */}
          <ScrollReveal className="h-full">
            <div className="h-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-sm">
              <div className="flex items-center gap-4 mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-heading">Trainings & Workshops</h3>
                  <p className="text-sm text-slate-500">Technical courses & bootcamps</p>
                </div>
              </div>
              <ul className="space-y-4">
                {trainings.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
