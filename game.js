// Game variables
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const finalScoreElement = document.getElementById('finalScore');
const gameOverOverlay = document.getElementById('gameOverOverlay');
const startBtn = document.getElementById('startBtn');
const botBtn = document.getElementById('botBtn');
const highScoreElement = document.getElementById('highScore');
const botStatsElement = document.getElementById('botStats');
const botGamesElement = document.getElementById('botGames');
const botAvgElement = document.getElementById('botAvg');
const botBestElement = document.getElementById('botBest');
const levelSelect = document.getElementById('levelSelect');

// Game settings
const gridSize = 20;
const tileCount = canvas.width / gridSize;

// Snake
let snake = [];
let direction = { x: 1, y: 0 };
let nextDirection = { x: 1, y: 0 };

// Food
let food = { x: 10, y: 10 };

// Game state
let score = 0;
let highScore = 0;
let gameLoop = null;
let gameSpeed = 150;
let isGameRunning = false;

// Bot mode
let isBotMode = false;
let botStats = {
  games: 0,
  totalScore: 0,
  bestScore: 0,
  scores: []
};

// Cute colors for snake
const snakeColors = {
  head: '#2ecc71',
  headStroke: '#27ae60',
  body: '#58d68d',
  bodyStroke: '#2ecc71',
  eyes: '#ffffff',
  pupils: '#2c3e50'
};

// Bot colors (different to show it's AI)
const botSnakeColors = {
  head: '#00d2d3',
  headStroke: '#00a3a4',
  body: '#48dbfb',
  bodyStroke: '#00d2d3',
  eyes: '#ffffff',
  pupils: '#2c3e50'
};

// Food emoji options
const foodEmojis = ['🍎', '🍊', '🍇', '🍓', '🍒', '🥝', '🍑', '🍋'];
let currentFoodEmoji = '🍎';

// Get current snake colors based on mode
function getCurrentColors() {
  return isBotMode ? botSnakeColors : snakeColors;
}

// Initialize snake
function initSnake() {
  snake = [
    { x: 5, y: 10 },
    { x: 4, y: 10 },
    { x: 3, y: 10 }
  ];
  direction = { x: 1, y: 0 };
  nextDirection = { x: 1, y: 0 };
}

// Get random food position
function spawnFood() {
  let newFood;
  do {
    newFood = {
      x: Math.floor(Math.random() * tileCount),
      y: Math.floor(Math.random() * tileCount)
    };
  } while (snake.some(segment => segment.x === newFood.x && segment.y === newFood.y));

  food = newFood;
  currentFoodEmoji = foodEmojis[Math.floor(Math.random() * foodEmojis.length)];
}

// ====================
// BOT LOGIC (uses bot.js)
// ====================

// Bot thinks and sets next direction
function botThink() {
  if (!isBotMode || !isGameRunning) return;
  // Memanggil fungsi dari bot.js
  nextDirection = getBotDirection(snake, food, direction, tileCount);
}

// ====================
// DRAW FUNCTIONS
// ====================

