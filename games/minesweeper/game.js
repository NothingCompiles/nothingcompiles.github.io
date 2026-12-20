const ROWS = 9;
const COLS = 9;
const TOTAL_MINES = 10;

const gridEl = document.getElementById("mine-grid");
const mineCountEl = document.getElementById("mine-count");
const statusEl = document.getElementById("status-bar");
const restartBtn = document.getElementById("restart-btn");
const exitBtn = document.getElementById("exit-btn");

let board = [];
let gameOver = false;
let flagsPlaced = 0;

function init() {
  board = Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: COLS }, (_, c) => ({
      r,
      c,
      mine: false,
      revealed: false,
      flagged: false,
      count: 0,
    }))
  );
  gameOver = false;
  flagsPlaced = 0;
  mineCountEl.textContent = TOTAL_MINES;
  statusEl.textContent = "L-CLICK: DIG | R-CLICK: FLAG";

  placeMines();
  calculateNumbers();
  render();
}

function placeMines() {
  let placed = 0;
  while (placed < TOTAL_MINES) {
    const r = Math.floor(Math.random() * ROWS);
    const c = Math.floor(Math.random() * COLS);
    if (!board[r][c].mine) {
      board[r][c].mine = true;
      placed++;
    }
  }
}

function getNeighbors(r, c) {
  const list = [];
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS) {
        list.push(board[nr][nc]);
      }
    }
  }
  return list;
}

function calculateNumbers() {
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (board[r][c].mine) continue;
      board[r][c].count = getNeighbors(r, c).filter(n => n.mine).length;
    }
  }
}

function reveal(r, c) {
  const cell = board[r][c];
  if (gameOver || cell.revealed || cell.flagged) return;

  cell.revealed = true;

  if (cell.mine) {
    gameOver = true;
    statusEl.textContent = "FATAL ERROR: MINE DETONATED!";
    revealAllMines();
    render();
    return;
  }

  if (cell.count === 0) {
    getNeighbors(r, c).forEach(n => reveal(n.r, n.c));
  }

  checkWin();
  render();
}

function toggleFlag(r, c) {
  const cell = board[r][c];
  if (gameOver || cell.revealed) return;

  cell.flagged = !cell.flagged;
  flagsPlaced += cell.flagged ? 1 : -1;
  mineCountEl.textContent = TOTAL_MINES - flagsPlaced;
  render();
}

function revealAllMines() {
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (board[r][c].mine) board[r][c].revealed = true;
    }
  }
}

function checkWin() {
  const unrevealedSafe = board.flat().filter(cell => !cell.mine && !cell.revealed);
  if (unrevealedSafe.length === 0) {
    gameOver = true;
    statusEl.textContent = "SECTOR CLEARED! SYSTEM SECURE.";
  }
}

function render() {
  gridEl.innerHTML = "";
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const cell = board[r][c];
      const div = document.createElement("div");
      div.className = "mine-cell";

      if (cell.revealed) {
        div.classList.add("revealed");
        if (cell.mine) {
          div.classList.add("boom");
          div.textContent = "*";
        } else if (cell.count > 0) {
          div.textContent = cell.count;
        }
      } else if (cell.flagged) {
        div.classList.add("flagged");
        div.textContent = "F";
      }

      div.addEventListener("click", () => reveal(r, c));
      div.addEventListener("contextmenu", e => {
        e.preventDefault();
        toggleFlag(r, c);
      });

      gridEl.appendChild(div);
    }
  }
}

restartBtn.addEventListener("click", init);

console.log('Registering Escape listener...');

const goHome = () => {
    console.log('Going home...');
    window.location.href = '../index.html';
};

exitBtn.addEventListener('click', goHome);

window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' || event.key === 'Esc' || event.keyCode === 27) {
        event.preventDefault();
        goHome();
    }
}, true);


init();
