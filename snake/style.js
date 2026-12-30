const canvas = document.querySelector("#game");
const ctx = canvas.getContext("2d");
const button = document.querySelector("#place-food");

const scoreElement = document.querySelector("#score");
let score = 0;

const grid = 20;
const snakeBody = [
  { x: 200, y: 200},
  { x: 180, y: 200},
  { x: 160, y: 200},
];

const food = { x: 0, y: 0 };

function randomGridCoordinate(size) {
  const numberOfCells = size / grid;
  return Math.floor(Math.random() * numberOfCells) * grid;
}

function placeFood() {
  food.x = randomGridCoordinate(canvas.width);
  food.y = randomGridCoordinate(canvas.height);
  draw();
}


const snake = { x: 200, y: 200};

const moves = {
  ArrowUp: [0, -grid],
  ArrowDown: [0, grid],
  ArrowLeft: [-grid, 0],
  ArrowRight: [grid, 0],
};

function draw() {
  ctx.fillStyle = "#102A43";
  ctx.fillRect (0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#22C55E";
  
  snakeBody.forEach((segment) => {
    ctx.fillRect(segment.x, segment.y, grid, grid);
  });

  ctx.fillStyle = "#EF4444";
  ctx.fillRect (food.x, food.y, grid, grid);
}

button.addEventListener("click", placeFood)
placeFood();

document.addEventListener("keydown", (event) => {
  const move = moves[event.key];
  if (!move) return;

  event.preventDefault();

  snake.x = Math.max(
    0,
    Math.min(canvas.width - grid, snake.x + move[0])
  );

  snake.y = Math.max(
    0,
    Math.min(canvas.height - grid, snake.y + move[1])
  );
  draw();
});

draw();

let direction = { x: grid, y: 0 };

function update() {
  const currentHead = snakeBody[0];

  const newHead = {
    x: currentHead.x + direction.x,
    y: currentHead.y + direction.y,
  };

   const collectedFood =
    newHead.x === food.x &&
    newHead.y === food.y;
  
  snakeBody.unshift(newHead);

  if (collectedFood) {
    score += 1;
    scoreElement.textContent = score;
    placeFood();
  } else {
    snakeBody.pop();
  };

  snake.x += direction.x;
  snake.y += direction.y;

  if (snake.x >= canvas.width) snake.x = 0;
  if (snake.x < 0) snake.x = canvas.width - grid;
  if (snake.y >= canvas.height) snake.y = 0;
  if (snake.y < 0) snake.y = canvas.height - grid;

  draw();
}

document.addEventListener("keydown", (event) => {
  const directions = {
    ArrowUp: { x: 0, y: -grid },
    ArrowDown: { x: 0, y: grid },
    ArrowLeft: { x: -grid, y: 0 },
    ArrowRight: { x: grid, y: 0 },
  };

  if (!directions[event.key]) return;
});

setInterval(update, 150);
