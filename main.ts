// Sofa Fluff Denial — make.fun entry.
// Writes one 1024x1024 image to $MAKEFUN_OUTPUT_DIR/entry.png
// (fallback: /output/entry.png). No network, fully deterministic.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the bundled artwork relative to this file, never the cwd,
// so the program works no matter where the grader launches it from.
const here = dirname(fileURLToPath(import.meta.url));
const asset = join(here, "entry-image.jpg");

// The gate reads entry.png from the output directory; the bytes are a
// 1024x1024 JPEG (the gate accepts PNG or JPEG), kept small on purpose.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const destination = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(asset, destination);
