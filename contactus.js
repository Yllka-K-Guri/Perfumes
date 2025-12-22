// contactus.js (frontend-only)
// - require login before submit
// - success message if logged in
// - no backend (GitHub Pages safe)

const SUBMISSIONS_KEY = "ps_contact_submissions";
const LOGIN_FLAG = "ps_logged_in";
const USER_KEY = "ps_user";
const COOKIE_BG = "bgcolor";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const alerts = document.getElementById("alerts");

  const womenChk = document.getElementById("womenChk");
  const menChk = document.getElementById("menChk");

  // apply saved background
  const savedBg = getCookie(COOKIE_BG);
  const allowed = ["#fff0f5", "#f0f8ff", "#e6ffe6"];
  document.body.style.backgroundColor = allowed.includes(savedBg)
    ? savedBg
    : "#e6ffe6";

  function showAlert(msg, type = "error") {
    const div = document.createElement("div");
    div.className = type === "success" ? "success-message" : "error-message";
    div.innerHTML = msg;
    alerts.appendChild(div);
  }

  function clearAlerts() {
    alerts.innerHTML = "";
  }

  function updateBackground() {
    let color = "#e6ffe6";
    if (womenChk.checked) color = "#fff0f5";
    if (menChk.checked) color = "#f0f8ff";
    document.body.style.backgroundColor = color;
    setCookie(COOKIE_BG, color, 30);
  }

  womenChk.addEventListener("change", () => {
    if (womenChk.checked) menChk.checked = false;
    updateBackground();
  });

  menChk.addEventListener("change", () => {
    if (menChk.checked) womenChk.checked = false;
    updateBackground();
  });

  // ===== SUBMIT =====
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearAlerts();

    const isLoggedIn = localStorage.getItem(LOGIN_FLAG) === "true";
    const user = safeJSON(localStorage.getItem(USER_KEY));

    // 🔴 NOT LOGGED IN
    if (!isLoggedIn || !user) {
      showAlert(
        `Duhet me u kyç për me dërgu mesazh. <a href="login.html">Kyçu këtu</a>`,
        "error"
      );
      return;
    }

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const interests = [];
    if (womenChk.checked) interests.push("women");
    if (menChk.checked) interests.push("men");

    const expEl = document.querySelector('input[name="experience"]:checked');
    const experience = expEl ? expEl.value : "";

    const errors = [];

    if (!name) errors.push("Ju lutem shkruani emrin tuaj.");
    if (!email || !isValidEmail(email)) errors.push("Email i pavlefshëm.");
    if (!message) errors.push("Ju lutem shkruani mesazhin.");
    if (!interests.length) errors.push("Zgjidhni interesin për parfume.");
    if (!experience) errors.push("Zgjidhni eksperiencën.");

    if (user.email && user.email.toLowerCase() !== email.toLowerCase()) {
      errors.push("Email-i duhet të jetë i njëjtë me llogarinë e kyçur.");
    }

    if (errors.length) {
      errors.forEach(err => showAlert(err, "error"));
      return;
    }

    // save locally (demo)
    const submissions = safeJSON(localStorage.getItem(SUBMISSIONS_KEY)) || [];
    submissions.push({
      date: new Date().toISOString(),
      user: user.email,
      name,
      email,
      message,
      interests,
      experience
    });
    localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(submissions));

    // 🟢 SUCCESS
    showAlert("Mesazhi u dërgua me sukses ✅", "success");
    form.reset();
  });
});

// ===== HELPERS =====
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setCookie(name, value, days) {
  const d = new Date();
  d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${d.toUTCString()}; path=/`;
}

function getCookie(name) {
  const row = document.cookie.split("; ").find(x => x.startsWith(name + "="));
  return row ? decodeURIComponent(row.split("=")[1]) : "";
}

function safeJSON(str) {
  try { return JSON.parse(str); } catch { return null; }
}
