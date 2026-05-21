import { materials } from "../../data/materials";
import { sectionPresets } from "../../data/sections";
import type { BeamInput, BeamResults, Diagnosis, DiagramPoint, SectionProperties } from "../types/beam";

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export const defaultBeamInput: BeamInput = {
  projectName: "Étude démonstration",
  lengthM: 6,
  supportType: "simple",
  distributedLoadKnM: 8,
  pointLoads: [{ id: "P1", magnitudeKn: 18, positionM: 3 }],
  materialId: "steel",
  sectionType: "preset",
  presetId: "r-200-400",
  widthMm: 200,
  heightMm: 400,
};

export function getSectionProperties(input: BeamInput): SectionProperties {
  const preset = sectionPresets.find((section) => section.id === input.presetId);
  const widthMm = input.sectionType === "preset" && preset ? preset.widthMm : input.widthMm;
  const heightMm = input.sectionType === "preset" && preset ? preset.heightMm : input.heightMm;
  const widthM = clamp(widthMm, 20, 2000) / 1000;
  const heightM = clamp(heightMm, 20, 3000) / 1000;
  const areaM2 = widthM * heightM;
  const inertiaM4 = (widthM * heightM ** 3) / 12;
  const sectionModulusM3 = inertiaM4 / (heightM / 2);
  return { widthM, heightM, areaM2, inertiaM4, sectionModulusM3 };
}

function equivalentReactions(input: BeamInput) {
  const L = Math.max(input.lengthM, 0.5);
  const q = Math.max(input.distributedLoadKnM, 0);
  const pointLoads = input.pointLoads.map((load) => ({
    magnitudeKn: Math.max(load.magnitudeKn, 0),
    positionM: clamp(load.positionM, 0, L),
  }));
  const totalPoint = pointLoads.reduce((sum, load) => sum + load.magnitudeKn, 0);
  const totalLoadKn = q * L + totalPoint;
  const loadMomentAboutLeft = q * L * (L / 2) + pointLoads.reduce((sum, load) => sum + load.magnitudeKn * load.positionM, 0);

  if (input.supportType === "cantilever") {
    return {
      leftKn: totalLoadKn,
      rightKn: 0,
      fixedMomentLeftKnM: -loadMomentAboutLeft,
      fixedMomentRightKnM: 0,
      totalLoadKn,
    };
  }

  const rightKn = loadMomentAboutLeft / L;
  const leftKn = totalLoadKn - rightKn;

  if (input.supportType === "fixed-fixed") {
    const fixedMomentLeftKnM = -(q * L ** 2) / 12 - pointLoads.reduce((sum, load) => {
      const a = load.positionM;
      const b = L - a;
      return sum + (load.magnitudeKn * a * b ** 2) / L ** 2;
    }, 0);
    const fixedMomentRightKnM = -(q * L ** 2) / 12 - pointLoads.reduce((sum, load) => {
      const a = load.positionM;
      const b = L - a;
      return sum + (load.magnitudeKn * a ** 2 * b) / L ** 2;
    }, 0);
    return { leftKn, rightKn, fixedMomentLeftKnM, fixedMomentRightKnM, totalLoadKn };
  }

  return { leftKn, rightKn, fixedMomentLeftKnM: 0, fixedMomentRightKnM: 0, totalLoadKn };
}

function shearAt(input: BeamInput, x: number, leftReaction: number) {
  const q = Math.max(input.distributedLoadKnM, 0);
  const pointContribution = input.pointLoads.reduce(
    (sum, load) => sum + (x >= load.positionM ? Math.max(load.magnitudeKn, 0) : 0),
    0,
  );
  return leftReaction - q * x - pointContribution;
}

function momentAt(input: BeamInput, x: number, leftReaction: number, leftFixedMoment: number) {
  const q = Math.max(input.distributedLoadKnM, 0);
  const pointContribution = input.pointLoads.reduce((sum, load) => {
    const distance = x - clamp(load.positionM, 0, Math.max(input.lengthM, 0.5));
    return sum + (distance > 0 ? Math.max(load.magnitudeKn, 0) * distance : 0);
  }, 0);
  return leftReaction * x - (q * x ** 2) / 2 - pointContribution + leftFixedMoment;
}

