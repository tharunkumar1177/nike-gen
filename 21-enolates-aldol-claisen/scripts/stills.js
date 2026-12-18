// Renders one key still per scene (the last fully built frame before its outgoing crossfade) into out/stills/.

import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import { layout } from "../src/timeline.ts";

const script = JSON.parse(
  readFileSync(new URL("../audio/script.json", import.meta.url), "utf8"),
);
const { spans, closing } = layout(script);

// The last fully built frame of each scene, before its outgoing crossfade.
const FRAMES = [...spans, closing].map(({ to }) => to - 30);

mkdirSync("out/stills", { recursive: true });
for (const frame of FRAMES) {
  const name = `out/stills/frame-${String(frame).padStart(4, "0")}.png`;
  execFileSync(
    "npx",
    [
      "remotion",
      "still",
      "src/index.ts",
      "Enolates",
      name,
      `--frame=${frame}`,
    ],
    { stdio: "inherit" },
  );
}
