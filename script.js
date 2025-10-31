function login() {
  const user = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value.trim();
  const msg = document.getElementById("login-msg");

  if (user === "admin" && pass === "admin") {
    localStorage.setItem("user", user);
    window.location.href = "admin.html";
  } else if (user && pass) {
    localStorage.setItem("user", user);
    window.location.href = "dashboard.html";
  } else {
    msg.innerText = "Invalid credentials!";
  }
}

function logout() {
  localStorage.removeItem("user");
  window.location.href = "index.html";
}

// Display user name
if (document.getElementById("userDisplay")) {
  document.getElementById("userDisplay").innerText = localStorage.getItem("user") || "User";
}

// Apply Leave
function applyLeave(e) {
  e.preventDefault();
  const reason = document.getElementById("reason").value;
  const startDate = document.getElementById("startDate").value;
  const endDate = document.getElementById("endDate").value;
  const user = localStorage.getItem("user");

  let leaves = JSON.parse(localStorage.getItem("leaves")) || [];
  leaves.push({ user, reason, startDate, endDate, status: "Pending" });
  localStorage.setItem("leaves", JSON.stringify(leaves));

  document.getElementById("apply-msg").innerText = "Leave Applied Successfully!";
  e.target.reset();
}

// Show leave history
if (document.getElementById("leaveTable")) {
  let table = document.getElementById("leaveTable");
  let user = localStorage.getItem("user");
  let leaves = JSON.parse(localStorage.getItem("leaves")) || [];
  let filtered = leaves.filter(l => l.user === user);
  filtered.forEach(l => {
    table.innerHTML += `<tr><td>${l.reason}</td><td>${l.startDate}</td><td>${l.endDate}</td><td>${l.status}</td></tr>`;
  });
}

// Admin Panel Data
if (document.getElementById("adminTable")) {
  let adminTable = document.getElementById("adminTable");
  let leaves = JSON.parse(localStorage.getItem("leaves")) || [];

  leaves.forEach((l, i) => {
    adminTable.innerHTML += `
      <tr>
        <td>${l.user}</td>
        <td>${l.reason}</td>
        <td>${l.startDate} to ${l.endDate}</td>
        <td>${l.status}</td>
        <td>
          <button onclick="updateStatus(${i}, 'Approved')">Approve</button>
          <button onclick="updateStatus(${i}, 'Rejected')">Reject</button>
        </td>
      </tr>`;
  });
}

function updateStatus(index, status) {
  let leaves = JSON.parse(localStorage.getItem("leaves"));
  leaves[index].status = status;
  localStorage.setItem("leaves", JSON.stringify(leaves));
  location.reload();
}
