// ---------- Tema y color (app.js) ----------
const THEME_KEY = "inicio.theme";
const ACCENT_KEY = "inicio.accent";

const themeSelect = document.getElementById("theme-select");
const accentSelect = document.getElementById("accent-select");
const overlay = document.getElementById("settings-overlay");
const openBtn = document.getElementById("open-settings");
const closeBtn = document.getElementById("close-settings");

function applyTheme(mode) {
  // "system" se resuelve en claro/oscuro según el sistema operativo
  const dark = mode === "dark" ||
    (mode === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  document.documentElement.dataset.themeMode = mode;
}

function applyAccent(color) {
  document.documentElement.dataset.accent = color;
}

function initTheme() {
  const mode = localStorage.getItem(THEME_KEY) || "system";
  const accent = localStorage.getItem(ACCENT_KEY) || "teal";
  themeSelect.value = mode;
  accentSelect.value = accent;
  applyTheme(mode);
  applyAccent(accent);

  // Si el modo es "system", reacciona a los cambios del sistema en vivo
  window.matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", () => {
      if (document.documentElement.dataset.themeMode === "system") applyTheme("system");
    });

  themeSelect.addEventListener("change", () => {
    localStorage.setItem(THEME_KEY, themeSelect.value);
    applyTheme(themeSelect.value);
  });
  accentSelect.addEventListener("change", () => {
    localStorage.setItem(ACCENT_KEY, accentSelect.value);
    applyAccent(accentSelect.value);
  });
}

// ---------- Panel de ajustes ----------
openBtn.addEventListener("click", () => overlay.classList.remove("hidden"));
closeBtn.addEventListener("click", () => overlay.classList.add("hidden"));
overlay.addEventListener("click", (e) => {
  if (e.target === overlay) overlay.classList.add("hidden");
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") overlay.classList.add("hidden");
});

initTheme();
