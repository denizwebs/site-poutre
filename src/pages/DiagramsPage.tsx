import { ChartPanel } from "../components/charts/ChartPanel";
import { PageShell } from "../components/layout/PageShell";
import { MetricCard } from "../components/ui/MetricCard";
import type { BeamResults } from "../lib/types/beam";

export function DiagramsPage({ results }: { results: BeamResults }) {
  return (
    <PageShell>
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.28em] text-cyanx/70">Diagrammes</p>
        <h1 className="mt-2 font-display text-4xl font-semibold md:text-5xl">Lecture des efforts internes</h1>
      </div>
      <div className="mb-5 grid gap-3 md:grid-cols-3">
        <MetricCard label="Moment maximal" value={`${results.maxMomentKnM} kN.m`} hint={`Position critique ${results.maxMomentPositionM} m`} />
        <MetricCard label="Effort tranchant maximal" value={`${results.maxShearKn} kN`} tone="violet" />
        <MetricCard label="Charge totale" value={`${results.totalLoadKn} kN`} tone="green" />
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <ChartPanel results={results} type="shear" />
        <ChartPanel results={results} type="moment" />
      </div>
    </PageShell>
  );
}
