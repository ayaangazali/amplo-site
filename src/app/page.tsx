"use client";

import { motion } from "motion/react";
import { AgentNetwork } from "@/components/visuals/AgentNetwork";
import {
  EvaluateVisual,
  ReplaceVisual,
  CoordinateVisual,
  AuditVisual,
} from "@/components/visuals/Pillars";
import { MigrationTimeline } from "@/components/visuals/MigrationTimeline";
import { Reveal } from "@/components/Reveal";

const PROBLEMS = [
  {
    n: "01",
    title: "No institutional memory.",
    body: "Off-the-shelf agents don't know your Slack threads, your Jira backlog, your tribal knowledge. They start every conversation from zero.",
  },
  {
    n: "02",
    title: "Coordination is broken.",
    body: "Multi-agent systems hallucinate, leak context, and fight over scope. There's no common protocol. Everyone is rolling their own.",
  },
  {
    n: "03",
    title: "Zero audit trail.",
    body: "Executives don't trust autonomous agents because they can't see what they did, why they did it, or who signed off. So adoption stalls.",
  },
];

const PILLARS = [
  {
    n: "01",
    kicker: "Evaluate",
    title: "Score every role on cited evidence.",
    body: "Amplo ingests Slack, Jira, GitHub, Linear, Notion, and your data warehouse. It produces a replaceability score per role with citations to the actual artifacts. No vibes. No black box.",
    bullets: ["Per-role replaceability score", "Cited from real systems", "Updates as your company changes"],
    visual: <EvaluateVisual />,
  },
  {
    n: "02",
    kicker: "Replace",
    title: "Spin up a digital employee with a real inbox.",
    body: "Trained on the predecessor's complete work history. Real email address. Real Slack handle. Owns outcomes, not tasks. Starts at L1, gets promoted.",
    bullets: ["Real email + chat identity", "Outcome-owned, not task-routed", "Trained on predecessor's full history"],
    visual: <ReplaceVisual />,
  },
  {
    n: "03",
    kicker: "Coordinate",
    title: "Open Agent-to-Agent protocol. No lock-in.",
    body: "Agents talk over Google's open A2A standard. Scopes are signed. Capabilities are declared. Your finance agent and your support agent speak the same language — even if they're built by different vendors.",
    bullets: ["A2A standard compliant", "Signed capability scopes", "Mix vendors, no rework"],
    visual: <CoordinateVisual />,
  },
  {
    n: "04",
    kicker: "Audit",
    title: "Every action shadow-copied. One trail.",
    body: "Every read, draft, and send is shadow-copied to a human inbox and hashed into an append-only ledger. SOC 2 and ISO 27001 ready out of the box. Your compliance team sleeps at night.",
    bullets: ["Shadow inbox per agent", "Append-only signed ledger", "SOC 2 / ISO 27001 ready"],
    visual: <AuditVisual />,
  },
];

