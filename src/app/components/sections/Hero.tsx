"use client";

import { useEffect, useState } from "react";
import { AnimatedCounter } from "../ui/AnimatedCounter";
import { ScrollReveal } from "../ui/ScrollReveal";
import { hero } from "@/lib/constants";

export const Hero = () => {
  const [subtitleIndex, setSubtitleIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setSubtitleIndex((prev) => (prev + 1) % hero.subtitles.length);
        setFade(true);
      }, 300);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-transparent dark:bg-bg-dark pt-24 pb-20 px-4"
    >
      {/* Subtle, muted gradient blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] left-[0%] w-[600px] h-[600px] rounded-full bg-indigo-500/5 dark:bg-indigo-500/8 blur-[140px]" />
        <div className="absolute bottom-[5%] right-[0%] w-[500px] h-[500px] rounded-full bg-violet-500/5 dark:bg-violet-500/8 blur-[140px]" />
        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-sky-400/4 dark:bg-sky-400/6 blur-[120px]" />
      </div>

      {/* Subtle grid overlay for dark mode */}
      <div className="absolute inset-0 hidden dark:block opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: "40px 40px",
        }}
      />

      <ScrollReveal className="text-center max-w-4xl mx-auto flex flex-col items-center relative z-10">
        {/* Tag */}
        <span className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-500/20 tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
          Open to data analyst / BI roles
        </span>

        {/* Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold font-heading mb-5 tracking-tight leading-[1.1]">
          Hi, I&apos;m{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-br from-indigo-500 via-sky-400 to-violet-400">
            Ayush Ashwani Jaiswal
          </span>
        </h1>

        {/* Rotating subtitle */}
        <div className="h-9 flex items-center justify-center mb-6">
          <p
            className="text-xl sm:text-2xl font-medium text-slate-500 dark:text-slate-400 transition-opacity duration-300"
            style={{ opacity: fade ? 1 : 0 }}
          >
            {hero.subtitles[subtitleIndex]}
          </p>
        </div>

        {/* Pitch */}
        <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-2xl mb-10 leading-relaxed font-normal">
          {hero.pitch}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 mb-16">
          <a
            href="/resume.pdf"
            download
            className="px-7 py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl shadow-lg shadow-indigo-500/20 dark:shadow-indigo-500/10 transition-all hover:-translate-y-0.5"
          >
            Download Resume
          </a>
          <a
            href="#projects"
            className="px-7 py-3 bg-white dark:bg-white/5 text-slate-700 dark:text-slate-300 text-sm font-semibold rounded-xl border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/10 transition-all hover:-translate-y-0.5"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-7 py-3 bg-white dark:bg-white/5 text-slate-700 dark:text-slate-300 text-sm font-semibold rounded-xl border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/10 transition-all hover:-translate-y-0.5"
          >
            Contact Me
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-slate-200/60 dark:border-white/5 w-full max-w-2xl">
          <div className="flex flex-col items-center gap-1">
            <AnimatedCounter end={hero.stats.projects} />
            <span className="text-xs text-slate-400 dark:text-slate-500 font-medium uppercase tracking-wider">Projects</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <AnimatedCounter end={hero.stats.certifications} suffix="+" />
            <span className="text-xs text-slate-400 dark:text-slate-500 font-medium uppercase tracking-wider">Certifications</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-2xl md:text-4xl font-bold text-violet-500 dark:text-violet-400">2023–27</span>
            <span className="text-xs text-slate-400 dark:text-slate-500 font-medium uppercase tracking-wider">B.Tech CSE</span>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};
