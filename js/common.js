// R1 · Burger menu: opens and closes the menu on the phone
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


// R2 · Dark / light theme, saved in localStorage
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
