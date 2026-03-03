const ship = document.getElementById("ship");
const asteroid = document.getElementById("asteroid");
const scoreEl = document.getElementById("score");

let shipX = 130;
let asteroidY = -40;
let score = 0;

// Move ship
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" && shipX > 10) {
    shipX -= 20;
  }
  if (e.key === "ArrowRight" && shipX < 250) {
    shipX += 20;
  }
  ship.style.left = shipX + "px";
});

// Game loop
function gameLoop() {
  asteroidY += 4;
  asteroid.style.top = asteroidY + "px";

  // Collision detection
  if (
    asteroidY > 330 &&
    asteroidY < 370 &&
    Math.abs(shipX - parseInt(asteroid.style.left)) < 40
  ) {
    alert("💥 Game Over! Your Score: " + score);
    location.reload();
  }

  // Reset asteroid
  if (asteroidY > 400) {
    asteroidY = -40;
    asteroid.style.left = Math.floor(Math.random() * 260) + "px";
    score++;
    scoreEl.textContent = score;
  }

  requestAnimationFrame(gameLoop);
}

gameLoop();