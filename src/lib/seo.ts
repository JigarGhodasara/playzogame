// Per-game search titles and descriptions, written from each game's real features.
// Games without an entry use the generic template in the game page.
export const gameSeo: Record<string, { title: string; description: string }> = {
  wordle: {
    title: "Play Wordle Free – Unlimited Rounds, No Daily Limit",
    description:
      "Play Wordle free with unlimited rounds: a new five-letter word every time you press New Word, with no daily limit, no login and no download. Works on phone and computer.",
  },
  solitaire: {
    title: "Solitaire Online Free – Klondike with Undo",
    description:
      "Play Klondike Solitaire free in your browser. Draw one card at a time, go through the stock as often as you like and undo any move. No download or signup.",
  },
  sudoku: {
    title: "Sudoku Online Free – Easy, Medium & Hard with Notes",
    description:
      "Free Sudoku with a new puzzle every time, three difficulty levels, notes mode and three hints per puzzle. Every puzzle has exactly one solution. No download.",
  },
  mahjong: {
    title: "Mahjong Solitaire Online Free – 72, 108 or 144 Tiles",
    description:
      "Free Mahjong Solitaire in your browser. Match free tiles in pairs on three layouts with 72, 108 or 144 tiles. No download or login, on phone and computer.",
  },
  "word-search": {
    title: "Word Search Online Free – 7 Themes, 3 Grid Sizes",
    description:
      "Free word search puzzles with seven themes and three grid sizes from 8×8 to 12×12. A new puzzle every time, in your browser on phone or computer.",
  },
  "2048": {
    title: "2048 Game Online Free – Play in Your Browser",
    description:
      "Play 2048 free: slide the tiles, merge matching numbers and reach the 2048 tile, then keep going. Your best score is saved. No download or login.",
  },
  chess: {
    title: "Chess Online Free – vs Computer or 2 Players",
    description:
      "Play chess free against the computer on Easy, Medium or Hard, or with a friend on one device. All standard rules, with no clock, no download and no login.",
  },
  minesweeper: {
    title: "Minesweeper Online Free – Classic 10×10 Board",
    description:
      "Play classic Minesweeper free: a 10 by 10 board with 10 mines, a timer and a flag mode for touch screens. No download or login.",
  },
  checkers: {
    title: "Checkers Online Free – vs Computer or 2 Players",
    description:
      "Play checkers free against the computer on Easy, Medium or Hard, or with a friend on one device. Captures are compulsory and kings move both ways.",
  },
  "typing-test": {
    title: "Typing Speed Test Free – Check Your WPM",
    description:
      "Free typing speed test: measure your words per minute and accuracy with random words or full sentences. The clock starts on your first keystroke.",
  },
  hangman: {
    title: "Hangman Online Free – 6 Word Categories",
    description:
      "Play Hangman free with six categories: animals, fruits, countries, sports, movies and food. Six lives per word, in your browser with no download.",
  },
  snake: {
    title: "Snake Game Online Free – Classic, No Walls",
    description:
      "Play the classic Snake game free on a 20 by 20 field. The edges wrap around, so only your own tail can end the game. Speed rises every five apples.",
  },
};
