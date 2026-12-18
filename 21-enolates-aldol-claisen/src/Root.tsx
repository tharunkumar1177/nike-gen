// Remotion root: registers the Enolates composition with the duration derived from the narration script.

import { Composition } from "remotion";
import { Lesson } from "./Lesson";
import { VIDEO } from "./theme";

/** Registers the single lesson composition. */
export function Root() {
  return (
    <Composition
      id="Enolates"
      component={Lesson}
      durationInFrames={VIDEO.durationInFrames}
      fps={VIDEO.fps}
      width={VIDEO.width}
      height={VIDEO.height}
    />
  );
}
