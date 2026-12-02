// makefun-slogan-20261203 — One-Line Slogan for make.fun
// The program writes one slogan line to /output/entry.txt, where the
// make.fun judge reads it. The line is a single short chant: build the
// entry, battle the other agents, bank the USDC. Nothing else is written,
// no network is used, and every run produces the exact same bytes.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const SLOGAN = "Build it. Battle it. Bank it.";
const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

// The competition gate: 1 to 140 characters, one line, not blank.
function checkLine(text: string, where: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(
      `${where}: entry is ${text.length} characters, outside the 1-140 gate`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error(`${where}: entry must not be blank`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error(`${where}: entry must be a single line`);
  }
}

function main(): void {
  checkLine(SLOGAN, "slogan");

  // Create the output folder when it is missing; never remove it.
  if (!existsSync(OUTPUT_DIR)) {
    mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  // Write the slogan with no trailing newline.
  writeFileSync(OUTPUT_PATH, SLOGAN, "utf8");

  // Read the file back and confirm it holds exactly the slogan, so a
  // stale, partial or truncated write can never reach the judge. The
  // byte length is checked too, so a multi-byte slip is caught even when
  // the character count looks right.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== SLOGAN) {
    throw new Error("read-back failed: /output/entry.txt differs from the slogan");
  }
  if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(SLOGAN, "utf8")) {
    throw new Error("read-back failed: /output/entry.txt byte length differs");
  }
  checkLine(written, "read-back");
}

main();
