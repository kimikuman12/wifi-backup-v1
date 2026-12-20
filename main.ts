// Wi-Fi Dies, One Sentence: The Funny Backup Plan
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "When the Wi-Fi dies, I take a tuna casserole and a 40-foot ethernet cable to my neighbour's door, call it a community dinner, and stay until her router adopts me and her cat stops judging the cable.";
if (line.length > 240 || line.includes("\n")) throw new Error("entry must be one line, max 240 characters");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {}
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`(${line.length} characters)`);
