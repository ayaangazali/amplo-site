"use client";

import { motion } from "motion/react";

/**
 * Hero visual — agent network. Nodes pulse, connections draw in.
 */
export function AgentNetwork({ className = "" }: { className?: string }) {
  const nodes = [
    { x: 80, y: 90, r: 8, label: "FIN" },
    { x: 200, y: 50, r: 6, label: "OPS" },
    { x: 320, y: 110, r: 10, label: "ENG" },
    { x: 130, y: 220, r: 6, label: "HR" },
    { x: 260, y: 240, r: 9, label: "SALES" },
    { x: 350, y: 320, r: 7, label: "LEGAL" },
    { x: 110, y: 340, r: 8, label: "DATA" },
    { x: 230, y: 380, r: 6, label: "BIZ" },
  ];
  const edges: [number, number][] = [
    [0, 1], [1, 2], [0, 3], [2, 4], [3, 4],
    [4, 5], [3, 6], [6, 7], [4, 7], [2, 5],
    [1, 4], [0, 6],
  ];

  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 420 440" className="w-full h-full">
        <defs>
          <radialGradient id="node-g" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d6ff3a" />
            <stop offset="100%" stopColor="#647a18" />
          </radialGradient>
          <linearGradient id="line-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d6ff3a" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#d6ff3a" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* hairline frame */}
        <rect x="0.5" y="0.5" width="419" height="439" fill="none" stroke="#1c1b18" strokeWidth="1" />
        <line x1="0" y1="36" x2="420" y2="36" stroke="#1c1b18" />
        <text x="14" y="24" className="font-mono" fontSize="10" fill="#4a4742" letterSpacing="0.18em">
          A2A NETWORK · LIVE
        </text>
        <text x="406" y="24" textAnchor="end" className="font-mono" fontSize="10" fill="#d6ff3a" letterSpacing="0.18em">
          ◉
        </text>

        {/* edges */}
        {edges.map(([a, b], i) => {
          const A = nodes[a];
          const B = nodes[b];
          return (
            <motion.line
              key={i}
              x1={A.x}
              y1={A.y}
              x2={B.x}
              y2={B.y}
              stroke="url(#line-g)"
              strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.6 + i * 0.06, ease: "easeOut" }}
            />
          );
        })}

        {/* moving packets */}
        {edges.slice(0, 5).map(([a, b], i) => {
          const A = nodes[a];
          const B = nodes[b];
          return (
            <motion.circle
              key={`p-${i}`}
              r="2"
              fill="#d6ff3a"
              initial={{ cx: A.x, cy: A.y, opacity: 0 }}
              animate={{
                cx: [A.x, B.x],
                cy: [A.y, B.y],
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                duration: 2.4,
                delay: 1.5 + i * 0.4,
                repeat: Infinity,
                repeatDelay: 1.2,
                ease: "easeInOut",
              }}
            />
          );
        })}

        {/* nodes */}
        {nodes.map((n, i) => (
          <motion.g
            key={i}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.08, ease: "easeOut" }}
          >
            <circle cx={n.x} cy={n.y} r={n.r + 8} fill="#d6ff3a" opacity="0.06" />
            <circle cx={n.x} cy={n.y} r={n.r} fill="url(#node-g)" />
            <circle cx={n.x} cy={n.y} r={n.r + 2} fill="none" stroke="#d6ff3a" strokeWidth="0.5" opacity="0.4" />
            <text
              x={n.x + n.r + 6}
              y={n.y + 3}
              className="font-mono"
              fontSize="9"
              fill="#8a8680"
              letterSpacing="0.12em"
            >
              {n.label}
            </text>
          </motion.g>
        ))}

        {/* corner ticks */}
        <g stroke="#1c1b18" strokeWidth="1">
          <path d="M 10 10 L 24 10 M 10 10 L 10 24" />
          <path d="M 410 10 L 396 10 M 410 10 L 410 24" />
          <path d="M 10 430 L 24 430 M 10 430 L 10 416" />
          <path d="M 410 430 L 396 430 M 410 430 L 410 416" />
        </g>

        {/* readout */}
        <text x="14" y="425" className="font-mono" fontSize="9" fill="#4a4742" letterSpacing="0.16em">
          NODES 08 · LINKS 12 · LATENCY 42ms
        </text>
      </svg>
    </div>
  );
}
