"use client";

/**
 * Custom SVG diagrams for the four solution pillars.
 * Style: hairline strokes, acid-green accents, mono labels, editorial.
 */

const STROKE = "#2a2924";
const FG = "#8a8680";
const ACCENT = "#d6ff3a";
const DIM = "#4a4742";

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="relative aspect-[5/4] w-full rounded-none border border-[var(--line)] bg-[var(--bg-2)]/60 overflow-hidden">
      <div className="absolute top-0 inset-x-0 flex items-center justify-between px-4 py-2 border-b border-[var(--line)]">
        <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--fg-mute)]">
          {label}
        </span>
        <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--accent)]">◉ LIVE</span>
      </div>
      <div className="pt-9 px-5 pb-5 h-full">{children}</div>
    </div>
  );
}

export function EvaluateVisual() {
  const rows = [
    { role: "Account Executive", score: 0.78, citations: 14 },
    { role: "Junior Recruiter", score: 0.91, citations: 22 },
    { role: "L1 Support", score: 0.96, citations: 31 },
    { role: "Sales Engineer", score: 0.62, citations: 9 },
  ];
  return (
    <Frame label="Role · Replaceability Score">
      <div className="space-y-3 font-mono text-[11px]">
        {rows.map((r, i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="w-32 text-[var(--fg-dim)] truncate">{r.role}</span>
            <div className="flex-1 h-[6px] bg-[var(--line)] relative">
              <div
                className="absolute inset-y-0 left-0 bg-[var(--accent)]"
                style={{ width: `${r.score * 100}%` }}
              />
            </div>
            <span className="w-10 text-right text-[var(--fg)]">
              {(r.score * 100).toFixed(0)}
            </span>
            <span className="w-12 text-right text-[var(--fg-mute)]">[{r.citations}]</span>
          </div>
        ))}
        <div className="pt-3 mt-3 border-t border-[var(--line)] text-[var(--fg-mute)] text-[10px] tracking-[0.16em]">
          CITED FROM &nbsp;·&nbsp; SLACK &nbsp;·&nbsp; JIRA &nbsp;·&nbsp; GITHUB &nbsp;·&nbsp; LINEAR &nbsp;·&nbsp; NOTION
        </div>
      </div>
    </Frame>
  );
}

export function ReplaceVisual() {
  return (
    <Frame label="Digital Employee · Onboarded">
      <div className="grid grid-cols-2 gap-4 h-full">
        <div className="border border-[var(--line)] p-4 flex flex-col justify-between">
          <div>
            <div className="font-mono text-[10px] tracking-[0.18em] text-[var(--fg-mute)]">
              EMPLOYEE.A-417
            </div>
            <div className="font-display italic text-2xl mt-2">Amelia</div>
            <div className="font-mono text-[10px] text-[var(--fg-dim)] mt-1">
              role · L2 Support
            </div>
          </div>
          <svg viewBox="0 0 80 80" className="w-16 h-16 mt-2">
            <circle cx="40" cy="40" r="38" fill="none" stroke={STROKE} />
            <circle cx="40" cy="32" r="10" fill="none" stroke={ACCENT} strokeWidth="1.4" />
            <path d="M 18 64 C 18 50, 62 50, 62 64" fill="none" stroke={ACCENT} strokeWidth="1.4" />
            <circle cx="64" cy="20" r="4" fill={ACCENT} />
          </svg>
        </div>
        <div className="border border-[var(--line)] p-4 flex flex-col gap-2 font-mono text-[10px]">
          <div className="text-[var(--fg-mute)] tracking-[0.16em]">INBOX · amelia@co.io</div>
          {[
            ["09:14", "ack: invoice routing"],
            ["09:31", "draft: refund policy v3"],
            ["10:02", "esc → human: legal"],
            ["10:47", "merged: pr #4421"],
          ].map(([t, m], i) => (
            <div key={i} className="flex gap-2 border-b border-[var(--line-soft)] pb-1.5">
              <span className="text-[var(--fg-mute)] w-10">{t}</span>
              <span className="text-[var(--fg-dim)] truncate">{m}</span>
            </div>
          ))}
          <div className="mt-auto text-[var(--accent)] tracking-[0.16em]">42 ACTIONS / 24h</div>
        </div>
      </div>
    </Frame>
  );
}

