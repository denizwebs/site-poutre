import {
  Area,
  CartesianGrid,
  ComposedChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { BeamResults } from "../../lib/types/beam";

interface ChartPanelProps {
  results: BeamResults;
  type: "shear" | "moment";
}

export function ChartPanel({ results, type }: ChartPanelProps) {
  const key = type === "shear" ? "shear" : "moment";
  const title = type === "shear" ? "Effort tranchant V(x)" : "Moment flechissant M(x)";
  const color = type === "shear" ? "#7de7ff" : "#a78bfa";
  const unit = type === "shear" ? "kN" : "kN.m";

  return (
    <div className="glass-panel rounded-xl p-5">
      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-semibold">{title}</h3>
          <p className="text-sm text-white/42">Survoler le diagramme pour lire les valeurs.</p>
        </div>
        <span className="text-xs text-white/45">{unit}</span>
      </div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={results.diagram} margin={{ top: 12, right: 12, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={`fill-${key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.34} />
                <stop offset="100%" stopColor={color} stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,.07)" strokeDasharray="3 8" />
            <XAxis dataKey="x" stroke="rgba(255,255,255,.35)" tickLine={false} axisLine={false} unit="m" />
            <YAxis stroke="rgba(255,255,255,.35)" tickLine={false} axisLine={false} width={54} />
            <Tooltip
              contentStyle={{
                background: "rgba(8,11,17,.92)",
                border: "1px solid rgba(255,255,255,.12)",
                borderRadius: 10,
                color: "#fff",
                backdropFilter: "blur(16px)",
              }}
              formatter={(value) => [`${Number(value).toFixed(2)} ${unit}`, title]}
              labelFormatter={(label) => `x = ${Number(label).toFixed(2)} m`}
            />
            <Area type="monotone" dataKey={key} stroke={color} strokeWidth={2.5} fill={`url(#fill-${key})`} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
