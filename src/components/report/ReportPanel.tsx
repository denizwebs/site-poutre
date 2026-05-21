import { Printer } from "lucide-react";
import { materials } from "../../data/materials";
import type { BeamInput, BeamResults } from "../../lib/types/beam";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { Disclaimer } from "../ui/Disclaimer";

interface ReportPanelProps {
  input: BeamInput;
  results: BeamResults;
  onExport: () => void;
}

export function ReportPanel({ input, results, onExport }: ReportPanelProps) {
  const material = materials.find((item) => item.id === input.materialId);
  const supportLabels = {
    simple: "Simplement appuyée",
    cantilever: "Console",
    "fixed-fixed": "Encastrée-encastrée",
  } satisfies Record<BeamInput["supportType"], string>;
  const rows = [
    ["Type d'appui", supportLabels[input.supportType]],
    ["Matériau", material?.name ?? input.materialId],
    ["Longueur", `${input.lengthM.toFixed(2)} m`],
    ["Charge répartie", `${input.distributedLoadKnM.toFixed(2)} kN/m`],
    ["Charges ponctuelles", input.pointLoads.map((load) => `${load.magnitudeKn} kN à ${load.positionM} m`).join(", ") || "Aucune"],
    ["Réaction gauche", `${results.reactions.leftKn} kN`],
    ["Réaction droite", `${results.reactions.rightKn} kN`],
    ["Moment maximal", `${results.maxMomentKnM} kN.m à x=${results.maxMomentPositionM} m`],
    ["Effort tranchant maximal", `${results.maxShearKn} kN`],
    ["Contrainte approx.", `${results.stressMPa} MPa`],
    ["Flèche estimée", `${results.deflectionMm} mm`],
    ["Taux d'utilisation", `${Math.round(results.utilization * 100)} %`],
    ["Conclusion", results.diagnosis],
  ];

  return (
    <Card className="p-6">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-cyanx/70">Rapport automatique</p>
          <h2 className="mt-2 font-display text-3xl font-semibold">{input.projectName}</h2>
        </div>
        <div className="flex gap-2">
          <Button onClick={onExport}>Exporter JSON</Button>
          <Button variant="primary" icon={<Printer className="h-4 w-4" />} onClick={() => window.print()}>
            Imprimer
          </Button>
        </div>
      </div>
      <Disclaimer />
      <div className="mt-6 grid gap-3">
        {rows.map(([label, value]) => (
          <div key={label} className="grid gap-2 rounded-lg border border-white/10 bg-black/20 p-3 md:grid-cols-[220px_1fr]">
            <span className="text-sm text-white/45">{label}</span>
            <span className="text-sm font-medium text-white">{value}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
