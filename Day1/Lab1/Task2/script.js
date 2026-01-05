const red = document.getElementById("red");
const green = document.getElementById("green");
const blue = document.getElementById("blue");
const text = document.getElementById("text");

function changeColor() {
  text.style.color = `rgb(${red.value}, ${green.value}, ${blue.value})`;
}

red.oninput = changeColor;
green.oninput = changeColor;
blue.oninput = changeColor;
