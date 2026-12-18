// Top-level composition: soundtrack plus the nine narrated scenes laid end to end with crossfades.

import type { ReactNode } from "react";
import { AbsoluteFill, Html5Audio, staticFile } from "remotion";
import { SceneFrame } from "./components/SceneFrame";
import { AlphaAcidityScene } from "./scenes/AlphaAcidityScene";
import { AldolScene } from "./scenes/AldolScene";
import { BiologyScene } from "./scenes/BiologyScene";
import { ClaisenScene } from "./scenes/ClaisenScene";
import { DehydrationScene } from "./scenes/DehydrationScene";
import { EnolateResonanceScene } from "./scenes/EnolateResonanceScene";
import { FullEquivalentScene } from "./scenes/FullEquivalentScene";
import { KineticThermoScene } from "./scenes/KineticThermoScene";
import { ClosingFade, TakeawaysScene } from "./scenes/TakeawaysScene";
import { CLOSING, colors, SCENES, type NarratedScene } from "./theme";

const STEPS: { id: NarratedScene; name: string; scene: ReactNode }[] = [
  { id: "alpha-acidity", name: "Alpha acidity", scene: <AlphaAcidityScene /> },
  {
    id: "enolate-resonance",
    name: "Enolate resonance",
    scene: <EnolateResonanceScene />,
  },
  {
    id: "kinetic-vs-thermodynamic",
    name: "Kinetic vs thermodynamic",
    scene: <KineticThermoScene />,
  },
  { id: "aldol-mechanism", name: "Aldol mechanism", scene: <AldolScene /> },
  {
    id: "e1cb-crossed",
    name: "Dehydration and crossed aldol",
    scene: <DehydrationScene />,
  },
  { id: "claisen", name: "Claisen condensation", scene: <ClaisenScene /> },
  {
    id: "full-equivalent",
    name: "Full equivalent of base",
    scene: <FullEquivalentScene />,
  },
  { id: "biology-hooks", name: "Biology", scene: <BiologyScene /> },
  { id: "key-takeaways", name: "Key takeaways", scene: <TakeawaysScene /> },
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
