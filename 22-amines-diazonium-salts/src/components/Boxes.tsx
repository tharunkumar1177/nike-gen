// Small HTML building blocks shared by scenes: rounded chips and growing bars.

import type { ReactNode } from "react";
import { colors, FONT, type } from "../theme";

type ChipProps = {
  left: number;
  top: number;
  width: number;
  height: number;
  opacity?: number;
  /** Vertical offset in px, for drop-ins. */
  dy?: number;
  fill?: string;
  border?: string;
  color?: string;
  size?: number;
  weight?: 400 | 500 | 700;
  radius?: number;
  children: ReactNode;
};

/** Rounded, bordered box with centred text. */
export function Chip({
  left,
  top,
  width,
  height,
  opacity = 1,
  dy = 0,
  fill = colors.panel,
  border = colors.panelBorder,
  color = colors.text,
  size = type.label,
  weight = 500,
  radius = 16,
  children,
}: ChipProps) {
  if (opacity <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left,
        top: top + dy,
        width,
        height,
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        border: `2px solid ${border}`,
        borderRadius: radius,
        background: fill,
        fontFamily: FONT,
        fontSize: size,
        fontWeight: weight,
        lineHeight: 1.2,
        color,
        opacity,
      }}
    >
      <span>{children}</span>
    </div>
  );
}

type BarProps = {
  /** Left edge of the bar in px. */
  left: number;
  /** y of the bar baseline in px. */
  baseline: number;
  width: number;
  /** Full bar height in px. */
  height: number;
  /** 0 to 1 growth progress. */
  grow: number;
  color: string;
};

/** Vertical bar that grows upward from its baseline. */
export function Bar({ left, baseline, width, height, grow, color }: BarProps) {
  if (grow <= 0) return null;
  const shown = height * grow;
  return (
    <div
      style={{
        position: "absolute",
        left,
        top: baseline - shown,
        width,
        height: shown,
        background: color,
        borderRadius: "8px 8px 0 0",
      }}
    />
  );
}
