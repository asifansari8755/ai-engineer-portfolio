"use client";

import { motion } from "framer-motion";
import { Calendar, CheckCircle2, GraduationCap, MapPin } from "lucide-react";
import { EDUCATION_LIST } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Academic Background"
          title="Formal"
          highlight="Education"
          description="Postgraduate and undergraduate computer applications degrees completed at M.J.P. Rohilkhand University, Bareilly."
          icon={
            <GraduationCap
              className="h-3.5 w-3.5 text-purple-300"
              aria-hidden="true"
            />
          }
        />

        <div className="grid gap-6 md:grid-cols-2">
          {EDUCATION_LIST.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass-card-glow relative overflow-hidden rounded-2xl p-7"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-gradient-to-br from-purple-600/20 to-sky-500/15 blur-3xl"
              />

              <div className="relative flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-400/35 bg-gradient-to-br from-purple-500/25 to-blue-500/20 text-purple-200 shadow-[0_0_24px_-6px_rgba(168,85,247,0.5)]">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {edu.degree}
                  </h3>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-sky-300">
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{edu.institution}</span>
                  </p>
                </div>
              </div>

              <div className="relative mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold text-sky-200">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{edu.period}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-200">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{edu.status}</span>
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
