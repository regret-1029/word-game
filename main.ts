// Echo Chain — scripted demo runner (Node 22+, erasable TypeScript only).
//
// Runs the same engine the browser game uses over all ten themes and prints
// a deterministic report. No network, no clock, no unseeded randomness: two
// runs print byte-identical output.
//
//   node main.ts
import { readFileSync } from "node:fs";
import {
  THEMES,
  buildDemoChain,
  wordBaseScore,
  wordScore,
} from "./engine.mjs";

const SEED = 20261206;

function main(): void {
  const wordsUrl = new URL("./words.json", import.meta.url);
  const words = JSON.parse(readFileSync(wordsUrl, "utf8")) as Record<
    string,
    string[]
  >;

  console.log("ECHO CHAIN — scripted demo (deterministic)");
  console.log("Ten themed rounds, one seeded chain each.");
  console.log("");

  let totalScore = 0;
  let totalWords = 0;
  THEMES.forEach(([key, label], index) => {
    const themeWords = words[key];
    const { chain, score } = buildDemoChain(themeWords, SEED + index);
    totalScore += score;
    totalWords += chain.length;
    const echoWords = chain.filter((w) => w[0] === w[w.length - 1]);
    console.log(
      `Round ${index + 1}/10 ${label.toUpperCase()} (${themeWords.length} words in bank):`,
    );
    console.log(`  chain: ${chain.join(" → ")}`);
    console.log(
      `  ${chain.length} words, ${score} points` +
        (echoWords.length > 0
          ? ` (echo bonus on: ${echoWords.join(", ")})`
          : ""),
    );
  });

  console.log("");
  console.log(`TOTAL: ${totalScore} points across ${totalWords} words.`);
  console.log(
    `Sanity: "quiz" scores ${wordBaseScore("quiz")} base, ` +
      `"level" scores ${wordBaseScore("level")} base (echo bonus ${25}).`,
  );
  console.log(
    `Streak check: "level" as 3rd word scores ${wordScore("level", 2)}.`,
  );
}

main();
