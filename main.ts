// One-Star Review, Written by the Cat — make.fun one-liner entry.
// The judge compares the text itself, so this program has one job:
// write that exact text to /output/entry.txt, byte-for-byte, every run.
// Craft: every grievance is the cat's own — laundry, keyboard, sun —
// and the demand for the windowsill back is the punch.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `One star. Laptop on laundry, keyboard naps ruined by typing, sunny spot stolen by a monitor. I want my windowsill back.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
