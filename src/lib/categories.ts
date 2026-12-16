import { games } from "./games";

export interface Category {
  name: string;
  slug: string;
  description: string;
  keywords: string[];
  intro: string[];
}

export const categories: Category[] = [
  { name: "Puzzle Games", slug: "puzzle", intro: ["Puzzle games reward patience more than speed. Each one gives you a fixed set of rules and a position to untangle: numbers to place in Sudoku, tiles to merge in 2048, a five-letter word to deduce in Wordle, or a minefield to map in Minesweeper. Nothing depends on luck once the board is dealt, so every mistake is something you can learn from on the next attempt.", "The games in this section range from two-minute rounds such as Sliding Puzzle and Memory Match to longer sessions such as Mahjong and Word Search. Most offer several difficulty levels, and several include hints or an undo button so that beginners are not stuck on one bad move. If you are new to puzzles, start with Sudoku on Easy or Word Search on the 8 by 8 grid, then move up a level when a board starts to feel routine."], description: "Challenge your brain with the best free puzzle games online. Play 2048, Minesweeper, Wordle, Memory Match and more — no download required!", keywords: ["free puzzle games online", "puzzle games online", "free puzzle games", "brain puzzle games", "online puzzle games no download"] },
  { name: "Arcade Games", slug: "arcade", intro: ["Arcade games are built around one simple action repeated under growing pressure. You steer, jump, flap or fire, the game gets a little faster, and the round ends the moment you slip. That structure comes from coin-operated machines, where a game had to be understood within seconds and still be hard to master.", "This section collects our takes on that format: Snake, Flappy Bird, Breakout, Space Invaders, Pong, Doodle Jump and others. Each keeps a best score in your browser, so the real opponent is your own previous run. They work with a keyboard on a computer and with taps or swipes on a phone. Rounds are short, which makes them a good fit for a five-minute break, and the Daily Challenge on the homepage often picks one of them."], description: "Play classic arcade games online for free. Enjoy Snake, Flappy Bird, Space Invaders, Breakout and more retro arcade games in your browser!", keywords: ["arcade games online", "free arcade games", "classic arcade games", "retro arcade games online"] },
  { name: "Strategy Games", slug: "strategy", intro: ["Strategy games are decided by planning rather than reflexes. Both sides see the whole board, nothing is hidden, and the player who looks further ahead usually wins. Chess is the best-known example, but the same idea drives Checkers, Connect Four and even Tic Tac Toe, where the first few moves already decide whether a game can be won or only drawn.", "Most of the games here can be played against the computer at several difficulty levels or against a friend on the same device. Easy levels are forgiving and make deliberate mistakes; Hard levels search several moves ahead and punish loose play. Each game has a guide that explains openings, common traps and how to think one move further than your opponent."], description: "Play the best free strategy games online. Enjoy Connect Four, Tic Tac Toe, 2048 and more strategy & board games — no download needed!", keywords: ["strategy games online", "free strategy games", "board games online", "online strategy games free"] },
  { name: "Classic Games", slug: "classic", intro: ["Classic games are the ones that outlived the hardware and the decades they were made for. Tetris, Snake, Pong, Minesweeper, Solitaire and Chess are still played daily because their rules fit on a single page and their depth does not run out. Many people learned them on an office computer, a handheld console or a family board.", "Our versions keep the original rules and add conveniences that modern players expect: touch controls on phones, an undo button where it makes sense, difficulty settings and a best score saved in the browser. If you remember one of these games from years ago, it should feel familiar within the first minute. If you have never played them, the guides explain the rules from the start."], description: "Play timeless classic games online for free. Enjoy Tetris, Snake, Pong, Minesweeper and more legendary games in your browser!", keywords: ["classic games online", "free classic games", "retro games online", "old games play free"] },
  { name: "Casual Games", slug: "casual", intro: ["Casual games ask for very little before the fun starts. There is no long tutorial and no progress to lose; you open the game, play a round that lasts a minute or two, and stop whenever you like. That makes them useful for short breaks, for waiting, and for playing with children who are too young for longer rule sets.", "In this section you will find quick reaction games such as Whack-a-Mole, Fruit Catch and Bubble Pop, light contests such as Rock Paper Scissors, and gentle skill games such as Flappy Bird and Doodle Jump. All of them can be played with one hand on a phone. Scores are kept in your browser so you can try to beat your own best the next time you visit."], description: "Free casual games for PC and mobile. Quick games to play during breaks — enjoy Snake, Flappy Bird, Fruit Catch and more instant-play games with no download!", keywords: ["casual games for pc and mobile", "quick games to play during breaks", "casual games online", "free casual games", "quick games online", "easy games to play"] },
  { name: "Brain Games", slug: "brain", intro: ["Brain games train a specific skill each time you play: short-term memory, attention, pattern recognition, vocabulary or logical deduction. They are not a medical treatment and will not make anyone a genius, but regular short sessions are an enjoyable way to keep those skills in use, much like a daily crossword.", "Simon Says and Memory Match work on recall. Color Match tests whether you can ignore a misleading word and respond to the colour you actually see. Sudoku and Minesweeper are pure deduction, Wordle and Hangman lean on vocabulary, and the Typing Test measures speed and accuracy in words per minute. Pick one game per day, play for ten minutes and note your result; small, steady improvement is the point."], description: "Train your brain with free online brain games. Play Simon Says, Color Match, Memory Match and more cognitive training games!", keywords: ["brain games online", "free brain games", "brain training games", "cognitive games online"] },
  { name: "Board Games", slug: "board", intro: ["Board games move the table to the screen. The pieces, the grid and the turn order are the same ones families have used for generations, but the computer sets up the board, enforces the rules and, when nobody else is around, plays the other side. Chess, Checkers, Ludo, Carrom, Connect Four and Tic Tac Toe all belong here.", "Chess, Checkers, Ludo and Carrom can be played against the computer or by two or more players on one device, so they work both for practice and for a quick match with a friend sitting next to you. Tic Tac Toe and Connect Four are for two players sharing one screen. Chess and Checkers have Easy, Medium and Hard opponents; Ludo can be played with two or four colours; Carrom lets you aim and set power by pulling back the striker. The guides cover the full rules of our versions, including captures, fouls and scoring."], description: "Play classic board games online for free. Enjoy Tic Tac Toe, Connect Four, Memory Match and more — no signup required!", keywords: ["board games online", "free board games", "online board games", "play board games free"] },
  { name: "Action Games", slug: "action", intro: ["Action games test timing and hand-eye coordination. Something is always moving on screen, and your job is to react to it quickly and accurately: return the ball in Pong and Breakout, shoot the descending rows in Space Invaders, or hit the mole before it ducks back into its hole.", "Speed rises as you progress, so early waves teach the pattern and later waves test whether you can keep it up. Keyboard controls are the most precise on a computer; on a phone the same games use taps, drags or on-screen buttons. Short practice sessions help more than long ones, because reactions drop off when you are tired. Every game here tracks your best score in the browser."], description: "Play exciting action games online for free. Enjoy Breakout, Whack-a-Mole, Space Invaders and more fast-paced action games!", keywords: ["action games online", "free action games", "fast games online", "action games no download"] },
];

