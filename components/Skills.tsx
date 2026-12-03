"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Code2,
  Cpu,
  Database,
  Layout,
  Server,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { SKILL_CATEGORIES, type SkillCategory } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";

const CATEGORY_ICON_MAP: Record<SkillCategory["iconName"], typeof Code2> = {
  brain: Brain,
  code: Code2,
  layout: Layout,
  server: Server,
  database: Database,
  smartphone: Smartphone,
};

const ACCENT_STYLES: Record<
  SkillCategory["accent"],
  {
    iconBox: string;
    pillHover: string;
    glow: string;
  }
> = {
  purple: {
    iconBox: "border-purple-400/35 bg-purple-500/15 text-purple-300",
    pillHover: "hover:border-purple-400/55 hover:bg-purple-500/15",
    glow: "from-purple-500/20 to-blue-500/10",
  },
  blue: {
    iconBox: "border-sky-400/35 bg-sky-500/15 text-sky-300",
    pillHover: "hover:border-sky-400/55 hover:bg-sky-500/15",
    glow: "from-sky-500/20 to-indigo-500/10",
  },
  cyan: {
    iconBox: "border-cyan-400/35 bg-cyan-500/15 text-cyan-300",
    pillHover: "hover:border-cyan-400/55 hover:bg-cyan-500/15",
    glow: "from-cyan-500/20 to-blue-500/10",
  },
  indigo: {
    iconBox: "border-indigo-400/35 bg-indigo-500/15 text-indigo-300",
    pillHover: "hover:border-indigo-400/55 hover:bg-indigo-500/15",
    glow: "from-indigo-500/20 to-purple-500/10",
  },
  emerald: {
    iconBox: "border-emerald-400/35 bg-emerald-500/15 text-emerald-300",
    pillHover: "hover:border-emerald-400/55 hover:bg-emerald-500/15",
    glow: "from-emerald-500/20 to-cyan-500/10",
  },
  violet: {
    iconBox: "border-violet-400/35 bg-violet-500/15 text-violet-300",
    pillHover: "hover:border-violet-400/55 hover:bg-violet-500/15",
    glow: "from-violet-500/20 to-purple-500/10",
  },
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Capabilities"
          title="Technical"
          highlight="Skills"
          description="Technical stack across AI & Machine Learning, programming languages, frontend, backend, databases, and mobile & mapping."
          icon={<Cpu className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />}
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICON_MAP[category.iconName];
            const accent = ACCENT_STYLES[category.accent];

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="glass-card-glow relative overflow-hidden rounded-2xl p-6"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gradient-to-br ${accent.glow} blur-2xl`}
                />

                <div className="relative flex items-start gap-3.5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${accent.iconBox}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="relative mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <motion.li
                      key={skill.name}
                      whileHover={{ y: -2, scale: 1.02 }}
                      transition={{ duration: 0.18 }}
                      className={`inline-flex items-center gap-1.5 rounded-xl border border-slate-700/75 bg-slate-900/75 px-3 py-1.5 text-xs font-medium text-slate-100 transition-colors sm:text-sm ${accent.pillHover}`}
                    >
                      <Sparkles
                        className="h-3.5 w-3.5 shrink-0 text-purple-400/80"
                        aria-hidden="true"
                      />
                      <span>{skill.name}</span>
                      {skill.note ? (
                        <span className="font-mono-code rounded-md border border-amber-400/30 bg-amber-500/15 px-1.5 py-0.5 text-[10px] text-amber-200">
                          {skill.note}
                        </span>
                      ) : null}
                    </motion.li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