export default function Home() {
  return (
    <main className="relative">
      {/* NAV */}
      <header className="fixed top-0 inset-x-0 z-40 border-b border-[var(--line)] backdrop-blur-md bg-[var(--bg)]/70">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10 h-14 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5">
            <Mark className="h-5 w-5" />
            <span className="font-display italic text-[19px] tracking-tight">Amplo</span>
            <span className="font-mono text-[10px] tracking-[0.18em] text-[var(--fg-mute)] ml-1">
              ◉ AGENTIC OS · v0.4
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-8 font-mono text-[11px] tracking-[0.16em] text-[var(--fg-dim)] uppercase">
            <a href="#problem" className="hover:text-[var(--fg)] transition">Problem</a>
            <a href="#solution" className="hover:text-[var(--fg)] transition">Solution</a>
            <a href="#migration" className="hover:text-[var(--fg)] transition">Migration</a>
            <a href="#proof" className="hover:text-[var(--fg)] transition">Proof</a>
          </nav>
          <a
            href="#cta"
            className="btn-primary px-4 py-2 text-[12px] tracking-[0.04em]"
          >
            Get a demo →
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="relative pt-28 md:pt-36 pb-24 md:pb-32 overflow-hidden border-b border-[var(--line)]">
        <div className="hero-grid absolute inset-0 -z-10" aria-hidden />
        <div className="orb absolute -top-32 -left-32 w-[640px] h-[640px] -z-10" aria-hidden />
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="grid md:grid-cols-12 gap-12 items-end">
            <div className="md:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="flex items-center gap-3 mb-10"
              >
                <span className="relative inline-block h-2 w-2 rounded-full bg-[var(--accent)] pulse-dot" />
                <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--fg-dim)]">
                  Operating system · for the agentic enterprise
                </span>
              </motion.div>

              <h1 className="font-display text-[56px] md:text-[104px] leading-[0.9] tracking-[-0.03em]">
                <RevealLine delay={0.1}>
                  <span>Fire the </span>
                  <span className="italic text-[var(--accent)]">future.</span>
                </RevealLine>
                <RevealLine delay={0.25}>
                  <span>Hire it back </span>
                  <span className="italic">smarter.</span>
                </RevealLine>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.55, ease: "easeOut" }}
                className="mt-10 max-w-[560px] text-[17px] md:text-[19px] leading-relaxed text-[var(--fg-dim)]"
              >
                Amplo migrates your company from <span className="text-[var(--fg)]">100% human</span> to{" "}
                <span className="text-[var(--fg)]">90/10 agentic</span>. Digital employees do the work.
                Humans do the judgment. Audit-grade by default.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.7, ease: "easeOut" }}
                className="mt-10 flex flex-wrap items-center gap-3"
              >
                <a href="#cta" className="btn-primary px-6 py-3.5 text-[13px] tracking-[0.04em]">
                  Get a demo →
                </a>
                <a href="#solution" className="btn-ghost px-6 py-3.5 text-[13px] tracking-[0.04em]">
                  See how it works
                </a>
              </motion.div>

              <motion.dl
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1, ease: "easeOut" }}
                className="mt-16 grid grid-cols-3 gap-6 max-w-[480px] border-t border-[var(--line)] pt-6"
              >
                <Stat k="$28K" v="Early revenue" />
                <Stat k="A2A" v="Native protocol" />
                <Stat k="90/10" v="Target ratio" />
              </motion.dl>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
              className="md:col-span-5"
            >
              <AgentNetwork />
            </motion.div>
          </div>
        </div>

        {/* trust strip */}
        <div className="mt-24 md:mt-32 border-t border-[var(--line)]">
          <div className="overflow-hidden py-6">
            <div className="marquee-track flex gap-12 whitespace-nowrap font-mono text-[11px] tracking-[0.22em] text-[var(--fg-mute)] uppercase">
              {Array.from({ length: 2 }).flatMap((_, i) =>
                [
                  "◉ trained on slack",
                  "◉ trained on jira",
                  "◉ trained on github",
                  "◉ trained on linear",
                  "◉ trained on notion",
                  "◉ trained on gmail",
                  "◉ trained on hubspot",
                  "◉ trained on snowflake",
                ].map((t, j) => (
                  <span key={`${i}-${j}`}>{t}</span>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section id="problem" className="border-b border-[var(--line)] py-24 md:py-32">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <Reveal>
            <SectionHeader index="01" kicker="The problem" />
          </Reveal>
          <div className="grid md:grid-cols-12 gap-12 mt-12">
            <div className="md:col-span-5">
              <Reveal delay={0.1}>
                <h2 className="font-display text-[44px] md:text-[68px] leading-[0.95] tracking-tight">
                  Agents fail enterprises for <span className="italic text-[var(--accent)]">three reasons.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-8 max-w-md text-[var(--fg-dim)] leading-relaxed">
                  Pilots stall. Boards get nervous. The promise is real, the execution is not. Here's why.
                </p>
              </Reveal>
            </div>
            <div className="md:col-span-7 space-y-px bg-[var(--line)] border border-[var(--line)]">
              {PROBLEMS.map((p, i) => (
                <motion.article
                  key={p.n}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="bg-[var(--bg)] p-8 md:p-10 flex gap-6 lift hover:bg-[var(--bg-2)]"
                >
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[var(--accent)] shrink-0 mt-1">
                    {p.n}
                  </span>
                  <div>
                    <h3 className="font-display text-[24px] md:text-[28px] leading-tight">{p.title}</h3>
                    <p className="mt-3 text-[15px] text-[var(--fg-dim)] leading-relaxed max-w-lg">{p.body}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section id="solution" className="border-b border-[var(--line)] py-24 md:py-32">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <Reveal>
            <SectionHeader index="02" kicker="The solution" />
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="mt-10 font-display text-[44px] md:text-[68px] leading-[0.95] tracking-tight max-w-4xl">
              Four pillars. <span className="italic text-[var(--accent)]">One operating system.</span>
            </h2>
          </Reveal>

          <div className="mt-20 space-y-24 md:space-y-28">
            {PILLARS.map((p, i) => {
              const reverse = i % 2 === 1;
              return (
                <div
                  key={p.n}
                  className={`grid md:grid-cols-12 gap-10 md:gap-16 items-center ${
                    reverse ? "md:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <Reveal delay={0.05} className="md:col-span-6">
                    <div className="font-mono text-[11px] tracking-[0.22em] text-[var(--fg-mute)] flex items-center gap-3">
                      <span>{p.n} / 04</span>
                      <span className="h-px w-10 bg-[var(--line)]" />
                      <span className="text-[var(--accent)]">{p.kicker.toUpperCase()}</span>
                    </div>
                    <h3 className="mt-5 font-display text-[36px] md:text-[52px] leading-[0.98] tracking-tight">
                      {p.title}
                    </h3>
                    <p className="mt-6 text-[16px] md:text-[17px] text-[var(--fg-dim)] leading-relaxed max-w-md">
                      {p.body}
                    </p>
                    <ul className="mt-8 space-y-2.5 font-mono text-[12px] tracking-[0.04em]">
                      {p.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-3">
                          <span className="text-[var(--accent)] mt-[3px]">→</span>
                          <span className="text-[var(--fg)]">{b}</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                  <Reveal delay={0.15} className="md:col-span-6">
                    {p.visual}
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MIGRATION */}
      <section id="migration" className="border-b border-[var(--line)] py-24 md:py-32 relative">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <Reveal>
            <SectionHeader index="03" kicker="The migration" />
          </Reveal>
          <div className="grid md:grid-cols-12 gap-10 mt-10 mb-14">
            <div className="md:col-span-7">
              <Reveal delay={0.1}>
                <h2 className="font-display text-[44px] md:text-[72px] leading-[0.92] tracking-tight">
                  From 100/0 to <span className="italic text-[var(--accent)]">90/10.</span>
                  <br />
                  In 12 to 24 months.
                </h2>
              </Reveal>
            </div>
            <div className="md:col-span-5 md:pt-3">
              <Reveal delay={0.2}>
                <p className="text-[var(--fg-dim)] leading-relaxed">
                  Not a chatbot. Not augmentation. A staged role-by-role migration where humans
                  end up doing the 10% that needs judgment — and managing the fleet that does
                  the rest.
                </p>
              </Reveal>
            </div>
          </div>
          <Reveal delay={0.3}>
            <MigrationTimeline />
          </Reveal>
        </div>
      </section>

      {/* PROOF */}
      <section id="proof" className="border-b border-[var(--line)] py-32 md:py-44 relative overflow-hidden">
        <div className="orb absolute top-1/2 right-[-200px] w-[700px] h-[700px] -translate-y-1/2 -z-10 opacity-60" aria-hidden />
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10 grid md:grid-cols-12 gap-10 items-end">
          <div className="md:col-span-7">
            <Reveal>
              <SectionHeader index="04" kicker="The proof" />
            </Reveal>
            <Reveal delay={0.1}>
              <div className="stat-num text-[180px] md:text-[280px] mt-8 text-[var(--accent)]">
                $28K
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="font-mono text-[11px] tracking-[0.22em] text-[var(--fg-mute)] uppercase mt-2">
                in revenue · from early customers · pre-launch
              </div>
            </Reveal>
          </div>
          <div className="md:col-span-5">
            <Reveal delay={0.25}>
              <p className="text-[20px] md:text-[22px] leading-snug font-display italic">
                &ldquo;Amplo replaced our entire L1 support tier in six weeks. The audit ledger
                is what got it past our CISO.&rdquo;
              </p>
              <div className="mt-6 font-mono text-[11px] tracking-[0.18em] text-[var(--fg-mute)] uppercase">
                ─ Head of Operations · Series B SaaS
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section id="cta" className="relative border-b border-[var(--line)] py-32 md:py-44 overflow-hidden">
        <div className="hero-grid absolute inset-0 -z-10 opacity-50" aria-hidden />
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10 text-center">
          <Reveal>
            <div className="font-mono text-[11px] tracking-[0.22em] text-[var(--accent)] uppercase">
              ◉ Now onboarding · 6 design partners
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-display text-[56px] md:text-[120px] leading-[0.9] tracking-[-0.03em]">
              Fire the future.
              <br />
              <span className="italic text-[var(--accent)]">Hire it back smarter.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-10 max-w-xl mx-auto text-[var(--fg-dim)] leading-relaxed">
              Talk to the team. We'll evaluate your roles in 5 days, propose a migration plan,
              and show you the audit trail. No sales theater.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-12 flex flex-wrap justify-center gap-3">
              <a
                href="mailto:hello@amplo.so?subject=Demo%20request"
                className="btn-primary px-7 py-4 text-[13px] tracking-[0.04em]"
              >
                Book a demo →
              </a>
              <a
                href="#solution"
                className="btn-ghost px-7 py-4 text-[13px] tracking-[0.04em]"
              >
                Re-read the pillars
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10 grid md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <Mark className="h-4 w-4" />
              <span className="font-display italic text-[18px]">Amplo</span>
            </div>
            <p className="mt-4 text-[var(--fg-mute)] text-sm max-w-xs leading-relaxed">
              Operating system for the agentic enterprise. Built for boards, CISOs, and the people
              still doing the 10%.
            </p>
          </div>
          <div className="md:col-span-7 grid grid-cols-3 gap-6 font-mono text-[11px] tracking-[0.18em] uppercase text-[var(--fg-dim)]">
            <FooterCol title="Product" links={["Solution", "Migration", "Proof", "Pricing"]} />
            <FooterCol title="Company" links={["About", "Careers", "Press", "Contact"]} />
            <FooterCol title="Legal" links={["Security", "Privacy", "Terms", "DPA"]} />
          </div>
          <div className="md:col-span-12 flex flex-col md:flex-row md:items-center md:justify-between gap-3 mt-12 pt-6 border-t border-[var(--line)]">
            <span className="font-mono text-[10px] tracking-[0.22em] text-[var(--fg-mute)] uppercase">
              © {new Date().getFullYear()} Amplo Labs · Made for the 10%
            </span>
            <span className="font-mono text-[10px] tracking-[0.22em] text-[var(--fg-mute)] uppercase">
              ◉ All systems nominal
            </span>
          </div>
        </div>
      </footer>
    </main>
  );
}

/* ─────────────────────── helpers ─────────────────────── */

function SectionHeader({ index, kicker }: { index: string; kicker: string }) {
  return (
    <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.22em] uppercase">
      <span className="text-[var(--fg-mute)]">§ {index}</span>
      <span className="h-px w-12 bg-[var(--line)]" />
      <span className="text-[var(--accent)]">{kicker}</span>
    </div>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="font-display italic text-[26px] md:text-[30px] leading-none tracking-tight text-[var(--fg)]">
        {k}
      </dt>
      <dd className="mt-2 font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--fg-mute)]">{v}</dd>
    </div>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <div className="text-[var(--fg)] mb-3">{title}</div>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="hover:text-[var(--accent)] transition">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function RevealLine({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.85, delay, ease: [0.22, 0.7, 0.2, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M3 21 L12 3 L21 21 M7 14 L17 14"
        stroke="#d6ff3a"
        strokeWidth="1.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
