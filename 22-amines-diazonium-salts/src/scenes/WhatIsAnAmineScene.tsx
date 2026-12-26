// Scene 1: what an amine is, how its degree is counted, and why its nitrogen pyramid inverts.

import { AbsoluteFill, useVideoConfig } from "remotion";
import { Chip } from "../components/Boxes";
import { dropped, fadeIn } from "../components/anim";
import { Canvas, Mol, SvgText } from "../components/Chem";
import { useSceneFrame } from "../components/SceneFrame";
import { SceneTitle } from "../components/SceneTitle";
import type { ReactNode } from "react";
import { F, Sup, Text } from "../components/Text";
import { TERT_BUTYLAMINE } from "../components/structures";
import { cue } from "../cues";
import { colors, type } from "../theme";

const SCENE = "what-is-an-amine";

const CUES = {
  swap: cue(SCENE, "Swap one hydrogen"),
  degree: cue(SCENE, "Degree counts"),
  tert: cue(SCENE, "So tert butyl amine"),
  pyramid: cue(SCENE, "And that nitrogen pyramid"),
  chiral: cue(SCENE, "A chiral nitrogen"),
};

const STRIP: { formula: ReactNode; label: string; at: number }[] = [
  { formula: <F>NH3</F>, label: "ammonia", at: CUES.swap },
  { formula: <F>RNH2</F>, label: "1°", at: CUES.degree },
  { formula: <F>R2NH</F>, label: "2°", at: CUES.degree + 25 },
  { formula: <F>R3N</F>, label: "3°", at: CUES.degree + 50 },
  {
    formula: (
      <>
        R<Sup>4</Sup>N<Sup>+</Sup>
      </>
    ),
    label: "quaternary",
    at: CUES.degree + 75,
  },
];

/** Pyramid vertices (local x, local y) around the nitrogen apex at (0, -60). */
const HYDROGENS = [
  { x: -80, y: 50 },
  { x: 0, y: 70 },
  { x: 80, y: 50 },
] as const;

/** Scene 1 component: ammonia-to-amine strip, tert-butylamine and the flipping nitrogen pyramid. */
export function WhatIsAnAmineScene() {
  const frame = useSceneFrame();
  const { fps } = useVideoConfig();
  const flip = Math.cos(((frame - CUES.pyramid) / fps) * Math.PI * 1.2);
  const shown = fadeIn(frame, CUES.pyramid);
  const cx = 1400;
  const cy = 780;
  const apex = { x: cx, y: cy - 60 * flip };
  return (
    <AbsoluteFill>
      <SceneTitle>Ammonia with Carbon Groups</SceneTitle>
      <Text x={128} y={290} size={type.body} {...dropped(frame, 20)}>
        An amine is ammonia with carbon groups on nitrogen.
      </Text>
      {STRIP.map((item, index) => (
        <Chip
          key={item.label}
          left={140 + index * 330}
          top={370}
          width={280}
          height={150}
          opacity={fadeIn(frame, item.at)}
          dy={dropped(frame, item.at).dy}
          size={type.body}
          weight={700}
        >
          <span>
            {item.formula}
            <br />
            <span style={{ fontSize: type.label, color: colors.gray }}>
              {item.label}
            </span>
          </span>
        </Chip>
      ))}      <Canvas>
        <Mol
          mol={TERT_BUTYLAMINE}
          at={{ x: 480, y: 760, scale: 1.1 }}
          opacity={fadeIn(frame, CUES.tert)}
        />
        <SvgText
          x={480}
          y={630}
          size={type.label}
          fill={colors.gray}
          opacity={fadeIn(frame, CUES.tert)}
        >
          tert-butylamine
        </SvgText>
        {HYDROGENS.map((h) => (
          <line
            key={h.x}
            x1={apex.x}
            y1={apex.y}
            x2={cx + h.x}
            y2={cy + h.y * flip}
            stroke={colors.text}
            strokeWidth={5}
            strokeLinecap="round"
            opacity={shown}
          />
        ))}
        {HYDROGENS.map((h) => (
          <SvgText
            key={`h-${h.x}`}
            x={cx + h.x}
            y={cy + h.y * flip + 34 * Math.sign(flip || 1)}
            size={type.label}
            fill={colors.gray}
            opacity={shown}
          >
            H
          </SvgText>
        ))}
        <circle
          cx={apex.x - 14}
          cy={apex.y - 36 * Math.sign(flip || 1)}
          r={6}
          fill={colors.accent}
          opacity={shown}
        />
        <circle
          cx={apex.x + 14}
          cy={apex.y - 36 * Math.sign(flip || 1)}
          r={6}
          fill={colors.accent}
          opacity={shown}
        />
        <circle
          cx={apex.x}
          cy={apex.y}
          r={26}
          fill="#FFFFFF"
          opacity={shown}
        />
        <SvgText
          x={apex.x}
          y={apex.y}
          size={44}
          weight={500}
          fill={colors.accent}
          opacity={shown}
        >
          N
        </SvgText>
      </Canvas>
      <Chip
        left={140}
        top={868}
        width={680}
        height={64}
        radius={32}
        color={colors.accent}
        opacity={fadeIn(frame, CUES.tert + 20)}
      >
        1° amine: degree counts carbons on N
      </Chip>
      <Text
        x={cx}
        y={928}
        size={type.label}
        color={colors.gray}
        anchor="middle"
        opacity={fadeIn(frame, CUES.chiral)}
      >
        the pyramid inverts about 10<Sup>11</Sup> times a second
      </Text>
    </AbsoluteFill>
  );
}
