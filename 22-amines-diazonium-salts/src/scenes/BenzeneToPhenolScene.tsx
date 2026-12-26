// Scene 9: worked example (benzene to phenol in four steps), the pitfall note, the key-takeaways card and the closing fade.

import { AbsoluteFill } from "remotion";
import { NoteBox, StepPanel } from "../components/Callouts";
import { dropped, fadeIn, progress } from "../components/anim";
import { Canvas, Mol, ReactionArrow } from "../components/Chem";
import { useSceneFrame } from "../components/SceneFrame";
import { SceneTitle } from "../components/SceneTitle";
import {
  ANILINE,
  DIAZONIUM,
  NITROBENZENE,
  PHENOL,
} from "../components/structures";
import { F, Text } from "../components/Text";
import { cue } from "../cues";
import { CLOSING, colors, FONT, type } from "../theme";

const SCENE = "benzene-to-phenol";

const CUES = {
  hook: cue(SCENE, "Benzene cannot be hydroxylated"),
  nitrate: cue(SCENE, "so nitrate"),
  reduce: cue(SCENE, "Reduce hydrogen over platinum"),
  diazotize: cue(SCENE, "Diazotize cold sodium nitrite"),
  hydrolyze: cue(SCENE, "Hydrolyze warm water"),
  installed: cue(SCENE, "The amino group is installed"),
  remember: cue(SCENE, "Remember degree counts"),
  second: cue(SCENE, "keeps the score"),
  third: cue(SCENE, "lone pair hides"),
  fourth: cue(SCENE, "one cold diazonium salt"),
};

const LEFTS = [100, 540, 980, 1420] as const;
const WIDTH = 380;

const STEPS = [
  {
    title: "Nitrate",
    mol: NITROBENZENE,
    reagent: "HNO3, H2SO4",
    at: CUES.nitrate,
  },
  { title: "Reduce", mol: ANILINE, reagent: "H2 / Pt", at: CUES.reduce },
  {
    title: "Diazotize",
    mol: DIAZONIUM,
    reagent: "NaNO2, HCl, 0–5 °C",
    at: CUES.diazotize,
  },
  {
    title: "Hydrolyze",
    mol: PHENOL,
    reagent: "H2O, H+, heat",
    at: CUES.hydrolyze,
  },
] as const;

const TAKEAWAYS = [
  { text: "Amine degree counts carbon groups on nitrogen.", at: CUES.remember },
  {
    text: "pKaH keeps the score: higher means stronger base.",
    at: CUES.second,
  },
  { text: "Aniline's lone pair hides in the ring.", at: CUES.third },
  { text: "One cold diazonium salt opens seven doors.", at: CUES.fourth },
] as const;

/** Scene 9 component: the four-step synthesis, then the takeaways card replacing it. */
export function BenzeneToPhenolScene() {
  const frame = useSceneFrame();
  const panels = 1 - progress(frame, CUES.remember - 15, CUES.remember + 5);
  const card = progress(frame, CUES.remember - 10, CUES.remember + 10);
  return (
    <AbsoluteFill>
      <SceneTitle>Why Four Steps, Not One?</SceneTitle>
      <Text
        x={128}
        y={260}
        size={type.label}
        color={colors.gray}
        opacity={Math.min(panels, fadeIn(frame, CUES.hook))}
      >
        Benzene cannot be hydroxylated directly.
      </Text>
      {STEPS.map((step, index) => (
        <div key={step.title}>
          <StepPanel
            left={LEFTS[index] ?? 0}
            top={300}
            width={WIDTH}
            height={360}
            step={index + 1}
            title={step.title}
            opacity={Math.min(panels, fadeIn(frame, step.at))}
          />
          <Text
            x={(LEFTS[index] ?? 0) + WIDTH / 2}
            y={620}
            size={type.note}
            anchor="middle"
            color={colors.gray}
            opacity={Math.min(panels, fadeIn(frame, step.at + 10))}
          >
            <F>{step.reagent}</F>
          </Text>
        </div>
      ))}
      <Canvas>
        {STEPS.map((step, index) => (
          <Mol
            key={step.title}
            mol={step.mol}
            at={{ x: (LEFTS[index] ?? 0) + WIDTH / 2, y: 520, scale: 0.8 }}
            opacity={Math.min(panels, fadeIn(frame, step.at + 5))}
          />
        ))}
        {[0, 1, 2].map((index) => (
          <ReactionArrow
            key={index}
            from={{ x: (LEFTS[index] ?? 0) + WIDTH + 6, y: 480 }}
            to={{ x: (LEFTS[index + 1] ?? 0) - 6, y: 480 }}
            progress={
              panels < 1
                ? 0
                : progress(
                    frame,
                    (STEPS[index + 1]?.at ?? 0) - 10,
                    (STEPS[index + 1]?.at ?? 0) + 10,
                  )
            }
            color={colors.gray}
          />
        ))}
      </Canvas>
      <Text
        x={1560}
        y={700}
        size={type.label}
        color={colors.warn}
        weight={700}
        anchor="middle"
        opacity={Math.min(panels, fadeIn(frame, CUES.hydrolyze + 25))}
      >
        <F>N2</F> ↑
      </Text>
      <NoteBox
        opacity={Math.min(panels, fadeIn(frame, CUES.installed))}
        width={900}
      >
        Pitfall: OH cannot go onto benzene directly. The amino group is
        installed, used, then deleted.
      </NoteBox>
      {card > 0 ? (
        <div
          style={{
            position: "absolute",
            left: 360,
            top: 260,
            width: 1200,
            height: 640,
            boxSizing: "border-box",
            padding: "56px 64px",
            border: `2px solid ${colors.panelBorder}`,
            borderRadius: 24,
            background: "#FFFFFF",
            boxShadow: "0 12px 40px rgba(15, 23, 42, 0.12)",
            opacity: card,
            fontFamily: FONT,
            color: colors.text,
          }}
        >
          <div
            style={{ fontSize: type.body, fontWeight: 700, marginBottom: 40 }}
          >
            Key takeaways
          </div>
          {TAKEAWAYS.map((item, index) => {
            const { opacity, dy } = dropped(frame, item.at);
            return (
              <div
                key={item.text}
                style={{
                  display: "flex",
                  gap: 24,
                  alignItems: "center",
                  marginBottom: 36,
                  fontSize: 38,
                  lineHeight: 1.3,
                  opacity,
                  transform: `translateY(${dy}px)`,
                }}
              >
                <span
                  style={{
                    flex: "none",
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    background: colors.accent,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {index + 1}
                </span>
                <span>{item.text}</span>
              </div>
            );
          })}
        </div>
      ) : null}
    </AbsoluteFill>
  );
}

/** Final second of the video: a fade to black over the last frame of the takeaways card. */
export function ClosingFade() {
  const frame = useSceneFrame();
  const length = CLOSING.to - CLOSING.from;
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000000",
        opacity: progress(frame, 0, length),
      }}
    />
  );
}
