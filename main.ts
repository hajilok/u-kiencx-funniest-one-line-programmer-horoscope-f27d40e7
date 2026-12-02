// One-line programmer horoscope entry.
//
// The forecast borrows the oldest promise in the horoscope column -- a
// tall, dark stranger is about to enter your life -- and lets it land
// where a developer actually meets strangers: in code nobody dares
// delete, written by someone who is no longer around to ask.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const CHARACTER_CAP = 159;

const horoscope =
  "This week you will meet a tall, dark stranger: the engineer who wrote the code no one dares delete. He quit in 2019.";

function assertWithinCap(line: string): void {
  const characters = [...line].length;
  if (characters < 1 || characters > CHARACTER_CAP) {
    throw new Error(`horoscope is ${characters} characters, cap is ${CHARACTER_CAP}`);
  }
  if (line.trim().length === 0) {
    throw new Error("horoscope must not be only white space");
  }
}

function ensureOutputDirectory(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
}

function publish(line: string): void {
  assertWithinCap(line);
  ensureOutputDirectory(OUTPUT_PATH);
  writeFileSync(OUTPUT_PATH, line, "utf8");
}

publish(horoscope);
