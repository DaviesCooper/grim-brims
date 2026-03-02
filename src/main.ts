/**
 * How HTML and TypeScript connect:
 * 1. HTML has elements with ids (e.g. #game-area, #player, #status).
 * 2. TypeScript gets references via document.getElementById() / querySelector().
 * 3. We attach event listeners to those elements (or document/window).
 * 4. When events fire, our TS runs; we update variables and then update the DOM
 *    (e.g. element.style.left = x + 'px', element.textContent = '...').
 */

// --- Get references to HTML elements (this is the HTML → TS link)
const gameArea = document.getElementById("game-area");
const player = document.getElementById("player");
const statusEl = document.getElementById("status");

if (!gameArea || !player || !statusEl) {
  throw new Error("Missing required DOM elements. Check index.html ids.");
}

// --- Game state (lives in TypeScript)
const MOVE_STEP = 24;
const SWIPE_THRESHOLD = 50;
let playerX = 100;
let touchStartX = 0;

// --- Update the DOM from state (this is the TS → HTML link)
function render(): void {
  player!.style.left = `${playerX}px`;
}

function setStatus(msg: string): void {
  statusEl!.textContent = msg;
}

// --- Movement (all three input methods call these)
function moveLeft(): void {
  playerX = Math.max(0, playerX - MOVE_STEP);
  render();
  setStatus("Moved left (keyboard / swipe / click)");
}

function moveRight(): void {
  const maxX = gameArea!.clientWidth - (player?.offsetWidth ?? 40);
  playerX = Math.min(maxX, playerX + MOVE_STEP);
  render();
  setStatus("Moved right (keyboard / swipe / click)");
}

/** Set player position from a click (x in pixels relative to game area). */
function moveTo(x: number): void {
  const maxX = gameArea!.clientWidth - (player?.offsetWidth ?? 40);
  playerX = Math.max(0, Math.min(maxX, x));
  render();
  setStatus(`Moved to x=${Math.round(playerX)} (click)`);
}

// --- 1) Keyboard: Arrow Left / Right (and A / D)
document.addEventListener("keydown", (e: KeyboardEvent) => {
  if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
    e.preventDefault();
    moveLeft();
  } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
    e.preventDefault();
    moveRight();
  }
});

// --- 2) Mouse: click in game area sets player position
gameArea!.addEventListener("click", (e: MouseEvent) => {
  const rect = gameArea!.getBoundingClientRect();
  const x = e.clientX - rect.left;
  // Center the player on the click (optional: use x as left edge)
  moveTo(x - (player!.offsetWidth / 2));
});

// --- 3) Touch: swipe left / right
gameArea!.addEventListener(
  "touchstart",
  (e: TouchEvent) => {
    touchStartX = e.touches[0]?.clientX ?? 0;
  },
  { passive: true }
);

gameArea!.addEventListener(
  "touchend",
  (e: TouchEvent) => {
    const endX = e.changedTouches[0]?.clientX ?? touchStartX;
    const delta = endX - touchStartX;
    if (delta < -SWIPE_THRESHOLD) {
      moveLeft(); // Finger moved left → move player left
    } else if (delta > SWIPE_THRESHOLD) {
      moveRight(); // Finger moved right → move player right
    }
  },
  { passive: true }
);

// --- Initial render
render();
setStatus("Use ← → keys, swipe, or click to move");
