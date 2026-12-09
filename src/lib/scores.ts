/** Games whose live score is a number (higher is better) shown in an element inside the game. */
export const SCORE_SELECTORS: Record<string, string> = {
  "2048": "#score",
  breakout: "#score",
  "bubble-pop": "#score",
  "color-match": "#score",
  "doodle-jump": "#score",
  "flappy-bird": "#score",
  "fruit-catch": "#score",
  snake: "#score",
  "space-invaders": "#score",
  tetris: "#score",
  "whack-a-mole": "#score",
};

export const BEST_KEY = "pz_best";

export function readBest(): Record<string, number> {
  try {
    const v = JSON.parse(localStorage.getItem(BEST_KEY) || "{}");
    return v && typeof v === "object" ? v : {};
  } catch {
    return {};
  }
}

/** Saves the score if it beats the stored best. Returns the best after saving. */
export function saveBest(slug: string, score: number): number {
  const all = readBest();
  const prev = typeof all[slug] === "number" ? all[slug] : 0;
  if (score <= prev) return prev;
  try {
    localStorage.setItem(BEST_KEY, JSON.stringify({ ...all, [slug]: score }));
  } catch {}
  return score;
}