// Draw everything
function draw() {
  const colors = getCurrentColors();

  // Clear canvas with gradient background
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, '#a8edea');
  gradient.addColorStop(1, '#fed6e3');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw grid pattern (subtle)
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= tileCount; i++) {
    ctx.beginPath();
    ctx.moveTo(i * gridSize, 0);
    ctx.lineTo(i * gridSize, canvas.height);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i * gridSize);
    ctx.lineTo(canvas.width, i * gridSize);
    ctx.stroke();
  }

  // Draw food (emoji)
  ctx.font = `${gridSize - 4}px Arial`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(
    currentFoodEmoji,
    food.x * gridSize + gridSize / 2,
    food.y * gridSize + gridSize / 2
  );

  // Draw snake
  snake.forEach((segment, index) => {
    const x = segment.x * gridSize;
    const y = segment.y * gridSize;
    const size = gridSize - 2;
    const offset = 1;

    if (index === 0) {
      // Draw head
      ctx.fillStyle = colors.head;
      ctx.strokeStyle = colors.headStroke;
      ctx.lineWidth = 2;

      // Rounded rectangle for head
      ctx.beginPath();
      ctx.roundRect(x + offset, y + offset, size, size, 6);
      ctx.fill();
      ctx.stroke();

      // Draw cute eyes
      const eyeSize = 4;
      const eyeOffset = 4;

      // Eye positions based on direction
      let leftEyeX, leftEyeY, rightEyeX, rightEyeY;

      if (direction.x === 1) { // Moving right
        leftEyeX = x + size - eyeOffset;
        leftEyeY = y + eyeOffset + 2;
        rightEyeX = x + size - eyeOffset;
        rightEyeY = y + size - eyeOffset - 2;
      } else if (direction.x === -1) { // Moving left
        leftEyeX = x + eyeOffset;
        leftEyeY = y + eyeOffset + 2;
        rightEyeX = x + eyeOffset;
        rightEyeY = y + size - eyeOffset - 2;
      } else if (direction.y === -1) { // Moving up
        leftEyeX = x + eyeOffset + 2;
        leftEyeY = y + eyeOffset;
        rightEyeX = x + size - eyeOffset - 2;
        rightEyeY = y + eyeOffset;
      } else { // Moving down
        leftEyeX = x + eyeOffset + 2;
        leftEyeY = y + size - eyeOffset;
        rightEyeX = x + size - eyeOffset - 2;
        rightEyeY = y + size - eyeOffset;
      }

      // White part of eyes
      ctx.fillStyle = colors.eyes;
      ctx.beginPath();
      ctx.arc(leftEyeX, leftEyeY, eyeSize, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(rightEyeX, rightEyeY, eyeSize, 0, Math.PI * 2);
      ctx.fill();

      // Pupils
      ctx.fillStyle = colors.pupils;
      ctx.beginPath();
      ctx.arc(leftEyeX + direction.x * 1.5, leftEyeY + direction.y * 1.5, eyeSize / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(rightEyeX + direction.x * 1.5, rightEyeY + direction.y * 1.5, eyeSize / 2, 0, Math.PI * 2);
      ctx.fill();

    } else {
      // Draw body segment
      ctx.fillStyle = colors.body;
      ctx.strokeStyle = colors.bodyStroke;
      ctx.lineWidth = 2;

      ctx.beginPath();
      ctx.roundRect(x + offset, y + offset, size, size, 4);
      ctx.fill();
      ctx.stroke();
    }
  });

  // Draw bot indicator if in bot mode
  if (isBotMode) {
    ctx.fillStyle = 'rgba(0, 210, 211, 0.9)';
    ctx.font = 'bold 14px Nunito';
    ctx.textAlign = 'left';
    const levelName = getLevelConfig().name;
    ctx.fillText(`🤖 Bot (${levelName})`, 10, 20);
  }
}

// ====================
// GAME LOGIC
// ====================

// Update game state
function update() {
  // Bot makes decision before update
  if (isBotMode) {
    botThink();
  }

  // Apply direction
  direction = { ...nextDirection };

  // Calculate new head position
  const head = {
    x: snake[0].x + direction.x,
    y: snake[0].y + direction.y
  };

  // Check wall collision
  if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
    gameOver();
    return;
  }

  // Check self collision
  if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
    gameOver();
    return;
  }

  // Add new head
  snake.unshift(head);

  // Check food collision
  if (head.x === food.x && head.y === food.y) {
    score += 10;
    scoreElement.textContent = score;

    // Update high score
    if (score > highScore) {
      highScore = score;
      highScoreElement.textContent = highScore;
    }

    spawnFood();

    // Speed up slightly (faster for bot to see results quicker)
    const minSpeed = isBotMode ? 30 : 80;
    if (gameSpeed > minSpeed) {
      gameSpeed -= isBotMode ? 5 : 2;
      clearInterval(gameLoop);
      gameLoop = setInterval(gameStep, gameSpeed);
    }
  } else {
    snake.pop();
  }
}

// Game step (update + draw)
function gameStep() {
  update();
  if (isGameRunning) {
    draw();
  }
}

// Start game (manual mode)
function startGame() {
  if (isGameRunning) return;

  isBotMode = false;
  startGameCommon();

  startBtn.disabled = true;
  startBtn.textContent = 'Bermain... 🎮';
  botBtn.disabled = false;
  botBtn.textContent = '🤖 Bot Mode';
}

