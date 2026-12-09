// Burger menu (R1): opens and closes the navigation on phones; a link click closes it
const burgerButton = document.querySelector(".burger");
const mainNav = document.querySelector(".main-nav");

function toggleMenu() {
  const isOpen = mainNav.classList.toggle("open");
  burgerButton.classList.toggle("active", isOpen);
  burgerButton.setAttribute("aria-expanded", String(isOpen));
  burgerButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}

function closeMenu() {
  mainNav.classList.remove("open");
  burgerButton.classList.remove("active");
  burgerButton.setAttribute("aria-expanded", "false");
  burgerButton.setAttribute("aria-label", "Open menu");
}

if (burgerButton && mainNav) {
  burgerButton.addEventListener("click", toggleMenu);

  const navLinks = mainNav.querySelectorAll("a");
  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

// Dark / light theme (R2): toggles the "dark" class on <body> and saves the choice in localStorage
const themeButton = document.querySelector(".theme-toggle");
const THEME_KEY = "qadam-theme";

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);

  if (themeButton) {
    themeButton.textContent = isDark ? "☀️" : "🌙";
    themeButton.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  }
}

function toggleTheme() {
  const newTheme = document.body.classList.contains("dark") ? "light" : "dark";
  localStorage.setItem(THEME_KEY, newTheme);
  applyTheme(newTheme);
}

const savedTheme = localStorage.getItem(THEME_KEY);
applyTheme(savedTheme === "dark" ? "dark" : "light");

if (themeButton) {
  themeButton.addEventListener("click", toggleTheme);
}

// Scroll-to-top: a button appears after 400px of scrolling and smoothly scrolls back up
const scrollTopButton = document.createElement("button");
scrollTopButton.type = "button";
scrollTopButton.className = "scroll-top";
scrollTopButton.textContent = "↑";
scrollTopButton.setAttribute("aria-label", "Scroll to top");
document.body.appendChild(scrollTopButton);

function updateScrollTopButton() {
  const isFarDown = window.scrollY > 400;
  scrollTopButton.classList.toggle("visible", isFarDown);
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.addEventListener("scroll", updateScrollTopButton);
scrollTopButton.addEventListener("click", scrollToTop);
updateScrollTopButton();

// Favorites counter: shows how many resources are saved, in the header of every page
const FAVORITES_KEY = "qadam-favorites";

function getFavorites() {
  const saved = localStorage.getItem(FAVORITES_KEY);
  if (saved === null) {
    return [];
  }

  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function updateFavoritesBadge() {
  const badge = document.querySelector(".fav-count");
  if (badge) {
    badge.textContent = String(getFavorites().length);
  }
}

updateFavoritesBadge();
