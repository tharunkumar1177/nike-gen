// Scene 8: aldol and Claisen chemistry in glycolysis and fatty-acid synthesis.

import { AbsoluteFill } from "remotion";
import { dropped, fadeIn, progress } from "../components/anim";
import { Canvas, ReactionArrow, SvgText } from "../components/Chem";
import { useSceneFrame } from "../components/SceneFrame";
import { SceneTitle } from "../components/SceneTitle";
import { Text } from "../components/Text";
import { cue } from "../cues";
import { colors, FONT } from "../theme";

const SCENE = "biology-hooks";
const CARD = { top: 300, width: 820, height: 520 } as const;
const CARDS = [
  {
    left: 100,
    heading: "Glycolysis",
    first: "fructose 1,6-bisphosphate",
    arrow: "aldolase: retro-aldol",
    last: "C–C bond cleaved",
    color: colors.accent,
    at: cue(SCENE, "In glycolysis"),
  },
  {
    left: 1000,
    heading: "Fatty-acid synthesis",
    first: "Claisen-type condensation",
    arrow: "repeated",
    last: "even carbon counts",
    color: colors.warn,
    at: cue(SCENE, "And your fatty acids are built"),
  },
] as const;

const CLOSE = cue(SCENE, "Same arrows inside you");

/** Scene 8 component: two cards showing where nature runs these reactions. */
export function BiologyScene() {
  const frame = useSceneFrame();
  return (
    <AbsoluteFill>
      <SceneTitle>Nature Runs the Same Arrows</SceneTitle>
      {CARDS.map((card) => {
        const { opacity, dy } = dropped(frame, card.at);
        const arrow = progress(frame, card.at + 20, card.at + 44);
        const cx = card.left + CARD.width / 2;
        return (
          <div key={card.heading}>
            <div
              style={{
                position: "absolute",
                left: card.left,
                top: CARD.top + dy,
                width: CARD.width,
                height: CARD.height,
                boxSizing: "border-box",
                border: `2px solid ${colors.panelBorder}`,
                borderRadius: 24,
                background: colors.panel,
                opacity,
                fontFamily: FONT,
                fontSize: 44,
                fontWeight: 700,
                color: card.color,
                textAlign: "center",
                paddingTop: 36,
              }}
            >
              {card.heading}
            </div>
            <Canvas>
              <g opacity={opacity} transform={`translate(0 ${dy})`}>
                <rect
                  x={cx - 340}
                  y={CARD.top + 140}
                  width={680}
                  height={90}
                  rx={45}
                  fill="#FFFFFF"
                  stroke={card.color}
                  strokeWidth={4}
                />
                <SvgText x={cx} y={CARD.top + 185} size={38} weight={500}>
                  {card.first}
                </SvgText>
                <SvgText x={cx} y={CARD.top + 290} size={32} fill={colors.gray}>
                  {card.arrow}
                </SvgText>
                <rect
                  x={cx - 340}
                  y={CARD.top + 400}
                  width={680}
                  height={90}
                  rx={45}
                  fill={card.color}
                />
                <SvgText
                  x={cx}
                  y={CARD.top + 445}
                  size={38}
                  weight={700}
                  fill="#FFFFFF"
                  opacity={arrow}
                >
                  {card.last}
                </SvgText>
              </g>
              <g transform={`translate(0 ${dy})`}>
                <ReactionArrow
                  from={{ x: cx, y: CARD.top + 320 }}
                  to={{ x: cx, y: CARD.top + 385 }}
                  progress={arrow}
                  color={card.color}
                />
              </g>
            </Canvas>
          </div>
        );
      })}
      <Text
        x={960}
        y={895}
        size={44}
        weight={700}
        anchor="middle"
        opacity={fadeIn(frame, CLOSE)}
      >
        Same arrows, inside you.
      </Text>
    </AbsoluteFill>
  );
}
