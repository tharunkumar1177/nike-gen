// Inline-SVG skeletal-structure primitives: molecules, curved mechanism arrows and SVG text.
// Everything is drawn in absolute frame coordinates inside a full-frame `Canvas`.

import type { ReactNode } from "react";
import { colors, FONT, VIDEO } from "../theme";

export type Pt = { x: number; y: number };

export type Atom = {
  id: string;
  x: number;
  y: number;
  /** Heteroatom or group label; unlabeled atoms are plain skeletal vertices. */
  label?: string;
  /** Formal charge mark drawn beside the label. */
  charge?: string;
  color?: string;
};

export type BondSpec = {
  a: string;
  b: string;
  order?: 1 | 2;
  color?: string;
  dashed?: boolean;
};

export type Molecule = {
  atoms: readonly Atom[];
  bonds: readonly BondSpec[];
};

/** Where a molecule's local origin sits in the frame, with optional scale and horizontal mirroring. */
export type Placement = {
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
};

const LABEL_TRIM = 26;
const BOND_WIDTH = 5;
const DOUBLE_OFFSET = 5;

/** Full-frame SVG layer; children use frame pixel coordinates. */
export function Canvas({ children }: { children: ReactNode }) {
  return (
    <svg
      width={VIDEO.width}
      height={VIDEO.height}
      viewBox={`0 0 ${VIDEO.width} ${VIDEO.height}`}
      style={{ position: "absolute", left: 0, top: 0 }}
    >
      {children}
    </svg>
  );
}

/** Finds an atom by id or throws, so mistakes in structure data fail loudly. */
function find(mol: Molecule, id: string): Atom {
  const atom = mol.atoms.find((entry) => entry.id === id);
  if (!atom) {
    throw new Error(`Unknown atom "${id}".`);
  }
  return atom;
}

/** Frame position of a molecule-local point. */
function place(x: number, y: number, p: Placement): Pt {
  const scale = p.scale ?? 1;
  return { x: p.x + (p.flip ? -x : x) * scale, y: p.y + y * scale };
}

/** Frame position of an atom in a placed molecule. */
export function at(mol: Molecule, id: string, p: Placement): Pt {
  const atom = find(mol, id);
  return place(atom.x, atom.y, p);
}

/** Frame position of the midpoint of the bond between two atoms. */
export function mid(mol: Molecule, a: string, b: string, p: Placement): Pt {
  const start = at(mol, a, p);
  const end = at(mol, b, p);
  return { x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 };
}

/** One single or double bond line between two frame points, trimmed at labelled ends. */
function BondLine({
  from,
  to,
  trimFrom,
  trimTo,
  order,
  color,
  dashed,
}: {
  from: Pt;
  to: Pt;
  trimFrom: number;
  trimTo: number;
  order: 1 | 2;
  color: string;
  dashed: boolean;
}) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.hypot(dx, dy);
  const ux = dx / length;
  const uy = dy / length;
  const offsets = order === 2 ? [-DOUBLE_OFFSET, DOUBLE_OFFSET] : [0];
  return (
    <>
      {offsets.map((offset) => (
        <line
          key={offset}
          x1={from.x + ux * trimFrom - uy * offset}
          y1={from.y + uy * trimFrom + ux * offset}
          x2={to.x - ux * trimTo - uy * offset}
          y2={to.y - uy * trimTo + ux * offset}
          stroke={color}
          strokeWidth={BOND_WIDTH}
          strokeLinecap="round"
          strokeDasharray={dashed ? "10 10" : undefined}
        />
      ))}
    </>
  );
}

/**
 * How far a bond must stop short of an atom label so it does not run through the text:
 * the distance from the label centre to its edge along the bond direction (|ux|, |uy|), plus a gap.
 */
function labelTrim(label: string | undefined, ux: number, uy: number) {
  if (!label) return 0;
  if (label.trim() === "") return LABEL_TRIM;
  const digits = (label.match(/\d/g) ?? []).length;
  const width = (label.length - digits) * 27 + digits * 17;
  const halfWidth = width / 2;
  const halfHeight = 26;
  const alongX = ux > 0.001 ? halfWidth / ux : Infinity;
  const alongY = uy > 0.001 ? halfHeight / uy : Infinity;
  return Math.max(LABEL_TRIM, Math.min(alongX, alongY) + 6);
}

/** Renders a label with every digit run as a subscript, so "NH2" reads as NH₂. */
function Subscripted({ text, size }: { text: string; size: number }) {
  const drop = size * 0.25;
  return (
    <>
      {text
        .split(/(\d+)/)
        .filter(Boolean)
        .map((part, index) =>
          /^\d+$/.test(part) ? (
            <tspan key={index} fontSize={size * 0.65} dy={drop}>
              {part}
            </tspan>
          ) : (
            <tspan key={index} dy={index > 0 ? -drop : 0}>
              {part}
            </tspan>
          ),
        )}
    </>
  );
}

type MolProps = {
  mol: Molecule;
  at: Placement;
  opacity?: number;
  /** Bond colour overrides keyed "a-b" (order of the ids as declared in the molecule). */
  highlight?: Readonly<Record<string, string>>;
  /** Atom ids whose labels should not be drawn (for example a group that has left). */
  hidden?: readonly string[];
};

