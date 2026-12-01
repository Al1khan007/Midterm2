// Scroll-to-top button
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
