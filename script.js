const board = [];
const boardElement = document.getElementById('game-board');
const statusElement = document.getElementById('status');
const resetButton = document.getElementById('reset');

let currentPlayer = 'X';
let gameActive = true;

function initializeGame() {
  board.length = 0;
  boardElement.innerHTML = '';
  currentPlayer = 'X';
  gameActive = true;
  statusElement.textContent = "Player X's turn";
  for (let i = 0; i < 9; i++) {
    board.push('');
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.dataset.index = i;
    cell.addEventListener('click', handleCellClick);
    boardElement.appendChild(cell);
  }
}

function handleCellClick(e) {
  const idx = e.target.dataset.index;
  if (!gameActive || board[idx]) return;
  board[idx] = currentPlayer;
  e.target.textContent = currentPlayer;

  if (checkWinner()) {
    statusElement.textContent = `Player ${currentPlayer} wins!`;
    gameActive = false;
  } else if (board.every(cell => cell)) {
    statusElement.textContent = "It's a draw!";
    gameActive = false;
  } else {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    statusElement.textContent = `Player ${currentPlayer}'s turn`;
  }
}

function checkWinner() {
  const winCombos = [
    [0,1,2], [3,4,5], [6,7,8], // rows
    [0,3,6], [1,4,7], [2,5,8], // columns
    [0,4,8], [2,4,6]           // diagonals
  ];
  return winCombos.some(combo =>
    combo.every(idx => board[idx] === currentPlayer)
  );
}

resetButton.addEventListener('click', initializeGame);

initializeGame();
