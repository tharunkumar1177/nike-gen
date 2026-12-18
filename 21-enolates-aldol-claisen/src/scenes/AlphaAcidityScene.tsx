// Scene 1: why the alpha hydrogen of a carbonyl compound is acidic, with a pKa bar chart.

import { AbsoluteFill } from "remotion";
import { fadeIn, progress } from "../components/anim";
import { Canvas, Mol, SvgText, at } from "../components/Chem";
import { NoteBox, Para } from "../components/Callouts";
import { useSceneFrame } from "../components/SceneFrame";
import { SceneTitle } from "../components/SceneTitle";
import { Sub, Text } from "../components/Text";
import { ACETONE } from "../components/structures";
import { cue } from "../cues";
import { colors, FONT } from "../theme";

const SCENE = "alpha-acidity";
const PLACE = { x: 360, y: 640, scale: 1.4 } as const;
const BAR_ORIGIN = 1150;
const BAR_UNIT = 26;
const BAR_HEIGHT = 72;

const BARS = [
  {
    name: "β-diketone",
    pka: 9,
    y: 340,
    color: colors.accent,
    at: cue(SCENE, "beta diketone is about nine"),
  },
  {
    name: "alcohol",
    pka: 16,
    y: 460,
    color: colors.gray,
    at: cue(SCENE, "an alcohol sixteen"),
  },
  {
    name: "ketone",
    pka: 19,
    y: 580,
    color: colors.accent,
    at: cue(SCENE, "a ketone nineteen"),
  },
  {
    name: "ester",
    pka: 25,
    y: 700,
    color: colors.accent,
    at: cue(SCENE, "an ester twenty five"),
  },
] as const;

const CUES = {
  concept: 20,
  acetone: 45,
  tags: cue(SCENE, "Because the anion left behind"),
  chart: cue(SCENE, "Compare the p K a values"),
  axis: cue(SCENE, "Lower p K a means"),
  note: cue(SCENE, "So what does that anion look like"),
};

/** Scene 1 component: acetone with polarisation tags beside a growing pKa bar chart. */
export function AlphaAcidityScene() {
  const frame = useSceneFrame();
  const acetone = fadeIn(frame, CUES.acetone);
  const tags = fadeIn(frame, CUES.tags);
  const carbon = at(ACETONE, "c", PLACE);
  const oxygen = at(ACETONE, "o", PLACE);
  const hydrogen = at(ACETONE, "h", PLACE);
  const chartOpacity = fadeIn(frame, CUES.chart);
  return (
    <AbsoluteFill>
      <SceneTitle>Why Is the α-H Acidic?</SceneTitle>
      <Para
        left={100}
        top={262}
        width={780}
        size={34}
        opacity={fadeIn(frame, CUES.concept)}
      >
        A C–H bond next to a carbonyl is weakly acidic. Base turns it into an
        enolate, a carbon nucleophile.
      </Para>
      <Canvas>
        <Mol mol={ACETONE} at={PLACE} opacity={acetone} />
        <circle
          cx={hydrogen.x}
          cy={hydrogen.y}
          r={34}
          fill={colors.warnFill}
          opacity={tags * 0.9}
          stroke={colors.warn}
          strokeWidth={3}
        />
        <SvgText
          x={hydrogen.x}
          y={hydrogen.y + 62}
          size={32}
          weight={700}
          fill={colors.warn}
          opacity={tags}
        >
          α-H
        </SvgText>
        <SvgText
          x={oxygen.x + 74}
          y={oxygen.y - 6}
          size={36}
          weight={700}
          fill={colors.oxy}
          opacity={tags}
        >
          δ−
        </SvgText>
        <SvgText
          x={carbon.x + 64}
          y={carbon.y + 6}
          size={36}
          weight={700}
          fill={colors.accent}
          opacity={tags}
        >
          δ+
        </SvgText>
        {BARS.map((bar) => {
          const grow = progress(frame, bar.at, bar.at + 24);
          const width = bar.pka * BAR_UNIT * grow;
          return (
            <g key={bar.name} opacity={chartOpacity}>
              <SvgText
                x={BAR_ORIGIN - 20}
                y={bar.y + BAR_HEIGHT / 2}
                size={32}
                anchor="end"
                weight={bar.name === "ketone" ? 700 : 400}
              >
                {bar.name}
              </SvgText>
              <rect
                x={BAR_ORIGIN}
                y={bar.y}
                width={width}
                height={BAR_HEIGHT}
                rx={10}
                fill={bar.color}
              />
              {grow > 0.5 ? (
                <text
                  x={BAR_ORIGIN + width - 16}
                  y={bar.y + BAR_HEIGHT / 2}
                  fontFamily={FONT}
                  fontSize={36}
                  fontWeight={700}
                  fill="#FFFFFF"
                  textAnchor="end"
                  dominantBaseline="central"
                >
                  {bar.pka}
                </text>
              ) : null}
            </g>
          );
        })}
        <line
          x1={BAR_ORIGIN}
          y1={320}
          x2={BAR_ORIGIN}
          y2={790}
          stroke={colors.text}
          strokeWidth={3}
          opacity={chartOpacity}
        />
      </Canvas>
      <Text
        x={BAR_ORIGIN + 320}
        y={830}
        size={32}
        anchor="middle"
        color={colors.gray}
        opacity={fadeIn(frame, CUES.axis)}
      >
        approximate pK<Sub>a</Sub> · lower = stronger acid
      </Text>
      <NoteBox opacity={fadeIn(frame, CUES.note)}>
        Only α-H are acidic; β and γ anions are not resonance-stabilised.
      </NoteBox>
    </AbsoluteFill>
  );
}
