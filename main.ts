import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The shipped line (candidate C1 from candidates.md):
// frozen grapes dropped into tomato soup — every spoonful is hot acid
// meeting an icy sweet pop, the bowl cools itself and argues back.
// One sentence, 132 characters. Both foods named, why they belong together
// stated as a concrete mechanism (temperature + sweet/acid contrast).
// Shipped exactly as written; not a word edited.
const LINE =
  "Drop frozen grapes into tomato soup and every spoonful is hot acid meeting an icy sweet pop — the bowl cools itself and argues back.";

// Gate (RULES.txt, sealed scorer): /output/entry.txt must be UTF-8 text of
// 1 to 199 characters, not only white space.
const chars = [...LINE].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry must be 1-199 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

// Exactly one sentence: one terminal period, no other periods anywhere
// (no abbreviations, no extra sentences).
const periods = (LINE.match(/\./g) ?? []).length;
if (periods !== 1 || !LINE.endsWith(".")) {
  throw new Error(
    `entry must be exactly one sentence, found ${periods} period(s)`,
  );
}

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(OUT_DIR, { recursive: true });
const outPath = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back verification: what landed on disk must be byte-identical
// to the line we ship, or the run fails loudly instead of silently.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: entry.txt differs from LINE");
}
const sha256 = createHash("sha256").update(written, "utf8").digest("hex");
console.log(
  `verified entry.txt: ${[...written].length} chars, ${Buffer.byteLength(written)} bytes, sha256 ${sha256}`,
);
console.log(LINE);
