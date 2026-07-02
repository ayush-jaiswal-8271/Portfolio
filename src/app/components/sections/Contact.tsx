"use client";

import { SectionHeading } from "../ui/SectionHeading";
import { ScrollReveal } from "../ui/ScrollReveal";
import { contact } from "@/lib/constants";
import { GithubIcon, LinkedinIcon } from "../ui/Icons";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";

export const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 px-4 bg-black/[0.015] dark:bg-surface-dark">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <SectionHeading title="Get In Touch" subtitle="Open for data analyst / BI roles and collaborations" />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-12">
          {/* Info */}
          <ScrollReveal className="h-full">
            <div className="h-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-sm flex flex-col">
              <h3 className="text-2xl font-bold font-heading mb-2">Contact Details</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-8 leading-relaxed">
                Feel free to reach out via email, phone, or connect on LinkedIn and GitHub.
              </p>

              <div className="space-y-5 flex-1">
                {[
                  { icon: <Mail className="w-5 h-5" />, label: "Email", value: contact.email, href: `mailto:${contact.email}`, color: "bg-primary/10 text-primary" },
                  { icon: <Phone className="w-5 h-5" />, label: "Phone", value: contact.phone, href: `tel:${contact.phone}`, color: "bg-secondary/10 text-secondary" },
                  { icon: <MapPin className="w-5 h-5" />, label: "Location", value: contact.location, href: undefined, color: "bg-accent/10 text-accent" },
                ].map(({ icon, label, value, href, color }) => (
                  <div key={label} className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl ${color} shrink-0`}>{icon}</div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-0.5">{label}</p>
                      {href ? (
                        <a href={href} className="text-sm font-semibold text-slate-900 dark:text-white hover:text-primary transition-colors">{value}</a>
                      ) : (
                        <span className="text-sm font-semibold text-slate-900 dark:text-white">{value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social */}
              <div className="flex gap-3 pt-6 border-t border-slate-100 dark:border-slate-800 mt-8">
                <a href={`https://${contact.linkedin}`} target="_blank" rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors">
                  <LinkedinIcon className="w-5 h-5" />
                </a>
                <a href={`https://${contact.github}`} target="_blank" rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors">
                  <GithubIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Form */}
          <ScrollReveal className="h-full">
            <div className="h-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-sm">
              <h3 className="text-2xl font-bold font-heading mb-6">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-semibold mb-1.5 text-slate-700 dark:text-slate-300">Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/40 transition text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-semibold mb-1.5 text-slate-700 dark:text-slate-300">Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/40 transition text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-semibold mb-1.5 text-slate-700 dark:text-slate-300">Message</label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/40 transition text-sm resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 px-6 bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5"
                >
                  <Send className="w-4 h-4" />
                  Send via Email Client
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
