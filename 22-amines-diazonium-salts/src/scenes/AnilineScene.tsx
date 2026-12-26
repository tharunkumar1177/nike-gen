// Scene 3: aniline versus cyclohexylamine, why delocalisation weakens the base, and amides.

import { AbsoluteFill } from "remotion";
import { Bar, Chip } from "../components/Boxes";
import { Para } from "../components/Callouts";
import { fadeIn, progress, dropped } from "../components/anim";
import { Canvas, CurvedArrow, Mol, SvgText, at, mid } from "../components/Chem";
import { useSceneFrame } from "../components/SceneFrame";
import { SceneTitle } from "../components/SceneTitle";
import { ACETAMIDE, ANILINE, CYCLOHEXYLAMINE } from "../components/structures";
import { Sup, Text } from "../components/Text";
import { cue } from "../cues";
import { colors, type } from "../theme";

const SCENE = "aniline-vs-cyclohexylamine";

const CUES = {
  put: cue(SCENE, "Put the same amino group"),
  gap: cue(SCENE, "a million-fold gap"),
  delocalised: cue(SCENE, "Aniline's lone pair is delocalised"),
  amides: cue(SCENE, "Amides go further"),
  closing: cue(SCENE, "Amides are not basic amines"),
};

const SCALE = 1.4;
const ANILINE_AT = { x: 300, y: 540, scale: SCALE } as const;
const CYCLO_AT = { x: 1150, y: 540, scale: SCALE } as const;
const BASELINE = 800;
const UNIT = 36;

/** Scene 3 component: the two amines with their pKaH bars, resonance arrows and the amide chip. */
export function AnilineScene() {
  const frame = useSceneFrame();
  const bar1 = progress(frame, CUES.put + 20, CUES.put + 44);
  const bar2 = progress(frame, CUES.put + 50, CUES.put + 74);
  const nAniline = at(ANILINE, "x", ANILINE_AT);
  const bondMid = mid(ANILINE, "r1", "x", ANILINE_AT);
  const ringMid = mid(ANILINE, "r1", "r2", ANILINE_AT);
  const arrow1 = progress(frame, CUES.delocalised, CUES.delocalised + 20);
  const arrow2 = progress(frame, CUES.delocalised + 20, CUES.delocalised + 40);
  return (
    <AbsoluteFill>
      <SceneTitle>Same NH2, a Million-Fold Gap</SceneTitle>
      <Canvas>
        <Mol mol={ANILINE} at={ANILINE_AT} opacity={fadeIn(frame, 15)} />
        <Mol mol={CYCLOHEXYLAMINE} at={CYCLO_AT} opacity={fadeIn(frame, 15)} />
        <CurvedArrow
          from={{ x: nAniline.x + 30, y: nAniline.y - 30 }}
          to={{ x: bondMid.x + 8, y: bondMid.y }}
          bend={-45}
          progress={arrow1}
          color={colors.accent}
        />
        <CurvedArrow
          from={{ x: bondMid.x + 10, y: bondMid.y + 14 }}
          to={{ x: ringMid.x + 6, y: ringMid.y + 4 }}
          bend={-30}
          progress={arrow2}
          color={colors.accent}
        />
        <SvgText x={300} y={775} size={type.label} fill={colors.gray}>
          aniline
        </SvgText>
        <SvgText x={1150} y={775} size={type.label} fill={colors.gray}>
          cyclohexylamine
        </SvgText>
        <Mol
          mol={ACETAMIDE}
          at={{ x: 300, y: 915, scale: 0.7 }}
          opacity={fadeIn(frame, CUES.amides)}
        />
      </Canvas>
      <Bar
        left={560}
        baseline={BASELINE}
        width={160}
        height={4.6 * UNIT}
        grow={bar1}
        color={colors.accent}
      />
      <Bar
        left={1420}
        baseline={BASELINE}
        width={160}
        height={10.6 * UNIT}
        grow={bar2}
        color={colors.accent}
      />
      <Text
        x={640}
        y={BASELINE - 4.6 * UNIT * bar1 - 30}
        size={48}
        weight={700}
        anchor="middle"
        opacity={bar1}
      >
        4.6
      </Text>
      <Text
        x={1500}
        y={BASELINE - 10.6 * UNIT * bar2 - 30}
        size={48}
        weight={700}
        anchor="middle"
        opacity={bar2}
      >
        10.6
      </Text>
      <Text
        x={880}
        y={540}
        size={56}
        weight={700}
        anchor="middle"
        {...dropped(frame, CUES.gap)}
      >
        ×10<Sup>6</Sup>
      </Text>
      <Text
        x={880}
        y={600}
        size={type.note}
        color={colors.gray}
        anchor="middle"
        opacity={fadeIn(frame, CUES.gap)}
      >
        in base strength
      </Text>
      <Para
        left={100}
        top={660}
        width={400}
        align="center"
        color={colors.accent}
        opacity={fadeIn(frame, CUES.delocalised)}
      >
        lone pair delocalised into the ring
      </Para>
      <Para
        left={950}
        top={660}
        width={400}
        align="center"
        color={colors.gray}
        opacity={fadeIn(frame, CUES.delocalised + 20)}
      >
        lone pair stays on N
      </Para>
      <Chip
        left={900}
        top={875}
        width={820}
        height={90}
        fill={colors.noteFill}
        border={colors.noteBorder}
        color={colors.noteText}
        size={type.note}
        opacity={fadeIn(frame, CUES.closing)}
      >
        Acetamide: pKaH about −0.5, protonates on O. Amides are not basic
        amines.
      </Chip>
      <Text
        x={400}
        y={920}
        size={type.note}
        color={colors.gray}
        opacity={fadeIn(frame, CUES.amides)}
      >
        acetamide
      </Text>
      <Text
        x={1792}
        y={290}
        size={type.note}
        color={colors.gray}
        anchor="end"
        opacity={fadeIn(frame, CUES.put)}
      >
        pKaH approximate, in water
      </Text>
    </AbsoluteFill>
  );
}