// Start bot mode
function startBotMode() {
  if (isGameRunning && !isBotMode) {
    // Stop current game
    stopGame();
  }

  if (isGameRunning && isBotMode) {
    // Stop bot
    stopGame();
    return;
  }

  isBotMode = true;

  // Set bot level from selector
  const selectedLevel = levelSelect.value;
  setBotLevel(selectedLevel);

  startGameCommon();

  botBtn.disabled = true;
  botBtn.textContent = '⏹️ Stop Bot';
  botBtn.disabled = false;
  startBtn.disabled = true;
  startBtn.textContent = 'Mulai! 🚀';
  levelSelect.disabled = true;

  // Show bot stats
  botStatsElement.classList.add('show');
}

// Common game start logic
function startGameCommon() {
  // Reset game state
  initSnake();
  spawnFood();
  score = 0;
  gameSpeed = isBotMode ? 80 : 150; // Bot starts faster
  scoreElement.textContent = score;
  gameOverOverlay.classList.remove('show');

  isGameRunning = true;

  draw();
  gameLoop = setInterval(gameStep, gameSpeed);
}

// Stop game
function stopGame() {
  isGameRunning = false;
  isBotMode = false;
  clearInterval(gameLoop);

  startBtn.disabled = false;
  startBtn.textContent = 'Mulai! 🚀';
  botBtn.disabled = false;
  botBtn.textContent = '🤖 Bot Mode';
  levelSelect.disabled = false;

  draw();
}

// Game over
function gameOver() {
  isGameRunning = false;
  clearInterval(gameLoop);

  // Update high score
  if (score > highScore) {
    highScore = score;
    highScoreElement.textContent = highScore;
  }

  // Update bot stats if in bot mode
  if (isBotMode) {
    botStats.games++;
    botStats.totalScore += score;
    botStats.scores.push(score);
    if (score > botStats.bestScore) {
      botStats.bestScore = score;
    }

    // Update UI
    botGamesElement.textContent = botStats.games;
    botAvgElement.textContent = Math.round(botStats.totalScore / botStats.games);
    botBestElement.textContent = botStats.bestScore;

    // Auto-restart bot after short delay
    setTimeout(() => {
      if (isBotMode) {
        startBotMode();
      }
    }, 1500);
  }

  finalScoreElement.textContent = score;
  gameOverOverlay.classList.add('show');

  if (!isBotMode) {
    startBtn.disabled = false;
    startBtn.textContent = 'Mulai! 🚀';
    botBtn.disabled = false;
    botBtn.textContent = '🤖 Bot Mode';
  }
}

// Restart game
function restartGame() {
  gameOverOverlay.classList.remove('show');
  if (isBotMode) {
    startBotMode();
  } else {
    startGame();
  }
}

// ====================
// CONTROLS
// ====================

// Direction change (for mobile controls)
function changeDirection(dir) {
  if (!isGameRunning || isBotMode) return;

  switch (dir) {
    case 'up':
      if (direction.y !== 1) nextDirection = { x: 0, y: -1 };
      break;
    case 'down':
      if (direction.y !== -1) nextDirection = { x: 0, y: 1 };
      break;
    case 'left':
      if (direction.x !== 1) nextDirection = { x: -1, y: 0 };
      break;
    case 'right':
      if (direction.x !== -1) nextDirection = { x: 1, y: 0 };
      break;
  }
}

// Keyboard controls
document.addEventListener('keydown', (e) => {
  // Space/Enter to start
  if (!isGameRunning) {
    if (e.key === ' ' || e.key === 'Enter') {
      startGame();
    }
    return;
  }

  // Escape to stop bot
  if (e.key === 'Escape' && isBotMode) {
    stopGame();
    return;
  }

  // Don't allow manual control in bot mode
  if (isBotMode) return;

  switch (e.key) {
    case 'ArrowUp':
    case 'w':
    case 'W':
      if (direction.y !== 1) nextDirection = { x: 0, y: -1 };
      e.preventDefault();
      break;
    case 'ArrowDown':
    case 's':
    case 'S':
      if (direction.y !== -1) nextDirection = { x: 0, y: 1 };
      e.preventDefault();
      break;
    case 'ArrowLeft':
    case 'a':
    case 'A':
      if (direction.x !== 1) nextDirection = { x: -1, y: 0 };
      e.preventDefault();
      break;
    case 'ArrowRight':
    case 'd':
    case 'D':
      if (direction.x !== -1) nextDirection = { x: 1, y: 0 };
      e.preventDefault();
      break;
  }
});

// Initial draw
initSnake();
draw();
