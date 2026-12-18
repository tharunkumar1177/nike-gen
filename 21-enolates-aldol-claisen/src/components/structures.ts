// Skeletal-structure data for every molecule in the lesson, in local coordinates
// (bond length 80 px, zigzag angle 30 degrees). Scenes place and scale them.

import { colors } from "../theme";
import type { Atom, Molecule } from "./Chem";

const DX = 69.3;
const DY = 40;
const RING = 70;
const RING_DX = 60.6;
const RING_DY = 35;

/** Carbonyl oxygen atom drawn above the given carbon position. */
function oxygen(id: string, x: number, y: number, charge?: string): Atom {
  return { id, x, y: y - 80, label: "O", color: colors.oxy, charge };
}

/** Acetone with one alpha hydrogen drawn explicitly on the left methyl. */
export const ACETONE: Molecule = {
  atoms: [
    { id: "c", x: 0, y: 0 },
    oxygen("o", 0, 0),
    { id: "mel", x: -DX, y: DY },
    { id: "mer", x: DX, y: DY },
    { id: "h", x: -2 * DX, y: 0, label: "H", color: colors.warn },
  ],
  bonds: [
    { a: "c", b: "o", order: 2 },
    { a: "c", b: "mel" },
    { a: "c", b: "mer" },
    { a: "mel", b: "h", color: colors.warn },
  ],
};

/** Acetone enolate, carbanion resonance form: O=C-C(-). */
export const ENOLATE_CARBON: Molecule = {
  atoms: [
    { id: "c", x: 0, y: 0 },
    oxygen("o", 0, 0),
    { id: "me", x: -DX, y: DY },
    { id: "ca", x: DX, y: DY, color: colors.accent, charge: "−", label: " " },
  ],
  bonds: [
    { a: "c", b: "o", order: 2 },
    { a: "c", b: "me" },
    { a: "c", b: "ca" },
  ],
};

/** Acetone enolate, oxyanion resonance form: -O-C=C. */
export const ENOLATE_OXYGEN: Molecule = {
  atoms: [
    { id: "c", x: 0, y: 0 },
    oxygen("o", 0, 0, "−"),
    { id: "me", x: -DX, y: DY },
    { id: "ca", x: DX, y: DY },
  ],
  bonds: [
    { a: "c", b: "o" },
    { a: "c", b: "me" },
    { a: "c", b: "ca", order: 2, color: colors.accent },
  ],
};

/** Ring atoms shared by the 2-methylcyclohexanone family (pointy-top hexagon, carbonyl carbon on top). */
const RING_ATOMS: readonly Atom[] = [
  { id: "c1", x: 0, y: -RING },
  { id: "c2", x: RING_DX, y: -RING_DY },
  { id: "c3", x: RING_DX, y: RING_DY },
  { id: "c4", x: 0, y: RING },
  { id: "c5", x: -RING_DX, y: RING_DY },
  { id: "c6", x: -RING_DX, y: -RING_DY },
  { id: "me", x: -2 * RING_DX, y: -RING },
];

const RING_BONDS = [
  { a: "c2", b: "c3" },
  { a: "c3", b: "c4" },
  { a: "c4", b: "c5" },
  { a: "c5", b: "c6" },
  { a: "c6", b: "me" },
] as const;

/** 2-Methylcyclohexanone, the unsymmetrical ketone with a CH2 and a CH(CH3) alpha carbon. */
export const KETONE_RING: Molecule = {
  atoms: [...RING_ATOMS, oxygen("o", 0, -RING)],
  bonds: [
    { a: "c1", b: "o", order: 2 },
    { a: "c1", b: "c2" },
    { a: "c1", b: "c6" },
    ...RING_BONDS,
  ],
};

/** Kinetic enolate: the C=C forms toward the unsubstituted CH2 (c2). */
export const ENOLATE_KINETIC: Molecule = {
  atoms: [...RING_ATOMS, oxygen("o", 0, -RING, "−")],
  bonds: [
    { a: "c1", b: "o" },
    { a: "c1", b: "c2", order: 2, color: colors.accent },
    { a: "c1", b: "c6" },
    ...RING_BONDS,
  ],
};

/** Thermodynamic enolate: the C=C forms toward the substituted carbon (c6). */
export const ENOLATE_THERMO: Molecule = {
  atoms: [...RING_ATOMS, oxygen("o", 0, -RING, "−")],
  bonds: [
    { a: "c1", b: "o" },
    { a: "c1", b: "c2" },
    { a: "c1", b: "c6", order: 2, color: colors.accent },
    ...RING_BONDS,
  ],
};

/** Acetaldehyde with its alpha hydrogen drawn on the methyl group. */
export const ACETALDEHYDE: Molecule = {
  atoms: [
    { id: "c", x: 0, y: 0 },
    oxygen("o", 0, 0),
    { id: "me", x: -DX, y: DY },
    { id: "h", x: -2 * DX, y: 0, label: "H", color: colors.warn },
  ],
  bonds: [
    { a: "c", b: "o", order: 2 },
    { a: "c", b: "me" },
    { a: "me", b: "h", color: colors.warn },
  ],
};

/** Acetaldehyde enolate, drawn as the oxyanion form with the nucleophilic C=C. */
export const ALDEHYDE_ENOLATE: Molecule = {
  atoms: [
    { id: "c", x: 0, y: 0 },
    oxygen("o", 0, 0, "−"),
    { id: "ca", x: -DX, y: DY },
  ],
  bonds: [
    { a: "c", b: "o" },
    { a: "c", b: "ca", order: 2, color: colors.accent },
  ],
};

