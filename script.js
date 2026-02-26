const cells = document.querySelectorAll(".cell");
const status = document.getElementById("status");
const resetBtn = document.getElementById("reset");
const scoreEl = document.getElementById("score");
const gameTitle = document.getElementById("gameTitle");
const nicknameModal = document.getElementById("nicknameModal");
const playerXInput = document.getElementById("playerXName");
const playerOInput = document.getElementById("playerOName");
const startGameBtn = document.getElementById("startGameBtn");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let isGameActive = false;
let winLine = null;

let scoreX = 0;
let scoreO = 0;
let playerXName = "Игрок X";
let playerOName = "Игрок O";

const winningCombos = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function updateScore() {
  scoreEl.textContent = `${playerXName}: ${scoreX} | ${playerOName}: ${scoreO}`;
}

function updateTitle() {
  gameTitle.textContent = `${playerXName} vs ${playerOName}`;
}

function startGame() {
  const xName = playerXInput.value.trim();
  const oName = playerOInput.value.trim();
  
  if (!xName || !oName) {
    alert("Введите ники для обоих игроков!");
    return;
  }
  
  playerXName = xName;
  playerOName = oName;
  
  updateTitle();
  updateScore();
  
  nicknameModal.style.display = "none";
  isGameActive = true;
  status.textContent = `${playerXName} начинает`;
}

function handleCellClick(e) {
  const cell = e.target;
  const index = cell.dataset.index;

  if (!isGameActive || board[index] !== "") {
    return;
  }

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;

  if (checkWin()) {
    const winnerName = currentPlayer === "X" ? playerXName : playerOName;
    status.textContent = `${winnerName} выиграл!`;
    highlightWinLine();

    if (currentPlayer === "X") scoreX += 1;
    else scoreO += 1;
    
    updateScore();
    isGameActive = false;
    return;
  }

  if (!board.includes("")) {
    status.textContent = "Ничья!";
    isGameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  const nextPlayerName = currentPlayer === "X" ? playerXName : playerOName;
  status.textContent = `Ход ${nextPlayerName}`;
}

function checkWin() {
  winLine = null;
  for (const combo of winningCombos) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      winLine = combo;
      return true;
    }
  }
  return false;
}

function highlightWinLine() {
  if (!winLine) return;
  winLine.forEach((i) => cells[i].classList.add("win"));
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  isGameActive = true;
  winLine = null;
  status.textContent = `${playerXName} начинает`;
  
  cells.forEach((cell) => {
    cell.textContent = "";
    cell.classList.remove("win");
  });
}

startGameBtn.addEventListener("click", startGame);
cells.forEach((cell) => cell.addEventListener("click", handleCellClick));
resetBtn.addEventListener("click", resetGame);

nicknameModal.style.display = "flex";
updateScore();

function checkInputs() {
  const xName = playerXInput.value.trim();
  const oName = playerOInput.value.trim();
  startGameBtn.disabled = !xName || !oName;
  startGameBtn.style.opacity = xName && oName ? '1' : '0.5';
}

playerXInput.addEventListener('input', checkInputs);
playerOInput.addEventListener('input', checkInputs);
checkInputs();
