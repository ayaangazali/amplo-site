"use client";

import { motion } from "motion/react";

const STAGES = [
  { label: "TODAY", human: 100, agent: 0, sub: "100 / 0", desc: "Status quo. Humans do everything." },
  { label: "MONTH 6", human: 70, agent: 30, sub: "70 / 30", desc: "Pilots in support, ops, finance." },
  { label: "MONTH 12-24", human: 10, agent: 90, sub: "90 / 10", desc: "Humans manage the fleet." },
];

export function MigrationTimeline() {
  return (
    <div className="grid md:grid-cols-3 gap-px bg-[var(--line)] border border-[var(--line)]">
      {STAGES.map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: i * 0.12, ease: "easeOut" }}
          className="bg-[var(--bg)] p-8 md:p-10 flex flex-col gap-6 min-h-[320px] relative"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] tracking-[0.2em] text-[var(--fg-mute)]">
              {String(i + 1).padStart(2, "0")} / 03
            </span>
            <span className="font-mono text-[11px] tracking-[0.2em] text-[var(--accent)]">{s.label}</span>
          </div>

          <div>
            <div className="font-display italic text-[64px] md:text-[80px] leading-[0.85] tracking-tight">
              {s.sub}
            </div>
            <div className="font-mono text-[10px] tracking-[0.18em] text-[var(--fg-mute)] mt-2">
              HUMAN / AGENT
            </div>
          </div>

          <div className="space-y-2 mt-auto">
            <div className="flex items-center gap-2 font-mono text-[10px]">
              <span className="w-14 text-[var(--fg-mute)] tracking-[0.16em]">HUMAN</span>
              <div className="flex-1 h-[3px] bg-[var(--line)]">
                <motion.div
                  className="h-full bg-[var(--fg-dim)]"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.human}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.2 + i * 0.12, ease: "easeOut" }}
                />
              </div>
              <span className="w-8 text-right text-[var(--fg)]">{s.human}</span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[10px]">
              <span className="w-14 text-[var(--fg-mute)] tracking-[0.16em]">AGENT</span>
              <div className="flex-1 h-[3px] bg-[var(--line)]">
                <motion.div
                  className="h-full bg-[var(--accent)]"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.agent}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.4 + i * 0.12, ease: "easeOut" }}
                />
              </div>
              <span className="w-8 text-right text-[var(--accent)]">{s.agent}</span>
            </div>
          </div>

          <p className="text-sm text-[var(--fg-dim)] leading-relaxed">{s.desc}</p>
        </motion.div>
      ))}
    </div>
  );
}
