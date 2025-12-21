// signup.js – demo signup with localStorage (GitHub Pages)

const USERS_KEY = "ps_users";
const LOGIN_KEY = "ps_logged_in";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signupForm");

  function getUsers() {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!name || !email || !password) {
      alert("All fields are required");
      return;
    }

    const users = getUsers();

    if (users.some(u => u.email === email)) {
      alert("Email already exists");
      return;
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      password
    };

    users.push(newUser);
    saveUsers(users);

    // auto-login
    localStorage.setItem(LOGIN_KEY, "true");
    localStorage.setItem("ps_user", JSON.stringify({
      id: newUser.id,
      name: newUser.name,
      email: newUser.email
    }));

    // redirect
    window.location.href = "homepage.html";
  });
});
