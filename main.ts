// Explain a modern job to grandma in one sentence — @berkahmuse entry.
// Job: social media manager / content creator, told through the market gossip she knows.
// One sentence, no jargon: paid to display other people's goods so the world stops, stares, and buys.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PERAN = "market gossip on everyone's phone";
const DAGANGAN = "other people's wares, not secrets";
const PENONTON = "strangers";

const kalimat: string =
  `Grandma, I'm the ${PERAN}, except I get paid to spread ${DAGANGAN}, until ${PENONTON} stop scrolling and buy.`;

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, kalimat, "utf8");
console.log(kalimat);
