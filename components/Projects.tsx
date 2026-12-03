"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  Info,
  Layers,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { GitHubIcon } from "./Icons";
import SectionHeader from "./SectionHeader";

const AI_TECH_TAGS = new Set(["Google Gemini AI"]);

function getTechTagClass(tech: string): string {
  if (AI_TECH_TAGS.has(tech)) {
    return "font-mono-code rounded-md border border-sky-400/45 bg-gradient-to-r from-purple-500/20 to-sky-500/20 px-2.5 py-1 text-[11px] font-semibold text-sky-100 shadow-[0_0_12px_-4px_rgba(56,189,248,0.45)]";
  }
  return "font-mono-code rounded-md border border-purple-400/20 bg-purple-500/10 px-2.5 py-1 text-[11px] text-purple-200";
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Key Projects"
          title="Featured"
          highlight="Projects"
          description="Hands-on full-stack AI, real-time web marketplace, and cross-platform mobile applications built from end to end."
          icon={
            <Layers className="h-3.5 w-3.5 text-purple-300" aria-hidden="true" />
          }
        />

        <div className="grid gap-7 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -6 }}
              className="glass-card-glow group flex flex-col overflow-hidden rounded-2xl"
            >
              {/* Project Visual */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-800/80 bg-[#060c1f]">
                <Image
                  src={project.image}
                  alt={`${project.name} — ${project.title}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030712]/90 via-transparent to-transparent" />
                {project.aiHighlight ? (
                  <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1 rounded-full border border-sky-400/50 bg-gradient-to-r from-purple-600/80 to-blue-600/80 px-3 py-1 text-[11px] font-semibold text-white shadow-[0_0_16px_-2px_rgba(168,85,247,0.65)] backdrop-blur-md">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    <span>Featured AI Project</span>
                  </span>
                ) : null}
                <span className="absolute top-3.5 right-3.5 rounded-full border border-purple-400/40 bg-[#030712]/80 px-3 py-1 text-[11px] font-semibold text-sky-200 backdrop-blur-md">
                  {project.categoryLabel}
                </span>
              </div>

              {/* Project Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="font-mono-code text-xs font-semibold tracking-wider text-purple-300 uppercase">
                    {project.name}
                  </p>
                  <h3 className="font-display mt-1 text-xl font-bold text-white transition-colors group-hover:text-sky-200">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  {/* Key Features Preview */}
                  <ul
                    aria-label={`${project.name} key features`}
                    className="mt-4 space-y-1.5"
                  >
                    {project.features.slice(0, 4).map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs text-slate-300"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                    {project.features.length > 4 ? (
                      <li className="font-mono-code pl-5 text-[11px] text-purple-300">
                        +{project.features.length - 4} more features in details
                      </li>
                    ) : null}
                  </ul>

                  {/* Technology Stack Tags */}
                  <div className="mt-5">
                    <p className="font-mono-code mb-2 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                      Tech Stack
                    </p>
                    <ul
                      aria-label={`${project.name} technology stack`}
                      className="flex flex-wrap gap-1.5"
                    >
                      {project.techStack.map((tech) => (
                        <li key={tech} className={getTechTagClass(tech)}>
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Responsive Action Buttons */}
                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-800/80 pt-4">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gradient-border-btn inline-flex min-w-[110px] flex-1 items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <span className="inline-flex min-w-[110px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-sky-400/30 bg-sky-500/10 px-3.5 py-2.5 text-xs font-semibold text-sky-200">
                      <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Mobile App</span>
                    </span>
                  )}

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-w-[110px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/70 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-purple-400/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub Code</span>
                    </a>
                  ) : null}

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-w-[110px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/70 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-purple-400/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                  >
                    <Info className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Project Details</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Project Details Modal */}
      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card-glow relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900/80 text-slate-300 transition hover:border-purple-400 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center gap-2 pr-10">
                {selectedProject.aiHighlight ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-sky-400/50 bg-gradient-to-r from-purple-600/75 to-blue-600/75 px-3 py-1 text-xs font-semibold text-white">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    <span>Featured AI Project</span>
                  </span>
                ) : null}
                <span className="inline-flex rounded-full border border-purple-400/35 bg-purple-500/15 px-3 py-1 text-xs font-semibold text-purple-200">
                  {selectedProject.categoryLabel}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="font-display mt-3 text-2xl font-bold text-white"
              >
                {selectedProject.name} — {selectedProject.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {selectedProject.description}
              </p>

              <div className="mt-5">
                <h4 className="font-mono-code text-xs font-semibold tracking-wider text-sky-300 uppercase">
                  Implemented Features
                </h4>
                <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                  {selectedProject.features.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-slate-300"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-purple-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5">
                <h4 className="font-mono-code text-xs font-semibold tracking-wider text-purple-300 uppercase">
                  Tech Stack
                </h4>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {selectedProject.techStack.map((tech) => (
                    <li key={tech} className={getTechTagClass(tech)}>
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-slate-800 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-slate-500 hover:text-white"
                >
                  Close
                </button>
                {selectedProject.githubUrl ? (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-purple-400 hover:text-white"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub Code</span>
                  </a>
                ) : null}
                {selectedProject.liveUrl ? (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gradient-border-btn inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Live Demo</span>
                  </a>
                ) : (
                  <a
                    href="#contact"
                    onClick={() => setSelectedProject(null)}
                    className="gradient-border-btn rounded-xl px-4 py-2 text-xs font-semibold text-white"
                  >
                    Request App Walkthrough
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
