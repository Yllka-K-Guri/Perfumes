// aboutus.js
// GitHub Pages: pa PHP/DB, prandaj përdorim localStorage

const BRAND_NAME = "Aromé";

const menPerfumes = [
  ["Fresh & Citrus",    "Lemon, Bergamot, Grapefruit, Mandarin",       "Light and energizing fragrances, perfect for daily wear and summer vibes."],
  ["Woody & Earthy",    "Cedarwood, Vetiver, Oakmoss, Sandalwood",     "Deep, rich, and masculine scents with a grounding, natural feel."],
  ["Spicy & Warm",      "Cinnamon, Clove, Black Pepper, Nutmeg",       "Warm and exotic aromas that add a sense of adventure and mystery."],
  ["Aromatic & Herbal", "Lavender, Rosemary, Thyme, Sage",             "Clean, fresh, and herbal scents that evoke calm and sophistication."]
];

const womenPerfumes = [
  ["Floral & Romantic",   "Rose, Jasmine, Peony, Orchid",               "Elegant and feminine, these scents are timeless and beautiful."],
  ["Fruity & Sweet",      "Strawberry, Mango, Peach, Passionfruit",     "Playful and youthful scents filled with the sweetness of fresh fruits."],
  ["Gourmand & Delicious","Vanilla, Chocolate, Caramel, Honey",         "Sweet and indulgent aromas that evoke the essence of tasty treats."],
  ["Fresh & Aquatic",     "Water Lily, Sea Breeze, Cucumber, Green Tea","Refreshing and clean fragrances inspired by the ocean and fresh air."]
];

// -------------------------
// Helpers
// -------------------------
function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderPerfumeTable(perfumes) {
  let html = `<table>
    <tr>
      <th>Type</th>
      <th>Fragrance Notes</th>
      <th>Description</th>
    </tr>`;

  for (const p of perfumes) {
    html += `<tr>
      <td>${escapeHtml(p[0])}</td>
      <td>${escapeHtml(p[1])}</td>
      <td>${escapeHtml(p[2])}</td>
    </tr>`;
  }

  html += `</table>`;
  return html;
}

function filterPerfumesByKeyword(perfumes, key) {
  const keyword = String(key || "").trim().toLowerCase();
  if (!keyword) return perfumes;

  return perfumes.filter((perfume) =>
    perfume.some((field) => String(field).toLowerCase().includes(keyword))
  );
}

// -------------------------
// Visit Count (frontend)
// -------------------------
function handleVisitCount() {
  const loggedIn = localStorage.getItem("ps_logged_in") === "true";
  const visitLine = document.getElementById("visitLine");

  if (!visitLine) return;

  if (!loggedIn) {
    visitLine.innerHTML = `Për të numëruar vizitat tuaja, ju lutemi <a href="login.html">kyçuni në llogari</a>.`;
    return;
  }

  const key = "ps_aboutus_visits";
  const current = Number(localStorage.getItem(key) || "0") + 1;
  localStorage.setItem(key, String(current));

  visitLine.textContent = `Ju keni vizituar këtë faqe ${current} herë në total.`;
}

// -------------------------
// Back to top button
// -------------------------
function setupBackToTop() {
  const btn = document.getElementById("backToTopButton");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    const y = document.body.scrollTop || document.documentElement.scrollTop;
    btn.style.display = y > 200 ? "block" : "none";
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// -------------------------
// Filtering UI
// -------------------------
function setupFiltering() {
  const form = document.getElementById("filterForm");
  const input = document.getElementById("keywordInput");
  const resetBtn = document.getElementById("resetBtn");
  const info = document.getElementById("filterInfo");

  const menWrap = document.getElementById("menTableWrap");
  const womenWrap = document.getElementById("womenTableWrap");

  if (!form || !input || !resetBtn || !menWrap || !womenWrap) return;

  // prefill keyword from URL (?keyword=...)
  const params = new URLSearchParams(window.location.search);
  const initialKeyword = params.get("keyword") || "";
  input.value = initialKeyword;

  function apply(keyword) {
    const menFiltered = filterPerfumesByKeyword(menPerfumes, keyword);
    const womenFiltered = filterPerfumesByKeyword(womenPerfumes, keyword);

    menWrap.innerHTML = renderPerfumeTable(menFiltered);
    womenWrap.innerHTML = renderPerfumeTable(womenFiltered);

    const k = String(keyword || "").trim();
    if (info) {
      info.textContent = k
        ? `Showing results for: "${k}" (Men: ${menFiltered.length}, Women: ${womenFiltered.length})`
        : `Showing all perfumes (Men: ${menFiltered.length}, Women: ${womenFiltered.length})`;
    }

    // keep URL synced (no reload)
    const next = new URLSearchParams(window.location.search);
    if (k) next.set("keyword", k);
    else next.delete("keyword");

    const newUrl = `${window.location.pathname}${next.toString() ? "?" + next.toString() : ""}`;
    window.history.replaceState({}, "", newUrl);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    apply(input.value);
  });

  resetBtn.addEventListener("click", () => {
    input.value = "";
    apply("");
  });

  // initial render
  apply(initialKeyword);
}

// -------------------------
// Footer year
// -------------------------
function setupFooter() {
  const el = document.getElementById("copyrightLine");
  if (!el) return;
  const year = new Date().getFullYear();
  el.textContent = `© ${year} ${BRAND_NAME.toLowerCase()}. All Rights Reserved.`;
}

// -------------------------
// Init
// -------------------------
document.addEventListener("DOMContentLoaded", () => {
  setupFiltering();
  setupBackToTop();
  handleVisitCount();
  setupFooter();
});
