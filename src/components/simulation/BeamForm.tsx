import { Plus, Trash2 } from "lucide-react";
import { materials } from "../../data/materials";
import { sectionPresets } from "../../data/sections";
import type { BeamInput, PointLoad } from "../../lib/types/beam";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";

interface BeamFormProps {
  input: BeamInput;
  onChange: (input: BeamInput) => void;
}

const numberValue = (value: string, fallback: number) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

export function BeamForm({ input, onChange }: BeamFormProps) {
  const update = (patch: Partial<BeamInput>) => onChange({ ...input, ...patch });
  const updateLoad = (id: string, patch: Partial<PointLoad>) =>
    update({ pointLoads: input.pointLoads.map((load) => (load.id === id ? { ...load, ...patch } : load)) });

  return (
    <Card className="p-5">
      <div className="mb-5">
        <h2 className="font-display text-xl font-semibold">Paramètres de poutre</h2>
        <p className="mt-1 text-sm text-white/48">Les valeurs mettent à jour les résultats en temps réel.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Input label="Nom du projet" value={input.projectName} onChange={(e) => update({ projectName: e.target.value })} />
        <Input label="Longueur" type="number" min={0.5} step={0.1} suffix="m" value={input.lengthM} onChange={(e) => update({ lengthM: numberValue(e.target.value, input.lengthM) })} />
        <Select label="Type d'appui" value={input.supportType} onChange={(e) => update({ supportType: e.target.value as BeamInput["supportType"] })}>
          <option value="simple">Simplement appuyée</option>
          <option value="cantilever">Console</option>
          <option value="fixed-fixed">Encastrée-encastrée</option>
        </Select>
        <Input label="Charge répartie" type="number" min={0} step={0.5} suffix="kN/m" value={input.distributedLoadKnM} onChange={(e) => update({ distributedLoadKnM: numberValue(e.target.value, input.distributedLoadKnM) })} />
        <Select label="Matériau" value={input.materialId} onChange={(e) => update({ materialId: e.target.value as BeamInput["materialId"] })}>
          {materials.map((material) => (
            <option key={material.id} value={material.id}>{material.name}</option>
          ))}
        </Select>
        <Select label="Section" value={input.sectionType} onChange={(e) => update({ sectionType: e.target.value as BeamInput["sectionType"] })}>
          <option value="preset">Preset</option>
          <option value="rectangular">Rectangulaire custom</option>
        </Select>
        {input.sectionType === "preset" ? (
          <Select label="Preset" value={input.presetId} onChange={(e) => update({ presetId: e.target.value })}>
            {sectionPresets.map((section) => (
              <option key={section.id} value={section.id}>{section.name}</option>
            ))}
          </Select>
        ) : (
          <>
            <Input label="Largeur" type="number" min={20} suffix="mm" value={input.widthMm} onChange={(e) => update({ widthMm: numberValue(e.target.value, input.widthMm) })} />
            <Input label="Hauteur" type="number" min={20} suffix="mm" value={input.heightMm} onChange={(e) => update({ heightMm: numberValue(e.target.value, input.heightMm) })} />
          </>
        )}
      </div>
      <div className="mt-6 flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold uppercase text-white/54">Charges ponctuelles</h3>
        <Button
          variant="ghost"
          icon={<Plus className="h-4 w-4" />}
          onClick={() => update({ pointLoads: [...input.pointLoads, { id: crypto.randomUUID(), magnitudeKn: 10, positionM: input.lengthM / 2 }] })}
        >
          Ajouter
        </Button>
      </div>
      <div className="mt-3 space-y-3">
        {input.pointLoads.map((load, index) => (
          <div key={load.id} className="grid items-end gap-3 rounded-lg border border-white/10 bg-black/20 p-3 md:grid-cols-[1fr_1fr_auto]">
            <Input label={`P${index + 1}`} type="number" min={0} step={1} suffix="kN" value={load.magnitudeKn} onChange={(e) => updateLoad(load.id, { magnitudeKn: numberValue(e.target.value, load.magnitudeKn) })} />
            <Input label="Position" type="number" min={0} max={input.lengthM} step={0.1} suffix="m" value={load.positionM} onChange={(e) => updateLoad(load.id, { positionM: numberValue(e.target.value, load.positionM) })} />
            <Button variant="danger" aria-label="Supprimer la charge" icon={<Trash2 className="h-4 w-4" />} onClick={() => update({ pointLoads: input.pointLoads.filter((item) => item.id !== load.id) })} />
          </div>
        ))}
      </div>
    </Card>
  );
}
