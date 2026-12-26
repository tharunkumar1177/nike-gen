// Skeletal-structure data for every molecule in the lesson, in local coordinates
// (bond length 80 px, zigzag angle 30 degrees). Scenes place and scale them.

import { colors } from "../theme";
import type { Atom, Molecule } from "./Chem";

const DX = 69.3;
const DY = 40;
const RING = 70;
const RING_DX = 60.6;
const RING_DY = 35;

/** Pointy-top hexagon centred on the molecule origin; vertex r1 is on top. */
const RING_ATOMS: readonly Atom[] = [
  { id: "r1", x: 0, y: -RING },
  { id: "r2", x: RING_DX, y: -RING_DY },
  { id: "r3", x: RING_DX, y: RING_DY },
  { id: "r4", x: 0, y: RING },
  { id: "r5", x: -RING_DX, y: RING_DY },
  { id: "r6", x: -RING_DX, y: -RING_DY },
];

/** A benzene ring (alternating double bonds) or cyclohexane ring with one group on the top vertex. */
function ringWith(
  aromatic: boolean,
  group: { label: string; color: string; charge?: string },
): Molecule {
  const order = aromatic ? 2 : 1;
  return {
    atoms: [
      ...RING_ATOMS,
      { id: "x", x: 0, y: -RING - 80, ...group },
    ],
    bonds: [
      { a: "r1", b: "r2", order },
      { a: "r2", b: "r3" },
      { a: "r3", b: "r4", order },
      { a: "r4", b: "r5" },
      { a: "r5", b: "r6", order },
      { a: "r6", b: "r1" },
      { a: "r1", b: "x" },
    ],
  };
}

/** Aniline. */
export const ANILINE = ringWith(true, { label: "NH2", color: colors.accent });

/** Cyclohexylamine. */
export const CYCLOHEXYLAMINE = ringWith(false, {
  label: "NH2",
  color: colors.accent,
});

/** Nitrobenzene. */
export const NITROBENZENE = ringWith(true, { label: "NO2", color: colors.accent });

/** Benzenediazonium ion. */
export const DIAZONIUM = ringWith(true, {
  label: "N2",
  color: colors.accent,
  charge: "+",
});

/** Phenol. */
export const PHENOL = ringWith(true, { label: "OH", color: colors.oxy });

/** tert-Butylamine: a tertiary carbon bearing the NH2, which is still a primary amine. */
export const TERT_BUTYLAMINE: Molecule = {
  atoms: [
    { id: "c", x: 0, y: 0 },
    { id: "m1", x: 0, y: -80 },
    { id: "m2", x: 0, y: 80 },
    { id: "m3", x: -80, y: 0 },
    { id: "n", x: 80, y: 0, label: "NH2", color: colors.accent },
  ],
  bonds: [
    { a: "c", b: "m1" },
    { a: "c", b: "m2" },
    { a: "c", b: "m3" },
    { a: "c", b: "n" },
  ],
};

/** Acetamide: the carbonyl ties up the nitrogen lone pair. */
export const ACETAMIDE: Molecule = {
  atoms: [
    { id: "c", x: 0, y: 0 },
    { id: "o", x: 0, y: -80, label: "O", color: colors.oxy },
    { id: "me", x: -DX, y: DY },
    { id: "n", x: DX, y: DY, label: "NH2", color: colors.accent },
  ],
  bonds: [
    { a: "c", b: "o", order: 2 },
    { a: "c", b: "me" },
    { a: "c", b: "n" },
  ],
};

/** An amine nitrogen next to methyl bromide, before the SN2 attack (no bond between them yet). */
export const NUCLEOPHILE: Molecule = {
  atoms: [
    { id: "n", x: 0, y: 0, label: "RNH2", color: colors.accent },
    { id: "c", x: 300, y: 0, label: "CH3", color: colors.elec },
    { id: "br", x: 460, y: 0, label: "Br", color: colors.warn },
  ],
  bonds: [{ a: "c", b: "br" }],
};

/** Butan-2-amine: NH2 on the second carbon of a four-carbon chain. */
export const BUTAN_2_AMINE: Molecule = {
  atoms: [
    { id: "c1", x: 0, y: 0 },
    { id: "c2", x: DX, y: DY },
    { id: "c3", x: 2 * DX, y: 0 },
    { id: "c4", x: 3 * DX, y: DY },
    { id: "n", x: DX, y: DY + 80, label: "NH2", color: colors.accent },
  ],
  bonds: [
    { a: "c1", b: "c2" },
    { a: "c2", b: "c3" },
    { a: "c3", b: "c4" },
    { a: "c2", b: "n" },
  ],
};

/** But-1-ene: the Hofmann (least-substituted) product. */
export const BUT_1_ENE: Molecule = {
  atoms: [
    { id: "c1", x: 0, y: 0 },
    { id: "c2", x: DX, y: DY },
    { id: "c3", x: 2 * DX, y: 0 },
    { id: "c4", x: 3 * DX, y: DY },
  ],
  bonds: [
    { a: "c1", b: "c2", order: 2, color: colors.accent },
    { a: "c2", b: "c3" },
    { a: "c3", b: "c4" },
  ],
};

/** But-2-ene: the Zaitsev (more-substituted) alkene that Hofmann elimination does not favour. */
export const BUT_2_ENE: Molecule = {
  atoms: [
    { id: "c1", x: 0, y: DY },
    { id: "c2", x: DX, y: 0 },
    { id: "c3", x: 2 * DX, y: DY },
    { id: "c4", x: 3 * DX, y: 0 },
  ],
  bonds: [
    { a: "c1", b: "c2" },
    { a: "c2", b: "c3", order: 2, color: colors.gray },
    { a: "c3", b: "c4" },
  ],
};
