import type { BeamInput, BeamResults, SavedProject } from "../types/beam";

const STORAGE_KEY = "structura-x.projects.v1";

export function loadProjects(): SavedProject[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as { projects?: SavedProject[] };
    return Array.isArray(parsed.projects) ? parsed.projects : [];
  } catch {
    return [];
  }
}

export function saveProjects(projects: SavedProject[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ schemaVersion: 1, savedAt: new Date().toISOString(), projects }));
}

export function createSavedProject(input: BeamInput, results: BeamResults): SavedProject {
  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    input,
    results,
  };
}

export function exportSimulation(input: BeamInput, results: BeamResults) {
  return JSON.stringify(
    {
      format: "structura-x-simulation",
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      input,
      results,
    },
    null,
    2,
  );
}

export function downloadJson(filename: string, content: string) {
  const blob = new Blob([content], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export async function parseSimulationFile(file: File): Promise<BeamInput> {
  const parsed = JSON.parse(await file.text()) as { format?: string; input?: BeamInput };
  if (parsed.format !== "structura-x-simulation" || !parsed.input) {
    throw new Error("Format de simulation invalide.");
  }
  return parsed.input;
}
