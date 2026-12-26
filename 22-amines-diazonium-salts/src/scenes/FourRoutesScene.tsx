// Scene 5: the over-alkylation problem and four routes to a primary amine.

import { AbsoluteFill } from "remotion";
import { Chip } from "../components/Boxes";
import { StepPanel } from "../components/Callouts";
import { dropped, fadeIn } from "../components/anim";
import { useSceneFrame } from "../components/SceneFrame";
import { SceneTitle } from "../components/SceneTitle";
import { Arrow, F, Sup, Text } from "../components/Text";
import { cue } from "../cues";
import { colors, type } from "../theme";

const SCENE = "four-routes-to-amines";

const CUES = {
  alkylate: cue(SCENE, "Alkylate ammonia"),
  tie: cue(SCENE, "So we tie"),
  gabriel: cue(SCENE, "Gabriel"),
  reduction: cue(SCENE, "Reduction"),
  platinum: cue(SCENE, "hydrogen over platinum"),
  reductive: cue(SCENE, "Reductive amination"),
};

const PANEL_LEFT = [100, 540, 980, 1420] as const;
const PANEL_WIDTH = 380;

/** Scene 5 component: alkylation chain, then four step panels filled in narration order. */
export function FourRoutesScene() {
  const frame = useSceneFrame();
  const chain = [
    { node: <F>NH3</F>, at: CUES.alkylate },
    { node: <F>RNH2</F>, at: CUES.alkylate + 25 },
    { node: <F>R2NH</F>, at: CUES.alkylate + 50 },
    { node: <F>R3N</F>, at: CUES.alkylate + 75 },
    {
      node: (
        <>
          R<Sup>4</Sup>N<Sup>+</Sup>
        </>
      ),
      at: CUES.alkylate + 100,
    },
  ];
  const panels = [
    {
      title: "Gabriel",
      at: CUES.gabriel,
      lines: [
        "Phthalimide + KOH",
        "one SN2 with R–X",
        "hydrolysis frees RNH2",
      ],
    },
    {
      title: "Reduce",
      at: CUES.reduction,
      lines: ["Nitrile or amide", "LiAlH4", "gives the amine"],
    },
    {
      title: "Nitro",
      at: CUES.platinum,
      lines: ["ArNO2", "H2 / Pt", "gives ArNH2"],
    },
    {
      title: "Reductive",
      at: CUES.reductive,
      lines: ["C=O + NH3", "imine forms", "NaBH3CN reduces it"],
    },
  ];
  return (
    <AbsoluteFill>
      <SceneTitle>Four Routes to a Primary Amine</SceneTitle>
      {chain.map((item, index) => (
        <Chip
          key={index}
          left={140 + index * 340}
          top={270}
          width={200}
          height={90}
          size={type.body}
          weight={700}
          color={colors.accent}
          opacity={fadeIn(frame, item.at)}
          dy={dropped(frame, item.at).dy}
        >
          {item.node}
        </Chip>
      ))}
      {chain.slice(0, 4).map((item, index) => (
        <Text
          key={`a-${index}`}
          x={410 + index * 340}
          y={315}
          size={type.body}
          anchor="middle"
          color={colors.gray}
          opacity={fadeIn(frame, item.at + 25)}
        >
          <Arrow />
        </Text>
      ))}
      <Text
        x={960}
        y={410}
        size={type.label}
        color={colors.warn}
        anchor="middle"
        opacity={fadeIn(frame, CUES.alkylate + 110)}
      >
        the product is nucleophilic too, so it runs on
      </Text>
      {panels.map((panel, index) => (
        <div key={panel.title}>
          <StepPanel
            left={PANEL_LEFT[index] ?? 0}
            top={470}
            width={PANEL_WIDTH}
            height={380}
            step={index + 1}
            title={panel.title}
            opacity={fadeIn(frame, CUES.tie)}
          />
          {panel.lines.map((line, row) => (
            <Text
              key={line}
              x={(PANEL_LEFT[index] ?? 0) + PANEL_WIDTH / 2}
              y={610 + row * 70}
              size={type.label}
              anchor="middle"
              weight={row === 1 ? 700 : 400}
              color={row === 1 ? colors.accent : colors.text}
              {...dropped(frame, panel.at + row * 25)}
            >
              <F>{line}</F>
            </Text>
          ))}
        </div>
      ))}
    </AbsoluteFill>
  );
}
