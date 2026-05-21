import type { Material } from "../lib/types/beam";

export const materials: Material[] = [
  { id: "steel", name: "Acier S235", youngModulusGPa: 210, allowableStressMPa: 160, densityKgM3: 7850 },
  { id: "concrete", name: "Béton C25/30", youngModulusGPa: 30, allowableStressMPa: 12, densityKgM3: 2400 },
  { id: "timber", name: "Bois C24", youngModulusGPa: 11, allowableStressMPa: 9, densityKgM3: 450 },
];
