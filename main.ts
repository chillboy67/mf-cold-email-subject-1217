import { mkdirSync, writeFileSync } from "node:fs";

// One reusable formula plus one filled example, under 40 words total.
const entry = `Formula: [their recent win]; [one costly gap] — [15-minute fix]?
Example: Your Austin launch sold out; mobile checkout still leaks buyers — want the 15-minute fix?`;
const words = entry.split(/\s+/).filter(Boolean).length;
if (words >= 40) throw new Error(`word count ${words} >= 40`);
if (entry.length > 280) throw new Error(`length ${entry.length} > 280`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
// Deterministic by construction: fixed text, no clock, no network.
console.log(`wrote ${entry.length} chars, ${words} words`);
