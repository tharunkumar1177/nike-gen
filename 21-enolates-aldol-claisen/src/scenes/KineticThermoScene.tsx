// Scene 3: kinetic (LDA) versus thermodynamic enolate of an unsymmetrical ketone.

import { AbsoluteFill } from "remotion";
import { fadeIn, progress } from "../components/anim";
import { Canvas, Mol, ReactionArrow, SvgText } from "../components/Chem";
import { NoteBox } from "../components/Callouts";
import { useSceneFrame } from "../components/SceneFrame";
import { SceneTitle } from "../components/SceneTitle";
import { Sub, Text } from "../components/Text";
import {
  ENOLATE_KINETIC,
  ENOLATE_THERMO,
  KETONE_RING,
} from "../components/structures";
import { cue } from "../cues";
import { colors } from "../theme";

const SCENE = "kinetic-vs-thermodynamic";
const SCALE = 1.2;
const KETONE = { x: 330, y: 600, scale: SCALE } as const;
const KINETIC = { x: 1180, y: 450, scale: SCALE } as const;
const THERMO = { x: 1180, y: 780, scale: SCALE } as const;

const CUES = {
  lda: cue(SCENE, "Meet L D A"),
  kinetic: cue(SCENE, "it gives the less substituted enolate"),
  thermo: cue(SCENE, "the more substituted more stable enolate wins"),
  note: cue(SCENE, "So we can steer which enolate forms"),
};

/** Scene 3 component: one ketone, two enolates, and the conditions that choose between them. */
export function KineticThermoScene() {
  const frame = useSceneFrame();
  const ketone = fadeIn(frame, 10);
  const lda = fadeIn(frame, CUES.lda);
  const kineticArrow = progress(frame, CUES.kinetic, CUES.kinetic + 20);
  const kinetic = fadeIn(frame, CUES.kinetic + 10);
  const thermoArrow = progress(frame, CUES.thermo, CUES.thermo + 20);
  const thermo = fadeIn(frame, CUES.thermo + 10);
  return (
    <AbsoluteFill>
      <SceneTitle>Two Enolates, One Dial</SceneTitle>
      <Canvas>
        <Mol mol={KETONE_RING} at={KETONE} opacity={ketone} />
        <SvgText
          x={330}
          y={290}
          size={40}
          weight={700}
          fill={colors.accent}
          opacity={lda}
        >
          LDA
        </SvgText>
        <ReactionArrow
          from={{ x: 500, y: 540 }}
          to={{ x: 940, y: 450 }}
          progress={kineticArrow}
          color={colors.accent}
        />
        <SvgText
          x={720}
          y={425}
          size={30}
          fill={colors.accent}
          opacity={kineticArrow}
        >
          LDA, −78 °C, THF
        </SvgText>
        <Mol mol={ENOLATE_KINETIC} at={KINETIC} opacity={kinetic} />
        <ReactionArrow
          from={{ x: 500, y: 660 }}
          to={{ x: 940, y: 760 }}
          progress={thermoArrow}
          color={colors.gray}
        />
        <SvgText
          x={720}
          y={785}
          size={30}
          fill={colors.gray}
          opacity={thermoArrow}
        >
          weaker base, warmer, reversible
        </SvgText>
        <Mol mol={ENOLATE_THERMO} at={THERMO} opacity={thermo} />
      </Canvas>
      <Text
        x={1360}
        y={420}
        size={34}
        weight={700}
        color={colors.accent}
        opacity={kinetic}
      >
        Kinetic enolate
      </Text>
      <Text x={1360} y={472} size={28} color={colors.gray} opacity={kinetic}>
        less substituted · forms faster
      </Text>
      <Text
        x={1360}
        y={750}
        size={34}
        weight={700}
        color={colors.gray}
        opacity={thermo}
      >
        Thermodynamic enolate
      </Text>
      <Text x={1360} y={802} size={28} color={colors.gray} opacity={thermo}>
        more substituted · more stable
      </Text>
      <Text
        x={330}
        y={340}
        size={30}
        anchor="middle"
        color={colors.gray}
        opacity={lda}
      >
        conjugate acid pK<Sub>a</Sub> 36
      </Text>
      <NoteBox opacity={fadeIn(frame, CUES.note)}>
        LDA at −78 °C gives the less-substituted (kinetic) enolate.
      </NoteBox>
    </AbsoluteFill>
  );
}
