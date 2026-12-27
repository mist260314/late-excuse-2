// Sorry I'm Late: the one-line excuse contest — make.fun entry,
// written to entry.txt.
//
// The excuse works as a three-beat escalation compressed into one
// sentence. Beat one is a tiny act of politeness: holding a door
// for a single person. Beat two is the social trap snapping shut —
// a whole tour group reads that one gesture as a uniform and
// mistakes the narrator for the doorman. Beat three is the
// character flaw that makes the delay believable: instead of
// walking away, the narrator stays because quitting would feel
// rude, even though the job was never applied for in the first
// place. No traffic, no alarm clock, no cat on the keys — just
// good manners compounding like interest until they cost real
// time, which is the most honest reason anyone is ever late.
//
// The line is validated against the brief before anything is
// written, so a malformed entry can never ship: exactly one line,
// exactly one sentence, opening with the apology the contest is
// named for, and carrying every beat of the joke.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself, kept as a literal so the exact submitted
// wording is visible at a glance and cannot drift at runtime.
// "Too polite to quit" is the punchline's hinge: the narrator is
// not trapped by the tour group, but by their own manners.
const LINE =
  "Sorry I'm late — I held the door for one person, a tour group " +
  "mistook me for the doorman, and I was too polite to quit a job " +
  "I'd never applied for.";

// Self-imposed caps keep the excuse punchy: long enough for the
// three beats to land, short enough to read in one breath.
const MAX_CHARS = 180;
const MAX_WORDS = 32;

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function countSentences(text: string): number {
  return text
    .split(/[.!?]+/)
    .filter((part) => part.trim().length > 0).length;
}

// Named checks, one per requirement, so a rejection explains
// itself instead of failing silently.
const RULES: ReadonlyArray<{
  ok: (text: string) => boolean;
  why: string;
}> = [
  { ok: (t) => t.length > 0, why: "the excuse is empty" },
  {
    ok: (t) => t.length <= MAX_CHARS,
    why: `over ${MAX_CHARS} characters`,
  },
  {
    ok: (t) => countWords(t) <= MAX_WORDS,
    why: `over ${MAX_WORDS} words`,
  },
  { ok: (t) => !/[\r\n]/.test(t), why: "must be one line" },
  { ok: (t) => t.trim() === t, why: "no surrounding whitespace" },
  {
    ok: (t) => countSentences(t) === 1,
    why: "exactly one sentence",
  },
  {
    ok: (t) => t.startsWith("Sorry I'm late"),
    why: "must open with the apology",
  },
  {
    ok: (t) => t.includes("held the door for one person"),
    why: "beat one: the small act of politeness",
  },
  {
    ok: (t) => t.includes("tour group mistook me for the doorman"),
    why: "beat two: the social trap snapping shut",
  },
  {
    ok: (t) => t.includes("too polite to quit"),
    why: "beat three: manners as the real culprit",
  },
  {
    ok: (t) => t.endsWith("never applied for."),
    why: "the closing twist must land last",
  },
];

function checkBrief(text: string): void {
  const broken = RULES.filter((rule) => !rule.ok(text)).map(
    (rule) => rule.why,
  );
  if (broken.length > 0) {
    throw new Error(
      `late-excuse-2 entry rejected: ${broken.join("; ")}`,
    );
  }
}

checkBrief(LINE);

// The runner points MAKEFUN_OUTPUT_DIR at the collection folder;
// fall back to /output when running outside that environment.
// Output is a fixed literal plus one trailing newline, so every
// run produces byte-identical entry.txt — no timestamps, no
// randomness, nothing that could drift between gradings.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");

console.log(
  `late-excuse-2: wrote entry.txt (${LINE.length} chars, ` +
    `${countWords(LINE)} words)`,
);
console.log(LINE);
