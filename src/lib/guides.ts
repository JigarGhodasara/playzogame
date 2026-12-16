import { games } from "./games";
import { getExtra } from "./extra";

export interface Guide {
  slug: string;
  gameName: string;
  gameSlug: string;
  steps: string[];
  tips: string[];
  controls: string[];
}

const guideData: Record<string, { steps: string[]; tips: string[]; controls: string[] }> = {
  "tic-tac-toe": {
    steps: ["Open Tic Tac Toe on PlayzoGame and click START GAME.", "Player 1 (X) clicks any empty cell to place their mark.", "Player 2 (O) takes their turn by clicking another empty cell.", "Take turns until one player gets three marks in a row — horizontally, vertically, or diagonally.", "The game announces the winner with a glowing line and confetti celebration!"],
    tips: ["Always take the center square if you go first — it gives you the most winning opportunities.", "If your opponent takes the center, take a corner.", "Look for 'fork' opportunities where you can create two winning paths at once."],
    controls: ["Mouse click or tap to place your mark on any empty cell."],
  },
  "snake": {
    steps: ["Open Snake on PlayzoGame and click START GAME.", "Your snake starts moving automatically — guide it toward the food.", "Each food item makes your snake grow one segment longer.", "Walls are safe — go through one edge and your snake comes out the opposite side.", "The game ends only when the snake hits its own tail.", "Every 5 food items you level up and the snake gets faster."],
    tips: ["Keep your snake near the edges early on so you have more room to maneuver.", "Plan your path 2-3 moves ahead to avoid getting trapped.", "Move in loops and spirals rather than straight lines as your snake grows."],
    controls: ["Arrow keys or WASD to change direction.", "Swipe on mobile devices.", "On-screen D-pad available for touch controls."],
  },
  "2048": {
    steps: ["Open 2048 on PlayzoGame and click START GAME.", "Swipe or use arrow keys to slide all tiles in one direction.", "When two tiles with the same number collide, they merge into one tile with double the value.", "A new tile (2 or 4) appears after each move.", "Keep merging tiles to reach 2048 — or go even higher!"],
    tips: ["Keep your highest tile in one corner and build around it.", "Never move your highest tile away from the corner.", "Try to keep tiles in descending order along one edge."],
    controls: ["Arrow keys to slide tiles.", "Swipe on mobile devices."],
  },
  "breakout": {
    steps: ["Open Breakout on PlayzoGame and click START GAME.", "Move your paddle left and right to keep the ball in play.", "The ball bounces off your paddle and smashes bricks above.", "Clear all bricks to complete the level.", "Don't let the ball fall below your paddle — you have limited lives!"],
    tips: ["Hit the ball with the edge of the paddle to angle it toward specific bricks.", "Focus on creating a path through the bricks so the ball bounces above them.", "Keep the paddle centered until you need to make a save."],
    controls: ["Mouse movement or touch to control the paddle.", "Keyboard arrow keys also work."],
  },
  "flappy-bird": {
    steps: ["Open Flappy Bird on PlayzoGame and click START GAME.", "Tap or press space to make the bird flap upward.", "The bird naturally falls due to gravity — keep tapping to stay airborne.", "Navigate through gaps between green pipes.", "Each pipe you pass scores one point."],
    tips: ["Tap gently and consistently — big flaps make you overshoot.", "Focus on the upcoming gap, not the bird itself.", "Stay in the middle of gaps for the safest passage."],
    controls: ["Spacebar, click, or tap to flap.", "Works the same on all devices."],
  },
  "memory-match": {
    steps: ["Open Memory Match on PlayzoGame and click START GAME.", "Click any card to flip it and reveal the emoji animal underneath.", "Click a second card to try to find its match.", "If the two cards match, they stay face up. If not, they flip back.", "Find all 8 pairs to win the game!"],
    tips: ["Start by flipping cards systematically from one corner.", "Pay attention to cards that other flips reveal — remember their positions.", "Focus on remembering 2-3 card positions at a time rather than trying to memorize everything."],
    controls: ["Click or tap to flip cards."],
  },
  "minesweeper": {
    steps: ["Open Minesweeper on PlayzoGame and click START GAME.", "Click any cell to reveal it — the first click is always safe.", "Numbers tell you how many mines are in the 8 surrounding cells.", "Use logic to figure out which cells are safe and which contain mines.", "Flag suspected mines and reveal all safe cells to win!"],
    tips: ["Start by clicking corners or edges — they have fewer adjacent cells to analyze.", "If a number equals the count of flagged neighbors, all remaining neighbors are safe.", "When stuck, look for cells where the number already matches the count of unrevealed neighbors."],
    controls: ["Left click to reveal a cell.", "Right click or long press to flag a mine."],
  },
  "tetris": {
    steps: ["Open Tetris on PlayzoGame and click START GAME.", "Tetrominoes (block shapes) fall from the top of the screen.", "Move and rotate the pieces to fit them together at the bottom.", "Complete a full horizontal line to clear it and score points.", "The game speeds up as you level up — keep clearing lines!"],
    tips: ["Keep the board as flat as possible — don't leave gaps.", "Save the I-piece (long bar) for clearing 4 lines at once (a Tetris).", "Use the ghost piece preview to see where your piece will land."],
    controls: ["Left/Right arrow keys to move.", "Up arrow to rotate.", "Down arrow for soft drop, Space for hard drop."],
  },
  "wordle": {
    steps: ["Open Wordle on PlayzoGame and click START GAME.", "Type a 5-letter word and press Enter to guess.", "Green = correct letter in the correct position.", "Yellow = correct letter but wrong position.", "Grey = letter not in the word. Guess the word in 6 tries!"],
    tips: ["Start with vowel-rich words like CRANE, AUDIO, or STARE.", "Use your second guess to test letters not covered in the first.", "Pay attention to yellow letters — they're in the word but need to move."],
    controls: ["Type using keyboard or on-screen keyboard.", "Press Enter to submit guess.", "Press Backspace to delete."],
  },
  "bubble-pop": {
    steps: ["Open Bubble Pop on PlayzoGame and click START GAME.", "Aim your bubble shooter at the cluster of bubbles above.", "Shoot to match 3 or more bubbles of the same color.", "Matched bubbles pop and any disconnected bubbles fall.", "Clear all bubbles from the board to win!"],
    tips: ["Aim for clusters where your bubble color appears most.", "Try to cut off groups of bubbles by popping their connectors.", "Bank shots off the walls to reach difficult spots."],
    controls: ["Mouse or touch to aim and click/tap to shoot."],
  },
  "color-match": {
    steps: ["Open Color Match on PlayzoGame and click START GAME.", "A color word appears on screen — read what it says.", "Tap the dot that matches the WORD, not the text color.", "Score points for each correct match within the time limit.", "The game gets faster as your score increases!"],
    tips: ["Read the word quickly and ignore the misleading text color.", "Build a rhythm — consistent quick taps are better than hesitating.", "If unsure, go with your first instinct rather than second-guessing."],
    controls: ["Click or tap the matching color dot."],
  },
  "connect-four": {
    steps: ["Open Connect Four on PlayzoGame and click START GAME.", "Click a column to drop your colored disc into it.", "Discs fall to the lowest available position in that column.", "Take turns with your opponent.", "Get four discs in a row — horizontally, vertically, or diagonally — to win!"],
    tips: ["Control the center column — it's part of the most winning combinations.", "Build threats in multiple directions to create a 'fork'.", "Always check if your opponent has three in a row before making your move."],
    controls: ["Click or tap a column to drop your disc."],
  },
  "doodle-jump": {
    steps: ["Open Doodle Jump on PlayzoGame and click START GAME.", "Your character automatically bounces on platforms.", "Tilt or tap left/right to guide your character to the next platform.", "Collect power-ups for extra boosts.", "Avoid gaps and obstacles — falling off screen ends the game!"],
    tips: ["Keep your character near the center for more platform options.", "Watch for moving platforms — time your landing carefully.", "Prioritize power-ups when they appear — they give huge height boosts."],
    controls: ["Arrow keys or tilt device to move left/right.", "Tap sides of screen on mobile."],
  },
  "fruit-catch": {
    steps: ["Open Fruit Catch on PlayzoGame and click START GAME.", "Move your basket left and right to catch falling fruits.", "Each caught fruit adds to your score.", "Avoid catching bad items — they reduce your score or lives.", "The fruits fall faster as you progress!"],
    tips: ["Stay near the center and react to fruits as they appear.", "Prioritize star items for bonus points.", "Learn to predict where fruits will land based on their trajectory."],
    controls: ["Arrow keys or mouse to move the basket.", "Touch and drag on mobile devices."],
  },
  "pong": {
    steps: ["Open Pong on PlayzoGame and click START GAME.", "Move your paddle up and down to hit the ball.", "The ball bounces between your paddle and the opponent's.", "Score a point when the ball passes your opponent's paddle.", "First to reach the target score wins!"],
    tips: ["Keep your paddle centered and react to the ball's approach.", "Hit the ball with the paddle edge to change its angle.", "Watch the ball's trajectory early to position yourself."],
    controls: ["Mouse or arrow keys to move paddle up/down.", "Touch and drag on mobile."],
  },
  "rock-paper-scissors": {
    steps: ["Open Rock Paper Scissors on PlayzoGame and click START GAME.", "Choose rock, paper, or scissors by clicking your choice.", "Rock beats scissors, scissors beats paper, paper beats rock.", "The computer makes its choice simultaneously.", "Best of multiple rounds determines the winner!"],
    tips: ["Mix up your choices — don't fall into predictable patterns.", "Rock is the most commonly thrown first move — try paper.", "If you lose with one choice, most people switch — predict accordingly."],
    controls: ["Click or tap your choice of rock, paper, or scissors."],
  },
  "simon-says": {
    steps: ["Open Simon Says on PlayzoGame and click START GAME.", "Watch the colored panels light up in a sequence.", "After the sequence plays, repeat it by clicking the panels in the same order.", "Each round adds one more step to the sequence.", "Make a mistake and the game is over!"],
    tips: ["Say the colors in your head as they light up to help remember.", "Focus on the new addition each round — you already know the earlier parts.", "Create mental groupings of 3-4 colors to chunk the sequence."],
    controls: ["Click or tap the colored panels in the correct order."],
  },
  "sliding-puzzle": {
    steps: ["Open Sliding Puzzle on PlayzoGame and click START GAME.", "You see a 4x4 grid with numbered tiles and one empty space.", "Click a tile adjacent to the empty space to slide it.", "Rearrange all tiles in numerical order from 1 to 15.", "Complete the puzzle in as few moves as possible!"],
    tips: ["Solve the top row first, then the second row, then work on the bottom two rows together.", "Never break a completed row to fix another section.", "The last two rows should be solved simultaneously using rotation techniques."],
    controls: ["Click or tap a tile next to the empty space to slide it."],
  },
  "space-invaders": {
    steps: ["Open Space Invaders on PlayzoGame and click START GAME.", "Move your ship left and right at the bottom of the screen.", "Fire lasers upward to destroy the alien invaders.", "Aliens march across and down — destroy them before they reach you.", "Clear all aliens to advance to the next wave!"],
    tips: ["Start by picking off aliens from the edges — this slows their approach.", "Use the remaining aliens' position to predict their movement pattern.", "Focus on dodging enemy fire while taking opportunistic shots."],
    controls: ["Arrow keys to move left/right.", "Space to shoot.", "Touch controls available on mobile."],
  },
  "whack-a-mole": {
    steps: ["Open Whack-a-Mole on PlayzoGame and click START GAME.", "Moles pop up randomly from their holes.", "Click or tap a mole before it goes back underground.", "Score points for each successful whack.", "Golden moles are worth extra points — don't miss them!"],
    tips: ["Keep your eyes on the entire board, not just one hole.", "React to movement — don't wait to identify the mole fully before clicking.", "Position your cursor/finger near the center for quickest access to all holes."],
    controls: ["Click or tap moles as they appear."],
  },
  "ludo": {
    steps: ["Open Ludo on PlayzoGame, choose a 2 or 4 player board and start the game.", "Tap ROLL on your turn. You need a six to bring a token out of your yard onto the start square.", "After rolling, tap one of the highlighted tokens to move it forward by the number on the dice.", "Land on a rival's token to send it back to its yard — but tokens on start and star squares are safe.", "Rolling a six, capturing a token, or getting a token home gives you another turn.", "Take each token around the board and up your home column with an exact roll. The first player to get all four tokens home wins."],
    tips: ["Bring out more than one token early so a bad roll never leaves you stuck.", "Rest your tokens on star squares when rivals are close behind.", "Chase a rival that is 1 to 6 squares ahead of you — a capture gives you an extra turn."],
    controls: ["Tap or click ROLL to throw the dice.", "Tap or click a highlighted token to move it.", "If only one move is possible it is played for you."],
  },
  "sudoku": {
    steps: ["Open Sudoku on PlayzoGame and pick Easy, Medium or Hard.", "Tap an empty cell to select it.", "Tap a number from 1 to 9 to place it in the cell.", "Every row, every column and every 3×3 box must contain each digit from 1 to 9 exactly once.", "Turn on NOTES to pencil in possible digits, and use ERASE to clear a cell.", "Fill the whole grid with fewer than three mistakes to win."],
    tips: ["Start with the rows, columns and boxes that already have the most numbers.", "Look for a digit that can only fit in one cell of a box.", "Use notes on hard puzzles instead of guessing — a wrong guess costs a mistake."],
    controls: ["Tap or click a cell, then a number on the pad.", "Keyboard: number keys to place, arrow keys to move, Backspace to erase, N for notes.", "HINT fills one cell correctly (3 per game)."],
  },
  "solitaire": {
    steps: ["Open Solitaire on PlayzoGame — the cards are dealt into seven columns.", "Move cards between columns in descending order with alternating colours, such as a red 6 on a black 7.", "Tap the stock pile to draw a new card when you have no useful move.", "Move Aces to the four foundations and build each suit up from Ace to King.", "Only a King (or a run starting with a King) can go into an empty column.", "Get all 52 cards onto the foundations to win."],
    tips: ["Uncover face-down cards in the longest columns first.", "Do not empty a column unless you have a King ready to place there.", "Use UNDO freely to try a different line when you get stuck."],
    controls: ["Tap or click a card to send it to the best legal spot.", "Drag and drop a card or a run onto another column.", "Tap the stock to draw; tap the empty stock to recycle the waste pile."],
  },
  "chess": {
    steps: ["Open Chess on PlayzoGame and choose VS COMPUTER or 2 PLAYERS.", "White moves first. Tap one of your pieces to see where it can go.", "Tap a highlighted square to move there. Capture by moving onto a rival piece.", "If your king is attacked you are in check and must get out of it on your next move.", "Use the special moves: castling to protect your king, en passant with pawns, and promotion when a pawn reaches the last rank.", "Trap the rival king so it cannot escape check — that is checkmate, and you win."],
    tips: ["Control the centre squares with your pawns and knights in the opening.", "Castle early to keep your king safe.", "Before every move, check which of your pieces the rival can capture next."],
    controls: ["Tap or click a piece, then tap a highlighted square.", "You can also drag a piece to its target square.", "UNDO takes back your last move; FLIP BOARD turns the board around."],
  },
  "word-search": {
    steps: ["Open Word Search on PlayzoGame and pick a theme and a level.", "Read the word list — these words are hidden somewhere in the letter grid.", "Find a word, press on its first letter and drag in a straight line to its last letter.", "Release to mark it. A correct word stays highlighted and is crossed off the list.", "On Medium, words also run diagonally; on Hard, they can be written backwards too.", "Find every word on the list to finish the puzzle."],
    tips: ["Scan for rare letters such as Q, Z, X or J first.", "Search for the first two letters of a word together instead of one letter.", "Check the edges and corners — long words often hide there."],
    controls: ["Drag across the letters with your finger or mouse.", "Or tap the first letter and then the last letter of a word.", "HINT flashes the first letter of a word you have not found (3 per puzzle)."],
  },
  "carrom": {
    steps: ["Open Carrom on PlayzoGame and choose VS COMPUTER or 2 PLAYERS.", "On your turn, move the striker left or right along your baseline with the slider.", "Pull back on the board to aim and set power, then release to shoot.", "Pocket coins of your own colour to score a point and shoot again.", "Pocket the red queen and then one of your own coins to cover it for 3 bonus points.", "Do not pocket the striker — that is a foul and costs you a point. The player with the most points when a colour is cleared wins."],
    tips: ["Use gentle shots for coins near a pocket; full power usually scatters them.", "Aim to hit the coin on the side opposite the pocket you want.", "Go for the queen when one of your coins is sitting close to a pocket, so you can cover it easily."],
    controls: ["Use the slider under the board (or drag the striker) to position it.", "Pull back anywhere on the board and release to shoot, like a slingshot.", "Works with touch on phones and the mouse on PC."],
  },
  "checkers": {
    steps: ["Open Checkers on PlayzoGame and choose VS COMPUTER or 2 PLAYERS.", "Tap one of your pieces to see where it can move.", "Pieces move one square diagonally forward onto an empty dark square.", "Jump over a rival piece next to you to capture it. If a capture is available you must take it.", "If the same piece can jump again, keep jumping until no more captures are possible.", "Reach the far row to crown a king, which can move forwards and backwards. Capture or block all rival pieces to win."],
    tips: ["Keep your back row in place as long as you can to stop rival kings.", "Move pieces in pairs so they protect each other from jumps.", "Trade pieces when you are ahead — fewer pieces makes your lead stronger."],
    controls: ["Tap or click a piece, then a highlighted square.", "UNDO takes back your last move.", "NEW GAME starts again."],
  },
  "hangman": {
    steps: ["Open Hangman on PlayzoGame and pick a category.", "A hidden word appears as blank spaces — the category is your clue.", "Tap a letter to guess it. Correct letters appear in the word.", "Every wrong letter costs a life and adds a part to the drawing.", "You have six lives. Use HINT to reveal a letter in exchange for one life.", "Reveal the whole word before the drawing is finished to win and grow your streak."],
    tips: ["Start with common letters: E, A, R, I, O, T, N and S.", "Use the category to narrow down the answer before guessing rare letters.", "Look at word length and the position of vowels to spot patterns."],
    controls: ["Tap or click the on-screen letters.", "Or type letters on your keyboard.", "HINT reveals one letter and costs one life."],
  },
  "typing-test": {
    steps: ["Open Typing Test on PlayzoGame and choose 15, 30 or 60 seconds.", "Pick WORDS for random words or SENTENCES for full sentences.", "Tap the text area and start typing — the timer starts with your first key.", "Press space after each word to move to the next one.", "Fix mistakes with backspace, or keep going to save time.", "When the timer ends you see your WPM, accuracy and mistakes."],
    tips: ["Accuracy first — mistakes lower your score more than slow typing.", "Keep your eyes on the text, not on the keyboard.", "Practise a few minutes every day; speed builds up steadily."],
    controls: ["Type with your keyboard or your phone's on-screen keyboard.", "Space moves to the next word; Backspace corrects.", "RESTART (or Tab / Esc) starts a new test."],
  },
  "mahjong": {
    steps: ["Open Mahjong on PlayzoGame and choose an Easy, Medium or Hard layout.", "Look for free tiles: a tile is free when nothing is on top of it and its left or right side is open.", "Tap two free tiles with the same face to remove them.", "Removing tiles frees the ones underneath and beside them.", "Use HINT to see a matching pair, SHUFFLE when you are stuck, and UNDO to take back a move.", "Clear every tile from the board to win."],
    tips: ["Clear the tallest stacks and the long rows first — they block the most tiles.", "When three matching tiles are free, think about which pair opens more of the board.", "Save your shuffles for when no moves are left."],
    controls: ["Tap or click a free tile, then its match.", "HINT, SHUFFLE and UNDO buttons are above the board.", "NEW GAME deals a fresh layout."],
  },
};

export function getGuide(gameSlug: string): Guide | undefined {
  const game = games.find((g) => g.slug === gameSlug);
  const data = guideData[gameSlug];
  if (!game || !data) return undefined;
  // Text written from each game's real rules (src/lib/content) replaces the older generic entry.
  const extra = getExtra(gameSlug);
  return {
    slug: gameSlug,
    gameName: game.name,
    gameSlug: game.slug,
    steps: extra?.steps ?? data.steps,
    tips: extra?.tips ?? data.tips,
    controls: extra?.controls ?? data.controls,
  };
}

export function getAllGuides(): Guide[] {
  return games.map((g) => getGuide(g.slug)).filter((g): g is Guide => g !== undefined);
}