export function CoordinateVisual() {
  return (
    <Frame label="Agent-to-Agent Protocol">
      <svg viewBox="0 0 360 240" className="w-full h-full">
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={ACCENT} />
          </marker>
        </defs>
        {/* three agents */}
        {[
          { x: 60, y: 120, label: "AGENT.A" },
          { x: 180, y: 60, label: "AGENT.B" },
          { x: 300, y: 120, label: "AGENT.C" },
        ].map((a, i) => (
          <g key={i}>
            <rect x={a.x - 40} y={a.y - 24} width="80" height="48" fill="none" stroke={STROKE} />
            <rect x={a.x - 40} y={a.y - 24} width="80" height="14" fill={STROKE} />
            <text x={a.x} y={a.y - 13} textAnchor="middle" fontSize="9" fill={FG} className="font-mono" letterSpacing="0.18em">
              {a.label}
            </text>
            <circle cx={a.x} cy={a.y + 4} r="6" fill={ACCENT} />
          </g>
        ))}
        {/* messages */}
        <g stroke={ACCENT} strokeWidth="1" fill="none">
          <path d="M 100 110 C 130 80, 150 70, 180 70" markerEnd="url(#arrow)" />
          <path d="M 220 80 C 250 95, 270 105, 300 110" markerEnd="url(#arrow)" />
          <path d="M 280 140 C 200 180, 130 175, 80 140" markerEnd="url(#arrow)" strokeDasharray="3 3" />
        </g>
        {/* protocol packet */}
        <g transform="translate(160 150)">
          <rect x="0" y="0" width="120" height="56" fill="none" stroke={STROKE} />
          <text x="6" y="14" fontSize="8" fill={DIM} className="font-mono" letterSpacing="0.14em">A2A · v1</text>
          <text x="6" y="28" fontSize="8" fill={FG} className="font-mono">capability:refund.process</text>
          <text x="6" y="40" fontSize="8" fill={FG} className="font-mono">scope:read+act</text>
          <text x="6" y="52" fontSize="8" fill={ACCENT} className="font-mono">signed ✓</text>
        </g>
      </svg>
    </Frame>
  );
}

export function AuditVisual() {
  const lines = [
    ["10:02:14", "AGENT.A", "READ", "doc/contract-2417.pdf"],
    ["10:02:18", "AGENT.A", "DRAFT", "reply → vendor"],
    ["10:02:21", "SHADOW", "→ human@co.io"],
    ["10:02:55", "AGENT.A", "SEND", "approved by policy.v3"],
    ["10:03:02", "LEDGER", "hash 0x9af…b21"],
  ];
  return (
    <Frame label="Audit Ledger · Append-only">
      <div className="font-mono text-[10px] space-y-1.5">
        {lines.map((l, i) => (
          <div key={i} className="flex gap-3 border-b border-[var(--line-soft)] pb-1">
            <span className="text-[var(--fg-mute)] w-16">{l[0]}</span>
            <span className={l[1] === "SHADOW" ? "text-[var(--accent)] w-16" : "text-[var(--fg-dim)] w-16"}>
              {l[1]}
            </span>
            <span className="text-[var(--fg-dim)] w-12">{l[2]}</span>
            <span className="text-[var(--fg)] truncate">{l[3]}</span>
          </div>
        ))}
        <div className="flex items-center justify-between pt-3 mt-2 border-t border-[var(--line)]">
          <span className="text-[var(--fg-mute)] tracking-[0.18em]">SOC2 · ISO 27001 · IMMUTABLE</span>
          <span className="text-[var(--accent)] tracking-[0.18em]">VERIFIED</span>
        </div>
      </div>
    </Frame>
  );
}
