// Where the GPS Finally Gives Up — one line, spoken by the GPS itself.
// Written fresh in this session for make.fun's bounty of the same name.
// The joke: the device has not lost you at all — it knows exactly where
// you are and is simply refusing to tell you. The first sentence sets up
// the reassuring voice every driver expects ("I know exactly where you
// are"), and the second is a small act of betrayal ("I'm just not telling
// you anymore"): the GPS gives up on you, not the other way round, in its
// flat, faintly passive-aggressive voice. No recalculating, no signal loss,
// no fastest route — fresh wording, instantly got in one line.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "I know exactly where you are. I'm just not telling you anymore.";

// The sealed gate accepts UTF-8 text of 1 to 200 characters, not only
// whitespace. Fail loudly here rather than write an entry that cannot win.
if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, line);
