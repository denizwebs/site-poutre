import { motion } from "framer-motion";

interface MetricCardProps {
  label: string;
  value: string;
  hint?: string;
  tone?: "cyan" | "violet" | "green" | "amber";
}

const tones = {
  cyan: "from-cyanx/18 to-white/[0.03] text-cyanx",
  violet: "from-violetx/18 to-white/[0.03] text-violetx",
  green: "from-emerald-300/18 to-white/[0.03] text-emerald-200",
  amber: "from-amber-300/18 to-white/[0.03] text-amber-200",
};

export function MetricCard({ label, value, hint, tone = "cyan" }: MetricCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-xl border border-white/10 bg-gradient-to-br p-4 ${tones[tone]}`}
    >
      <div className="text-xs uppercase text-white/42">{label}</div>
      <div className="mt-2 font-display text-2xl font-semibold text-white">{value}</div>
      {hint ? <div className="mt-1 text-xs text-white/42">{hint}</div> : null}
    </motion.div>
  );
}
