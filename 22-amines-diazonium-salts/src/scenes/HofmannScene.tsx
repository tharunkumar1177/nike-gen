// Scene 6: Hofmann elimination, which gives the least-substituted alkene, unlike Zaitsev.

import { AbsoluteFill } from "remotion";
import { Chip } from "../components/Boxes";
import { NoteBox, StepPanel } from "../components/Callouts";
import { dropped, fadeIn } from "../components/anim";
import { Canvas, Mol, SvgText } from "../components/Chem";
import { useSceneFrame } from "../components/SceneFrame";
import { SceneTitle } from "../components/SceneTitle";
import { BUTAN_2_AMINE, BUT_1_ENE, BUT_2_ENE } from "../components/structures";
import { F, Sup, Text } from "../components/Text";
import { cue } from "../cues";
import { colors, type } from "../theme";

const SCENE = "hofmann-elimination";

const CUES = {
  question: cue(SCENE, "What if we over-alkylate"),
  methylation: cue(SCENE, "Exhaustive methylation"),
  silver: cue(SCENE, "silver oxide"),
  heat: cue(SCENE, "and heat drives"),
  bulky: cue(SCENE, "The bulky ammonium group"),
  butan: cue(SCENE, "Butan-two-amine gives"),
  rule: cue(SCENE, "Hofmann's rule"),
};

const PANELS = [
  { left: 100, title: "Methylate", at: CUES.methylation },
  { left: 700, title: "Swap anion", at: CUES.silver },
  { left: 1300, title: "Heat: E2", at: CUES.heat },
] as const;

/** Scene 6 component: three step panels, the but-1-ene versus but-2-ene result and the Note box. */
export function HofmannScene() {
  const frame = useSceneFrame();
  return (
    <AbsoluteFill>
      <SceneTitle>Breaking Zaitsev on Purpose</SceneTitle>
      {PANELS.map((panel, index) => (
        <StepPanel
          key={panel.title}
          left={panel.left}
          top={270}
          width={520}
          height={300}
          step={index + 1}
          title={panel.title}
          opacity={fadeIn(frame, panel.at)}
        />
      ))}
      <Text
        x={360}
        y={420}
        size={type.label}
        anchor="middle"
        {...dropped(frame, CUES.methylation + 10)}
      >
        excess <F>CH3I</F>
      </Text>
      <Text
        x={360}
        y={480}
        size={type.label}
        anchor="middle"
        color={colors.warn}
        {...dropped(frame, CUES.methylation + 30)}
      >
        <F>NR3</F>
        <Sup>+</Sup> is the leaving group
      </Text>
      <Text
        x={960}
        y={420}
        size={type.label}
        anchor="middle"
        {...dropped(frame, CUES.silver + 10)}
      >
        <F>Ag2O</F>, <F>H2O</F>
      </Text>
      <Text
        x={960}
        y={480}
        size={type.label}
        anchor="middle"
        color={colors.gray}
        {...dropped(frame, CUES.silver + 30)}
      >
        iodide becomes hydroxide
      </Text>
      <Text
        x={1560}
        y={420}
        size={type.label}
        anchor="middle"
        {...dropped(frame, CUES.bulky)}
      >
        takes the least hindered β-H
      </Text>
      <Text
        x={1560}
        y={480}
        size={type.label}
        anchor="middle"
        color={colors.warn}
        {...dropped(frame, CUES.bulky + 20)}
      >
        Δ drives the E2
      </Text>
      <Canvas>
        <Mol
          mol={BUTAN_2_AMINE}
          at={{ x: 160, y: 700, scale: 0.9 }}
          opacity={fadeIn(frame, CUES.question)}
        />
        <Mol
          mol={BUT_1_ENE}
          at={{ x: 900, y: 690, scale: 0.9 }}
          opacity={fadeIn(frame, CUES.butan)}
        />
        <Mol
          mol={BUT_2_ENE}
          at={{ x: 1400, y: 690, scale: 0.9 }}
          opacity={fadeIn(frame, CUES.butan + 25)}
        />
        <SvgText
          x={600}
          y={720}
          size={type.body}
          fill={colors.gray}
          opacity={fadeIn(frame, CUES.butan)}
        >
          gives
        </SvgText>
      </Canvas>
      <Chip
        left={840}
        top={770}
        width={320}
        height={70}
        fill={colors.accentFill}
        border={colors.accent}
        color={colors.accent}
        weight={700}
        opacity={fadeIn(frame, CUES.butan)}
      >
        but-1-ene: major
      </Chip>
      <Chip
        left={1340}
        top={770}
        width={320}
        height={70}
        color={colors.gray}
        opacity={fadeIn(frame, CUES.butan + 25)}
      >
        but-2-ene: minor
      </Chip>
      <NoteBox opacity={fadeIn(frame, CUES.rule)} width={900}>
        Hofmann elimination (least-substituted alkene) is not the Hofmann
        rearrangement. Same name, different reaction.
      </NoteBox>
    </AbsoluteFill>
  );
}
