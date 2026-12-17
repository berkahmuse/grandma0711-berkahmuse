// Explain a modern job to grandma in one sentence — @berkahmuse entry.
// Job: social media manager / content creator, told through the market gossip she knows.
// One sentence, no jargon: paid to display other people's goods so the world stops, stares, and buys.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PERAN = "tukang gosip pasar versi HP";
const DAGANGAN = "foto dan video dagangan orang";
const PENONTON = "tetangga sedunia";

const kalimat: string =
  `Nek, aku dibayar jadi ${PERAN}: memajang ${DAGANGAN} biar ${PENONTON} menatap, ngiler, lalu mampir beli.`;

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, kalimat, "utf8");
console.log(kalimat);
