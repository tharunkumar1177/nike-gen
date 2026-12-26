// Video geometry, scene timing, colour tokens and type scale for the amines and diazonium salts lesson.
// Imported by scenes only; Node scripts read the timeline through `timeline.ts`.

import { loadFont } from "@remotion/google-fonts/IBMPlexSans";
import script from "../audio/script.json";
import { layout, type Span } from "./timeline";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "500", "700"],
  subsets: ["latin", "greek"],
});

export const FONT = fontFamily;

const timeline = layout(script);

export const VIDEO = {
  width: 1920,
  height: 1080,
  fps: script.fps,
  durationInFrames: timeline.durationInFrames,
} as const;

/** Safe margin from every frame edge, per `style.md`. */
export const SAFE = 100;
export const CROSSFADE = 30;

/** Scene title: 70 px bold, no rules; offsets follow `style.md` (1/5 and 2/5 of the font size). */
export const TITLE = {
  size: 70,
  left: SAFE + 28,
  top: SAFE + 14,
} as const;

/** First y available to scene content: title bottom plus 2/5 of the title size, rounded up. */
export const CONTENT_TOP = 240;
export const CONTENT_BOTTOM = VIDEO.height - SAFE;

export const colors = {
  background: "#FFFFFF",
  text: "#1C1C1E",
  gray: "#6B7280",
  accent: "#2563EB",
  accentFill: "#DBEAFE",
  oxy: "#DC2626",
  oxyFill: "#FEE2E2",
  warn: "#B45309",
  warnFill: "#FEF3C7",
  elec: "#7C3AED",
  elecFill: "#EDE9FE",
  good: "#047857",
  goodFill: "#D1FAE5",
  panel: "#F8FAFC",
  panelBorder: "#E2E8F0",
  noteFill: "#FFFBEB",
  noteBorder: "#FDE68A",
  noteText: "#92400E",
} as const;

export const type = {
  title: TITLE.size,
  body: 48,
  label: 32,
  note: 28,
} as const;

export const NARRATED_SCENES = [
  "what-is-an-amine",
  "basicity-score",
  "aniline-vs-cyclohexylamine",
  "base-or-nucleophile",
  "four-routes-to-amines",
  "hofmann-elimination",
  "diazotization",
  "diazonium-hub",
  "benzene-to-phenol",
] as const;

export type NarratedScene = (typeof NARRATED_SCENES)[number];

/** Frame range of each scene; keys match the scene ids in `audio/script.json`. */
export const SCENES = Object.fromEntries(
  NARRATED_SCENES.map((id) => {
    const span = timeline.spans.find((entry) => entry.scene === id);
    if (!span) {
      throw new Error(`No narration line for ${id}.`);
    }
    return [id, span];
  }),
) as Record<NarratedScene, Span>;

export const CLOSING = timeline.closing;
