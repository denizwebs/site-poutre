import { PageShell } from "../components/layout/PageShell";
import { Card } from "../components/ui/Card";

const roadmap = [
  "Charges multiples avancées",
  "Combinaisons d'actions",
  "Export PDF complet",
  "Analyse de plans PDF",
  "Autres types de poutres",
  "Comparateur de sections",
  "Compte utilisateur",
  "Cloud projects",
  "Génération automatique de rapport",
];

export function RoadmapPage() {
  return (
    <PageShell>
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.28em] text-cyanx/70">Feuille de route</p>
        <h1 className="mt-2 font-display text-4xl font-semibold md:text-5xl">Évolutions prévues</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {roadmap.map((item, index) => (
          <Card key={item} className="p-5">
            <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg border border-cyanx/18 bg-cyanx/10 text-sm font-semibold text-cyanx">
              {String(index + 1).padStart(2, "0")}
            </div>
            <h2 className="font-display text-xl font-semibold">{item}</h2>
            <p className="mt-2 text-sm leading-6 text-white/48">Base prévue pour une version ultérieure de Structura X.</p>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
