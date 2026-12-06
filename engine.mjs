// Echo Chain — core word-chain engine (pure functions, no I/O).
// The same file powers the browser game (inlined into index.html) and the
// scripted demo in main.ts, so the demo and the game can never disagree.

export const LETTER_VALUES = {
  a: 1, b: 3, c: 3, d: 2, e: 1, f: 4, g: 2, h: 4, i: 1, j: 8, k: 5, l: 1,
  m: 3, n: 1, o: 1, p: 3, q: 10, r: 1, s: 1, t: 1, u: 1, v: 4, w: 4, x: 8,
  y: 4, z: 10,
};

export const THEMES = [
  ["animals", "Animals"],
  ["food", "Food"],
  ["places", "Places"],
  ["jobs", "Jobs"],
  ["home", "At Home"],
  ["sports", "Sports"],
  ["nature", "Nature"],
  ["clothes", "Clothes"],
  ["vehicles", "Vehicles"],
  ["music", "Music"],
];

export const ECHO_BONUS = 25;
export const MIN_WORD_LEN = 3;

export function normalize(word) {
  return String(word || "").trim().toLowerCase();
}

export function lastLetter(word) {
  return word[word.length - 1];
}

export function firstLetter(word) {
  return word[0];
}

// Base points for one word: letter values, plus the echo bonus when a word
// starts and ends with the same letter.
export function wordBaseScore(word) {
  let total = 0;
  for (const ch of word) total += LETTER_VALUES[ch] || 0;
  if (word.length >= MIN_WORD_LEN && firstLetter(word) === lastLetter(word)) {
    total += ECHO_BONUS;
  }
  return total;
}

// Streak multiplier: each word in a chain is worth a little more than the
// last (position 0 = first word). Rounded to a whole number.
export function wordScore(word, chainPosition) {
  return Math.round(wordBaseScore(word) * (1 + 0.1 * chainPosition));
}

// Check one submitted word. Returns { ok: true } or { ok: false, reason }.
export function validateWord(raw, themeWords, prevWord, used) {
  const word = normalize(raw);
  if (word.length < MIN_WORD_LEN) {
    return { ok: false, reason: "too short — words need at least 3 letters" };
  }
  if (!/^[a-z]+$/.test(word)) {
    return { ok: false, reason: "letters a–z only" };
  }
  if (!themeWords.includes(word)) {
    return { ok: false, reason: "not in this round's theme list" };
  }
  if (used.has(word)) {
    return { ok: false, reason: "already used this round" };
  }
  if (prevWord && firstLetter(word) !== lastLetter(prevWord)) {
    return {
      ok: false,
      reason: `must start with “${lastLetter(prevWord).toUpperCase()}”`,
    };
  }
  return { ok: true, word };
}

// Deterministic seeded PRNG (mulberry32) — the demo's chains are identical
// on every run.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Build a demo chain for one theme: start from a fixed word, then keep
// picking a seeded-random valid continuation until none is left (max 8).
export function buildDemoChain(themeWords, seed, maxWords = 8) {
  const rand = mulberry32(seed);
  const used = new Set();
  const chain = [];
  const sorted = [...themeWords].sort();
  let prev = null;
  while (chain.length < maxWords) {
    const need = prev ? lastLetter(prev) : null;
    const candidates = sorted.filter(
      (w) => !used.has(w) && (!need || firstLetter(w) === need),
    );
    if (candidates.length === 0) break;
    const pick = candidates[Math.floor(rand() * candidates.length)];
    used.add(pick);
    chain.push(pick);
    prev = pick;
  }
  let score = 0;
  chain.forEach((w, i) => {
    score += wordScore(w, i);
  });
  return { chain, score };
}
