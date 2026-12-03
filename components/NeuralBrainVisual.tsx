"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BrainCircuit, Cpu, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NEURAL_NODES = [
  { cx: 64, cy: 108, delay: 0 },
  { cx: 356, cy: 108, delay: 0.4 },
  { cx: 48, cy: 230, delay: 0.8 },
  { cx: 372, cy: 230, delay: 1.2 },
  { cx: 88, cy: 344, delay: 0.6 },
  { cx: 332, cy: 344, delay: 1.0 },
];

export default function NeuralBrainVisual() {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[330px] items-center justify-center py-6 sm:max-w-[420px]">
      {/* Glowing circular background aura */}
      <div
        aria-hidden="true"
        className="absolute h-64 w-64 rounded-full bg-gradient-to-tr from-purple-600/35 via-indigo-500/25 to-sky-400/35 blur-3xl sm:h-88 sm:w-88"
      />

      {/* Rotating orbital ring */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
        className="absolute h-[290px] w-[290px] rounded-full border border-dashed border-purple-400/30 sm:h-[380px] sm:w-[380px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{ rotate: -360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        className="absolute h-[256px] w-[256px] rounded-full border border-sky-400/25 sm:h-[330px] sm:w-[330px]"
      />

      {/* SVG Neural Network Synapses */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 420"
        className="pointer-events-none absolute inset-0 h-full w-full"
        fill="none"
      >
        <defs>
          <linearGradient id="synapseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.65" />
          </linearGradient>
        </defs>
        {NEURAL_NODES.map((node, idx) => (
          <g key={idx}>
            <line
              x1={node.cx}
              y1={node.cy}
              x2={210}
              y2={210}
              stroke="url(#synapseGrad)"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            <motion.circle
              cx={node.cx}
              cy={node.cy}
              r={5}
              fill={idx % 2 === 0 ? "#a855f7" : "#38bdf8"}
              animate={{ scale: [1, 1.45, 1], opacity: [0.65, 1, 0.65] }}
              transition={{
                duration: 2.6,
                delay: node.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </g>
        ))}
      </svg>

      {/* Center Circular Profile Photo inside Glowing Purple-Blue Frame */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex aspect-square h-56 w-56 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-500/85 via-indigo-500/75 to-sky-400/85 p-[3px] shadow-[0_0_55px_-6px_rgba(139,92,246,0.72),0_0_28px_-4px_rgba(56,189,248,0.45)] sm:h-72 sm:w-72"
      >
        <div className="relative h-full w-full overflow-hidden rounded-full bg-[#050a18] ring-1 ring-white/20">
          <Image
            src={PROFILE.profileImage}
            alt={`${PROFILE.name} — ${PROFILE.fullTitle}`}
            fill
            priority
            sizes="(max-width: 640px) 224px, 288px"
            className="object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-purple-300/25"
          />
        </div>
      </motion.div>

      {/* Floating Neural Telemetry Badges */}
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="glass-card-glow absolute -top-1 right-2 z-20 flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-100 sm:right-0"
      >
        <BrainCircuit className="h-4 w-4 text-purple-400" />
        <span>AI &amp; ML</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="glass-card-glow absolute bottom-2 left-0 z-20 flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-100"
      >
        <Cpu className="h-4 w-4 text-sky-400" />
        <span>Full-Stack &amp; Mobile</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="glass-card-glow absolute right-2 bottom-6 z-20 hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium text-sky-200 sm:flex"
      >
        <Sparkles className="h-3.5 w-3.5 text-purple-300" />
        <span>MCA Graduate</span>
      </motion.div>
    </div>
  );
}
