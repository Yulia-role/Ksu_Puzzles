// ===== НАСТРОЙКИ =====
const GRID_SIZE = 5; // 7x7 = 49 кусочков. Поменяй на 3, 4, 5 и т.д.
const PUZZLES = [
  "images/puzzle1.jpg",
  "images/puzzle2.jpg",
  "images/puzzle3.jpg"
];
// =====================

const TOTAL_TILES = GRID_SIZE * GRID_SIZE;

const board = document.getElementById("board");
const statusText = document.getElementById("status");
const movesCountEl = document.getElementById("movesCount");
const gridLabelEl = document.getElementById("gridLabel");
const tabButtons = document.querySelectorAll(".tab-btn");
const shuffleBtn = document.getElementById("shuffleBtn");
const previewBtn = document.getElementById("previewBtn");
const previewModal = document.getElementById("previewModal");
const previewImage = document.getElementById("previewImage");

let currentPuzzleIndex = 0;
let order = [];
let draggedPos = null;
let selectedPos = null;
let moves = 0;

gridLabelEl.textContent = `${GRID_SIZE}×${GRID_SIZE}`;

// Создаём лёгкий снег на фоне
function createSnow() {
  const snowLayer = document.getElementById("snowLayer");
  const symbols = ["❄", "✦", "•", "⋆"];
  for (let i = 0; i < 28; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    flake.style.left = Math.random() * 100 + "vw";
    flake.style.fontSize = 8 + Math.random() * 10 + "px";
    flake.style.opacity = 0.25 + Math.random() * 0.55;
    flake.style.animationDuration = 7 + Math.random() * 10 + "s";
    flake.style.animationDelay = Math.random() * -15 + "s";
    if (Math.random() > 0.65) {
      flake.style.color = "#ffb6d9"; // розовые искорки
    }
    snowLayer.appendChild(flake);
  }
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // Не даём сразу собраться в идеальном порядке
  if (arr.every((val, idx) => val === idx)) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

function loadPuzzle(index) {
  currentPuzzleIndex = index;
  moves = 0;
  selectedPos = null;
  movesCountEl.textContent = moves;
  board.classList.remove("solved");
  previewModal.classList.add("hidden");
  previewImage.src = PUZZLES[currentPuzzleIndex];

  statusText.textContent =
    "Перетаскивай кусочки или нажми на два по очереди, чтобы поменять их местами";
  statusText.classList.remove("win");

  order = shuffleArray([...Array(TOTAL_TILES).keys()]);
  renderBoard();
}

function swapTiles(posA, posB) {
  if (posA === null || posB === null || posA === posB) return;
  [order[posA], order[posB]] = [order[posB], order[posA]];
  moves++;
  movesCountEl.textContent = moves;
  selectedPos = null;
  draggedPos = null;
  renderBoard();
  checkWin();
}

function renderBoard() {
  board.innerHTML = "";
  board.style.gridTemplateColumns = `repeat(${GRID_SIZE}, 1fr)`;
  board.style.gridTemplateRows = `repeat(${GRID_SIZE}, 1fr)`;

  const imgUrl = PUZZLES[currentPuzzleIndex];
  const step = GRID_SIZE > 1 ? 100 / (GRID_SIZE - 1) : 0;

  order.forEach((tileId, position) => {
    const tile = document.createElement("div");
    tile.className = "tile";
    if (selectedPos === position) tile.classList.add("selected");

    const col = tileId % GRID_SIZE;
    const row = Math.floor(tileId / GRID_SIZE);

    tile.style.backgroundImage = `url("${imgUrl}")`;
    tile.style.backgroundSize = `${GRID_SIZE * 100}% ${GRID_SIZE * 100}%`;
    tile.style.backgroundPosition = `${col * step}% ${row * step}%`;
    tile.draggable = true;

    // Перетаскивание мышкой
    tile.addEventListener("dragstart", () => {
      draggedPos = position;
    });

    tile.addEventListener("dragover", (e) => {
      e.preventDefault();
    });

    tile.addEventListener("drop", () => {
      swapTiles(draggedPos, position);
    });

    // Клик / тап (удобно с телефона)
    tile.addEventListener("click", () => {
      if (selectedPos === null) {
        selectedPos = position;
        renderBoard();
      } else if (selectedPos === position) {
        selectedPos = null;
        renderBoard();
      } else {
        swapTiles(selectedPos, position);
      }
    });

    board.appendChild(tile);
  });
}

function checkWin() {
  const isSolved = order.every((tileId, position) => tileId === position);
  if (isSolved) {
    board.classList.add("solved");
    statusText.textContent = "🎉 Ура! Пазл собран! С Новым годом! 🥂🩷";
    statusText.classList.add("win");
  }
}

// События кнопок
tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    loadPuzzle(Number(btn.dataset.puzzle));
  });
});

shuffleBtn.addEventListener("click", () => loadPuzzle(currentPuzzleIndex));

previewBtn.addEventListener("click", () => {
  previewModal.classList.toggle("hidden");
});

previewModal.addEventListener("click", () => {
  previewModal.classList.add("hidden");
});

createSnow();
loadPuzzle(0);