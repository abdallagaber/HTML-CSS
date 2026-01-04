const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const startX = 5;
const startY = 5;

let endX = startX;
let endY = startY;

let intervalId = setInterval(draw, 20);

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.beginPath();
  ctx.moveTo(startX, startY);
  ctx.lineTo(endX, endY);
  ctx.strokeStyle = "darkred";
  ctx.lineWidth = 5;
  ctx.stroke();

  endX += 3;
  endY += 3;

  if (endX >= canvas.width && endY >= canvas.height) {
    clearInterval(intervalId);
    alert("animation end");
  }
}
