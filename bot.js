// ====================
// BOT AI LOGIC - dengan Level Difficulty  
// ====================
// Level: Beginner, Mediocre, Expert, God
// God Mode: PERFECT SCORE 3970 GUARANTEED setiap run

// Level configurations
const BOT_LEVELS = {
  beginner: {
    name: 'Beginner',
    floodFillLimit: 10,
    foodWeight: 1,
    spaceWeight: 1,
    edgePenalty: 0,
    centerBonus: 0,
    randomFactor: 0.3,
    lookahead: false
  },
  mediocre: {
    name: 'Mediocre',
    floodFillLimit: 30,
    foodWeight: 2,
    spaceWeight: 2,
    edgePenalty: 3,
    centerBonus: 0.3,
    randomFactor: 0.1,
    lookahead: false
  },
  expert: {
    name: 'Expert',
    useHamiltonianCycle: true,
    allowShortcuts: true  // Expert pakai shortcut untuk kecepatan
  },
  god: {
    name: 'God',
    useHamiltonianCycle: true,
    allowShortcuts: false, // God STRICT ikuti path = GUARANTEED perfect
    // Perfect score = (400 - 3) * 10 = 3970
    perfectScore: 3970
  }
};

let currentBotLevel = 'beginner';

function setBotLevel(level) {
  if (BOT_LEVELS[level]) {
    currentBotLevel = level;
    hamiltonianPath = [];
  }
}

function getLevelConfig() {
  return BOT_LEVELS[currentBotLevel];
}

// ====================
// HAMILTONIAN CYCLE
// ====================
// Jalur SIKLUS yang melewati SETIAP cell tepat SATU KALI
// dan KEMBALI ke posisi awal (membentuk loop tertutup)

let hamiltonianPath = [];
let hamiltonianIndex = {};

// Generate Hamiltonian Cycle yang BENAR
// Pola: Kolom pertama untuk naik-turun, sisanya zig-zag
// Ini membentuk siklus tertutup yang sempurna
function generateHamiltonianPath(tileCount) {
  hamiltonianPath = [];
  hamiltonianIndex = {};

  // Pola Hamiltonian Cycle yang valid untuk grid NxN (N genap):
  // 
  // Contoh 4x4:
  // Start -> 0  1  2  3
  //         15 14 13 12 <-- baris 1 dari kanan
  //          4  5  6  7 <-- baris 2 dari kiri  
  //         11 10  9  8 <-- baris 3 dari kanan, terus naik lewat kiri
  //
  // Tapi itu tidak loop. Kita pakai pola berbeda:
  //
  // Pola yang BENAR untuk siklus:
  // Baris 0: kanan kecuali kolom terakhir  
  // Kolom terakhir: turun semua
  // Baris lain: zig-zag dari kanan ke kiri
  // Kolom 0: naik semua kembali ke start

  let index = 0;

  // Baris 0: kolom 0 sampai tileCount-2 (menyisakan kolom terakhir)
  for (let x = 0; x < tileCount - 1; x++) {
    hamiltonianPath.push({ x, y: 0 });
    hamiltonianIndex[`${x},0`] = index++;
  }

  // Kolom terakhir (tileCount-1): dari atas ke bawah
  for (let y = 0; y < tileCount; y++) {
    hamiltonianPath.push({ x: tileCount - 1, y });
    hamiltonianIndex[`${tileCount - 1},${y}`] = index++;
  }

  // Baris tileCount-1 sampai 1: zig-zag dari kanan ke kiri
  // (kolom 0 sampai tileCount-2)
  for (let y = tileCount - 1; y >= 1; y--) {
    if ((tileCount - 1 - y) % 2 === 0) {
      // Ke kiri
      for (let x = tileCount - 2; x >= 0; x--) {
        hamiltonianPath.push({ x, y });
        hamiltonianIndex[`${x},${y}`] = index++;
      }
    } else {
      // Ke kanan
      for (let x = 0; x < tileCount - 1; x++) {
        hamiltonianPath.push({ x, y });
        hamiltonianIndex[`${x},${y}`] = index++;
      }
    }
  }

  console.log('Hamiltonian cycle generated:', hamiltonianPath.length, 'cells');

  // Verifikasi siklus
  const first = hamiltonianPath[0];
  const last = hamiltonianPath[hamiltonianPath.length - 1];
  const dx = Math.abs(first.x - last.x);
  const dy = Math.abs(first.y - last.y);
  console.log('First:', first, 'Last:', last, 'Distance:', dx + dy);
}

