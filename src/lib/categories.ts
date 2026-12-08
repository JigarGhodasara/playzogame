import { games } from "./games";

export interface Category {
  name: string;
  slug: string;
  description: string;
  keywords: string[];
}

export const categories: Category[] = [
  { name: "Puzzle Games", slug: "puzzle", description: "Challenge your brain with the best free puzzle games online. Play 2048, Minesweeper, Wordle, Memory Match and more — no download required!", keywords: ["free puzzle games online", "puzzle games online", "free puzzle games", "brain puzzle games", "online puzzle games no download"] },
  { name: "Arcade Games", slug: "arcade", description: "Play classic arcade games online for free. Enjoy Snake, Flappy Bird, Space Invaders, Breakout and more retro arcade games in your browser!", keywords: ["arcade games online", "free arcade games", "classic arcade games", "retro arcade games online"] },
  { name: "Strategy Games", slug: "strategy", description: "Play the best free strategy games online. Enjoy Connect Four, Tic Tac Toe, 2048 and more strategy & board games — no download needed!", keywords: ["strategy games online", "free strategy games", "board games online", "online strategy games free"] },
  { name: "Classic Games", slug: "classic", description: "Play timeless classic games online for free. Enjoy Tetris, Snake, Pong, Minesweeper and more legendary games in your browser!", keywords: ["classic games online", "free classic games", "retro games online", "old games play free"] },
  { name: "Casual Games", slug: "casual", description: "Free casual games for PC and mobile. Quick games to play during breaks — enjoy Snake, Flappy Bird, Fruit Catch and more instant-play games with no download!", keywords: ["casual games for pc and mobile", "quick games to play during breaks", "casual games online", "free casual games", "quick games online", "easy games to play"] },
  { name: "Brain Games", slug: "brain", description: "Train your brain with free online brain games. Play Simon Says, Color Match, Memory Match and more cognitive training games!", keywords: ["brain games online", "free brain games", "brain training games", "cognitive games online"] },
  { name: "Board Games", slug: "board", description: "Play classic board games online for free. Enjoy Tic Tac Toe, Connect Four, Memory Match and more — no signup required!", keywords: ["board games online", "free board games", "online board games", "play board games free"] },
  { name: "Action Games", slug: "action", description: "Play exciting action games online for free. Enjoy Breakout, Whack-a-Mole, Space Invaders and more fast-paced action games!", keywords: ["action games online", "free action games", "fast games online", "action games no download"] },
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
