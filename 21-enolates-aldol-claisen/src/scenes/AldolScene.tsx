// Scene 4: base-catalysed aldol addition of acetaldehyde, shown as three mechanism panels.

import { AbsoluteFill } from "remotion";
import { fadeIn, progress } from "../components/anim";
import { Canvas, CurvedArrow, Mol, SvgText, at } from "../components/Chem";
import { StepPanel } from "../components/Callouts";
import { useSceneFrame } from "../components/SceneFrame";
import { SceneTitle } from "../components/SceneTitle";
import { Arrow, F, Text } from "../components/Text";
import {
  ACETALDEHYDE,
  ALDEHYDE,
  ALDEHYDE_ENOLATE,
  HYDROXYBUTANAL,
} from "../components/structures";
import { cue } from "../cues";
import { colors } from "../theme";

const SCENE = "aldol-mechanism";
const PANEL = { width: 500, height: 460, top: 380 } as const;
const LEFTS = [100, 680, 1260] as const;
const [P1, P2, P3] = LEFTS;
const TOP = PANEL.top;

const CUES = {
  strip: cue(SCENE, "Watch acetaldehyde with sodium hydroxide"),
  one: cue(SCENE, "Hydroxide removes an alpha hydrogen"),
  two: cue(SCENE, "The enolate carbon attacks"),
  three: cue(SCENE, "Then the alkoxide is protonated"),
  product: cue(SCENE, "The product is three hydroxybutanal"),
};

/** Scene 4 component: the three steps of the aldol addition, each in its own panel. */
export function AldolScene() {
  const frame = useSceneFrame();
  const strip = fadeIn(frame, 20);
  const panelOne = fadeIn(frame, CUES.strip);
  const panelTwo = fadeIn(frame, CUES.two - 15);
  const panelThree = fadeIn(frame, CUES.three - 15);
  const base = progress(frame, CUES.one, CUES.one + 24);
  const attack = progress(frame, CUES.two, CUES.two + 30);
  const bond = progress(frame, CUES.two + 25, CUES.two + 40);
  const pulse = progress(frame, CUES.product, CUES.product + 20);

  const one = { x: P1 + 300, y: TOP + 300, scale: 1.3 } as const;
  const hydrogen = at(ACETALDEHYDE, "h", one);

  const enolate = {
    x: P2 + 150,
    y: TOP + 350,
    scale: 1.1,
    flip: true,
  } as const;
  const aldehyde = {
    x: P2 + 330,
    y: TOP + 220,
    scale: 1.1,
    flip: true,
  } as const;
  const nucleophile = at(ALDEHYDE_ENOLATE, "ca", enolate);
  const electrophile = at(ALDEHYDE, "c", aldehyde);

  const product = { x: P3 + 60, y: TOP + 360, scale: 1.3 } as const;
  const newBond = at(HYDROXYBUTANAL, "c3", product);

  return (
    <AbsoluteFill>
      <SceneTitle>The Aldol, Step by Step</SceneTitle>
      <Text x={960} y={295} size={48} anchor="middle" opacity={strip}>
        <F>2 CH3CHO</F>
        <Arrow />
        3-hydroxybutanal
      </Text>
      <Text
        x={960}
        y={345}
        size={30}
        anchor="middle"
        color={colors.gray}
        opacity={strip}
      >
        conditions: NaOH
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
        title="Enolate attacks C=O"
        opacity={panelTwo}
      />
      <StepPanel
        left={P3}
        {...PANEL}
        step={3}
        title="Protonation"
        opacity={panelThree}
      />
      <Canvas>
        <Mol mol={ACETALDEHYDE} at={one} opacity={panelOne} />
        <SvgText
          x={P1 + 100}
          y={TOP + 190}
          size={44}
          weight={700}
          fill={colors.warn}
          opacity={panelOne}
        >
          HO⁻
        </SvgText>
        <CurvedArrow
          from={{ x: hydrogen.x + 6, y: hydrogen.y - 90 }}
          to={{ x: hydrogen.x + 4, y: hydrogen.y - 30 }}
          bend={-30}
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

        <Mol mol={ALDEHYDE_ENOLATE} at={enolate} opacity={panelTwo} />
        <Mol mol={ALDEHYDE} at={aldehyde} opacity={panelTwo} />
        <CurvedArrow
          from={{ x: nucleophile.x + 6, y: nucleophile.y - 8 }}
          to={{ x: electrophile.x - 6, y: electrophile.y + 18 }}
          bend={-40}
          progress={attack}
          color={colors.accent}
        />
        <line
          x1={nucleophile.x}
          y1={nucleophile.y}
          x2={electrophile.x}
          y2={electrophile.y}
          stroke={colors.accent}
          strokeWidth={6}
          strokeDasharray="10 10"
          opacity={bond * (1 - pulse)}
        />
        <SvgText
          x={P2 + 250}
          y={TOP + 440}
          size={28}
          fill={colors.accent}
          opacity={bond}
        >
          new C–C bond
        </SvgText>

        <Mol mol={HYDROXYBUTANAL} at={product} opacity={panelThree} />
        <circle
          cx={newBond.x + 45}
          cy={newBond.y + 26}
          r={34 + 10 * Math.sin(Math.PI * pulse)}
          fill="none"
          stroke={colors.accent}
          strokeWidth={4}
          opacity={pulse}
        />
        <SvgText
          x={P3 + 250}
          y={TOP + 410}
          size={28}
          fill={colors.accent}
          opacity={pulse}
        >
          β-hydroxy carbonyl
        </SvgText>
      </Canvas>
    </AbsoluteFill>
  );
}
