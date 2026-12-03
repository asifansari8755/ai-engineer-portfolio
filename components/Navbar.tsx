"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, Sparkles, X } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";
import { GitHubIcon } from "./Icons";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections = NAV_LINKS.map((l) => l.href.replace("#", ""));
      let current = "#home";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            current = `#${id}`;
          }
        }
      }
      setActiveHref(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-purple-500/20 bg-[#030712]/80 shadow-[0_8px_32px_-10px_rgba(3,7,18,0.9)] backdrop-blur-xl"
          : "border-b border-transparent bg-[#030712]/40 backdrop-blur-md"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        {/* AI-Inspired AA Logo + Asif Ansari Branding */}
        <a
          href="#home"
          className="group flex items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-500 p-[1.5px] shadow-[0_0_24px_-4px_rgba(168,85,247,0.65)] transition-transform duration-300 group-hover:scale-105">
            <span className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#060b1c]">
              <span className="font-display text-sm font-bold tracking-wider text-white">
                {PROFILE.initials}
              </span>
            </span>
            <Sparkles
              aria-hidden="true"
              className="absolute -top-1 -right-1 h-3 w-3 text-sky-300"
            />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-base font-bold tracking-tight text-white">
              {PROFILE.name}
            </span>
            <span className="font-mono-code text-[10px] tracking-widest text-purple-300/80 uppercase">
              {PROFILE.title}
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    isActive
                      ? "text-white"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-lg border border-purple-400/35 bg-purple-500/15 shadow-[0_0_16px_-4px_rgba(168,85,247,0.45)]"
                    />
                  ) : null}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Actions: GitHub + Download Resume + Mobile Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Asif Ansari GitHub Profile"
            title="GitHub Profile"
            className="glass-card-glow hidden h-10 w-10 items-center justify-center rounded-xl text-slate-200 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 sm:inline-flex"
          >
            <GitHubIcon className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeDownloadName}
            className="gradient-border-btn hidden items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 sm:inline-flex"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/70 text-slate-200 transition hover:border-purple-400/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24 }}
            className="overflow-hidden border-t border-purple-500/20 bg-[#050a18]/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              {NAV_LINKS.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={handleLinkClick}
                    className={`rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "border border-purple-400/35 bg-purple-500/15 text-white"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-purple-400/50 hover:text-white"
              >
                <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                <span>GitHub Profile</span>
              </a>
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeDownloadName}
                onClick={handleLinkClick}
                className="gradient-border-btn mt-2 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
