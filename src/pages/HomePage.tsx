import { ArrowRight, Database, Gauge, Layers, Search } from "lucide-react";
import { motion, type Variants } from "framer-motion";
import { TypewriterText } from "../components/background/TypewriterText";
import { TypewriterReveal } from "../components/background/TypewriterReveal";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import type { TabId } from "../App";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.72, ease: "easeOut" } },
};

export function HomePage({ onNavigate }: { onNavigate: (tab: TabId) => void }) {
  const features = [
    { icon: Gauge, title: "Calculs pédagogiques", text: "Réactions, effort tranchant, moment, contrainte et flèche estimée." },
    { icon: Layers, title: "Visualisation SVG", text: "Charges, appuis et déformation amplifiée mis à jour en temps réel." },
    { icon: Database, title: "Projets locaux", text: "Sauvegarde locale, import/export JSON et base pour rapports PDF." },
  ];

  return (
    <main className="relative z-10 mx-auto max-w-7xl px-4 pt-24 md:px-8">
      <motion.section variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }} initial="hidden" animate="show" className="flex min-h-[calc(100svh-8rem)] flex-col items-center justify-center pb-10 text-center">
        <motion.p variants={fadeUp} className="mb-5 text-[11px] font-bold uppercase tracking-[0.36em] text-cyanx/76">
          Analyse structurelle pédagogique
        </motion.p>
        <motion.h1 variants={fadeUp} className="max-w-4xl font-display text-3xl font-extrabold leading-[1.06] tracking-normal text-white sm:text-4xl md:text-5xl lg:text-6xl">
          <TypewriterReveal text="Simulateur de" className="min-h-[1.08em]" />
          <TypewriterReveal text="calculs de poutres" delayMs={470} className="text-premium-gradient block min-h-[1.08em]" />
        </motion.h1>
        <motion.div variants={fadeUp} className="mt-5 flex min-h-8 items-baseline justify-center gap-3 font-display text-lg font-semibold text-white/82 md:text-xl">
          <span>Analyse de</span>
          <TypewriterText words={["poutres", "charges", "moments", "structures", "flèches"]} className="text-cyanx" />
        </motion.div>
        <motion.p variants={fadeUp} className="mt-4 max-w-2xl text-sm leading-7 text-white/58 md:text-base">
          Une application web premium pour expérimenter les calculs de poutres, comprendre les diagrammes et produire un rapport clair sans prétendre remplacer une vérification professionnelle.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-8 flex w-full max-w-xl items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-2 text-left shadow-soft backdrop-blur-2xl">
          <Search className="ml-3 h-5 w-5 shrink-0 text-white/35" />
          <span className="min-w-0 flex-1 text-sm text-white/42">Lancer une étude de poutre simplement appuyée...</span>
          <Button variant="primary" onClick={() => onNavigate("simulator")} icon={<ArrowRight className="h-4 w-4" />}>
            Demarrer
          </Button>
        </motion.div>
        <motion.div variants={fadeUp} className="mt-8 flex flex-wrap justify-center gap-3">
          <Button variant="secondary" onClick={() => onNavigate("simulator")}>Ouvrir le simulateur</Button>
          <Button variant="ghost" onClick={() => onNavigate("roadmap")}>Voir la feuille de route</Button>
        </motion.div>
      </motion.section>

      <section className="grid gap-4 py-10 md:grid-cols-3">
        {features.map((feature) => (
          <Card key={feature.title} className="p-5 transition hover:-translate-y-1 hover:border-cyanx/24">
            <feature.icon className="h-6 w-6 text-cyanx" />
            <h3 className="mt-4 font-display text-xl font-semibold">{feature.title}</h3>
            <p className="mt-2 text-sm leading-6 text-white/50">{feature.text}</p>
          </Card>
        ))}
      </section>
      <section className="grid gap-5 py-12 lg:grid-cols-[1.1fr_.9fr]">
        <Card className="p-6">
          <h2 className="font-display text-3xl font-semibold">Pourquoi ce projet</h2>
          <p className="mt-4 leading-8 text-white/55">
            Ce simulateur est conçu comme une pièce de portfolio sérieuse : calculs visibles, UI soignée, code modulaire et visualisation technique. Le but est d'apprendre, de démontrer une capacité full-stack front moderne, et de poser une base évolutive pour des exports et analyses plus avancés.
          </p>
        </Card>
        <Card className="p-6">
          <h2 className="font-display text-3xl font-semibold">Feuille de route courte</h2>
          <div className="mt-4 space-y-3 text-sm text-white/56">
            <p>Combinaisons d'actions et charges avancées.</p>
            <p>Export PDF complet avec rendu paginé.</p>
            <p>Analyse future de plans PDF et comparateur de sections.</p>
          </div>
        </Card>
      </section>
      <footer className="border-t border-white/10 py-8 text-center text-sm text-white/36">Simulateur de calculs de poutres. Projet pédagogique personnel.</footer>
    </main>
  );
}
