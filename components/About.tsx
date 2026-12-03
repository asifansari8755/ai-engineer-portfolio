"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Cpu,
  Download,
  GraduationCap,
  Rocket,
  User,
} from "lucide-react";
import { ABOUT_CARDS, PROFILE } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";

const ICON_MAP = {
  graduation: GraduationCap,
  book: BookOpen,
  cpu: Cpu,
  rocket: Rocket,
};

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Profile Summary"
          title="About"
          highlight="Me"
          icon={<User className="h-3.5 w-3.5 text-purple-300" aria-hidden="true" />}
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="glass-card-glow flex flex-col justify-between rounded-2xl p-7 sm:p-9 lg:col-span-5"
          >
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-lg border border-sky-400/30 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-200">
                <span>{PROFILE.fullTitle}</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white">
                Engineering Practical Software &amp; AI Solutions
              </h3>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                {PROFILE.aboutText}
              </p>

              <div className="mt-5 rounded-xl border border-slate-800/90 bg-slate-950/60 p-4 text-xs leading-relaxed text-slate-300">
                <p>
                  <strong className="text-sky-300">Preferred Roles:</strong>{" "}
                  {PROFILE.preferredRoles}
                </p>
                <p className="mt-1">
                  <strong className="text-purple-300">Languages:</strong>{" "}
                  {PROFILE.languages}
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-5">
              <span className="font-mono-code text-xs text-slate-400">
                {PROFILE.location}
              </span>
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeDownloadName}
                className="gradient-border-btn inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>

          {/* 4 Info Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {ABOUT_CARDS.map((card, index) => {
              const Icon = ICON_MAP[card.iconName];
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="glass-card-glow flex flex-col justify-between rounded-2xl p-6"
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-purple-400/30 bg-gradient-to-br from-purple-500/20 to-blue-500/20 text-purple-300">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {card.detail}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
