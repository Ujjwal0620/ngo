function login() {
  if (u.value === "admin" && p.value === "1234") {
    localStorage.setItem("admin", "yes");
    location.href = "admin-dashboard.html";
  } else alert("Wrong credentials");
}

if (location.pathname.includes("dashboard")) {
  if (localStorage.getItem("admin") !== "yes") {
    location.href = "admin-login.html";
  }
  const donors = JSON.parse(localStorage.getItem("donors")) || [];
  data.innerHTML = donors.map(d =>
    `<tr class="border">
      <td>${d.name}</td>
      <td>${d.email}</td>
      <td>₹${d.amount}</td>
      <td>${d.date}</td>
    </tr>`
  ).join("");
}
