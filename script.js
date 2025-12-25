"use strict";

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const square = 20;
const boardSize = 20;

// ---------- СОСТОЯНИЕ ----------
let snake = [
  { x: 10, y: 10 },
  { x: 9, y: 10 },
  { x: 8, y: 10 }
];

let direction = "ArrowRight";
let meal = {};
let gameInterval;

// ---------- ОЧИСТКА ----------
function clearBoard() {
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, square * boardSize, square * boardSize);
}

// ---------- ОТРИСОВКА ----------
function drawCell(x, y, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x * square, y * square, square, square);
}

function drawSnake() {
  snake.forEach((part, index) => {
    drawCell(part.x, part.y, index === 0 ? "#f81313ff" : "#e28a8aff");
  });
}

function drawMeal() {
  drawCell(meal.x, meal.y, "#080cefff");
}

// ---------- ЕДА ----------
function randomCoordinate() {
  return {
    x: Math.floor(Math.random() * boardSize),
    y: Math.floor(Math.random() * boardSize)
  };
}

function createMeal() {
  let newMeal;
  do {
    newMeal = randomCoordinate();
  } while (snake.some(p => p.x === newMeal.x && p.y === newMeal.y));
  meal = newMeal;
}

function checkMeal() {
  const head = snake[0];
  if (head.x === meal.x && head.y === meal.y) {
    const tail = snake[snake.length - 1];
    snake.push({ ...tail });
    createMeal();
  }
}

// ---------- ДВИЖЕНИЕ ----------
function moveSnake() {
  const head = { ...snake[0] };

  switch (direction) {
    case "ArrowUp": head.y--; break;
    case "ArrowDown": head.y++; break;
    case "ArrowLeft": head.x--; break;
    case "ArrowRight": head.x++; break;
  }

  snake.unshift(head);
  snake.pop();
}

// ---------- СТОЛКНОВЕНИЯ ----------
function checkCollision() {
  const head = snake[0];

  // стены
  if (
    head.x < 0 ||
    head.y < 0 ||
    head.x >= boardSize ||
    head.y >= boardSize
  ) {
    restart();
  }

  // тело
  for (let i = 1; i < snake.length; i++) {
    if (snake[i].x === head.x && snake[i].y === head.y) {
      restart();
    }
  }
}

// ---------- УПРАВЛЕНИЕ ----------
document.addEventListener("keydown", (e) => {
  const keys = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];
  if (!keys.includes(e.key)) return;

  if (
    (e.key === "ArrowUp" && direction !== "ArrowDown") ||
    (e.key === "ArrowDown" && direction !== "ArrowUp") ||
    (e.key === "ArrowLeft" && direction !== "ArrowRight") ||
    (e.key === "ArrowRight" && direction !== "ArrowLeft")
  ) {
    direction = e.key;
  }
});

// ---------- ИГРОВОЙ ЦИКЛ ----------
function gameLoop() {
  clearBoard();
  moveSnake();
  checkCollision();
  checkMeal();
  drawSnake();
  drawMeal();
}

// ---------- СТАРТ / РЕСТАРТ ----------
function startGame() {
  clearInterval(gameInterval);
  createMeal();
  gameInterval = setInterval(gameLoop, 200);
}

function restart() {
  snake = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 }
  ];
  direction = "ArrowRight";
  startGame();
}

startGame();
