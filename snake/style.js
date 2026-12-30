const canvas = document.querySelector("#game");
const ctx = canvas.getContext("2d");
const grid = 20;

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
  ctx.fillRect (snake.x, snake.y, grid, grid);
}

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
