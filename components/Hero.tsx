"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import NeuralBrainVisual from "./NeuralBrainVisual";

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [charCount, setCharCount] = useState(PROFILE.typingTitles[0].length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const currentTitle = PROFILE.typingTitles[titleIndex];

    const timeout = window.setTimeout(
      () => {
        if (!deleting) {
          if (charCount < currentTitle.length) {
            setCharCount((c) => c + 1);
          } else {
            setDeleting(true);
          }
        } else {
          if (charCount > 0) {
            setCharCount((c) => c - 1);
          } else {
            setDeleting(false);
            setTitleIndex((idx) => (idx + 1) % PROFILE.typingTitles.length);
          }
        }
      },
      !deleting && charCount === currentTitle.length
        ? 1800
        : deleting
        ? 42
        : 75
    );

    return () => window.clearTimeout(timeout);
  }, [charCount, deleting, titleIndex]);

  const displayedTitle = PROFILE.typingTitles[titleIndex].slice(0, charCount);

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Intro & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 text-center lg:col-span-7 lg:text-left"
        >
          {/* Availability & Location Badges */}
          <div className="mb-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-200 shadow-[0_0_24px_-6px_rgba(16,185,129,0.5)]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <span>{PROFILE.availabilityBadge}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/30 bg-purple-500/10 px-3.5 py-1.5 text-xs font-medium text-purple-200">
              <MapPin className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </div>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m <span className="gradient-text">{PROFILE.name}</span>
          </h1>

          {/* Animated Typing AI Engineer Fresher Title */}
          <div className="mt-4 flex min-h-[2.75rem] items-center justify-center gap-2 lg:justify-start">
            <Sparkles
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-purple-400"
            />
            <p className="font-display text-xl font-semibold text-sky-200 sm:text-2xl">
              <span>{displayedTitle}</span>
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-6 w-[2px] animate-pulse bg-purple-400 align-middle"
              />
            </p>
          </div>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg lg:mx-0">
            {PROFILE.heroDescription}
          </p>

          {/* Primary Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
            <a
              href="#projects"
              className="gradient-border-btn inline-flex items-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              <span>Explore My Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeDownloadName}
              className="glass-card-glow inline-flex items-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-slate-100 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <Download className="h-4 w-4 text-sky-300" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              className="glass-card-glow inline-flex items-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-slate-100 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              <span>Contact Me</span>
            </a>
          </div>

          {/* Phone, Email & LinkedIn Icons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
            <span className="font-mono-code text-xs tracking-wider text-slate-400 uppercase">
              Connect
            </span>
            <div className="h-px w-8 bg-slate-700" aria-hidden="true" />
            <a
              href={PROFILE.phoneHref}
              aria-label={`Call Asif Ansari at ${PROFILE.phoneDisplay}`}
              title={`Call ${PROFILE.phoneDisplay}`}
              className="glass-card-glow inline-flex h-11 w-11 items-center justify-center rounded-xl text-slate-200 transition hover:-translate-y-0.5 hover:text-emerald-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.emailHref}
              aria-label={`Email Asif Ansari at ${PROFILE.email}`}
              title={PROFILE.email}
              className="glass-card-glow inline-flex h-11 w-11 items-center justify-center rounded-xl text-slate-200 transition hover:-translate-y-0.5 hover:text-purple-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Asif Ansari LinkedIn Profile"
              title="LinkedIn Profile"
              className="glass-card-glow inline-flex h-11 w-11 items-center justify-center rounded-xl text-slate-200 transition hover:-translate-y-0.5 hover:text-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <LinkedInIcon className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Asif Ansari GitHub Profile"
              title="GitHub Profile"
              className="glass-card-glow inline-flex h-11 w-11 items-center justify-center rounded-xl text-slate-200 transition hover:-translate-y-0.5 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              <GitHubIcon className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Glowing Circular Frame + Neural Network Brain Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 lg:col-span-5"
        >
          <NeuralBrainVisual />
        </motion.div>
      </div>
    </section>
  );
}
