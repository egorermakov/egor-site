import "./keyboard-navigation.js";

const root = document.documentElement;
const toggle = document.querySelector(".theme-toggle");
const themeColor = document.querySelector('meta[name="theme-color"]');
const systemTheme = matchMedia("(prefers-color-scheme: dark)");
let preferredTheme = null;

function applyTheme(dark) {
  root.classList.toggle("dark", dark);
  toggle.setAttribute("aria-pressed", String(dark));
  toggle.setAttribute(
    "aria-label",
    dark ? "Включить светлую тему" : "Включить тёмную тему",
  );
  themeColor.content = dark ? "#1c1c1c" : "#deddd9";
}

function restoreTheme() {
  try {
    const theme = localStorage.getItem("theme");
    preferredTheme = theme === "dark" || theme === "light" ? theme : null;
  } catch {}
  applyTheme(preferredTheme === "dark" || (!preferredTheme && systemTheme.matches));
}

restoreTheme();
window.addEventListener("pageshow", restoreTheme);
systemTheme.addEventListener("change", () => {
  if (!preferredTheme) applyTheme(systemTheme.matches);
});
window.addEventListener("storage", (event) => {
  if (event.key === "theme" || event.key === null) restoreTheme();
});
toggle.hidden = false;
toggle.addEventListener("click", () => {
  const dark = !root.classList.contains("dark");
  preferredTheme = dark ? "dark" : "light";
  applyTheme(dark);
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
  block.append(pre);

  const button = document.createElement("button");
  button.type = "button";
  button.className = "copy-code";
  button.setAttribute("aria-label", "Скопировать код");
  button.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <rect x="3" y="8" width="13" height="13" rx="3"/>
    <path d="M8 8V6a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-2"/>
  </svg>`;
  block.append(button);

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

  function showAboveButton(popover) {
    const bounds = button.getBoundingClientRect();
    popover.showPopover();
    const halfWidth = popover.offsetWidth / 2;
    const center = bounds.left + bounds.width / 2;
    const left = Math.min(window.innerWidth - halfWidth - 8, Math.max(halfWidth + 8, center));
    popover.style.top = `${bounds.top - 8}px`;
    popover.style.left = `${left}px`;
  }

  button.addEventListener("pointerenter", () => showAboveButton(tooltip));
  button.addEventListener("pointerleave", () => tooltip.hidePopover());
  button.addEventListener("focus", () => showAboveButton(tooltip));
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

    showAboveButton(message);
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      message.hidePopover();
    }, 2000);
  });
});
