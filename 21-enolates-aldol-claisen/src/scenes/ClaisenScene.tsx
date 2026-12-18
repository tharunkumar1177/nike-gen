// Scene 6: Claisen condensation of ethyl acetate to ethyl acetoacetate, in three mechanism panels.

import { AbsoluteFill } from "remotion";
import { fadeIn, progress } from "../components/anim";
import { Canvas, CurvedArrow, Mol, SvgText, at } from "../components/Chem";
import { NoteBox, StepPanel } from "../components/Callouts";
import { useSceneFrame } from "../components/SceneFrame";
import { SceneTitle } from "../components/SceneTitle";
import { Arrow, F, Text } from "../components/Text";
import {
  ACETOACETATE,
  ESTER,
  ESTER_ENOLATE,
  ETHYL_ACETATE,
} from "../components/structures";
import { cue } from "../cues";
import { colors } from "../theme";

const SCENE = "claisen";
const PANEL = { width: 500, height: 460, top: 380 } as const;
const [P1, P2, P3] = [100, 680, 1260] as const;
const TOP = PANEL.top;

const CUES = {
  strip: cue(SCENE, "Take ethyl acetate with one equivalent"),
  one: cue(SCENE, "Ethoxide makes an enolate"),
  two: cue(SCENE, "The enolate attacks a second ester"),
  three: cue(SCENE, "tetrahedral intermediate expels ethoxide"),
  product: cue(SCENE, "The product is ethyl acetoacetate"),
  note: cue(SCENE, "acyl substitution unlike the aldol"),
};

/** Scene 6 component: enolate formation, attack on a second ester, and loss of ethoxide. */
export function ClaisenScene() {
  const frame = useSceneFrame();
  const strip = fadeIn(frame, 20);
  const panelOne = fadeIn(frame, CUES.strip);
  const panelTwo = fadeIn(frame, CUES.two - 15);
  const panelThree = fadeIn(frame, CUES.three - 15);
  const base = progress(frame, CUES.one, CUES.one + 24);
  const attack = progress(frame, CUES.two, CUES.two + 30);
  const leave = progress(frame, CUES.three, CUES.three + 24);
  const product = fadeIn(frame, CUES.product);

  const acetate = { x: P1 + 110, y: TOP + 330 } as const;
  const hydrogen = at(ETHYL_ACETATE, "h", acetate);

  const nucleophileAt = { x: P2 + 250, y: TOP + 410, flip: true } as const;
  const electrophileAt = { x: P2 + 420, y: TOP + 270, flip: true } as const;
  const nucleophile = at(ESTER_ENOLATE, "ca", nucleophileAt);
  const electrophile = at(ESTER, "c", electrophileAt);

  const ketoEster = { x: P3 + 60, y: TOP + 330, scale: 1.1 } as const;
  const ethoxide = at(ACETOACETATE, "oet", ketoEster);

  return (
    <AbsoluteFill>
      <SceneTitle>The Claisen Condensation</SceneTitle>
      <Text x={960} y={295} size={44} anchor="middle" opacity={strip}>
        <F>2 CH3CO2Et</F>
        <Arrow />
        <F>CH3COCH2CO2Et</F>
      </Text>
      <Text
        x={960}
        y={345}
        size={30}
        anchor="middle"
        color={colors.gray}
        opacity={strip}
      >
        1 equivalent NaOEt · ethyl acetate to ethyl acetoacetate
      </Text>
      <StepPanel
        left={P1}
        {...PANEL}
        step={1}
        title="Enolate forms"
        opacity={panelOne}
      />
      <StepPanel
        left={P2}
        {...PANEL}
        step={2}
        title="Enolate attacks ester"
        opacity={panelTwo}
      />
      <StepPanel
        left={P3}
        {...PANEL}
        step={3}
        title="Ethoxide leaves"
        opacity={panelThree}
      />
      <Canvas>
        <Mol mol={ETHYL_ACETATE} at={acetate} opacity={panelOne} />
        <SvgText
          x={P1 + 90}
          y={TOP + 190}
          size={40}
          weight={700}
          fill={colors.warn}
          opacity={panelOne}
        >
          EtO⁻
        </SvgText>
        <CurvedArrow
          from={{ x: hydrogen.x + 4, y: hydrogen.y - 52 }}
          to={{ x: hydrogen.x + 2, y: hydrogen.y - 26 }}
          bend={-20}
          progress={base}
          color={colors.warn}
        />
        <SvgText
          x={P1 + 250}
          y={TOP + 410}
          size={30}
          fill={colors.gray}
          opacity={base}
        >
          α-H removed → enolate
        </SvgText>

        <Mol mol={ESTER_ENOLATE} at={nucleophileAt} opacity={panelTwo} />
        <Mol mol={ESTER} at={electrophileAt} opacity={panelTwo} />
        <CurvedArrow
          from={{ x: nucleophile.x + 6, y: nucleophile.y - 10 }}
          to={{ x: electrophile.x + 2, y: electrophile.y + 20 }}
          bend={40}
          progress={attack}
          color={colors.accent}
        />
        <SvgText
          x={P2 + 250}
          y={TOP + 445}
          size={28}
          fill={colors.accent}
          opacity={attack}
        >
          new C–C bond
        </SvgText>

        <Mol mol={ACETOACETATE} at={ketoEster} opacity={panelThree} />
        <SvgText
          x={ethoxide.x + 40}
          y={TOP + 410}
          size={36}
          weight={700}
          fill={colors.warn}
          opacity={leave}
        >
          + EtO⁻
        </SvgText>
        <SvgText
          x={P3 + 250}
          y={TOP + 445}
          size={28}
          fill={colors.accent}
          opacity={product}
        >
          β-keto ester
        </SvgText>
      </Canvas>
      <NoteBox opacity={fadeIn(frame, CUES.note)} width={820}>
        The tetrahedral intermediate expels alkoxide: acyl substitution, unlike
        the aldol.
      </NoteBox>
    </AbsoluteFill>
  );
}
