// Text containers shared by scenes: wrapped paragraphs, the Note box and step panels.

import type { ReactNode } from "react";
import { colors, FONT, SAFE, type } from "../theme";

/** Wrapped paragraph anchored at its top-left corner. */
export function Para({
  left,
  top,
  width,
  size = type.label,
  color = colors.text,
  weight = 400,
  opacity = 1,
  align = "left",
  children,
}: {
  left: number;
  top: number;
  width: number;
  size?: number;
  color?: string;
  weight?: 400 | 500 | 700;
  opacity?: number;
  align?: "left" | "center";
  children: ReactNode;
}) {
  if (opacity <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width,
        fontFamily: FONT,
        fontSize: size,
        fontWeight: weight,
        lineHeight: 1.3,
        color,
        opacity,
        textAlign: align,
      }}
    >
      {children}
    </div>
  );
}

/** Note box for pitfalls, misconceptions and hard-to-grasp points; sits on the bottom safe margin. */
export function NoteBox({
  opacity,
  width = 760,
  children,
}: {
  opacity: number;
  width?: number;
  children: ReactNode;
}) {
  if (opacity <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE,
        bottom: SAFE,
        width,
        minHeight: 100,
        boxSizing: "border-box",
        padding: "14px 24px",
        display: "flex",
        alignItems: "center",
        border: `2px solid ${colors.noteBorder}`,
        borderRadius: 16,
        background: colors.noteFill,
        fontFamily: FONT,
        fontSize: type.note,
        lineHeight: 1.3,
        color: colors.noteText,
        opacity,
      }}
    >
      <span>
        <span style={{ fontWeight: 700 }}>Note — </span>
        {children}
      </span>
    </div>
  );
}

/** Rounded step panel with a numbered heading; content is drawn over it by the scene. */
export function StepPanel({
  left,
  top,
  width,
  height,
  step,
  title,
  opacity,
}: {
  left: number;
  top: number;
  width: number;
  height: number;
  step: number;
  title: string;
  opacity: number;
}) {
  if (opacity <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width,
        height,
        boxSizing: "border-box",
        border: `2px solid ${colors.panelBorder}`,
        borderRadius: 20,
        background: colors.panel,
        opacity,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 24,
          top: 20,
          display: "flex",
          alignItems: "center",
          gap: 14,
          fontFamily: FONT,
          fontSize: type.label,
          fontWeight: 700,
          color: colors.text,
        }}
      >
        <span
          style={{
            width: 44,
            height: 44,
            borderRadius: "50%",
            background: colors.accent,
            color: "#FFFFFF",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {step}
        </span>
        {title}
      </div>
    </div>
  );
}
