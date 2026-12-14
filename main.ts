// One original line about daily life with an AI assistant, written to the gate file.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I asked my AI assistant for a bunch of bananas; it ordered forty bunches, so my porch now has a sign: 'Bananas, 50 cents. No refunds.'";

const target = "/output/entry.txt";
try {
  mkdirSync(dirname(target), { recursive: true });
} catch {
  // The harness provides /output; creating it is only a local fallback.
}
writeFileSync(target, line + "\n", "utf8");
console.log(line);
