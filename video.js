// video.js (frontend-only, GitHub Pages friendly)

document.addEventListener("DOMContentLoaded", () => {
  const companyName = "Aromé";
  const title = "Aromé's Perfume Media Collection";

  // IMPORTANT: spaces in filenames -> use %20 (URL encoded)
  const mediaList = [
    {
      kind: "Women's Perfume",
      type: "video",
      src: "video/women%20perfumes.mp4",
      mime: "video/mp4",
      poster: "women_thumbnail.png" // opsionale (nëse s'e ke, s'prish punë)
    },
    {
      kind: "Men's Perfume",
      type: "video",
      src: "video/men%20perfumes.mp4",
      mime: "video/mp4",
      poster: "men_thumbnail.png" // opsionale
    },
    {
      kind: "Aromé",
      type: "audio",
      src: "video/arome.mp3",
      mime: "audio/mpeg"
    },
    {
      kind: "Black Friday",
      type: "audio",
      src: "video/discount.mp3",
      mime: "audio/mpeg"
    }
  ];

  // Header / footer
  const pageTitle = document.getElementById("pageTitle");
  if (pageTitle) pageTitle.innerHTML = title.replace("Aromé", "Arom&eacute;");

  const yearNow = document.getElementById("yearNow");
  if (yearNow) yearNow.textContent = String(new Date().getFullYear());

  const companyEl = document.getElementById("companyName");
  if (companyEl) companyEl.innerHTML = companyName.replace("Aromé", "Arom&eacute;");

  // Render table
  const tbody = document.getElementById("mediaTableBody");
  if (!tbody) return;

  tbody.innerHTML = mediaList.map(item => {
    const mediaHtml =
      item.type === "video"
        ? `<video controls preload="metadata" ${item.poster ? `poster="${item.poster}"` : ""}>
             <source src="${item.src}" type="${item.mime}">
             Your browser does not support the video tag.
           </video>`
        : `<audio controls preload="metadata">
             <source src="${item.src}" type="${item.mime}">
             Your browser does not support the audio tag.
           </audio>`;

    return `
      <tr>
        <td>${escapeHtml(item.kind)}</td>
        <td>${mediaHtml}</td>
      </tr>
    `;
  }).join("");
});

// small helper
function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
