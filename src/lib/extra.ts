import c0 from "./content/2048.json";
import c1 from "./content/breakout.json";
import c2 from "./content/bubble-pop.json";
import c3 from "./content/carrom.json";
import c4 from "./content/checkers.json";
import c5 from "./content/chess.json";
import c6 from "./content/color-match.json";
import c7 from "./content/connect-four.json";
import c8 from "./content/doodle-jump.json";
import c9 from "./content/flappy-bird.json";
import c10 from "./content/fruit-catch.json";
import c11 from "./content/hangman.json";
import c12 from "./content/ludo.json";
import c13 from "./content/mahjong.json";
import c14 from "./content/memory-match.json";
import c15 from "./content/minesweeper.json";
import c16 from "./content/pong.json";
import c17 from "./content/rock-paper-scissors.json";
import c18 from "./content/simon-says.json";
import c19 from "./content/sliding-puzzle.json";
import c20 from "./content/snake.json";
import c21 from "./content/solitaire.json";
import c22 from "./content/space-invaders.json";
import c23 from "./content/sudoku.json";
import c24 from "./content/tetris.json";
import c25 from "./content/tic-tac-toe.json";
import c26 from "./content/typing-test.json";
import c27 from "./content/whack-a-mole.json";
import c28 from "./content/word-search.json";
import c29 from "./content/wordle.json";

export interface GameExtra {
  desc: string[];
  faq: { q: string; a: string }[];
  strategy: { title: string; body: string }[];
  mistakes: string[];
  history: string;
  steps?: string[];
  tips?: string[];
  controls?: string[];
}

const extras: Record<string, GameExtra> = {
  "2048": c0,
  "breakout": c1,
  "bubble-pop": c2,
  "carrom": c3,
  "checkers": c4,
  "chess": c5,
  "color-match": c6,
  "connect-four": c7,
  "doodle-jump": c8,
  "flappy-bird": c9,
  "fruit-catch": c10,
  "hangman": c11,
  "ludo": c12,
  "mahjong": c13,
  "memory-match": c14,
  "minesweeper": c15,
  "pong": c16,
  "rock-paper-scissors": c17,
  "simon-says": c18,
  "sliding-puzzle": c19,
  "snake": c20,
  "solitaire": c21,
  "space-invaders": c22,
  "sudoku": c23,
  "tetris": c24,
  "tic-tac-toe": c25,
  "typing-test": c26,
  "whack-a-mole": c27,
  "word-search": c28,
  "wordle": c29,
};

export function getExtra(slug: string): GameExtra | undefined {
  return extras[slug];
}
