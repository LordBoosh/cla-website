// Opens and closes the menu on small screens.
document.addEventListener("DOMContentLoaded", function () {
  var button = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (!button || !nav) return;
  button.addEventListener("click", function () {
    var open = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("is-open", !open);
  });
});

// Fades the home page photo out slowly as you scroll down.
document.addEventListener("DOMContentLoaded", function () {
  var photo = document.querySelector(".home-photo img");
  if (!photo || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var ticking = false;
  function update() {
    var h = photo.parentElement.offsetHeight || 1;
    var fade = Math.min(window.scrollY / (h * 1.2), 1);
    photo.style.opacity = String(1 - fade);
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { window.requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  update();
});
