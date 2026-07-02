"use client";

import { SectionHeading } from "../ui/SectionHeading";
import { ScrollReveal } from "../ui/ScrollReveal";
import { projects } from "@/lib/constants";
import { GithubIcon } from "../ui/Icons";
import { Users, User, ArrowUpRight } from "lucide-react";

export const Projects = () => {
  return (
    <section id="projects" className="py-24 px-4 bg-black/[0.015] dark:bg-surface-dark">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <SectionHeading title="Featured Projects" subtitle="Real-world data analytics and engineering projects" />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {projects.map((project) => (
            <ScrollReveal key={project.title} className="h-full">
              <div className="h-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
                {/* Header */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="font-bold text-lg font-heading leading-snug text-slate-900 dark:text-white">
                    {project.title.split(" — ")[0]}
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
                  <a
                    href={`https://${project.repo}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                    GitHub
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <span className="text-[10px] font-mono text-slate-400 italic">TODO: add repo link</span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
