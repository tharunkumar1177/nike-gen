// Scene 2: pKaH as the basicity score, with a bar chart of ammonia and alkylamines.

import { AbsoluteFill } from "remotion";
import { Bar, Chip } from "../components/Boxes";
import { dropped, fadeIn, progress } from "../components/anim";
import { useSceneFrame } from "../components/SceneFrame";
import { SceneTitle } from "../components/SceneTitle";
import { Para } from "../components/Callouts";
import { F, Sub, Text } from "../components/Text";
import { cue } from "../cues";
import { colors, type } from "../theme";

const SCENE = "basicity-score";

const CUES = {
  score: cue(SCENE, "the score is"),
  higher: cue(SCENE, "Higher means"),
  alkyl: cue(SCENE, "Alkylamines"),
  order: cue(SCENE, "But the order is not simple"),
  solvation: cue(SCENE, "Solvation matters too"),
};

const BASELINE = 800;
const FLOOR = 8.5;
const UNIT = 120;

const BARS = [
  { name: "NH3", value: 9.3, left: 360, color: colors.gray, at: CUES.higher },
  {
    name: "MeNH2",
    value: 10.6,
    left: 600,
    color: colors.accent,
    at: CUES.alkyl,
  },
  {
    name: "Me2NH",
    value: 10.7,
    left: 840,
    color: colors.accent,
    at: CUES.alkyl + 20,
  },
  { name: "Me3N", value: 9.8, left: 1080, color: colors.warn, at: CUES.order },
  {
    name: "Cy-NH2",
    value: 10.6,
    left: 1320,
    color: colors.accent,
    at: CUES.alkyl + 40,
  },
] as const;

/** Scene 2 component: pKaH definition, the rule and an animated bar chart. */
export function BasicityScoreScene() {
  const frame = useSceneFrame();
  return (
    <AbsoluteFill>
      <SceneTitle>Keeping Score: pKaH</SceneTitle>
      <Text x={128} y={290} size={type.body} {...dropped(frame, 20)}>
        pK<Sub>a</Sub>H is the pK<Sub>a</Sub> of the conjugate acid
      </Text>
      <Chip
        left={128}
        top={348}
        width={640}
        height={72}
        radius={36}
        color={colors.accent}
        size={40}
        weight={700}
        opacity={fadeIn(frame, CUES.higher)}
      >
        higher pKaH = stronger base
      </Chip>
      {BARS.map((bar) => {
        const grow = progress(frame, bar.at, bar.at + 24);
        const height = (bar.value - FLOOR) * UNIT;
        return (
          <div key={bar.name}>
            <Bar
              left={bar.left}
              baseline={BASELINE}
              width={160}
              height={height}
              grow={grow}
              color={bar.color}
            />
            <Text
              x={bar.left + 80}
              y={BASELINE - height * grow - 28}
              size={40}
              weight={700}
              anchor="middle"
              opacity={grow}
            >
              {bar.value.toFixed(1)}
            </Text>
            <Text
              x={bar.left + 80}
              y={BASELINE + 40}
              size={type.label}
              color={colors.gray}
              anchor="middle"
              opacity={grow}
            >
              {bar.name === "Cy-NH2" ? "cyclohexylamine" : <F>{bar.name}</F>}
            </Text>
          </div>
        );
      })}
      <Para
        left={128}
        top={470}
        width={340}
        color={colors.accent}
        opacity={fadeIn(frame, CUES.alkyl + 60)}
      >
        alkyl groups stabilise the ammonium ion
      </Para>
      <Text
        x={1480}
        y={430}
        size={type.note}
        color={colors.warn}
        anchor="middle"
        opacity={fadeIn(frame, CUES.solvation)}
      >
        dips below Me<Sub>2</Sub>NH: solvation matters too
      </Text>
      <Text
        x={128}
        y={940}
        size={type.note}
        color={colors.gray}
        opacity={fadeIn(frame, CUES.score)}
      >
        pKaH approximate, in water; the axis starts at 8.5
      </Text>
    </AbsoluteFill>
  );
}
