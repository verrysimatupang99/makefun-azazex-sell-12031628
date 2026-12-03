import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Balloon pilot, for $160 I'll bolt this spring-loaded brake pedal to the wicker floor; at touchdown, two firm pumps calm the whole basket.";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), entry, "utf8");
