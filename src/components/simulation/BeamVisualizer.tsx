import { motion } from "framer-motion";
import type { BeamInput, BeamResults } from "../../lib/types/beam";

interface BeamVisualizerProps {
  input: BeamInput;
  results: BeamResults;
}

export function BeamVisualizer({ input, results }: BeamVisualizerProps) {
  const width = 760;
  const height = 290;
  const startX = 78;
  const endX = width - 78;
  const beamY = 150;
  const scaleX = (x: number) => startX + (x / Math.max(input.lengthM, 0.5)) * (endX - startX);
  const maxDeflection = Math.max(results.deflectionMm, 1);
  const path = results.diagram
    .map((point, index) => {
      const x = scaleX(point.x);
      const y = beamY + point.deflectionShape * Math.min(34, maxDeflection * 1.2);
      return `${index === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <div className="glass-panel overflow-hidden rounded-xl p-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-semibold">Visualisation interactive</h2>
          <p className="text-sm text-white/45">Poutre, charges, réactions et déformation amplifiée.</p>
        </div>
        <span className="rounded-full border border-cyanx/20 bg-cyanx/10 px-3 py-1 text-xs text-cyanx">{input.lengthM.toFixed(1)} m</span>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" role="img" aria-label="Visualisation de la poutre">
        <defs>
          <linearGradient id="beam" x1="0" x2="1">
            <stop stopColor="#f8fbff" />
            <stop offset="0.45" stopColor="#7de7ff" />
            <stop offset="1" stopColor="#a78bfa" />
          </linearGradient>
          <filter id="softGlow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <rect x="18" y="24" width="724" height="230" rx="14" fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.08)" />
        <path d={path} fill="none" stroke="rgba(125,231,255,.2)" strokeWidth="16" strokeLinecap="round" />
        <motion.path
          d={path}
          fill="none"
          stroke="url(#beam)"
          strokeWidth="8"
          strokeLinecap="round"
          filter="url(#softGlow)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7 }}
        />
        {input.supportType !== "cantilever" ? (
          <>
            <polygon points={`${startX - 18},${beamY + 48} ${startX + 18},${beamY + 48} ${startX},${beamY + 12}`} fill="rgba(255,255,255,.78)" />
            <polygon points={`${endX - 18},${beamY + 48} ${endX + 18},${beamY + 48} ${endX},${beamY + 12}`} fill="rgba(255,255,255,.78)" />
          </>
        ) : (
          <rect x={startX - 26} y={beamY - 45} width="18" height="96" fill="rgba(255,255,255,.75)" />
        )}
        {input.distributedLoadKnM > 0 &&
          Array.from({ length: 12 }, (_, index) => {
            const x = startX + ((endX - startX) * index) / 11;
            return (
              <g key={x}>
                <line x1={x} y1="58" x2={x} y2="122" stroke="#7de7ff" strokeWidth="2" opacity=".65" />
                <path d={`M ${x - 5} 116 L ${x} 126 L ${x + 5} 116`} fill="#7de7ff" opacity=".75" />
              </g>
            );
          })}
        {input.pointLoads.map((load) => {
          const x = scaleX(load.positionM);
          return (
            <motion.g key={load.id} initial={{ y: -12, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
              <line x1={x} y1="42" x2={x} y2="128" stroke="#ffffff" strokeWidth="3" />
              <path d={`M ${x - 8} 116 L ${x} 132 L ${x + 8} 116`} fill="#ffffff" />
              <text x={x + 10} y="68" fill="rgba(255,255,255,.72)" fontSize="13">{load.magnitudeKn} kN</text>
            </motion.g>
          );
        })}
        <line x1={startX} y1={beamY + 84} x2={startX} y2={beamY + 30} stroke="#6ee7b7" strokeWidth="2" />
        <path d={`M ${startX - 6} ${beamY + 40} L ${startX} ${beamY + 28} L ${startX + 6} ${beamY + 40}`} fill="#6ee7b7" />
        <text x={startX + 12} y={beamY + 78} fill="rgba(255,255,255,.62)" fontSize="12">RA {results.reactions.leftKn} kN</text>
        {input.supportType !== "cantilever" && (
          <>
            <line x1={endX} y1={beamY + 84} x2={endX} y2={beamY + 30} stroke="#6ee7b7" strokeWidth="2" />
            <path d={`M ${endX - 6} ${beamY + 40} L ${endX} ${beamY + 28} L ${endX + 6} ${beamY + 40}`} fill="#6ee7b7" />
            <text x={endX - 86} y={beamY + 78} fill="rgba(255,255,255,.62)" fontSize="12">RB {results.reactions.rightKn} kN</text>
          </>
        )}
      </svg>
    </div>
  );
}
