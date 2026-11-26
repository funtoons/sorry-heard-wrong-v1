// Entry for "Sorry, I Heard That Wrong" (make.fun).
// A smart speaker apologises to its owner after mishearing a command.
// The program is deterministic and offline: it writes one fixed line
// of at most 140 characters to /output/entry.txt, nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry, I heard 'set an alarm for 6 AM' as 'delete all alarms.' You will be late, well-rested, and unemployed.";

// The bounty gate: /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space. Fail loudly instead of ever
// writing an entry the gate would refuse.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters; gate needs 1-140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
