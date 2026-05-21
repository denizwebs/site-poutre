import { AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import { AnimatedBackground } from "./components/background/AnimatedBackground";
import { Navbar } from "./components/layout/Navbar";
import { Tabs, type TabItem } from "./components/ui/Tabs";
import { calculateBeam, defaultBeamInput } from "./lib/calculations/beam";
import { createSavedProject, downloadJson, exportSimulation, loadProjects, parseSimulationFile, saveProjects } from "./lib/storage/projects";
import type { BeamInput, SavedProject } from "./lib/types/beam";
import { DiagramsPage } from "./pages/DiagramsPage";
import { HomePage } from "./pages/HomePage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { ReportPage } from "./pages/ReportPage";
import { RoadmapPage } from "./pages/RoadmapPage";
import { SimulatorPage } from "./pages/SimulatorPage";

export type TabId = "home" | "simulator" | "diagrams" | "report" | "projects" | "roadmap";

const mobileTabs: TabItem<TabId>[] = [
  { id: "home", label: "Accueil" },
  { id: "simulator", label: "Simulateur" },
  { id: "diagrams", label: "Diagrammes" },
  { id: "report", label: "Rapport" },
  { id: "projects", label: "Projets" },
  { id: "roadmap", label: "Feuille de route" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [input, setInput] = useState<BeamInput>(defaultBeamInput);
  const [projects, setProjects] = useState<SavedProject[]>(() => loadProjects());
  const results = useMemo(() => calculateBeam(input), [input]);

  const persistProjects = (next: SavedProject[]) => {
    setProjects(next);
    saveProjects(next);
  };

  const exportCurrent = () => {
    const filename = `structura-x-${input.projectName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.json`;
    downloadJson(filename, exportSimulation(input, results));
  };

  const importCurrent = async (file: File) => {
    try {
      setInput(await parseSimulationFile(file));
      setActiveTab("simulator");
    } catch (error) {
      window.alert(error instanceof Error ? error.message : "Import impossible.");
    }
  };

  const saveCurrent = () => {
    persistProjects([createSavedProject(input, results), ...projects]);
  };

  const openProject = (project: SavedProject) => {
    setInput(project.input);
    setActiveTab("simulator");
  };

  return (
    <>
      <AnimatedBackground />
      <Navbar active={activeTab} onNavigate={setActiveTab} />
      <div className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 lg:hidden">
        <Tabs tabs={mobileTabs} active={activeTab} onChange={setActiveTab} />
      </div>
      <AnimatePresence mode="wait">
        {activeTab === "home" && <HomePage key="home" onNavigate={setActiveTab} />}
        {activeTab === "simulator" && <SimulatorPage key="simulator" input={input} results={results} onChange={setInput} />}
        {activeTab === "diagrams" && <DiagramsPage key="diagrams" results={results} />}
        {activeTab === "report" && <ReportPage key="report" input={input} results={results} onExport={exportCurrent} onImport={importCurrent} />}
        {activeTab === "projects" && (
          <ProjectsPage
            key="projects"
            projects={projects}
            onSave={saveCurrent}
            onOpen={openProject}
            onDelete={(id) => persistProjects(projects.filter((project) => project.id !== id))}
          />
        )}
        {activeTab === "roadmap" && <RoadmapPage key="roadmap" />}
      </AnimatePresence>
    </>
  );
}
