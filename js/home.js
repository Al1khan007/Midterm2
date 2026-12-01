// home.js — Home section features.

// ===== Extra · Scroll-to-top button (Member 1) =====
// The button appears after the visitor scrolls down 400px
// and smoothly scrolls the page back to the top when clicked.
const toTopButton = document.querySelector("#to-top");
const SCROLL_LIMIT = 400;

function toggleToTopButton() {
  toTopButton.classList.toggle("show", window.scrollY > SCROLL_LIMIT);
}

window.addEventListener("scroll", toggleToTopButton);

toTopButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

toggleToTopButton();
