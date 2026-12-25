const root = document.documentElement;
const site = document.querySelector(".site");
const themeButton = document.querySelector(".theme-toggle");

function updateTheme(scheme) {
  root.dataset.scheme = scheme;
  site.dataset.scheme = scheme;
  site.dataset.theme = scheme === "dark" ? "cobalt" : "lime";
  themeButton.setAttribute("aria-pressed", String(scheme === "dark"));
  themeButton.setAttribute("aria-label", scheme === "dark" ? "Включить светлую тему" : "Включить тёмную тему");
}

updateTheme(root.dataset.scheme);
themeButton.addEventListener("click", () => {
  const scheme = root.dataset.scheme === "dark" ? "light" : "dark";
  updateTheme(scheme);
  try { localStorage.setItem("egor-scheme", scheme); } catch {}
});

const backToTop = document.querySelector(".back-top");
function updateBackToTop() {
  backToTop.hidden = window.scrollY < window.innerHeight / 2;
}
window.addEventListener("scroll", updateBackToTop, { passive: true });
window.addEventListener("resize", updateBackToTop);
updateBackToTop();
