// common.js — features that work on every page: burger menu and theme.
// NOTE: all our .js files share one global scope, so every top-level
// const / function name must be unique across the whole project.

// ===== R1 · Burger menu (Member 1) =====
// On the phone the burger button opens and closes the menu.
// Clicking a link inside the opened menu closes it.
const burger = document.querySelector("#burger");
const mainNav = document.querySelector("#main-nav");
const navLinks = document.querySelectorAll("#main-nav a");

function setMenuOpen(isOpen) {
  mainNav.classList.toggle("open", isOpen);
  burger.classList.toggle("is-active", isOpen);
  burger.setAttribute("aria-expanded", String(isOpen));
  burger.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}

burger.addEventListener("click", () => {
  const isOpen = mainNav.classList.contains("open");
  setMenuOpen(!isOpen);
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});


// ===== R2 · Dark / light theme, saved in localStorage (Member 2) =====
// The button toggles the class "dark" on <body>. The choice is saved
// in localStorage as a string ("dark" or "light") and applied on load.
const themeButton = document.querySelector("#theme-toggle");
const THEME_KEY = "narxoz-theme";

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  themeButton.textContent = isDark ? "☀️" : "🌙";
  themeButton.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
}

const savedTheme = localStorage.getItem(THEME_KEY) || "light";
applyTheme(savedTheme);

themeButton.addEventListener("click", () => {
  const newTheme = document.body.classList.contains("dark") ? "light" : "dark";
  localStorage.setItem(THEME_KEY, newTheme);
  applyTheme(newTheme);
});
