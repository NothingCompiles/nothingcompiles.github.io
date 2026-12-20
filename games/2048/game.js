const gridEl = document.getElementById("grid");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");

let board = [];
let score = 0;

function init() {
  board = Array.from({ length: 4 }, () => Array(4).fill(0));
  score = 0;
  addTile();
  addTile();
  render();
}

function addTile() {
  const empty = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (board[r][c] === 0) empty.push({ r, c });
    }
  }
  if (!empty.length) return;
  const { r, c } = empty[Math.floor(Math.random() * empty.length)];
  board[r][c] = Math.random() < 0.9 ? 2 : 4;
}

function slide(row) {
  const filtered = row.filter(v => v !== 0);
  for (let i = 0; i < filtered.length - 1; i++) {
    if (filtered[i] === filtered[i + 1]) {
      filtered[i] *= 2;
      score += filtered[i];
      filtered[i + 1] = 0;
    }
  }
  const merged = filtered.filter(v => v !== 0);
  while (merged.length < 4) merged.push(0);
  return merged;
}

function move(dir) {
  const prev = JSON.stringify(board);

  if (dir === "ArrowLeft") {
    board = board.map(row => slide(row));
  } else if (dir === "ArrowRight") {
    board = board.map(row => slide([...row].reverse()).reverse());
  } else if (dir === "ArrowUp" || dir === "ArrowDown") {
    for (let c = 0; c < 4; c++) {
      let col = [board[0][c], board[1][c], board[2][c], board[3][c]];
      if (dir === "ArrowDown") col.reverse();
      col = slide(col);
      if (dir === "ArrowDown") col.reverse();
      for (let r = 0; r < 4; r++) board[r][c] = col[r];
    }
  }

  if (JSON.stringify(board) !== prev) {
    addTile();
    render();
  }
}

function render() {
  gridEl.innerHTML = "";
  scoreEl.textContent = score;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const cell = document.createElement("div");
      cell.className = "cell";
      cell.textContent = board[r][c] || "";
      gridEl.appendChild(cell);
    }
  }
}

document.addEventListener("keydown", e => {
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
    e.preventDefault();
    move(e.key);
  }
});

restartBtn.addEventListener("click", init);
init();

const exitBtn = document.getElementById("exit-btn");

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

