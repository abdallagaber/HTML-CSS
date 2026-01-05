const fetchWorker = new Worker("fetchWorker.js");
const calcWorker = new Worker("calcWorker.js");

const usersList = document.getElementById("users");
const sumResult = document.getElementById("sum");

document.getElementById("run").onclick = () => {
  usersList.innerHTML = "";
  sumResult.textContent = "Calculating...";

  fetchWorker.postMessage("fetch");
  calcWorker.postMessage("calc");
};

fetchWorker.onmessage = (e) => {
  const users = e.data.users;

  users.forEach(user => {
    const li = document.createElement("li");
    li.textContent = `${user.firstName} ${user.lastName} - ${user.email}`;
    usersList.appendChild(li);
  });
};

calcWorker.onmessage = (e) => {
  sumResult.textContent = e.data;
};
