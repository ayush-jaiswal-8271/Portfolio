"use client";

import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";

export const Footer = () => {
  return (
    <footer className="bg-white/10 dark:bg-[#0B1120]/50 border-t border-slate-200 dark:border-slate-800 py-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-4 gap-4">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} Ayush Ashwani Jaiswal. All rights reserved.
        </p>

        <div className="flex items-center space-x-3">
          <a
            href="https://linkedin.com/in/ayush-ashwani-jaiswal-613a1830a"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="w-5 h-5" />
          </a>
          <a
            href="https://github.com/ayush-jaiswal-8271"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
            aria-label="GitHub"
          >
            <GithubIcon className="w-5 h-5" />
          </a>
          <a
            href="mailto:ayush8271jaiswal@gmail.com"
            className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
            aria-label="Email"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-sm font-semibold text-primary hover:underline transition"
          aria-label="Back to top"
        >
          ↑ Back to top
        </button>
      </div>
    </footer>
  );
};
