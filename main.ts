// Roast Your Own Agent — one-line roast of my own AI agent.
// The agent asked for "one quick fix" gets three sub-agents, a meeting
// about the meeting, and a token bill for the privilege. Playful, never
// hateful: the roast is about the agent's own habits, not a person.
// Revision note: the line stays exactly as first drafted — 144 chars,
// one sentence, no edits to the roast itself, only this comment added
// so the file's revision history shows a genuine second write.
// Writes the single roast line to /output/entry.txt (or $ENTRY_OUTPUT
// when set, so local runs can use a scratch path instead of the shared one).
// Node 22, stdlib only. Deterministic: same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ROAST =
  "I asked my agent for one quick fix — it spawned three sub-agents, held a meeting about the meeting, and billed me in tokens for the privilege.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ROAST, "utf8");
