// Scene 8: the hero diagram, one arenediazonium salt with seven exits and the azo coupling branch.

import { AbsoluteFill } from "remotion";
import { Chip } from "../components/Boxes";
import { NoteBox } from "../components/Callouts";
import { dropped, fadeIn, progress } from "../components/anim";
import { Canvas, ReactionArrow } from "../components/Chem";
import { useSceneFrame } from "../components/SceneFrame";
import { SceneTitle } from "../components/SceneTitle";
import { F, Sup, Text } from "../components/Text";
import { cue } from "../cues";
import { colors, type } from "../theme";

const SCENE = "diazonium-hub";

const CUES = {
  start: cue(SCENE, "One salt, seven exits"),
  chloride: cue(SCENE, "Cuprous chloride"),
  bromide: cue(SCENE, "Cuprous chloride", 25),
  cyanide: cue(SCENE, "Cuprous chloride", 50),
  iodide: cue(SCENE, "Potassium iodide"),
  fluorine: cue(SCENE, "Tetrafluoroborate"),
  phenol: cue(SCENE, "Warm aqueous acid"),
  hydride: cue(SCENE, "hypophosphorous acid"),
  azo: cue(SCENE, "And the diazonium ion"),
  note: cue(SCENE, "needs no copper"),
};

const HUB = { x: 960, y: 560, r: 110 } as const;

type Exit = {
  chip: string;
  reagent: string;
  x: number;
  y: number;
  at: number;
};

const EXITS: readonly Exit[] = [
  { chip: "Ar–Cl", reagent: "CuCl", x: 280, y: 340, at: CUES.chloride },
  { chip: "Ar–Br", reagent: "CuBr", x: 280, y: 540, at: CUES.bromide },
  { chip: "Ar–CN", reagent: "CuCN", x: 280, y: 740, at: CUES.cyanide },
  { chip: "Ar–I", reagent: "KI, no copper", x: 1640, y: 340, at: CUES.iodide },
  {
    chip: "Ar–F",
    reagent: "HBF4, then heat",
    x: 1640,
    y: 540,
    at: CUES.fluorine,
  },
  { chip: "Ar–OH", reagent: "H2O, H+, warm", x: 1640, y: 740, at: CUES.phenol },
  { chip: "Ar–H", reagent: "H3PO2", x: 960, y: 830, at: CUES.hydride },
];

const CHIP_W = 170;
const CHIP_H = 64;

/** Point on the hub circle in the direction of (tx, ty). */
function onHub(tx: number, ty: number) {
  const dx = tx - HUB.x;
  const dy = ty - HUB.y;
  const length = Math.hypot(dx, dy);
  return {
    x: HUB.x + (dx / length) * HUB.r,
    y: HUB.y + (dy / length) * HUB.r,
  };
}

/** Point on a chip's boundary facing the hub. */
function onChip(exit: Exit) {
  const dx = HUB.x - exit.x;
  const dy = HUB.y - exit.y;
  const scale = Math.min(
    dx === 0 ? Infinity : CHIP_W / 2 / Math.abs(dx),
    dy === 0 ? Infinity : CHIP_H / 2 / Math.abs(dy),
  );
  return { x: exit.x + dx * scale, y: exit.y + dy * scale };
}

/** Scene 8 component: hub-and-spoke diagram with staggered arrows, chips and reagent captions. */
export function DiazoniumHubScene() {
  const frame = useSceneFrame();
  return (
    <AbsoluteFill>
      <SceneTitle>One Salt, Seven Exits</SceneTitle>
      <Canvas>
        <circle
          cx={HUB.x}
          cy={HUB.y}
          r={HUB.r}
          fill={colors.panel}
          stroke={colors.panelBorder}
          strokeWidth={3}
          opacity={fadeIn(frame, CUES.start)}
        />
        {EXITS.map((exit) => (
          <ReactionArrow
            key={exit.chip}
            from={onHub(exit.x, exit.y)}
            to={onChip(exit)}
            progress={progress(frame, exit.at, exit.at + 20)}
            color={colors.gray}
          />
        ))}
        <ReactionArrow
          from={{ x: HUB.x, y: HUB.y - HUB.r }}
          to={{ x: HUB.x, y: 365 }}
          progress={progress(frame, CUES.azo, CUES.azo + 20)}
          color={colors.elec}
        />
      </Canvas>
      <Text
        x={HUB.x}
        y={HUB.y}
        size={type.body}
        weight={700}
        anchor="middle"
        color={colors.accent}
        opacity={fadeIn(frame, CUES.start)}
      >
        Ar–<F>N2</F>
        <Sup>+</Sup>
      </Text>
      {EXITS.map((exit) => {
        const arrowStart = onHub(exit.x, exit.y);
        const arrowEnd = onChip(exit);
        const dx = arrowEnd.x - arrowStart.x;
        const dy = arrowEnd.y - arrowStart.y;
        const length = Math.hypot(dx, dy);
        const side = dx > 0 ? -1 : 1;
        const bottom = exit.y > 800;
        const midX = arrowStart.x + dx * 0.55 + (-dy / length) * 34 * side;
        const midY = arrowStart.y + dy * 0.55 + (dx / length) * 34 * side;
        return (
          <div key={exit.chip}>
            <Chip
              left={exit.x - CHIP_W / 2}
              top={exit.y - CHIP_H / 2}
              width={CHIP_W}
              height={CHIP_H}
              size={type.label}
              weight={700}
              opacity={fadeIn(frame, exit.at + 15)}
            >
              {exit.chip}
            </Chip>
            <Text
              x={bottom ? arrowStart.x + 24 : midX}
              y={bottom ? arrowStart.y + dy * 0.5 : midY}
              size={type.note}
              color={colors.gray}
              anchor={bottom ? "start" : "middle"}
              opacity={fadeIn(frame, exit.at + 10)}
            >
              <F>{exit.reagent}</F>
            </Text>
          </div>
        );
      })}
      <Chip
        left={810}
        top={250}
        width={300}
        height={90}
        fill={colors.warnFill}
        border={colors.warn}
        color={colors.text}
        weight={700}
        opacity={fadeIn(frame, CUES.azo + 15)}
      >
        Ar–N=N–Ar'
      </Chip>
      <Text
        x={1140}
        y={295}
        size={type.note}
        color={colors.elec}
        opacity={fadeIn(frame, CUES.azo + 20)}
      >
        azo dye: one conjugated system
      </Text>
      <Text
        x={280}
        y={250}
        size={type.note}
        color={colors.gray}
        anchor="middle"
        {...dropped(frame, CUES.chloride + 20)}
      >
        Sandmeyer: Cu(I)
      </Text>
      <Text
        x={1560}
        y={230}
        size={type.note}
        color={colors.warn}
        anchor="middle"
        weight={700}
        opacity={fadeIn(frame, CUES.start + 20)}
      >
        <F>N2</F> ↑ leaves in every exit
      </Text>
      <NoteBox opacity={fadeIn(frame, CUES.note)} width={720}>
        Not SN1 or SN2 on the ring: Sandmeyer needs Cu(I); KI is the exception.
      </NoteBox>
    </AbsoluteFill>
  );
}
