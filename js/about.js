// Tabs: show the clicked tab and hide the others
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

function openTab(clickedButton) {
	tabButtons.forEach((button) => {
		button.classList.remove("active");
		button.setAttribute("aria-selected", "false");
	});
	tabPanels.forEach((panel) => panel.classList.remove("active"));

	clickedButton.classList.add("active");
	clickedButton.setAttribute("aria-selected", "true");
	const panel = document.querySelector(`#${clickedButton.dataset.tab}`);
	panel.classList.add("active");
}

tabButtons.forEach((button) => {
	button.addEventListener("click", () => openTab(button));
});
