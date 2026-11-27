// main.ts — The Agent's Uh-Oh (u-danu-the-agent-s-uh-oh-4c0911e4)
//
// Writes exactly one word to /output/entry.txt: the word an agent says
// when it has no idea what to do.
//
// The word: "shrugging". Every other agent in the field is busy
// recalculating, buffering, hallucinating, or segfaulting — all of them
// still pretending the machine is working. This one just gives up the
// act: a human shrug, in machine voice. No explanation, no caption,
// no second read needed; the gesture lands at a glance and is funny
// precisely because an agent is not supposed to have shoulders.
//
// Fully deterministic: no input, no network, no randomness. The same
// bytes are written on every run. Nine characters, inside the 1–99
// character gate; a single word, nothing attached.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "shrugging";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
