const TOTAL_STEPS = 100;

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const countEl = document.getElementById("count");
const progressEl = document.getElementById("progress");
const messageEl = document.getElementById("message");
const resetBtn = document.getElementById("reset");

let count = 0;
let dotRadius = 10;
const dotGrowth = 2;

let background = null;

function updateUi() {
  countEl.textContent = `${count} / ${TOTAL_STEPS}`;
  progressEl.value = count;
  if (count >= TOTAL_STEPS) {
    messageEl.textContent = "Complete! Reset to play again.";
  } else {
    messageEl.textContent = "Tap or press Space.";
  }
}

function drawBackground() {
  if (background) {
    ctx.drawImage(background, 0, 0, canvas.width, canvas.height);
  } else {
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, "#f9f2df");
    gradient.addColorStop(1, "#e3e9e1");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
}

function drawDot() {
  const x = Math.round(canvas.width / 2);
  const y = Math.round(canvas.height / 2);
  ctx.save();
  ctx.fillStyle = "#d8342f";
  ctx.beginPath();
  ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawFrame() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawBackground();
  drawDot();
}

function onAdvance() {
  if (count >= TOTAL_STEPS) {
    return;
  }

  count += 1;
  dotRadius = Math.min(dotRadius + dotGrowth, Math.min(canvas.width, canvas.height) / 2);
  updateUi();
  drawFrame();
}

function reset() {
  count = 0;
  dotRadius = 10;
  updateUi();
  drawFrame();
}

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function init() {
  background = await loadImage("assets/background.jpg");
  if (background) {
    canvas.width = background.width;
    canvas.height = background.height;
  }

  updateUi();
  drawFrame();
}

canvas.addEventListener("pointerdown", onAdvance);
window.addEventListener("keydown", (event) => {
  if (event.code === "Space") {
    event.preventDefault();
    onAdvance();
  }
});
resetBtn.addEventListener("click", reset);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js");
  });
}

init();
