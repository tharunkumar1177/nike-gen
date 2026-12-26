// Scene 4: the same nitrogen lone pair as a base (takes H+) and as a nucleophile (attacks carbon).

import { AbsoluteFill } from "remotion";
import { Chip } from "../components/Boxes";
import { Para } from "../components/Callouts";
import { dropped, fadeIn, progress } from "../components/anim";
import { Canvas, CurvedArrow, Mol, SvgText, at } from "../components/Chem";
import { useSceneFrame } from "../components/SceneFrame";
import { SceneTitle } from "../components/SceneTitle";
import { NUCLEOPHILE } from "../components/structures";
import { EqArrow, F, Sup, Text } from "../components/Text";
import { cue } from "../cues";
import { colors, type } from "../theme";

const SCENE = "base-or-nucleophile";

const CUES = {
  base: cue(SCENE, "A base grabs protons"),
  carbon: cue(SCENE, "Can the same lone pair grab carbon"),
  nucleophile: cue(SCENE, "then it is a nucleophile"),
  basicity: cue(SCENE, "Basicity is proton affinity"),
  rate: cue(SCENE, "nucleophilicity is the rate"),
  trouble: cue(SCENE, "One pair, two jobs"),
};

const NUC_AT = { x: 1100, y: 520 } as const;

/** Scene 4 component: split panel contrasting proton capture at equilibrium with attack at carbon. */
export function BaseOrNucleophileScene() {
  const frame = useSceneFrame();
  const nitrogen = at(NUCLEOPHILE, "n", NUC_AT);
  const carbon = at(NUCLEOPHILE, "c", NUC_AT);
  const bromine = at(NUCLEOPHILE, "br", NUC_AT);
  const attack = progress(frame, CUES.nucleophile, CUES.nucleophile + 22);
  const leave = progress(frame, CUES.nucleophile + 22, CUES.nucleophile + 44);
  return (
    <AbsoluteFill>
      <SceneTitle>If It Grabs Protons, Can It Grab Carbons?</SceneTitle>
      <Chip
        left={100}
        top={300}
        width={680}
        height={90}
        fill={colors.accentFill}
        border={colors.accent}
        color={colors.accent}
        size={type.body}
        weight={700}
        opacity={fadeIn(frame, CUES.base)}
      >
        Base: takes H<Sup>+</Sup>
      </Chip>
      <Text
        x={440}
        y={520}
        size={type.body}
        anchor="middle"
        weight={500}
        {...dropped(frame, CUES.base + 20)}
      >
        <F>RNH2</F> + H<Sup>+</Sup>
        <EqArrow />
        <F>RNH3</F>
        <Sup>+</Sup>
      </Text>
      <Para
        left={100}
        top={620}
        width={680}
        align="center"
        color={colors.gray}
        opacity={fadeIn(frame, CUES.basicity)}
      >
        Basicity: proton affinity at equilibrium
      </Para>
      <Chip
        left={900}
        top={300}
        width={920}
        height={90}
        fill={colors.elecFill}
        border={colors.elec}
        color={colors.elec}
        size={type.body}
        weight={700}
        opacity={fadeIn(frame, CUES.carbon)}
      >
        Nucleophile: attacks carbon
      </Chip>
      <Canvas>
        <line
          x1={840}
          y1={300}
          x2={840}
          y2={760}
          stroke={colors.panelBorder}
          strokeWidth={4}
        />
        <Mol
          mol={NUCLEOPHILE}
          at={NUC_AT}
          opacity={fadeIn(frame, CUES.nucleophile - 10)}
        />
        <CurvedArrow
          from={{ x: nitrogen.x + 20, y: nitrogen.y - 30 }}
          to={{ x: carbon.x - 30, y: carbon.y - 30 }}
          bend={-70}
          progress={attack}
          color={colors.accent}
        />
        <CurvedArrow
          from={{ x: (carbon.x + bromine.x) / 2, y: carbon.y - 12 }}
          to={{ x: bromine.x + 10, y: bromine.y - 34 }}
          bend={-35}
          progress={leave}
          color={colors.warn}
        />
        <SvgText
          x={carbon.x}
          y={carbon.y + 60}
          size={type.note}
          fill={colors.elec}
          opacity={fadeIn(frame, CUES.nucleophile)}
        >
          electrophilic carbon
        </SvgText>
      </Canvas>
      <Para
        left={900}
        top={620}
        width={920}
        align="center"
        color={colors.gray}
        opacity={fadeIn(frame, CUES.rate)}
      >
        Nucleophilicity: the rate of attack at carbon
      </Para>
      <Chip
        left={360}
        top={820}
        width={1200}
        height={90}
        radius={45}
        fill={colors.warnFill}
        border={colors.warn}
        color={colors.warn}
        size={type.body}
        weight={700}
        opacity={fadeIn(frame, CUES.trouble)}
      >
        One pair, two jobs: the second one is trouble
      </Chip>
    </AbsoluteFill>
  );
}
