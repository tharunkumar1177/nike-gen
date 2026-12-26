// Top-level composition: soundtrack plus the nine narrated scenes laid end to end with crossfades.

import type { ReactNode } from "react";
import { AbsoluteFill, Html5Audio, staticFile } from "remotion";
import { SceneFrame } from "./components/SceneFrame";
import { AnilineScene } from "./scenes/AnilineScene";
import { BaseOrNucleophileScene } from "./scenes/BaseOrNucleophileScene";
import { BasicityScoreScene } from "./scenes/BasicityScoreScene";
import {
  BenzeneToPhenolScene,
  ClosingFade,
} from "./scenes/BenzeneToPhenolScene";
import { DiazoniumHubScene } from "./scenes/DiazoniumHubScene";
import { DiazotizationScene } from "./scenes/DiazotizationScene";
import { FourRoutesScene } from "./scenes/FourRoutesScene";
import { HofmannScene } from "./scenes/HofmannScene";
import { WhatIsAnAmineScene } from "./scenes/WhatIsAnAmineScene";
import { CLOSING, colors, SCENES, type NarratedScene } from "./theme";

const STEPS: { id: NarratedScene; name: string; scene: ReactNode }[] = [
  {
    id: "what-is-an-amine",
    name: "What is an amine",
    scene: <WhatIsAnAmineScene />,
  },
  {
    id: "basicity-score",
    name: "Basicity score",
    scene: <BasicityScoreScene />,
  },
  {
    id: "aniline-vs-cyclohexylamine",
    name: "Aniline vs cyclohexylamine",
    scene: <AnilineScene />,
  },
  {
    id: "base-or-nucleophile",
    name: "Base or nucleophile",
    scene: <BaseOrNucleophileScene />,
  },
  {
    id: "four-routes-to-amines",
    name: "Four routes to amines",
    scene: <FourRoutesScene />,
  },
  {
    id: "hofmann-elimination",
    name: "Hofmann elimination",
    scene: <HofmannScene />,
  },
  { id: "diazotization", name: "Diazotization", scene: <DiazotizationScene /> },
  { id: "diazonium-hub", name: "Diazonium hub", scene: <DiazoniumHubScene /> },
  {
    id: "benzene-to-phenol",
    name: "Benzene to phenol and takeaways",
    scene: <BenzeneToPhenolScene />,
  },
];

/** The whole lesson: audio track and every scene in its frame range. */
export function Lesson() {
  return (
    <AbsoluteFill style={{ backgroundColor: colors.background }}>
      <Html5Audio src={staticFile("soundtrack.wav")} />
      {STEPS.map(({ id, name, scene }) => (
        <SceneFrame
          key={id}
          name={name}
          from={SCENES[id].from}
          to={SCENES[id].to}
        >
          {scene}
        </SceneFrame>
      ))}
      <SceneFrame name="Fade out" from={CLOSING.from} to={CLOSING.to}>
        <ClosingFade />
      </SceneFrame>
    </AbsoluteFill>
  );
}