const tagMap: Record<string, string> = {
  "PUZZLE GAME": "puzzle",
  "ARCADE GAME": "arcade",
  "STRATEGY GAME": "strategy",
  "CLASSIC GAME": "classic",
  "CASUAL GAME": "casual",
  "BRAIN GAME": "brain",
  "BOARD GAME": "board",
  "ACTION GAME": "action",
  "LOGIC GAME": "puzzle",
  "WORD GAME": "puzzle",
  "SHOOTER GAME": "action",
  "SPORTS GAME": "arcade",
  "TRENDING GAME": "casual",
  "MULTIPLAYER GAME": "board",
  "ENDLESS GAME": "arcade",
  "KIDS GAME": "casual",
};

export function getGamesByCategory(categorySlug: string) {
  return games.filter((g) =>
    g.tags.some((tag) => tagMap[tag] === categorySlug)
  );
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getCategoriesForGame(tags: string[]): Category[] {
  const slugs = new Set(tags.map((t) => tagMap[t]).filter(Boolean));
  return categories.filter((c) => slugs.has(c.slug));
}

export function getRelatedGames(gameId: number, tags: string[]) {
  const slugs = new Set(tags.map((t) => tagMap[t]).filter(Boolean));
  const score = (g: (typeof games)[number]) =>
    new Set(g.tags.map((t) => tagMap[t]).filter((s) => slugs.has(s))).size;
  return games
    .filter((g) => g.id !== gameId)
    .map((g) => ({ g, s: score(g) }))
    .sort((a, b) => b.s - a.s || a.g.id - b.g.id)
    .map((x) => x.g);
}