function estimateDeflectionMm(input: BeamInput, inertiaM4: number, youngPa: number) {
  const L = Math.max(input.lengthM, 0.5);
  const qNmm = Math.max(input.distributedLoadKnM, 0);
  const Lmm = L * 1000;
  const Imm4 = inertiaM4 * 1e12;
  const E = youngPa / 1e6;
  const pointSum = input.pointLoads.reduce((sum, load) => {
    const P = Math.max(load.magnitudeKn, 0) * 1000;
    const a = clamp(load.positionM, 0, L);
    const b = L - a;
    if (input.supportType === "cantilever") return sum + (P * (a * 1000) ** 2 * (3 * Lmm - a * 1000)) / (6 * E * Imm4);
    return sum + (P * (a * 1000) * (b * 1000) * Math.sqrt(3 * Lmm ** 2 - 4 * Math.min(a, b) ** 2 * 1e6)) / (27 * E * Imm4);
  }, 0);

  if (input.supportType === "cantilever") {
    return (Math.max(input.distributedLoadKnM, 0) * Lmm ** 4) / (8 * E * Imm4) + pointSum;
  }
  if (input.supportType === "fixed-fixed") {
    return (Math.max(input.distributedLoadKnM, 0) * Lmm ** 4) / (384 * E * Imm4) + pointSum * 0.28;
  }
  return (5 * qNmm * Lmm ** 4) / (384 * E * Imm4) + pointSum;
}

export function calculateBeam(input: BeamInput): BeamResults {
  const L = Math.max(input.lengthM, 0.5);
  const section = getSectionProperties(input);
  const material = materials.find((item) => item.id === input.materialId) ?? materials[0];
  const reactions = equivalentReactions(input);
  const samples = 121;
  const diagram: DiagramPoint[] = Array.from({ length: samples }, (_, index) => {
    const x = (L * index) / (samples - 1);
    const shear = shearAt(input, x, reactions.leftKn);
    const moment = momentAt(input, x, reactions.leftKn, reactions.fixedMomentLeftKnM);
    const norm = Math.sin((Math.PI * x) / L);
    const cantileverShape = x === 0 ? 0 : (x / L) ** 2;
    return {
      x: Number(x.toFixed(3)),
      shear: Number(shear.toFixed(3)),
      moment: Number(moment.toFixed(3)),
      deflectionShape: input.supportType === "cantilever" ? cantileverShape : norm,
    };
  });

  const critical = diagram.reduce(
    (acc, point) => (Math.abs(point.moment) > Math.abs(acc.moment) ? point : acc),
    diagram[0],
  );
  const maxShearKn = Math.max(...diagram.map((point) => Math.abs(point.shear)));
  const maxMomentKnM = Math.abs(critical.moment);
  const stressMPa = (maxMomentKnM * 1000 * (section.heightM / 2)) / section.inertiaM4 / 1e6;
  const youngPa = material.youngModulusGPa * 1e9;
  const deflectionMm = estimateDeflectionMm(input, section.inertiaM4, youngPa);
  const deflectionLimitMm = (L * 1000) / 250;
  const utilization = Math.max(stressMPa / material.allowableStressMPa, deflectionMm / deflectionLimitMm);
  const diagnosis: Diagnosis = utilization < 0.75 ? "OK" : utilization < 1 ? "A VERIFIER" : "DEPASSEMENT PROBABLE";

  return {
    reactions: {
      leftKn: Number(reactions.leftKn.toFixed(2)),
      rightKn: Number(reactions.rightKn.toFixed(2)),
      fixedMomentLeftKnM: Number(reactions.fixedMomentLeftKnM.toFixed(2)),
      fixedMomentRightKnM: Number(reactions.fixedMomentRightKnM.toFixed(2)),
    },
    diagram,
    maxMomentKnM: Number(maxMomentKnM.toFixed(2)),
    maxMomentPositionM: Number(critical.x.toFixed(2)),
    maxShearKn: Number(maxShearKn.toFixed(2)),
    stressMPa: Number(stressMPa.toFixed(2)),
    deflectionMm: Number(deflectionMm.toFixed(2)),
    utilization: Number(utilization.toFixed(2)),
    diagnosis,
    totalLoadKn: Number(reactions.totalLoadKn.toFixed(2)),
  };
}
