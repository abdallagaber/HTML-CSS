// ---------- FORM PAGE ----------
const form = document.getElementById("userForm");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    const user = {
      id: Date.now(),
      name,
      email,
    };

    let users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));

    window.location.href = "users.html";
  });
}

// ---------- USERS PAGE ----------
const tableBody = document.getElementById("usersTable");

if (tableBody) {
  renderUsers();
}

function renderUsers() {
  tableBody.innerHTML = "";

  const users = JSON.parse(localStorage.getItem("users")) || [];

  users.forEach((user) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>
        <button onclick="deleteUser(${user.id})">Delete</button>
      </td>
    `;

    tableBody.appendChild(tr);
  });
}

function deleteUser(id) {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  users = users.filter((user) => user.id !== id);
  localStorage.setItem("users", JSON.stringify(users));
  renderUsers();
}
