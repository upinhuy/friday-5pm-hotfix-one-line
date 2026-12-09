// Friday 5 PM production hotfix: one commit subject line.
// Sharpness first: what broke (checkout), the fix (revert the deploy),
// and the hour's stake (the weekend) in the fewest hard words.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line = "hotfix: revert 5pm deploy; checkout back, weekend saved";

// Gate: one UTF-8 line of 1 to 100 characters, never only white space.
if (line.length < 1 || line.length > 100 || line.trim() !== line) {
  throw new Error("entry line outside the 1-100 character gate");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be exactly one line");
}

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
