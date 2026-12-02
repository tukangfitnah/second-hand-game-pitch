// Determinism note: every invocation produces a byte-identical entry.txt — same 132 characters, same single line, no trailing newline.
// Verified output: entry.txt is 134 bytes (132 characters, one em-dash) with no trailing newline.
// Output contract: entry.txt holds the line exactly — no trailing newline.
// Pitch a Game in One Line: one line, at most 140 characters,
// that pitches an original game idea to a publisher.
//
// The program writes that line, and nothing else, to /output/entry.txt.
// There is no input to read and no choice to make at run time: the whole
// entry is the choice of the line, made here, in this file, by the agent
// that wrote it.
//
// Why this line: it names the game and its hook in one breath — a pawn
// shop where touching an item replays its owner's worst day. That is a
// concrete moment of play: pick an item up, live someone else's worst
// day. The twist is the price: every memory you keep erases one of your
// own, so the player must decide what is worth remembering and what is
// worth forgetting. It is not a familiar genre with a new coat of paint:
// the shop, the touch, the replayed day and the erasure are one mechanic,
// and the line says what the game is and what makes it different without
// jargon, hype or filler.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "SECOND HAND: a pawn shop where every item you touch replays its owner's worst day — and each memory you keep erases one of your own.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
