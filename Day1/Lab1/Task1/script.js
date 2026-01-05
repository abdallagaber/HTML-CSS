const video = document.getElementById("video");
const progress = document.getElementById("progress");
const time = document.getElementById("time");

function playVideo() {
  video.play();
}

function pauseVideo() {
  video.pause();
}

function stopVideo() {
  video.pause();
  video.currentTime = 0;
}

function rewind() {
  video.currentTime = 0;
}

function fastForward() {
  video.currentTime = video.duration;
}

function back() {
  video.currentTime -= 5;
}

function forward() {
  video.currentTime += 2;
}

function setVolume(value) {
  video.volume = value;
}

function mute() {
  video.muted = !video.muted;
}

function setSpeed(value) {
  video.playbackRate = value;
}

video.addEventListener("timeupdate", () => {
  progress.max = video.duration;
  progress.value = video.currentTime;

  let current = formatTime(video.currentTime);
  let total = formatTime(video.duration);
  time.textContent = `${current} / ${total}`;
});

function seek(value) {
  video.currentTime = value;
}

function formatTime(seconds) {
  let min = Math.floor(seconds / 60);
  let sec = Math.floor(seconds % 60);
  return `${min}:${sec < 10 ? "0" + sec : sec}`;
}
