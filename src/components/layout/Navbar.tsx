import { Activity } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "../ui/Button";
import type { TabId } from "../../App";

interface NavbarProps {
  active: TabId;
  onNavigate: (tab: TabId) => void;
}

const links: { id: TabId; label: string }[] = [
  { id: "simulator", label: "Simulateur" },
  { id: "diagrams", label: "Diagrammes" },
  { id: "report", label: "Rapport" },
  { id: "projects", label: "Projets" },
  { id: "roadmap", label: "Feuille de route" },
];

export function Navbar({ active, onNavigate }: NavbarProps) {
  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-0 right-0 top-0 z-40 border-b border-white/10 bg-obsidian/62 backdrop-blur-2xl"
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8">
        <button onClick={() => onNavigate("home")} className="flex items-center gap-3 text-left">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06]">
            <Activity className="h-4 w-4 text-cyanx" />
          </span>
          <span className="font-display text-sm font-semibold text-white">Simulateur de poutres</span>
        </button>
        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => onNavigate(link.id)}
              className={`rounded-lg px-3 py-2 text-sm transition ${
                active === link.id ? "bg-white/[0.09] text-white" : "text-white/55 hover:bg-white/[0.06] hover:text-white"
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
        <div className="w-8" />
      </nav>
    </motion.header>
  );
}
