import "./keyboard-navigation.js";

const root = document.documentElement;
const toggle = document.querySelector(".theme-toggle");
const themeColor = document.querySelector('meta[name="theme-color"]');

function applyTheme(dark) {
  root.classList.toggle("dark", dark);
  toggle.setAttribute("aria-pressed", String(dark));
  toggle.setAttribute(
    "aria-label",
    dark ? "Включить светлую тему" : "Включить тёмную тему",
  );
  themeColor.content = dark ? "#1c1c1c" : "#cccccc";
}

function restoreTheme() {
  try {
    const theme = localStorage.getItem("theme");
    applyTheme(theme === "dark" || (theme !== "light" && systemTheme.matches));
  } catch {
    applyTheme(root.classList.contains("dark"));
  }
}

const systemTheme = matchMedia("(prefers-color-scheme: dark)");
restoreTheme();
window.addEventListener("pageshow", restoreTheme);
systemTheme.addEventListener("change", restoreTheme);
window.addEventListener("storage", (event) => {
  if (event.key === "theme" || event.key === null) restoreTheme();
});
toggle.hidden = false;
toggle.addEventListener("click", () => {
  const dark = !root.classList.contains("dark");
  applyTheme(dark);
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    // The page can switch themes even if storage is unavailable.
  }
});

const sortNav = document.querySelector(".site-sort");
if (sortNav) {
  const params = new URLSearchParams(location.search);
  if ((params.get("sort") ?? params.get("order")) === "title") {
    const list = document.querySelector(".post-list");
    const collator = new Intl.Collator("ru", { numeric: true });
    const items = Array.from(list.children);
    items.sort((a, b) =>
      collator.compare(
        a.querySelector(".post-title").textContent,
        b.querySelector(".post-title").textContent,
      ),
    );
    items.forEach((item, index) => item.style.setProperty("--i", index));
    list.append(...items);
    sortNav.querySelector("[aria-current]").removeAttribute("aria-current");
    sortNav
      .querySelector('[href="?sort=title"]')
      .setAttribute("aria-current", "true");
  }
  sortNav.hidden = false;
}
