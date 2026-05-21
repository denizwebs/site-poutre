import { PageShell } from "../components/layout/PageShell";
import { ReportPanel } from "../components/report/ReportPanel";
import { UploadZone } from "../components/ui/UploadZone";
import type { BeamInput, BeamResults } from "../lib/types/beam";

interface ReportPageProps {
  input: BeamInput;
  results: BeamResults;
  onExport: () => void;
  onImport: (file: File) => void;
}

export function ReportPage({ input, results, onExport, onImport }: ReportPageProps) {
  return (
    <PageShell>
      <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
        <ReportPanel input={input} results={results} onExport={onExport} />
        <div className="space-y-5">
          <UploadZone title="Importer une simulation JSON" description="Recharge un fichier exporté par le simulateur." accept="application/json" onFile={onImport} />
          <UploadZone title="Zone d'import PDF" description="Depot visuel prevu pour l'analyse future de plans PDF. Le parsing n'est pas actif dans cette version." accept="application/pdf" />
        </div>
      </div>
    </PageShell>
  );
}
