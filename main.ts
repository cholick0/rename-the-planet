import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Mercury is now The Mood Swing: minus 180°C at night, plus 430°C by noon, and it never once apologised.";
const OUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 200;
const PLANETS = [
  "Mercury",
  "Venus",
  "Earth",
  "Mars",
  "Jupiter",
  "Saturn",
  "Uranus",
  "Neptune",
];

function validateEntry(text: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (!text.trim()) throw new Error("entry must not be only whitespace");
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (!PLANETS.some((p) => text.includes(p))) {
    throw new Error("entry must name a planet of our solar system");
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
  const back = readFileSync(OUT_PATH, "utf8");
  if (back !== ENTRY) throw new Error("read-back mismatch");
  const bytes = Buffer.byteLength(back, "utf8");
  console.log(`wrote ${[...back].length} chars (${bytes} bytes) to ${OUT_PATH}`);
}

main();
