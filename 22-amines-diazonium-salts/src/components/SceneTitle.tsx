// Scene title at the top-left of the frame: bold, rule-free, positioned per `style.md`.

import { fadeIn, lerp } from "./anim";
import { useSceneFrame } from "./SceneFrame";
import { colors, FONT, TITLE } from "../theme";

/** Scene title that fades in and slides 24 px from the left on the scene's first frames. */
export function SceneTitle({ children }: { children: string }) {
  const frame = useSceneFrame();
  const reveal = fadeIn(frame, 0);
  return (
    <div
      style={{
        position: "absolute",
        left: TITLE.left,
        top: TITLE.top,
        fontFamily: FONT,
        fontSize: TITLE.size,
        fontWeight: 700,
        lineHeight: 1.2,
        color: colors.text,
        whiteSpace: "nowrap",
        opacity: reveal,
        transform: `translateX(${lerp(-24, 0, reveal)}px)`,
      }}
    >
      {children}
    </div>
  );
}
