export type SupportType = "simple" | "cantilever" | "fixed-fixed";
export type MaterialId = "steel" | "concrete" | "timber";
export type SectionType = "rectangular" | "preset";
export type Diagnosis = "OK" | "A VERIFIER" | "DEPASSEMENT PROBABLE";

export interface Material {
  id: MaterialId;
  name: string;
  youngModulusGPa: number;
  allowableStressMPa: number;
  densityKgM3: number;
}

export interface SectionPreset {
  id: string;
  name: string;
  widthMm: number;
  heightMm: number;
}

export interface PointLoad {
  id: string;
  magnitudeKn: number;
  positionM: number;
}

export interface BeamInput {
  projectName: string;
  lengthM: number;
  supportType: SupportType;
  distributedLoadKnM: number;
  pointLoads: PointLoad[];
  materialId: MaterialId;
  sectionType: SectionType;
  presetId: string;
  widthMm: number;
  heightMm: number;
}

export interface SectionProperties {
  widthM: number;
  heightM: number;
  areaM2: number;
  inertiaM4: number;
  sectionModulusM3: number;
}

export interface DiagramPoint {
  x: number;
  shear: number;
  moment: number;
  deflectionShape: number;
}

export interface BeamResults {
  reactions: {
    leftKn: number;
    rightKn: number;
    fixedMomentLeftKnM: number;
    fixedMomentRightKnM: number;
  };
  diagram: DiagramPoint[];
  maxMomentKnM: number;
  maxMomentPositionM: number;
  maxShearKn: number;
  stressMPa: number;
  deflectionMm: number;
  utilization: number;
  diagnosis: Diagnosis;
  totalLoadKn: number;
}

export interface SavedProject {
  id: string;
  createdAt: string;
  input: BeamInput;
  results: BeamResults;
}
