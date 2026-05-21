import { FolderOpen, Trash2 } from "lucide-react";
import { PageShell } from "../components/layout/PageShell";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import type { SavedProject } from "../lib/types/beam";

interface ProjectsPageProps {
  projects: SavedProject[];
  onSave: () => void;
  onOpen: (project: SavedProject) => void;
  onDelete: (id: string) => void;
}

export function ProjectsPage({ projects, onSave, onOpen, onDelete }: ProjectsPageProps) {
  return (
    <PageShell>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-cyanx/70">Projets</p>
          <h1 className="mt-2 font-display text-4xl font-semibold md:text-5xl">Sauvegardes locales</h1>
        </div>
        <Button variant="primary" onClick={onSave}>Sauvegarder la simulation</Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <Card key={project.id} className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-semibold">{project.input.projectName}</h2>
                <p className="mt-1 text-xs text-white/42">{new Date(project.createdAt).toLocaleString("fr-FR")}</p>
              </div>
              <span className="rounded-full border border-white/10 px-2 py-1 text-xs text-white/48">{project.results.diagnosis}</span>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg bg-black/25 p-3 text-white/48">Moment<br /><span className="text-white">{project.results.maxMomentKnM} kN.m</span></div>
              <div className="rounded-lg bg-black/25 p-3 text-white/48">Flèche<br /><span className="text-white">{project.results.deflectionMm} mm</span></div>
            </div>
            <div className="mt-5 flex gap-2">
              <Button icon={<FolderOpen className="h-4 w-4" />} onClick={() => onOpen(project)}>Recharger</Button>
              <Button variant="danger" icon={<Trash2 className="h-4 w-4" />} onClick={() => onDelete(project.id)}>Supprimer</Button>
            </div>
          </Card>
        ))}
      </div>
      {!projects.length ? <Card className="p-8 text-center text-white/50">Aucune simulation sauvegardee pour le moment.</Card> : null}
    </PageShell>
  );
}
