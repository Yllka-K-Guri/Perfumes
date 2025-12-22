// gallery.js
document.addEventListener("DOMContentLoaded", () => {
  const box = document.getElementById("galleryBox");
  const btn = document.getElementById("toggleAnim");

  if (!box || !btn) return;

  let paused = false;

  btn.addEventListener("click", () => {
    paused = !paused;

    // Pause/Play for CSS animation
    box.style.animationPlayState = paused ? "paused" : "running";

    // Nëse animacioni është te spans/img, pauzo edhe ata
    box.querySelectorAll("*").forEach(el => {
      el.style.animationPlayState = paused ? "paused" : "running";
    });

    btn.textContent = paused ? "Play" : "Pause";
  });
});