/** Draws a skeletal structure: bonds first, then heteroatom labels and charges. */
export function Mol({
  mol,
  at: placement,
  opacity = 1,
  highlight,
  hidden,
}: MolProps) {
  if (opacity <= 0) return null;
  const gone = new Set(hidden ?? []);
  return (
    <g opacity={opacity}>
      {mol.bonds.map((bond) => {
        if (gone.has(bond.a) || gone.has(bond.b)) return null;
        const a = find(mol, bond.a);
        const b = find(mol, bond.b);
        const start = place(a.x, a.y, placement);
        const end = place(b.x, b.y, placement);
        const length = Math.hypot(end.x - start.x, end.y - start.y);
        const ux = Math.abs(end.x - start.x) / length;
        const uy = Math.abs(end.y - start.y) / length;
        return (
          <BondLine
            key={`${bond.a}-${bond.b}`}
            from={start}
            to={end}
            trimFrom={labelTrim(a.label, ux, uy)}
            trimTo={labelTrim(b.label, ux, uy)}
            order={bond.order ?? 1}
            color={
              highlight?.[`${bond.a}-${bond.b}`] ?? bond.color ?? colors.text
            }
            dashed={bond.dashed ?? false}
          />
        );
      })}
      {mol.atoms.map((atom) => {
        if (!atom.label || gone.has(atom.id)) return null;
        const pos = place(atom.x, atom.y, placement);
        return (
          <g key={atom.id}>
            <SvgText
              x={pos.x}
              y={pos.y}
              size={44}
              weight={500}
              fill={atom.color ?? colors.text}
            >
              <Subscripted text={atom.label} size={44} />
            </SvgText>
            {atom.charge ? (
              <SvgText
                x={pos.x + 24}
                y={pos.y - 22}
                size={32}
                weight={700}
                fill={atom.color ?? colors.text}
              >
                {atom.charge}
              </SvgText>
            ) : null}
          </g>
        );
      })}
    </g>
  );
}

type SvgTextProps = {
  x: number;
  y: number;
  size: number;
  fill?: string;
  weight?: 400 | 500 | 700;
  anchor?: "start" | "middle" | "end";
  opacity?: number;
  children: ReactNode;
};

/** SVG text in the lesson font, centred vertically on `y`. */
export function SvgText({
  x,
  y,
  size,
  fill = colors.text,
  weight = 400,
  anchor = "middle",
  opacity = 1,
  children,
}: SvgTextProps) {
  if (opacity <= 0) return null;
  return (
    <text
      x={x}
      y={y}
      fontFamily={FONT}
      fontSize={size}
      fontWeight={weight}
      fill={fill}
      opacity={opacity}
      textAnchor={anchor}
      dominantBaseline="central"
    >
      {children}
    </text>
  );
}

type CurvedArrowProps = {
  from: Pt;
  to: Pt;
  /** Signed sideways offset of the curve's control point in px. */
  bend?: number;
  /** 0 to 1 draw-on progress. */
  progress: number;
  color?: string;
};

const HEAD_LENGTH = 22;
const HEAD_HALF_WIDTH = 11;

/** Curved mechanism arrow that draws on from tail to head, then shows its head. */
export function CurvedArrow({
  from,
  to,
  bend = 50,
  progress,
  color = colors.text,
}: CurvedArrowProps) {
  if (progress <= 0) return null;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.hypot(dx, dy);
  const control = {
    x: (from.x + to.x) / 2 - (dy / length) * bend,
    y: (from.y + to.y) / 2 + (dx / length) * bend,
  };
  const tx = to.x - control.x;
  const ty = to.y - control.y;
  const tangent = Math.hypot(tx, ty);
  const ux = tx / tangent;
  const uy = ty / tangent;
  const base = { x: to.x - ux * HEAD_LENGTH, y: to.y - uy * HEAD_LENGTH };
  const head = [
    `${to.x},${to.y}`,
    `${base.x - uy * HEAD_HALF_WIDTH},${base.y + ux * HEAD_HALF_WIDTH}`,
    `${base.x + uy * HEAD_HALF_WIDTH},${base.y - ux * HEAD_HALF_WIDTH}`,
  ].join(" ");
  const headOpacity = Math.min(1, Math.max(0, (progress - 0.85) / 0.15));
  return (
    <g>
      <path
        d={`M ${from.x} ${from.y} Q ${control.x} ${control.y} ${base.x} ${base.y}`}
        pathLength={1}
        strokeDasharray="1 1"
        strokeDashoffset={1 - progress}
        stroke={color}
        strokeWidth={5}
        strokeLinecap="round"
        fill="none"
      />
      <polygon points={head} fill={color} opacity={headOpacity} />
    </g>
  );
}

/** Straight reaction arrow with a filled head, used between structures. */
export function ReactionArrow({
  from,
  to,
  progress,
  color = colors.text,
}: {
  from: Pt;
  to: Pt;
  progress: number;
  color?: string;
}) {
  if (progress <= 0) return null;
  const end = {
    x: from.x + (to.x - from.x) * progress,
    y: from.y + (to.y - from.y) * progress,
  };
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.hypot(dx, dy);
  const ux = dx / length;
  const uy = dy / length;
  const base = { x: end.x - ux * 26, y: end.y - uy * 26 };
  const head = [
    `${end.x},${end.y}`,
    `${base.x - uy * 13},${base.y + ux * 13}`,
    `${base.x + uy * 13},${base.y - ux * 13}`,
  ].join(" ");
  return (
    <g>
      <line
        x1={from.x}
        y1={from.y}
        x2={base.x}
        y2={base.y}
        stroke={color}
        strokeWidth={5}
        strokeLinecap="round"
      />
      <polygon points={head} fill={color} />
    </g>
  );
}
