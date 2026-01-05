self.onmessage = async function () {
  const response = await fetch("https://dummyjson.com/users");
  const data = await response.json();

  self.postMessage(data);
};
