
const grid = document.getElementById("grid");
const scoreText = document.getElementById("score");
const bestText = document.getElementById("best");
const message = document.getElementById("message");
const result = document.getElementById("result");
const music = document.getElementById("music");
const loseScreen = document.getElementById("loseScreen");
const restart = document.getElementById("restart");

let score = 0;
let best = Number(localStorage.getItem("boomBest")) || 0;
let boomIndex = -1;
let gameOver = false;
let loseTimer;

bestText.textContent = best;

// START GAME
function startGame() {
  clearTimeout(loseTimer);

  score = 0;
  gameOver = false;

  scoreText.textContent = score;
  result.style.display = "none";
  loseScreen.style.display = "none";

  message.textContent = "Find the coins! 🪙";
  grid.innerHTML = "";

  // STOP MUSIC
  music.pause();
  music.currentTime = 0;

  // RANDOM BOMB POSITION
  boomIndex = Math.floor(Math.random() * 16);

  for (let i = 0; i < 16; i++) {
    const cell = document.createElement("div");

    cell.className = "cell";
    cell.textContent = "❔";

    cell.onclick = () => chooseCell(i, cell);

    grid.appendChild(cell);
  }
}

// CHOOSE BOX
function chooseCell(index, cell) {
  if (gameOver || cell.dataset.open) return;

  cell.dataset.open = "true";

  if (index === boomIndex) {
    gameOver = true;

    cell.textContent = "💣";
    cell.style.background = "#ff3030";

    message.textContent = "BOOOOM!!!";
    result.style.display = "block";

    document.querySelectorAll(".cell").forEach(c => {
      c.style.pointerEvents = "none";
    });

    // SHOW PRANK SCREEN
    loseTimer = setTimeout(() => {
      loseScreen.style.display = "flex";

      // PLAY MUSIC
      music.currentTime = 0;

      music.play().catch(() => {
        console.log("Music playback blocked.");
      });

    }, 700);

  } else {
    score += 10;
    scoreText.textContent = score;

    if (score > best) {
      best = score;
      bestText.textContent = best;

      localStorage.setItem("boomBest", best);
    }

    cell.textContent = "🪙";
    cell.style.background = "#a87917";

    message.textContent = "+10 COINS! Keep going!";
  }
}

// RESTART BUTTON
restart.addEventListener("click", startGame);

// INITIALIZE GAME
startGame();
