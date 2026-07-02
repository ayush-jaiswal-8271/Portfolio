"use client";

import { SectionHeading } from "../ui/SectionHeading";
import { ScrollReveal } from "../ui/ScrollReveal";
import { about } from "@/lib/constants";
import { GraduationCap, Database, Target, BarChart3 } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="py-24 px-4 bg-black/[0.015] dark:bg-surface-dark">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <SectionHeading title="About Me" subtitle="Academic background and analytics focus" />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          {/* Education Card */}
          <ScrollReveal className="h-full">
            <div className="h-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all">
              <div className="flex items-center gap-4 mb-5">
                <div className="p-3 rounded-xl bg-primary/10 text-primary">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-heading">Education</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">B.Tech Computer Science</p>
                </div>
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                Studying at <strong className="text-slate-900 dark:text-white">{about.university}</strong> ({about.years}) with a CGPA of <strong className="text-slate-900 dark:text-white">{about.cgpa}</strong>.
              </p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                Focus: {about.focus}.
              </p>
            </div>
          </ScrollReveal>

          {/* Right column */}
          <div className="flex flex-col gap-6">
            {/* Deloitte */}
            <ScrollReveal>
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex gap-4 shadow-sm hover:shadow-md transition-all">
                <div className="p-3 rounded-xl bg-secondary/10 text-secondary shrink-0 h-fit">
                  <Database className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-base font-heading mb-1">Deloitte Data Analytics Simulation</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{about.extra}</p>
                </div>
              </div>
            </ScrollReveal>

            {/* Career Goal */}
            <ScrollReveal>
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex gap-4 shadow-sm hover:shadow-md transition-all flex-1">
                <div className="p-3 rounded-xl bg-accent/10 text-accent shrink-0 h-fit">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-base font-heading mb-1">Career Goal</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{about.goal}</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Stack Pills */}
        <ScrollReveal className="mt-8">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <BarChart3 className="w-5 h-5 text-primary" />
              <h3 className="font-bold text-lg font-heading">Core Analytics Stack</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {about.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 text-sm font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-primary/50 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
