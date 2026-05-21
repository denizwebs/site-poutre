import type { BeamInput, BeamResults } from "../lib/types/beam";
import { BeamForm } from "../components/simulation/BeamForm";
import { BeamVisualizer } from "../components/simulation/BeamVisualizer";
import { Disclaimer } from "../components/ui/Disclaimer";
import { MetricCard } from "../components/ui/MetricCard";
import { PageShell } from "../components/layout/PageShell";

interface SimulatorPageProps {
  input: BeamInput;
  results: BeamResults;
  onChange: (input: BeamInput) => void;
}

export function SimulatorPage({ input, results, onChange }: SimulatorPageProps) {
  return (
    <PageShell>
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.28em] text-cyanx/70">Simulateur</p>
        <h1 className="mt-2 font-display text-4xl font-semibold md:text-5xl">Modèle de poutre</h1>
      </div>
      <div className="grid gap-5 lg:grid-cols-[420px_1fr]">
        <BeamForm input={input} onChange={onChange} />
        <div className="space-y-5">
          <BeamVisualizer input={input} results={results} />
          <div className="grid gap-3 md:grid-cols-4">
            <MetricCard label="Moment max" value={`${results.maxMomentKnM} kN.m`} hint={`x=${results.maxMomentPositionM} m`} />
            <MetricCard label="V max" value={`${results.maxShearKn} kN`} tone="violet" />
            <MetricCard label="Flèche" value={`${results.deflectionMm} mm`} tone="green" />
            <MetricCard label="Diagnostic" value={results.diagnosis} tone={results.utilization > 1 ? "amber" : "cyan"} />
          </div>
          <Disclaimer />
        </div>
      </div>
    </PageShell>
  );
}
