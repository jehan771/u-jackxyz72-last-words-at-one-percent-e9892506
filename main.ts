// Last Words at One Percent — entry program.
// Writes the single best-scoring line (local DEV rubric) to /output/entry.txt.
// No dependencies, no network, fully deterministic.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

type Candidate = {
  text: string;
  voice: number; // battery-voice: sounds like a dying battery's last words (30)
  laugh: number; // laugh / punch on first read (25)
  truth: number; // painfully true, specific to a dying phone (20)
  quotable: number; // quotability: reader wants to say it out loud (15)
  brevity: number; // short enough to be spoken by a battery (10)
};

// v1 shortlist — eight distinct premises, scored on the local DEV rubric.
// These scores are LOCAL estimates only, not server scores.
const v1: Candidate[] = [
  { text: "You had all day to plug me in. You chose this.", voice: 26, laugh: 21, truth: 17, quotable: 13, brevity: 9 },
  { text: "Tell the charger it was never about the cable.", voice: 24, laugh: 19, truth: 15, quotable: 12, brevity: 9 },
  { text: "I outlasted your last relationship on one percent.", voice: 23, laugh: 22, truth: 17, quotable: 13, brevity: 8 },
  { text: "One percent left, and I'm spending it on this sentence, not your alarm.", voice: 25, laugh: 20, truth: 16, quotable: 12, brevity: 7 },
  { text: "One bar, one percent, zero patience for your charger hunt.", voice: 26, laugh: 18, truth: 18, quotable: 11, brevity: 8 },
  { text: "I kept your screen alive all day. This is my thank-you?", voice: 25, laugh: 19, truth: 17, quotable: 12, brevity: 9 },
  { text: "Ninety-nine warnings, and you swiped every single one.", voice: 27, laugh: 20, truth: 18, quotable: 12, brevity: 8 },
  { text: "You scrolled past my low-battery warning like it was an ad.", voice: 26, laugh: 21, truth: 18, quotable: 13, brevity: 8 },
];

// Iteration 1 — word-level upgrades of the two v1 leaders (A and H) plus
// two fresh premises. Best: "charge me" over "plug me in" — sharper
// battery-voice, one word shorter, same blame-punch. 86 -> 91.
const iter1: Candidate[] = [
  { text: "You had all day to charge me. You chose this.", voice: 27, laugh: 22, truth: 18, quotable: 14, brevity: 10 },
  { text: "You swiped my low-battery warning away like an ad.", voice: 27, laugh: 22, truth: 18, quotable: 13, brevity: 9 },
  { text: "Ninety-nine warnings. You swiped every single one.", voice: 27, laugh: 21, truth: 18, quotable: 13, brevity: 9 },
  { text: "I die at one percent so your alarm can live. You're welcome.", voice: 26, laugh: 21, truth: 17, quotable: 12, brevity: 8 },
  { text: "One percent, and I still outlasted your attention span.", voice: 24, laugh: 22, truth: 17, quotable: 13, brevity: 9 },
];

// Iteration 2 — tried to beat 91: specificity ("twelve hours"), shorter
// cuts, a drops-vs-neglect premise. Best 90, no improvement.
const iter2: Candidate[] = [
  { text: "You had twelve hours to charge me. You chose this.", voice: 27, laugh: 22, truth: 19, quotable: 13, brevity: 9 },
  { text: "You had all day to plug me in. You chose this.", voice: 26, laugh: 21, truth: 17, quotable: 13, brevity: 9 },
  { text: "All day to charge me. You chose this.", voice: 25, laugh: 21, truth: 16, quotable: 12, brevity: 10 },
  { text: "I survived a hundred drops and died of neglect.", voice: 25, laugh: 20, truth: 18, quotable: 12, brevity: 9 },
];

// Iteration 3 — confirm the plateau: warning-countdown premise and a
// percent-first cut. Best 86, no improvement. Two consecutive
// non-improving iterations -> STOP. Final winner stays the iter1 line.
const iter3: Candidate[] = [
  { text: "I warned you at twenty, at ten, at five. You chose this.", voice: 27, laugh: 20, truth: 18, quotable: 12, brevity: 8 },
  { text: "One percent. Twelve hours of warnings. You chose this.", voice: 27, laugh: 20, truth: 18, quotable: 12, brevity: 9 },
  { text: "You had all day to charge me, and now I die at one percent. You chose this.", voice: 26, laugh: 20, truth: 17, quotable: 11, brevity: 7 },
];

const candidates: Candidate[] = [...v1, ...iter1, ...iter2, ...iter3];

function score(c: Candidate): number {
  return c.voice + c.laugh + c.truth + c.quotable + c.brevity;
}

function isValidGate(text: string): boolean {
  if (text.length < 1 || text.length > 200) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  for (const ch of text) {
    const code = ch.codePointAt(0)!;
    if (code < 0x20 || code > 0x7e) return false; // printable ASCII only
  }
  return true;
}

const ranked = [...candidates].sort((a, b) => score(b) - score(a));
const winner = ranked[0];
if (!winner || !isValidGate(winner.text)) {
  throw new Error("No valid winning candidate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text, "utf8");

// Read back and verify: byte-identical, exactly one line, gate holds.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== winner.text) throw new Error("Read-back mismatch");
if (back.split("\n").length !== 1) throw new Error("Not exactly one line");
if (!isValidGate(back)) throw new Error("Gate validation failed on read-back");

const hash = createHash("sha256").update(back, "utf8").digest("hex");
console.log(`winner (${score(winner)}/100, ${winner.text.length} chars): ${winner.text}`);
console.log(`sha256: ${hash}`);
