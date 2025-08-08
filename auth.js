// LOGIN HANDLER
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    const users = JSON.parse(localStorage.getItem("users")) || {};
    if (users[username] && users[username] === password) {
      localStorage.setItem("username", username); // store session info
      window.location.href = "dashboard.html";
    } else {
      alert("Invalid username or password");
    }
  });
}

// REGISTER HANDLER
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("regUsername").value.trim();
    const password = document.getElementById("regPassword").value.trim();

    let users = JSON.parse(localStorage.getItem("users")) || {};
    if (users[username]) {
      document.getElementById("registerStatus").textContent = "❌ Username already exists.";
    } else {
      users[username] = password;
      localStorage.setItem("users", JSON.stringify(users));
      document.getElementById("registerStatus").textContent = "✅ Registration successful! Redirecting...";
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1500);
    }
  });
}
