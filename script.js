
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resize();
window.addEventListener("resize", resize);

const keys = {};

document.addEventListener("keydown", e => {
  keys[e.key.toLowerCase()] = true;
});

document.addEventListener("keyup", e => {
  keys[e.key.toLowerCase()] = false;
});

let car = {
  x: 200,
  y: 200,
  angle: 0,
  speed: 0
};

let credits = 0;

let checkpoints = [
  {x: 600, y: 250},
  {x: 1100, y: 500},
  {x: 1600, y: 300},
  {x: 1800, y: 900}
];

let currentCheckpoint = 0;

function drawCity() {
  ctx.fillStyle = "#e5c99a";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Roads
  ctx.fillStyle = "#555b64";

  for (let x = 0; x < canvas.width; x += 320) {
    ctx.fillRect(x, 0, 100, canvas.height);
  }

  for (let y = 0; y < canvas.height; y += 300) {
    ctx.fillRect(0, y, canvas.width, 100);
  }

  // Buildings
  for (let x = 120; x < canvas.width; x += 320) {
    for (let y = 120; y < canvas.height; y += 300) {
      ctx.fillStyle = "#ed9d88";
      ctx.fillRect(x, y, 150, 130);

      ctx.fillStyle = "#577080";

      for (let wx = x + 15; wx < x + 140; wx += 35) {
        for (let wy = y + 15; wy < y + 120; wy += 35) {
          ctx.fillRect(wx, wy, 15, 18);
        }
      }
    }
  }

  // Palm trees
  for (let x = 50; x < canvas.width; x += 180) {
    ctx.fillStyle = "#755038";
    ctx.fillRect(x, 50, 7, 25);

    ctx.fillStyle = "#14865e";
    ctx.beginPath();
    ctx.arc(x + 3, 48, 22, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawCheckpoint() {
  const point = checkpoints[currentCheckpoint];

  ctx.strokeStyle = "#ff55bd";
  ctx.lineWidth = 7;

  ctx.beginPath();
  ctx.arc(point.x, point.y, 35, 0, Math.PI * 2);
  ctx.stroke();
}

function drawCar() {
  ctx.save();

  ctx.translate(car.x, car.y);
  ctx.rotate(car.angle);

  // Car body
  ctx.fillStyle = "#ff55ad";
  ctx.fillRect(-25, -14, 50, 28);

  // Windows
  ctx.fillStyle = "#8de6f5";
  ctx.fillRect(-8, -10, 20, 20);

  // Wheels
  ctx.fillStyle = "#171717";
  ctx.fillRect(-18, -18, 12, 5);
  ctx.fillRect(10, -18, 12, 5);
  ctx.fillRect(-18, 13, 12, 5);
  ctx.fillRect(10, 13, 12, 5);

  ctx.restore();
}

function update() {
  if (keys["w"] || keys["arrowup"]) {
    car.speed += 0.15;
  }

  if (keys["s"] || keys["arrowdown"]) {
    car.speed -= 0.2;
  }

  car.speed *= keys[" "] ? 0.90 : 0.985;

  car.speed = Math.max(-5, Math.min(8, car.speed));

  let steering = 0;

  if (keys["a"] || keys["arrowleft"]) steering = -1;
  if (keys["d"] || keys["arrowright"]) steering = 1;

  car.angle += steering * 0.045 * (car.speed < 0 ? -1 : 1);

  car.x += Math.cos(car.angle) * car.speed;
  car.y += Math.sin(car.angle) * car.speed;

  car.x = Math.max(30, Math.min(canvas.width - 30, car.x));
  car.y = Math.max(30, Math.min(canvas.height - 30, car.y));

  const point = checkpoints[currentCheckpoint];

  if (Math.hypot(car.x - point.x, car.y - point.y) < 50) {
    credits += 100;
    currentCheckpoint =
      (currentCheckpoint + 1) % checkpoints.length;
  }

  document.getElementById("speed").textContent =
    Math.round(Math.abs(car.speed) * 15) + " km/h";

  document.getElementById("credits").textContent =
    "Credits: " + credits;
}

function gameLoop() {
  drawCity();
  drawCheckpoint();
  update();
  drawCar();

  requestAnimationFrame(gameLoop);
}

document.getElementById("reset").onclick = () => {
  car.x = 200;
  car.y = 200;
  car.angle = 0;
  car.speed = 0;
};

gameLoop();
