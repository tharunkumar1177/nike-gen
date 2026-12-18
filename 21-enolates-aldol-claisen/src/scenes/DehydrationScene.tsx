// Scene 5: E1cB dehydration of the aldol to a conjugated enone, plus the crossed-aldol rule.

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
import { NoteBox, Para } from "../components/Callouts";
import { useSceneFrame } from "../components/SceneFrame";
import { SceneTitle } from "../components/SceneTitle";
import {
  CROTONALDEHYDE,
  HYDROXYBUTANAL,
  HYDROXY_ENOLATE,
} from "../components/structures";
import { cue } from "../cues";
import { colors, FONT } from "../theme";

const SCENE = "e1cb-crossed";
const SCALE = 1.1;
const ALDOL = { x: 120, y: 520, scale: SCALE } as const;
const ENOLATE = { x: 760, y: 520, scale: SCALE } as const;
const ENONE = { x: 1340, y: 520, scale: SCALE } as const;

const CUES = {
  heat: cue(SCENE, "Heat the aldol and it loses water"),
  enolate: cue(SCENE, "Base removes an alpha hydrogen"),
  expel: cue(SCENE, "the enolate expels hydroxide"),
  enone: cue(SCENE, "it gives but two enal"),
  note: cue(SCENE, "ketone aldol reactions favor the reactants"),
  crossed: cue(SCENE, "And in a crossed aldol"),
};

/** Scene 5 component: aldol to enolate to enone, then the crossed-aldol rule card. */
export function DehydrationScene() {
  const frame = useSceneFrame();
  const aldol = fadeIn(frame, CUES.heat);
  const first = progress(frame, CUES.enolate, CUES.enolate + 20);
  const enolate = fadeIn(frame, CUES.enolate + 10);
  const arrowOne = progress(frame, CUES.expel, CUES.expel + 20);
  const arrowTwo = progress(frame, CUES.expel + 20, CUES.expel + 40);
  const second = progress(frame, CUES.enone, CUES.enone + 20);
  const enone = fadeIn(frame, CUES.enone + 10);
  const crossed = fadeIn(frame, CUES.crossed);
  const bondMid = mid(HYDROXY_ENOLATE, "c2", "c1", ENOLATE);
  const nextMid = mid(HYDROXY_ENOLATE, "c2", "c3", ENOLATE);
  const lossStart = mid(HYDROXY_ENOLATE, "c3", "oh", ENOLATE);
  const hydroxide = at(HYDROXY_ENOLATE, "oh", ENOLATE);
  return (
    <AbsoluteFill>
      <SceneTitle>Losing Water, Choosing Partners</SceneTitle>
      <Canvas>
        <Mol mol={HYDROXYBUTANAL} at={ALDOL} opacity={aldol} />
        <SvgText
          x={ALDOL.x + 115}
          y={590}
          size={30}
          fill={colors.gray}
          opacity={aldol}
        >
          3-hydroxybutanal
        </SvgText>
        <ReactionArrow
          from={{ x: 400, y: 480 }}
          to={{ x: 700, y: 480 }}
          progress={first}
        />
        <SvgText
          x={550}
          y={440}
          size={30}
          fill={colors.gray}
          opacity={first}
        >
          base removes α-H
        </SvgText>
        <Mol mol={HYDROXY_ENOLATE} at={ENOLATE} opacity={enolate} />
        <CurvedArrow
          from={{ x: bondMid.x, y: bondMid.y - 8 }}
          to={{ x: nextMid.x - 4, y: nextMid.y - 8 }}
          bend={-35}
          progress={arrowOne}
          color={colors.accent}
        />
        <CurvedArrow
          from={{ x: lossStart.x + 8, y: lossStart.y }}
          to={{ x: hydroxide.x + 62, y: hydroxide.y - 4 }}
          bend={35}
          progress={arrowTwo}
          color={colors.warn}
        />
        <SvgText
          x={ENOLATE.x + 115}
          y={590}
          size={30}
          fill={colors.gray}
          opacity={enolate}
        >
          E1cB: enolate expels OH⁻
        </SvgText>
        <ReactionArrow
          from={{ x: 1030, y: 480 }}
          to={{ x: 1290, y: 480 }}
          progress={second}
        />
        <Mol mol={CROTONALDEHYDE} at={ENONE} opacity={enone} />
        <SvgText
          x={ENONE.x + 115}
          y={590}
          size={30}
          fill={colors.gray}
          opacity={enone}
        >
          but-2-enal + H₂O
        </SvgText>
        <SvgText
          x={ENONE.x + 115}
          y={632}
          size={30}
          weight={700}
          fill={colors.accent}
          opacity={enone}
        >
          conjugated C=C–C=O
        </SvgText>
      </Canvas>
      <div
        style={{
          position: "absolute",
          left: 100,
          top: 690,
          width: 1720,
          height: 150,
          boxSizing: "border-box",
          border: `2px solid ${colors.panelBorder}`,
          borderRadius: 20,
          background: colors.panel,
          opacity: crossed,
          fontFamily: FONT,
        }}
      />
      <Para left={136} top={712} width={1650} size={34} opacity={crossed}>
        <b>Crossed aldol:</b> two different partners can give four products,
        unless one partner has no α-H or is a much better donor.
      </Para>
      <NoteBox opacity={fadeIn(frame, CUES.note)} width={900}>
        Ketone aldols favour the reactants; dehydration rescues the yield.
      </NoteBox>
    </AbsoluteFill>
  );
}