function getHamiltonianIndex(x, y) {
  const key = `${x},${y}`;
  if (hamiltonianIndex.hasOwnProperty(key)) {
    return hamiltonianIndex[key];
  }
  return 0;
}

// ====================
// HELPER FUNCTIONS
// ====================

function isSafe(x, y, futureSnake, tileCount) {
  if (x < 0 || x >= tileCount || y < 0 || y >= tileCount) {
    return false;
  }
  for (let i = 0; i < futureSnake.length - 1; i++) {
    if (futureSnake[i].x === x && futureSnake[i].y === y) {
      return false;
    }
  }
  return true;
}

function countReachableCells(startX, startY, snakeBody, tileCount, limit) {
  const visited = new Set();
  const queue = [{ x: startX, y: startY }];
  let count = 0;

  while (queue.length > 0 && count < limit) {
    const current = queue.shift();
    const key = `${current.x},${current.y}`;

    if (visited.has(key)) continue;
    if (current.x < 0 || current.x >= tileCount || current.y < 0 || current.y >= tileCount) continue;
    if (snakeBody.some(s => s.x === current.x && s.y === current.y)) continue;

    visited.add(key);
    count++;

    queue.push({ x: current.x + 1, y: current.y });
    queue.push({ x: current.x - 1, y: current.y });
    queue.push({ x: current.x, y: current.y + 1 });
    queue.push({ x: current.x, y: current.y - 1 });
  }

  return count;
}

function manhattanDistance(x1, y1, x2, y2) {
  return Math.abs(x1 - x2) + Math.abs(y1 - y2);
}

// ====================
// HAMILTONIAN CYCLE FOLLOWER
// ====================
// Expert: dengan shortcut (lebih cepat)
// God: tanpa shortcut (GUARANTEED perfect score 3970)

function getHamiltonianDirection(head, food, direction, tileCount, snake, config) {
  if (hamiltonianPath.length === 0) {
    generateHamiltonianPath(tileCount);
  }

  const headIndex = getHamiltonianIndex(head.x, head.y);
  const tailIndex = getHamiltonianIndex(snake[snake.length - 1].x, snake[snake.length - 1].y);
  const foodIndex = getHamiltonianIndex(food.x, food.y);
  const pathLength = hamiltonianPath.length;

  // Default: ikuti Hamiltonian path
  const nextIndex = (headIndex + 1) % pathLength;
  const nextPos = hamiltonianPath[nextIndex];

  let targetX = nextPos.x;
  let targetY = nextPos.y;

  const moves = [
    { dx: 0, dy: -1 },
    { dx: 0, dy: 1 },
    { dx: -1, dy: 0 },
    { dx: 1, dy: 0 }
  ];

  // SHORTCUT LOGIC:
  // - Expert (allowShortcuts: true): ambil jalan pintas untuk kecepatan
  // - God (allowShortcuts: false): 100% STRICT Hamiltonian = GUARANTEED 3970

  // Hanya mode dengan allowShortcuts=true yang boleh ambil shortcut
  if (config.allowShortcuts) {
    let bestMove = null;
    let bestScore = -Infinity;

    for (const move of moves) {
      const newX = head.x + move.dx;
      const newY = head.y + move.dy;

      if (move.dx === -direction.x && move.dy === -direction.y) continue;
      if (!isSafe(newX, newY, snake, tileCount)) continue;

      const newIndex = getHamiltonianIndex(newX, newY);
      const distToTail = (tailIndex - newIndex + pathLength) % pathLength;
      const distToFood = (foodIndex - newIndex + pathLength) % pathLength;

      // Safety: jangan menyusul ekor
      if (distToTail > 1) {
        let score = 1000 - distToFood;
        if (newX === food.x && newY === food.y) {
          score += 5000;
        }
        score += distToTail * 0.5;

        if (score > bestScore) {
          bestScore = score;
          bestMove = { x: newX, y: newY };
        }
      }
    }

    if (bestMove) {
      return { x: bestMove.x - head.x, y: bestMove.y - head.y };
    }
  }

  // God Mode: SELALU sampai sini (100% STRICT Hamiltonian path)


  // Fallback ke next Hamiltonian step
  const dx = targetX - head.x;
  const dy = targetY - head.y;

  if (Math.abs(dx) + Math.abs(dy) === 1) {
    return { x: dx, y: dy };
  }

  // Error recovery
  for (const move of moves) {
    if (move.dx === -direction.x && move.dy === -direction.y) continue;
    const newX = head.x + move.dx;
    const newY = head.y + move.dy;
    if (isSafe(newX, newY, snake, tileCount)) {
      return { x: move.dx, y: move.dy };
    }
  }

  return direction;
}

