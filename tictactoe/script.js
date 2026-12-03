const WINS = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

let board, turn, gameOver, vsCpu = false;
let history = []; // stack langkah untuk undo
const score = { X: 0, O: 0, D: 0 };

const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");
const undoBtn = document.getElementById("undoBtn");

// buat 9 kotak
const cells = [];
for (let i = 0; i < 9; i++) {
  const btn = document.createElement("button");
  btn.className = "cell";
  btn.addEventListener("click", () => handleMove(i));
  boardEl.appendChild(btn);
  cells.push(btn);
}

function newGame() {
  board = Array(9).fill("");
  history = [];
  turn = "X";
  gameOver = false;
  render();
}

function getWinLine(b) {
  return WINS.find(([a, c, d]) => b[a] && b[a] === b[c] && b[a] === b[d]);
}

function render() {
  const line = getWinLine(board);
  cells.forEach((c, i) => {
    c.textContent = board[i];
    c.className = "cell" + (board[i] ? " " + board[i].toLowerCase() : "");
    c.disabled = gameOver || board[i] !== "";
    if (line && line.includes(i)) c.classList.add("win");
  });
  undoBtn.disabled = history.length === 0;
  if (!gameOver) {
    statusEl.textContent = vsCpu && turn === "O" ? "Komputer berpikir..." : "Giliran " + turn;
  }
}

function handleMove(i) {
  if (gameOver || board[i]) return;
  if (vsCpu && turn === "O") return;
  place(i);
  if (vsCpu && !gameOver) setTimeout(cpuMove, 400);
}

function place(i) {
  board[i] = turn;
  history.push(i);
  const line = getWinLine(board);
  if (line) {
    gameOver = true;
    score[turn]++;
    statusEl.textContent = (vsCpu && turn === "O" ? "Komputer" : "Pemain " + turn) + " menang!";
  } else if (board.every(Boolean)) {
    gameOver = true;
    score.D++;
    statusEl.textContent = "Seri!";
  } else {
    turn = turn === "X" ? "O" : "X";
  }
  updateScore();
  render();
}

function findMove(who) {
  for (let i = 0; i < 9; i++) {
    if (board[i]) continue;
    board[i] = who;
    const win = !!getWinLine(board);
    board[i] = "";
    if (win) return i;
  }
  return -1;
}

function cpuMove() {
  if (gameOver) return;
  let m = findMove("O");            // menang kalau bisa
  if (m === -1) m = findMove("X");  // blok lawan
  if (m === -1 && !board[4]) m = 4; // ambil tengah
  if (m === -1) {
    const empty = board.map((v, i) => (v ? -1 : i)).filter(i => i >= 0);
    m = empty[Math.floor(Math.random() * empty.length)];
  }
  place(m);
}

function undo() {
  if (gameOver || history.length === 0) return;
  const steps = vsCpu ? 2 : 1; // lawan komputer: batalkan langkah kita + komputer
  for (let s = 0; s < steps && history.length; s++) {
    board[history.pop()] = "";
  }
  turn = vsCpu ? "X" : (history.length % 2 === 0 ? "X" : "O");
  render();
}

function updateScore() {
  document.getElementById("scoreX").textContent = score.X;
  document.getElementById("scoreO").textContent = score.O;
  document.getElementById("scoreD").textContent = score.D;
}

function setMode(cpu) {
  vsCpu = cpu;
  document.getElementById("modePvp").classList.toggle("active", !cpu);
  document.getElementById("modeCpu").classList.toggle("active", cpu);
  newGame();
}

document.getElementById("modePvp").addEventListener("click", () => setMode(false));
document.getElementById("modeCpu").addEventListener("click", () => setMode(true));
document.getElementById("resetBtn").addEventListener("click", newGame);
undoBtn.addEventListener("click", undo);

newGame();
