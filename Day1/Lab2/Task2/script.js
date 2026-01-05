const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let isTop = true;
let flips = 0;
const maxFlips = 10;

function drawHalfCircle() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.beginPath();
  if (isTop) {
    ctx.arc(250, 150, 60, Math.PI, 0);
  } else {
    ctx.arc(250, 150, 60, 0, Math.PI);
  }

  ctx.fillStyle = "yellow";
  ctx.strokeStyle = "blue";
  ctx.fill();
  ctx.stroke();
}

function drawFullCircle() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.beginPath();
  ctx.arc(250, 150, 60, 0, Math.PI * 2);
  ctx.fillStyle = "yellow";
  ctx.strokeStyle = "blue";
  ctx.fill();
  ctx.stroke();
}

const interval = setInterval(() => {
  if (flips < maxFlips) {
    drawHalfCircle();
    isTop = !isTop;
    flips++;
  } else {
    clearInterval(interval);
    drawFullCircle();
  }
}, 500);
