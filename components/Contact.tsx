"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import SectionHeader from "./SectionHeader";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type SubmissionStatus =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "delivered"; text: string }
  | { kind: "fallback"; text: string; mailtoUrl: string }
  | { kind: "error"; text: string };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [status, setStatus] = useState<SubmissionStatus>({ kind: "idle" });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (values: FormState) => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (values.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(values.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (values.subject.trim().length < 3) {
      next.subject = "Please enter a subject (at least 3 characters).";
    }
    if (values.message.trim().length < 10) {
      next.message = "Please write at least 10 characters in your message.";
    }
    return next;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus({ kind: "submitting" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        delivered?: boolean;
        reason?: string;
        error?: string;
        message?: string;
        mailtoUrl?: string;
        fieldErrors?: Partial<Record<keyof FormState, string>>;
      };

      if (res.ok && data.delivered) {
        setStatus({
          kind: "delivered",
          text: data.message || "Your message has been delivered!",
        });
        setForm({ name: "", email: "", subject: "", message: "" });
        return;
      }

      if (data.fieldErrors) {
        setErrors(data.fieldErrors);
      }

      if (data.reason === "transport_unconfigured" && data.mailtoUrl) {
        setStatus({
          kind: "fallback",
          text:
            data.error ||
            "Direct email server transport is not configured yet, so your message was not sent automatically.",
          mailtoUrl: data.mailtoUrl,
        });
        return;
      }

      setStatus({
        kind: "error",
        text:
          data.error ||
          "Unable to send message right now. Please use Email Me, Call Me, or WhatsApp.",
      });
    } catch {
      setStatus({
        kind: "error",
        text: "Network error while submitting the form. Please contact directly using Email Me, Call Me, or WhatsApp.",
      });
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's Build Something"
          highlight="Intelligent Together"
          description="Seeking entry-level AI Engineer / Junior AI-ML Engineer opportunities in Delhi, India or remote. Feel free to call, message on WhatsApp, email, or connect on LinkedIn."
          icon={<Mail className="h-3.5 w-3.5 text-purple-300" aria-hidden="true" />}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Information Panel */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-card-glow flex flex-col justify-between rounded-2xl p-7 sm:p-8 lg:col-span-5"
          >
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                Direct Contact
              </h3>
              <p className="mt-2.5 flex items-center gap-2 text-sm text-slate-300">
                <MapPin className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </p>

              <div className="mt-6 space-y-3.5">
                {/* Phone */}
                <a
                  href={PROFILE.phoneHref}
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/60 p-4 transition hover:border-emerald-400/50"
                >
                  <div>
                    <span className="font-mono-code block text-xs text-slate-400 uppercase">
                      Phone
                    </span>
                    <span className="mt-1.5 flex items-center gap-2.5 text-sm font-medium text-emerald-300">
                      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{PROFILE.phoneDisplay}</span>
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-emerald-300">
                    Call &rarr;
                  </span>
                </a>

                {/* Email */}
                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-code text-xs text-slate-400 uppercase">
                      Email
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-slate-200 transition hover:border-purple-400 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={PROFILE.emailHref}
                    className="mt-2 flex items-center gap-2.5 text-sm font-medium text-sky-300 hover:text-sky-200 hover:underline break-all"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-purple-400" />
                    <span>{PROFILE.email}</span>
                  </a>
                </div>

                {/* LinkedIn */}
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/60 p-4 transition hover:border-sky-400/50"
                >
                  <div>
                    <span className="font-mono-code block text-xs text-slate-400 uppercase">
                      LinkedIn
                    </span>
                    <span className="mt-1.5 flex items-center gap-2.5 text-sm font-medium text-slate-100">
                      <LinkedInIcon className="h-4 w-4 shrink-0 text-sky-400" />
                      <span>My LinkedIn Profile</span>
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-sky-300">
                    Open &rarr;
                  </span>
                </a>

                {/* GitHub */}
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/60 p-4 transition hover:border-purple-400/50"
                >
                  <div>
                    <span className="font-mono-code block text-xs text-slate-400 uppercase">
                      GitHub
                    </span>
                    <span className="mt-1.5 flex items-center gap-2.5 text-sm font-medium text-slate-100">
                      <GitHubIcon className="h-4 w-4 shrink-0 text-purple-300" />
                      <span>github.com/asifansari8755</span>
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-purple-300">
                    Open &rarr;
                  </span>
                </a>
              </div>

              {/* Quick Action Buttons: Call Me, WhatsApp, Email Me */}
              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-3 py-2.5 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-500/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Call Me</span>
                </a>

                <a
                  href={PROFILE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-teal-400/35 bg-teal-500/15 px-3 py-2.5 text-xs font-semibold text-teal-200 transition hover:bg-teal-500/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={PROFILE.emailHref}
                  className="gradient-border-btn inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Email Me</span>
                </a>
              </div>
            </div>

            <div className="mt-7 border-t border-slate-800/80 pt-5">
              <p className="text-xs text-slate-400">
                Preferred roles: {PROFILE.preferredRoles}
              </p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="glass-card-glow rounded-2xl p-7 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-semibold tracking-wider text-slate-200 uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full rounded-xl border border-slate-700/80 bg-[#050a18]/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-purple-400 focus:ring-2 focus:ring-purple-500/25 focus:outline-none"
                  />
                  {errors.name ? (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-semibold tracking-wider text-slate-200 uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full rounded-xl border border-slate-700/80 bg-[#050a18]/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-purple-400 focus:ring-2 focus:ring-purple-500/25 focus:outline-none"
                  />
                  {errors.email ? (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-semibold tracking-wider text-slate-200 uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (errors.subject)
                      setErrors({ ...errors, subject: undefined });
                  }}
                  placeholder="Job opportunity, interview, or collaboration"
                  aria-invalid={Boolean(errors.subject)}
                  className="w-full rounded-xl border border-slate-700/80 bg-[#050a18]/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-purple-400 focus:ring-2 focus:ring-purple-500/25 focus:outline-none"
                />
                {errors.subject ? (
                  <p role="alert" className="mt-1.5 text-xs text-rose-400">
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-semibold tracking-wider text-slate-200 uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message)
                      setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Tell me about the opportunity or project..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full resize-y rounded-xl border border-slate-700/80 bg-[#050a18]/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-purple-400 focus:ring-2 focus:ring-purple-500/25 focus:outline-none"
                />
                {errors.message ? (
                  <p role="alert" className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {/* Honest Submission Feedback States */}
              {status.kind === "delivered" ? (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-xl border border-emerald-400/40 bg-emerald-500/10 p-4 text-sm text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <span>{status.text}</span>
                </div>
              ) : null}

              {status.kind === "fallback" ? (
                <div
                  role="status"
                  className="space-y-3 rounded-xl border border-amber-400/40 bg-amber-500/10 p-4 text-sm text-amber-100"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                    <div>
                      <p className="font-semibold">
                        Message Not Sent Automatically
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-amber-200/90">
                        {status.text} Click below to open your email client with
                        your pre-filled message to {PROFILE.email}.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={status.mailtoUrl}
                      className="inline-flex items-center gap-2 rounded-lg border border-amber-300/50 bg-amber-400/20 px-4 py-2 text-xs font-semibold text-amber-100 transition hover:bg-amber-400/30"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Open Email Client to Send</span>
                    </a>
                    <a
                      href={PROFILE.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-teal-400/40 bg-teal-500/20 px-4 py-2 text-xs font-semibold text-teal-100 transition hover:bg-teal-500/30"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>Message on WhatsApp</span>
                    </a>
                  </div>
                </div>
              ) : null}

              {status.kind === "error" ? (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-xl border border-rose-400/40 bg-rose-500/10 p-4 text-sm text-rose-200"
                >
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                  <span>{status.text}</span>
                </div>
              ) : null}

              <button
                type="submit"
                disabled={status.kind === "submitting"}
                className="gradient-border-btn inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status.kind === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Validating &amp; Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
