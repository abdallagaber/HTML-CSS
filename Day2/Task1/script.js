let watchId = null;

function startWatching() {
  watchId = navigator.geolocation.watchPosition(showPosition, null, {
    enableHighAccuracy: true,
    maximumAge: 0,
    timeout: 5000,
  });
}

function showPosition(position) {
  const lat = position.coords.latitude;
  const lng = position.coords.longitude;

  document.getElementById("info").innerHTML = `Latitude: ${lat} <br> Longitude: ${lng}`;

  const map = document.getElementById("map");
  map.style.display = "block";
  map.src = `https://www.google.com/maps?q=${lat},${lng}&z=15&output=embed`;
}

function stopWatching() {
  if (watchId !== null) {
    navigator.geolocation.clearWatch(watchId);
    watchId = null;
  }

  document.getElementById("info").innerHTML = "";
  document.getElementById("map").style.display = "none";
  document.getElementById("map").src = "";
}