/** Acetaldehyde as the electrophile (no explicit H). */
export const ALDEHYDE: Molecule = {
  atoms: [
    { id: "c", x: 0, y: 0 },
    oxygen("o", 0, 0),
    { id: "me", x: -DX, y: DY },
  ],
  bonds: [
    { a: "c", b: "o", order: 2 },
    { a: "c", b: "me" },
  ],
};

/** 3-Hydroxybutanal: CH3-CH(OH)-CH2-CHO. */
export const HYDROXYBUTANAL: Molecule = {
  atoms: [
    { id: "c4", x: 0, y: 0 },
    { id: "c3", x: DX, y: -DY },
    { id: "oh", x: DX, y: -DY - 80, label: "OH", color: colors.oxy },
    { id: "c2", x: 2 * DX, y: 0 },
    { id: "c1", x: 3 * DX, y: -DY },
    oxygen("o", 3 * DX, -DY),
  ],
  bonds: [
    { a: "c4", b: "c3" },
    { a: "c3", b: "oh" },
    { a: "c3", b: "c2", color: colors.accent },
    { a: "c2", b: "c1" },
    { a: "c1", b: "o", order: 2 },
  ],
};

/** Enolate of 3-hydroxybutanal, ready to expel hydroxide (E1cB). */
export const HYDROXY_ENOLATE: Molecule = {
  atoms: [
    { id: "c4", x: 0, y: 0 },
    { id: "c3", x: DX, y: -DY },
    { id: "oh", x: DX, y: -DY - 80, label: "OH", color: colors.warn },
    { id: "c2", x: 2 * DX, y: 0 },
    { id: "c1", x: 3 * DX, y: -DY },
    oxygen("o", 3 * DX, -DY, "−"),
  ],
  bonds: [
    { a: "c4", b: "c3" },
    { a: "c3", b: "oh", dashed: true, color: colors.warn },
    { a: "c3", b: "c2" },
    { a: "c2", b: "c1", order: 2, color: colors.accent },
    { a: "c1", b: "o" },
  ],
};

/** But-2-enal (crotonaldehyde) with its conjugated C=C-C=O unit highlighted. */
export const CROTONALDEHYDE: Molecule = {
  atoms: [
    { id: "c4", x: 0, y: 0 },
    { id: "c3", x: DX, y: -DY },
    { id: "c2", x: 2 * DX, y: 0 },
    { id: "c1", x: 3 * DX, y: -DY },
    oxygen("o", 3 * DX, -DY),
  ],
  bonds: [
    { a: "c4", b: "c3" },
    { a: "c3", b: "c2", order: 2, color: colors.accent },
    { a: "c2", b: "c1", color: colors.accent },
    { a: "c1", b: "o", order: 2, color: colors.accent },
  ],
};

/** Ethyl acetate with an explicit alpha hydrogen on the acetyl methyl. */
export const ETHYL_ACETATE: Molecule = {
  atoms: [
    { id: "me", x: 0, y: 0 },
    { id: "h", x: -DX, y: -DY, label: "H", color: colors.warn },
    { id: "c", x: DX, y: -DY },
    oxygen("o", DX, -DY),
    { id: "oe", x: 2 * DX, y: 0, label: "O", color: colors.oxy },
    { id: "ch2", x: 3 * DX, y: -DY },
    { id: "ch3", x: 4 * DX, y: 0 },
  ],
  bonds: [
    { a: "me", b: "h", color: colors.warn },
    { a: "me", b: "c" },
    { a: "c", b: "o", order: 2 },
    { a: "c", b: "oe" },
    { a: "oe", b: "ch2" },
    { a: "ch2", b: "ch3" },
  ],
};

/** Ester electrophile, abbreviated CH3-C(=O)-OEt. */
export const ESTER: Molecule = {
  atoms: [
    { id: "me", x: 0, y: 0 },
    { id: "c", x: DX, y: -DY },
    oxygen("o", DX, -DY),
    { id: "oet", x: 2 * DX, y: 0, label: "OEt", color: colors.oxy },
  ],
  bonds: [
    { a: "me", b: "c" },
    { a: "c", b: "o", order: 2 },
    { a: "c", b: "oet" },
  ],
};

/** Ester enolate nucleophile, abbreviated (-)CH2-C(=O)-OEt, nucleophilic carbon at the origin. */
export const ESTER_ENOLATE: Molecule = {
  atoms: [
    { id: "ca", x: 0, y: 0, label: " ", charge: "−", color: colors.accent },
    { id: "c", x: DX, y: -DY },
    oxygen("o", DX, -DY),
    { id: "oet", x: 2 * DX, y: 0, label: "OEt", color: colors.oxy },
  ],
  bonds: [
    { a: "ca", b: "c" },
    { a: "c", b: "o", order: 2 },
    { a: "c", b: "oet" },
  ],
};

/** Ethyl acetoacetate: CH3-C(=O)-CH2-C(=O)-OEt. */
export const ACETOACETATE: Molecule = {
  atoms: [
    { id: "me", x: 0, y: 0 },
    { id: "c3", x: DX, y: -DY },
    oxygen("o3", DX, -DY),
    { id: "ca", x: 2 * DX, y: 0 },
    { id: "c1", x: 3 * DX, y: -DY },
    oxygen("o1", 3 * DX, -DY),
    { id: "oet", x: 4 * DX, y: 0, label: "OEt", color: colors.oxy },
  ],
  bonds: [
    { a: "me", b: "c3" },
    { a: "c3", b: "o3", order: 2 },
    { a: "c3", b: "ca" },
    { a: "ca", b: "c1", color: colors.accent },
    { a: "c1", b: "o1", order: 2 },
    { a: "c1", b: "oet" },
  ],
};
