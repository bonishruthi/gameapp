const scoreEl = document.getElementById("score");
const timerEl = document.getElementById("timer");
const statusEl = document.getElementById("status");
const arenaEl = document.querySelector(".arena");
const targetBtn = document.getElementById("target-btn");
const startBtn = document.getElementById("start-btn");

let score = 0;
let timeLeft = 15;
let gameInterval = null;
let isPlaying = false;

function moveTarget() {
  const maxX = arenaEl.clientWidth - targetBtn.offsetWidth;
  const maxY = arenaEl.clientHeight - targetBtn.offsetHeight;

  const randomX = Math.max(0, Math.floor(Math.random() * maxX));
  const randomY = Math.max(0, Math.floor(Math.random() * maxY));

  targetBtn.style.left = `${randomX}px`;
  targetBtn.style.top = `${randomY}px`;
}

function startGame() {
  clearInterval(gameInterval);
  score = 0;
  timeLeft = 15;
  isPlaying = true;

  scoreEl.textContent = score;
  timerEl.textContent = timeLeft;
  statusEl.textContent = "Click the green button as fast as you can!";
  startBtn.disabled = true;

  targetBtn.classList.remove("hidden");
  moveTarget();

  gameInterval = setInterval(() => {
    timeLeft -= 1;
    timerEl.textContent = timeLeft;

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function endGame() {
  clearInterval(gameInterval);
  isPlaying = false;
  targetBtn.classList.add("hidden");
  startBtn.disabled = false;
  statusEl.textContent = `Time's up! Final score: ${score}`;
}

targetBtn.addEventListener("click", () => {
  if (!isPlaying) return;
  score += 1;
  scoreEl.textContent = score;
  moveTarget();
});

startBtn.addEventListener("click", startGame);