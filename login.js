// login.js – uses users created from signup (localStorage)

const USERS_KEY = "ps_users";
const LOGIN_KEY = "ps_logged_in";

document.addEventListener("DOMContentLoaded", () => {

  // nëse është login, mos e le me pa login page
  if (localStorage.getItem(LOGIN_KEY) === "true") {
    window.location.replace("homepage.html");
    return;
  }

  const form = document.getElementById("loginForm");
  const msg = document.getElementById("message");

  function getUsers() {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    } catch {
      return [];
    }
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    msg.textContent = "";

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    const users = getUsers();

    const found = users.find(
      u => u.email === email && u.password === password
    );

    if (!found) {
      msg.textContent = "Email ose password gabim";
      return;
    }

    // login OK
    localStorage.setItem(LOGIN_KEY, "true");
    localStorage.setItem("ps_user", JSON.stringify({
      id: found.id,
      name: found.name,
      email: found.email
    }));

    // ktheje user-in aty ku ishte (checkout flow)
    const back = localStorage.getItem("ps_redirect_after_login") || "homepage.html";
    localStorage.removeItem("ps_redirect_after_login");
    window.location.href = back;
  });
});
