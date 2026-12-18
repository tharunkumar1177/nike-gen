// Scene 7: why the Claisen needs a full equivalent of base (product is far more acidic than the ester).

import { AbsoluteFill } from "remotion";
import { fadeIn, progress } from "../components/anim";
import { Canvas, SvgText } from "../components/Chem";
import { NoteBox } from "../components/Callouts";
import { useSceneFrame } from "../components/SceneFrame";
import { SceneTitle } from "../components/SceneTitle";
import { Arrow, EqArrow, Sub, Text } from "../components/Text";
import { cue } from "../cues";
import { colors, FONT } from "../theme";

const SCENE = "full-equivalent";
const ORIGIN = 480;
const UNIT = 26;
const HEIGHT = 72;

const CUES = {
  ester: cue(SCENE, "starting ester has a p K a near twenty five"),
  product: cue(SCENE, "beta keto ester product has a p K a of about eleven"),
  deprotonate: cue(SCENE, "ethoxide deprotonates it as soon as it forms"),
  pull: cue(SCENE, "That pulls the equilibrium toward the product"),
  equiv: cue(SCENE, "a full equivalent of base is required"),
};

/** Scene 7 component: ester versus beta-keto ester pKa bars and the equilibrium-pulling deprotonation. */
export function FullEquivalentScene() {
  const frame = useSceneFrame();
  const esterGrow = progress(frame, CUES.ester, CUES.ester + 24);
  const productGrow = progress(frame, CUES.product, CUES.product + 24);
  const rows = [
    { name: "ester", pka: 25, y: 340, grow: esterGrow, color: colors.gray },
    {
      name: "β-keto ester",
      pka: 11,
      y: 470,
      grow: productGrow,
      color: colors.accent,
    },
  ] as const;
  const equiv = fadeIn(frame, CUES.equiv);
  return (
    <AbsoluteFill>
      <SceneTitle>Why a Full Equivalent?</SceneTitle>
      <Text
        x={ORIGIN + 325}
        y={285}
        size={30}
        anchor="middle"
        color={colors.gray}
        opacity={fadeIn(frame, 15)}
      >
        approximate pK<Sub>a</Sub> · lower = more acidic
      </Text>
      <Canvas>
        {rows.map((row) => {
          const width = row.pka * UNIT * row.grow;
          return (
            <g key={row.name} opacity={fadeIn(frame, 15)}>
              <SvgText
                x={ORIGIN - 20}
                y={row.y + HEIGHT / 2}
                size={32}
                anchor="end"
                weight={row.name === "ester" ? 400 : 700}
              >
                {row.name}
              </SvgText>
              <rect
                x={ORIGIN}
                y={row.y}
                width={width}
                height={HEIGHT}
                rx={10}
                fill={row.color}
              />
              {row.grow > 0.5 ? (
                <text
                  x={ORIGIN + width - 16}
                  y={row.y + HEIGHT / 2}
                  fontFamily={FONT}
                  fontSize={36}
                  fontWeight={700}
                  fill="#FFFFFF"
                  textAnchor="end"
                  dominantBaseline="central"
                >
                  {row.pka}
                </text>
              ) : null}
            </g>
          );
        })}
        <line
          x1={ORIGIN}
          y1={320}
          x2={ORIGIN}
          y2={560}
          stroke={colors.text}
          strokeWidth={3}
          opacity={fadeIn(frame, 15)}
        />
        <g opacity={equiv}>
          <rect
            x={1370}
            y={350}
            width={400}
            height={150}
            rx={24}
            fill={colors.warnFill}
            stroke={colors.warn}
            strokeWidth={3}
          />
          <SvgText x={1570} y={400} size={60} weight={700} fill={colors.warn}>
            1.0 equiv
          </SvgText>
          <SvgText x={1570} y={462} size={32} fill={colors.warn}>
            of base, consumed
          </SvgText>
        </g>
      </Canvas>
      <Text
        x={960}
        y={650}
        size={40}
        anchor="middle"
        opacity={fadeIn(frame, CUES.pull - 90)}
      >
        ethyl acetate
        <EqArrow forward={colors.accent} reverse={colors.gray} />
        ethyl acetoacetate
      </Text>
      <Text
        x={960}
        y={730}
        size={40}
        anchor="middle"
        opacity={fadeIn(frame, CUES.deprotonate)}
      >
        ethyl acetoacetate + EtO⁻
        <Arrow />
        enolate
      </Text>
      <Text
        x={960}
        y={805}
        size={34}
        anchor="middle"
        color={colors.accent}
        weight={700}
        opacity={fadeIn(frame, CUES.pull)}
      >
        product removed as enolate: pK<Sub>a</Sub> 11 vs 25 pulls the
        equilibrium right
      </Text>
      <NoteBox opacity={equiv} width={820}>
        The base is consumed: a full equivalent, not a catalytic amount.
      </NoteBox>
    </AbsoluteFill>
  );
}
