# Memory Game

A small browser-based memory matching game using plain HTML, CSS, and JavaScript.

**Files**
- `index.html` — main page that contains the game board and restart button.
- `style.css` — styles for the game board and cards.
- `script.js` — game logic: card generation, flipping, matching, and scoring.

**Run**
- Open `index.html` directly in your browser (double-click the file).

**Usage Notes**
- **Play**: Click any card to reveal it, then click a second card to try and match the pair.
- **Restart**: Click the `restart-button` to reshuffle and reset attempts.
- **Scoring**: The page displays the current attempts above the board; fewer attempts is better.
- **Win**: When all cards are matched the game shows a congratulatory alert with your attempts.

**Customization**
- **Change icons**: Edit the `icons` array in `script.js` to add/remove emoji or symbols.
- **Board size**: Update `icons` (pairs) and `grid-template-columns` in `style.css` to change the board layout.
- **Card styles**: Modify `.card` and `.card.flipped` rules in `style.css` to customize appearance and animations.

