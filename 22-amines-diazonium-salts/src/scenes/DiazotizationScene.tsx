// Scene 7: diazotization of an arylamine with cold nitrous acid via the nitrosonium ion.

import { AbsoluteFill } from "remotion";
import { Chip } from "../components/Boxes";
import { StepPanel } from "../components/Callouts";
import { dropped, fadeIn } from "../components/anim";
import { Canvas, Mol } from "../components/Chem";
import { useSceneFrame } from "../components/SceneFrame";
import { SceneTitle } from "../components/SceneTitle";
import { DIAZONIUM } from "../components/structures";
import { Arrow, F, Sup, Text } from "../components/Text";
import { cue } from "../cues";
import { colors, type } from "../theme";

const SCENE = "diazotization";

const CUES = {
  leaving: cue(SCENE, "Now make"),
  nitrite: cue(SCENE, "Ice-cold sodium nitrite"),
  cold: cue(SCENE, "zero to five degrees"),
  attack: cue(SCENE, "The amine nitrogen attacks"),
  shuffle: cue(SCENE, "protons shuffle"),
  water: cue(SCENE, "water leaves"),
  becomes: cue(SCENE, "aniline becomes"),
  keep: cue(SCENE, "Keep it cold"),
};

const LEFTS = [100, 540, 980, 1420] as const;
const WIDTH = 380;

/** Scene 7 component: the four mechanism panels, the diazonium product and the cold-storage warning. */
export function DiazotizationScene() {
  const frame = useSceneFrame();
  const steps = [
    {
      title: "Make NO+",
      at: CUES.nitrite,
      lines: [
        <>
          <F>HONO</F> + H<Sup>+</Sup>
        </>,
        <>
          <Arrow /> NO<Sup>+</Sup> + <F>H2O</F>
        </>,
      ],
    },
    {
      title: "N attacks",
      at: CUES.attack,
      lines: [
        <>
          <F>ArNH2</F> + NO<Sup>+</Sup>
        </>,
        <>amine N lone pair attacks</>,
      ],
    },
    {
      title: "Shuffle",
      at: CUES.shuffle,
      lines: [<>proton shuffles</>, <>within the intermediate</>],
    },
    {
      title: "Water leaves",
      at: CUES.water,
      lines: [
        <>
          <F>H2O</F> is lost
        </>,
        <>
          <F>ArN2</F>
          <Sup>+</Sup> forms
        </>,
      ],
    },
  ];
  return (
    <AbsoluteFill>
      <SceneTitle>The Best Leaving Group in Chemistry</SceneTitle>
      <Chip
        left={1320}
        top={120}
        width={400}
        height={72}
        radius={36}
        fill={colors.warnFill}
        border={colors.warn}
        color={colors.warn}
        size={type.body}
        weight={700}
        opacity={fadeIn(frame, CUES.cold)}
      >
        0–5 °C
      </Chip>
      {steps.map((step, index) => (
        <div key={step.title}>
          <StepPanel
            left={LEFTS[index] ?? 0}
            top={270}
            width={WIDTH}
            height={280}
            step={index + 1}
            title={step.title}
            opacity={fadeIn(frame, step.at)}
          />
          {step.lines.map((line, row) => (
            <Text
              key={row}
              x={(LEFTS[index] ?? 0) + WIDTH / 2}
              y={420 + row * 60}
              size={type.label}
              anchor="middle"
              color={row === 0 ? colors.text : colors.gray}
              weight={row === 0 ? 700 : 400}
              {...dropped(frame, step.at + 12 + row * 15)}
            >
              {line}
            </Text>
          ))}
        </div>
      ))}
      <Canvas>
        <Mol
          mol={DIAZONIUM}
          at={{ x: 330, y: 790, scale: 0.8 }}
          opacity={fadeIn(frame, CUES.becomes)}
        />
      </Canvas>
      <Text
        x={500}
        y={790}
        size={type.body}
        weight={700}
        {...dropped(frame, CUES.becomes + 10)}
      >
        Cl<Sup>−</Sup>
      </Text>
      <Text
        x={700}
        y={740}
        size={type.label}
        color={colors.accent}
        {...dropped(frame, CUES.becomes + 20)}
      >
        benzenediazonium salt
      </Text>
      <Text
        x={700}
        y={800}
        size={type.label}
        color={colors.warn}
        {...dropped(frame, CUES.keep)}
      >
        Alkyl diazonium salts lose <F>N2</F> instantly.
      </Text>
      <Text
        x={700}
        y={860}
        size={type.label}
        color={colors.warn}
        {...dropped(frame, CUES.keep + 25)}
      >
        Aryl ones survive only near freezing.
      </Text>
      <Text
        x={128}
        y={940}
        size={type.label}
        color={colors.gray}
        opacity={fadeIn(frame, CUES.leaving)}
      >
        <F>N2</F>: a gas that never comes back
      </Text>
    </AbsoluteFill>
  );
}
