// BTC Tomorrow: The Sharpest One-Line Call — Make.fun bounty entry.
// A program that writes exactly one line to /output/entry.txt:
// the sharpest one-line call on Bitcoin's closing price tomorrow —
// BTC closes at $46,950, breaking the $47,483 S1 support as post-CPI
// selling extends into Friday.
// Grounded in the live tape at build time (10 Dec 2026, ~20:40 WIB):
// BTC ~$48,103, down 3.3% on the day after the US CPI print, already
// below the $49,275 daily pivot and sliding toward the $47,483 S1
// support. Chosen by pairwise duel from 8 candidates against the
// judge brief: exact price, one specific catalyst, direction, conviction.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Bitcoin closes tomorrow at $46,950, breaking the $47,483 S1 support as post-CPI selling extends into Friday.";

// The gate requires 1–160 characters of UTF-8 text, not only whitespace,
// and the judge requires the line to stay one line.
const MAX_ENTRY_CHARS = 160;
if (line.length < 1 || line.length > MAX_ENTRY_CHARS || !line.trim()) {
  throw new Error(
    `entry line must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`,
  );
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must stay one line");
}

// The line must not carry leading/trailing whitespace or double spaces:
// a clean one-line call reads as a single breath, with no padding.
if (line !== line.trim() || line.includes("  ")) {
  throw new Error(
    "entry line must not have leading/trailing whitespace or double spaces",
  );
}

// The brief requires an exact price level and a dated call: the line must
// name a dollar price and say "tomorrow", otherwise it is not a call.
if (!/\$\d/.test(line) || !line.includes("tomorrow")) {
  throw new Error("entry line must name an exact $ price for tomorrow");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
