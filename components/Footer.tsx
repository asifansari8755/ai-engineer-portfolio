import { Mail, MessageCircle, Phone, Sparkles } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="relative border-t border-purple-500/20 bg-[#020510]/90 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-20 sm:px-6 lg:px-8 lg:pb-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* AA Logo & Identity */}
          <div className="flex items-center gap-3">
            <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-500 p-[1.5px] shadow-[0_0_20px_-4px_rgba(168,85,247,0.5)]">
              <span className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#060b1c]">
                <span className="font-display text-sm font-bold text-white">
                  {PROFILE.initials}
                </span>
              </span>
              <Sparkles
                aria-hidden="true"
                className="absolute -top-1 -right-1 h-3 w-3 text-sky-300"
              />
            </span>
            <div>
              <p className="font-display text-base font-bold text-white">
                {PROFILE.name}
              </p>
              <p className="text-xs text-slate-400">
                {PROFILE.fullTitle} · {PROFILE.location}
              </p>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-300">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition hover:text-sky-300 focus:outline-none focus-visible:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact & Social Links */}
          <div className="flex items-center gap-3">
            <a
              href={PROFILE.phoneHref}
              aria-label={`Call ${PROFILE.phoneDisplay}`}
              className="glass-card-glow inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-200 hover:text-emerald-300"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Asif Ansari"
              className="glass-card-glow inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-200 hover:text-teal-300"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Asif Ansari on LinkedIn"
              className="glass-card-glow inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-200 hover:text-sky-300"
            >
              <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Asif Ansari on GitHub"
              className="glass-card-glow inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-200 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.emailHref}
              aria-label="Email Asif Ansari"
              className="glass-card-glow inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-200 hover:text-purple-300"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-800/80 pt-6 text-xs text-slate-400 sm:flex-row lg:pr-16 xl:pr-0">
          <p>&copy; 2026 {PROFILE.name}. All rights reserved.</p>
          <p className="font-mono-code text-[11px] text-slate-500">
            Crafted with Next.js, TypeScript, Tailwind CSS &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
