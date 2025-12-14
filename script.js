// -------- Gameboard Module --------
const Gameboard = (() => {
  let board = ['', '', '', '', '', '', '', '', ''];

  const getBoard = () => board;

  const resetBoard = () => {
    board = ['', '', '', '', '', '', '', '', ''];
  };

  const setMark = (index, mark) => {
    if (board[index] === '') {
      board[index] = mark;
      return true;
    }
    return false;
  };

  return { getBoard, setMark, resetBoard };
})();

// -------- Player Factory --------
const Player = (name, mark) => {
  return { name, mark };
};

// -------- Game Controller --------
const GameController = (() => {
  let player1, player2;
  let currentPlayer;
  let gameOver = false;

  const startGame = (p1Name, p2Name) => {
    player1 = Player(p1Name || 'Player 1', 'X');
    player2 = Player(p2Name || 'Player 2', 'O');
    currentPlayer = player1;
    gameOver = false;
    Gameboard.resetBoard();
    DisplayController.updateScreen();
  };

  const playRound = (index) => {
    if (gameOver) return;

    if (Gameboard.setMark(index, currentPlayer.mark)) {
      if (checkWinner(currentPlayer.mark)) {
        DisplayController.showResult(`${currentPlayer.name} wins!`);
        gameOver = true;
      } else if (checkTie()) {
        DisplayController.showResult(`It's a tie!`);
        gameOver = true;
      } else {
        togglePlayer();
        DisplayController.updateScreen();
      }
    }
  };

  const togglePlayer = () => {
    currentPlayer = currentPlayer === player1 ? player2 : player1;
  };

  const checkWinner = (mark) => {
    const b = Gameboard.getBoard();
    const winCombos = [
      [0,1,2], [3,4,5], [6,7,8], // rows
      [0,3,6], [1,4,7], [2,5,8], // columns
      [0,4,8], [2,4,6]           // diagonals
    ];
    return winCombos.some(combo => combo.every(i => b[i] === mark));
  };

  const checkTie = () => {
    return Gameboard.getBoard().every(cell => cell !== '');
  };

  const getCurrentPlayer = () => currentPlayer;

  const resetGame = () => startGame(player1.name, player2.name);

  return { startGame, playRound, getCurrentPlayer, resetGame };
})();

// -------- Display Controller --------
const DisplayController = (() => {
  const boardDiv = document.querySelector('.board');
  const turnDiv = document.querySelector('.turn');
  const resultDiv = document.querySelector('.result');
  const startBtn = document.getElementById('start-btn');
  const restartBtn = document.getElementById('restart-btn');

  // Render board
  const updateScreen = () => {
    const board = Gameboard.getBoard();
    boardDiv.innerHTML = '';
    resultDiv.textContent = '';

    board.forEach((cell, index) => {
      const cellDiv = document.createElement('div');
      cellDiv.classList.add('cell');

      const button = document.createElement('button');
      button.dataset.index = index;
      button.textContent = cell;

      button.addEventListener('click', () => GameController.playRound(index));

      cellDiv.appendChild(button);
      boardDiv.appendChild(cellDiv);
    });

    turnDiv.textContent = `Current Player: ${GameController.getCurrentPlayer().name}`;
  };

  const showResult = (message) => {
    resultDiv.textContent = message;
    turnDiv.textContent = '';
  };

  // Start button
  startBtn.addEventListener('click', () => {
    const p1 = document.getElementById('player1').value;
    const p2 = document.getElementById('player2').value;
    GameController.startGame(p1, p2);
  });

  // Restart button
  restartBtn.addEventListener('click', () => {
    GameController.resetGame();
  });

  return { updateScreen, showResult };
})();
