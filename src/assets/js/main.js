import "./keyboard-navigation.js";

const root = document.documentElement;
const toggle = document.querySelector(".theme-toggle");
const themeColor = document.querySelector('meta[name="theme-color"]');
const systemTheme = matchMedia("(prefers-color-scheme: dark)");
let preferredTheme = null;
const themes = ["light", "medium", "dark"];
const themeColors = { light: "#deddd9", medium: "#94928d", dark: "#1c1c1c" };
const themeNames = { light: "светлая", medium: "серая", dark: "тёмная" };

function applyTheme(theme) {
  root.classList.toggle("dark", theme === "dark");
  root.classList.toggle("medium", theme === "medium");
  toggle.dataset.theme = theme;
  const nextTheme = themes[(themes.indexOf(theme) + 1) % themes.length];
  toggle.setAttribute("aria-label", `Тема: ${themeNames[theme]}. Сменить на ${themeNames[nextTheme]}`);
  themeColor.content = themeColors[theme];
}

function restoreTheme() {
  try {
    const theme = localStorage.getItem("theme");
    preferredTheme = themes.includes(theme) ? theme : null;
  } catch {}
  applyTheme(preferredTheme || (systemTheme.matches ? "dark" : "light"));
}

restoreTheme();
window.addEventListener("pageshow", restoreTheme);
systemTheme.addEventListener("change", () => {
  if (!preferredTheme) applyTheme(systemTheme.matches ? "dark" : "light");
});
window.addEventListener("storage", (event) => {
  if (event.key === "theme" || event.key === null) restoreTheme();
});
toggle.hidden = false;
toggle.addEventListener("click", () => {
  preferredTheme = themes[(themes.indexOf(toggle.dataset.theme) + 1) % themes.length];
  applyTheme(preferredTheme);
  try {
    localStorage.setItem("theme", preferredTheme);
  } catch {
    // The page can switch themes even if storage is unavailable.
  }
});

document.querySelectorAll("pre").forEach((pre, index) => {
  const block = document.createElement("div");
  block.className = "code-block";
  pre.before(block);
  const header = document.createElement("div");
  header.className = "code-header";
  block.append(header);

  if (pre.dataset.language) {
    const language = document.createElement("span");
    language.textContent = pre.dataset.language;
    header.append(language);
  }

  block.append(pre);

  const button = document.createElement("button");
  button.type = "button";
  button.className = "copy-code";
  button.setAttribute("aria-label", "Скопировать код");
  button.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <rect x="3" y="8" width="13" height="13" rx="3"/>
    <path d="M8 8V6a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-2"/>
  </svg>`;
  header.append(button);

  const tooltip = document.createElement("div");
  tooltip.id = `copy-tooltip-${index}`;
  tooltip.className = "copy-message";
  tooltip.setAttribute("popover", "manual");
  tooltip.setAttribute("role", "tooltip");
  tooltip.textContent = "Скопировать код";
  button.setAttribute("aria-describedby", tooltip.id);
  block.append(tooltip);

  const message = document.createElement("div");
  message.className = "copy-message";
  message.setAttribute("popover", "manual");
  message.setAttribute("role", "status");
  block.append(message);

  function showCopyMessage(popover) {
    const bounds = button.getBoundingClientRect();
    popover.showPopover();
    if (window.matchMedia("(max-width: 809px)").matches) {
      popover.style.top = `${bounds.top + bounds.height / 2}px`;
      popover.style.left = `${Math.max(popover.offsetWidth + 8, bounds.left - 8)}px`;
      return;
    }
    const halfWidth = popover.offsetWidth / 2;
    const center = bounds.left + bounds.width / 2;
    const left = Math.min(window.innerWidth - halfWidth - 8, Math.max(halfWidth + 8, center));
    popover.style.top = `${bounds.top - 8}px`;
    popover.style.left = `${left}px`;
  }

  button.addEventListener("pointerenter", () => showCopyMessage(tooltip));
  button.addEventListener("pointerleave", () => tooltip.hidePopover());
  button.addEventListener("focus", () => showCopyMessage(tooltip));
  button.addEventListener("blur", () => tooltip.hidePopover());

  let resetTimer;
  button.addEventListener("click", async () => {
    tooltip.hidePopover();
    try {
      await navigator.clipboard.writeText(pre.textContent);
      message.textContent = "Скопировано";
    } catch {
      message.textContent = "Не удалось скопировать";
    }

    showCopyMessage(message);
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      message.hidePopover();
    }, 2000);
  });
});
