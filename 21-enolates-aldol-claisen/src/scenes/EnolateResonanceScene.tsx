// Scene 2: deprotonation of acetone and the two resonance forms of the enolate.

import { AbsoluteFill } from "remotion";
import { fadeIn, progress } from "../components/anim";
import {
  Canvas,
  CurvedArrow,
  Mol,
  ReactionArrow,
  SvgText,
  at,
  mid,
} from "../components/Chem";
import { NoteBox } from "../components/Callouts";
import { useSceneFrame } from "../components/SceneFrame";
import { SceneTitle } from "../components/SceneTitle";
import {
  ACETONE,
  ENOLATE_CARBON,
  ENOLATE_OXYGEN,
} from "../components/structures";
import { cue } from "../cues";
import { colors } from "../theme";

const SCENE = "enolate-resonance";
const SCALE = 1.2;
const KETONE = { x: 450, y: 540, scale: SCALE } as const;
const FORM_A = { x: 950, y: 540, scale: SCALE } as const;
const FORM_B = { x: 1450, y: 540, scale: SCALE } as const;

const CUES = {
  remove: cue(SCENE, "Remove that alpha hydrogen"),
  enolate: cue(SCENE, "you get an enolate"),
  carbon: cue(SCENE, "one resonance form puts it on carbon"),
  oxygen: cue(SCENE, "the other on oxygen"),
  note: cue(SCENE, "an enol is the neutral tautomer"),
};

/** Scene 2 component: ketone plus base, then the carbanion and oxyanion resonance forms. */
export function EnolateResonanceScene() {
  const frame = useSceneFrame();
  const ketone = fadeIn(frame, 10);
  const deprotonate = progress(frame, CUES.remove, CUES.remove + 24);
  const toEnolate = progress(frame, CUES.enolate, CUES.enolate + 20);
  const formA = fadeIn(frame, CUES.enolate + 10);
  const arrowC = progress(frame, CUES.carbon, CUES.carbon + 20);
  const arrowO = progress(frame, CUES.carbon + 20, CUES.carbon + 40);
  const formB = fadeIn(frame, CUES.oxygen);
  const resonance = progress(frame, CUES.oxygen, CUES.oxygen + 20);
  const hydrogen = at(ACETONE, "h", KETONE);
  const ca = at(ENOLATE_CARBON, "ca", FORM_A);
  const co = mid(ENOLATE_CARBON, "c", "ca", FORM_A);
  const cO = mid(ENOLATE_CARBON, "c", "o", FORM_A);
  const oxygen = at(ENOLATE_CARBON, "o", FORM_A);
  return (
    <AbsoluteFill>
      <SceneTitle>Meet the Enolate</SceneTitle>
      <Canvas>
        <Mol mol={ACETONE} at={KETONE} opacity={ketone} />
        <SvgText
          x={hydrogen.x - 40}
          y={hydrogen.y - 96}
          size={44}
          weight={700}
          fill={colors.warn}
          opacity={ketone}
        >
          B⁻
        </SvgText>
        <CurvedArrow
          from={{ x: hydrogen.x - 28, y: hydrogen.y - 70 }}
          to={{ x: hydrogen.x - 18, y: hydrogen.y - 28 }}
          bend={-30}
          progress={deprotonate}
          color={colors.warn}
        />
        <ReactionArrow
          from={{ x: 600, y: 540 }}
          to={{ x: 780, y: 540 }}
          progress={toEnolate}
        />
        <SvgText
          x={690}
          y={490}
          size={32}
          fill={colors.gray}
          opacity={toEnolate}
        >
          − BH
        </SvgText>
        <Mol mol={ENOLATE_CARBON} at={FORM_A} opacity={formA} />
        <CurvedArrow
          from={{ x: ca.x + 12, y: ca.y + 36 }}
          to={{ x: co.x + 4, y: co.y + 6 }}
          bend={-45}
          progress={arrowC}
          color={colors.accent}
        />
        <CurvedArrow
          from={{ x: cO.x + 10, y: cO.y }}
          to={{ x: oxygen.x + 40, y: oxygen.y + 16 }}
          bend={45}
          progress={arrowO}
          color={colors.oxy}
        />
        <ReactionArrow
          from={{ x: 1195, y: 540 }}
          to={{ x: 1100, y: 540 }}
          progress={resonance}
        />
        <ReactionArrow
          from={{ x: 1195, y: 540 }}
          to={{ x: 1290, y: 540 }}
          progress={resonance}
        />
        <Mol mol={ENOLATE_OXYGEN} at={FORM_B} opacity={formB} />
        <SvgText
          x={FORM_A.x}
          y={720}
          size={32}
          fill={colors.gray}
          opacity={formA}
        >
          charge on carbon
        </SvgText>
        <SvgText
          x={FORM_B.x}
          y={720}
          size={32}
          fill={colors.gray}
          opacity={formB}
        >
          charge on oxygen
        </SvgText>
      </Canvas>
      <NoteBox opacity={fadeIn(frame, CUES.note)}>
        Enol: the neutral tautomer. Enolate: the anion.
      </NoteBox>
    </AbsoluteFill>
  );
}
