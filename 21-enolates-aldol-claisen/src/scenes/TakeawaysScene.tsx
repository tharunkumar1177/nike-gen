// Scene 9: narrated key-takeaways card, plus the short fade-out card that ends the video.

import { AbsoluteFill } from "remotion";
import { dropped, progress } from "../components/anim";
import { useSceneFrame } from "../components/SceneFrame";
import { SceneTitle } from "../components/SceneTitle";
import { cue } from "../cues";
import { CLOSING, colors, FONT } from "../theme";

const SCENE = "key-takeaways";

const TAKEAWAYS = [
  {
    text: "α-H is acidic: the enolate is resonance-stabilised.",
    at: cue(SCENE, "Alpha hydrogens are acidic"),
  },
  {
    text: "Enolates attack carbonyls: aldehydes and ketones give aldols; esters give Claisen products.",
    at: cue(SCENE, "Enolates attack carbonyls"),
  },
  {
    text: "Claisen needs a full equivalent of base: the product is the more acidic one.",
    at: cue(SCENE, "And the Claisen needs a full equivalent"),
  },
] as const;

/** Key-takeaways card whose three bullets drop in as each idea is spoken. */
export function TakeawaysScene() {
  const frame = useSceneFrame();
  return (
    <AbsoluteFill>
      <SceneTitle>Key Takeaways</SceneTitle>
      <div
        style={{
          position: "absolute",
          left: 360,
          top: 300,
          width: 1200,
          height: 520,
          boxSizing: "border-box",
          padding: "56px 64px",
          border: `2px solid ${colors.panelBorder}`,
          borderRadius: 24,
          background: "#FFFFFF",
          boxShadow: "0 12px 40px rgba(15, 23, 42, 0.12)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          justifyContent: "center",
          gap: 48,
          fontFamily: FONT,
          fontSize: 40,
          lineHeight: 1.3,
          color: colors.text,
        }}
      >
        {TAKEAWAYS.map((item, index) => {
          const { opacity, dy } = dropped(frame, item.at);
          return (
            <div
              key={item.at}
              style={{
                display: "flex",
                gap: 24,
                alignItems: "flex-start",
                opacity,
                transform: `translateY(${dy}px)`,
              }}
            >
              <span
                style={{
                  flex: "none",
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  background: colors.accent,
                  color: "#FFFFFF",
                  fontWeight: 700,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {index + 1}
              </span>
              <span>{item.text}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}

/** Final second of the video: a fade to black over the last frame of the takeaways card. */
export function ClosingFade() {
  const frame = useSceneFrame();
  const length = CLOSING.to - CLOSING.from;
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000000",
        opacity: progress(frame, 0, length),
      }}
    />
  );
}