// ====================
// BEGINNER & MEDIOCRE
// ====================

function getSimpleDirection(head, food, direction, tileCount, snake, config) {
  if (config.randomFactor > 0 && Math.random() < config.randomFactor) {
    const randomMoves = [
      { x: 0, y: -1 },
      { x: 0, y: 1 },
      { x: -1, y: 0 },
      { x: 1, y: 0 }
    ].filter(dir =>
      !(dir.x === -direction.x && dir.y === -direction.y) &&
      isSafe(head.x + dir.x, head.y + dir.y, snake, tileCount)
    );

    if (randomMoves.length > 0) {
      return randomMoves[Math.floor(Math.random() * randomMoves.length)];
    }
  }

  const possibleMoves = [
    { dir: { x: 0, y: -1 }, name: 'up' },
    { dir: { x: 0, y: 1 }, name: 'down' },
    { dir: { x: -1, y: 0 }, name: 'left' },
    { dir: { x: 1, y: 0 }, name: 'right' }
  ];

  const validMoves = possibleMoves.filter(move =>
    !(move.dir.x === -direction.x && move.dir.y === -direction.y)
  );

  const evaluatedMoves = validMoves.map(move => {
    const newX = head.x + move.dir.x;
    const newY = head.y + move.dir.y;

    if (!isSafe(newX, newY, snake, tileCount)) {
      return { ...move, score: -1000 };
    }

    const futureSnake = [{ x: newX, y: newY }, ...snake.slice(0, -1)];
    let moveScore = 0;

    const distToFood = manhattanDistance(newX, newY, food.x, food.y);
    moveScore -= distToFood * config.foodWeight;

    if (newX === food.x && newY === food.y) {
      moveScore += 100;
    }

    const space = countReachableCells(newX, newY, futureSnake, tileCount, config.floodFillLimit);
    moveScore += space * config.spaceWeight;

    if (snake.length < 10 && config.centerBonus > 0) {
      const centerDist = manhattanDistance(newX, newY, tileCount / 2, tileCount / 2);
      moveScore -= centerDist * config.centerBonus;
    }

    if (newX === 0 || newX === tileCount - 1 || newY === 0 || newY === tileCount - 1) {
      moveScore -= config.edgePenalty;
    }

    return { ...move, score: moveScore };
  });

  evaluatedMoves.sort((a, b) => b.score - a.score);

  if (evaluatedMoves.length > 0 && evaluatedMoves[0].score > -1000) {
    return evaluatedMoves[0].dir;
  }

  for (const move of validMoves) {
    const newX = head.x + move.dir.x;
    const newY = head.y + move.dir.y;
    if (isSafe(newX, newY, snake, tileCount)) {
      return move.dir;
    }
  }

  return direction;
}

// ====================
// MAIN
// ====================

function getBotDirection(snake, food, direction, tileCount) {
  const config = getLevelConfig();
  const head = snake[0];

  if (config.useHamiltonianCycle) {
    return getHamiltonianDirection(head, food, direction, tileCount, snake, config);
  }

  return getSimpleDirection(head, food, direction, tileCount, snake, config);
}
