// Modal window: shows the full announcement; closes with the x button, an outside click and Esc
const newsModal = document.querySelector("#news-modal");
const modalTitle = document.querySelector("#modal-title");
const modalDate = document.querySelector("#modal-date");
const modalText = document.querySelector("#modal-text");
const modalCloseButton = document.querySelector(".modal-close");
const openModalButtons = document.querySelectorAll(".news-open");

function openModal(button) {
  const card = button.closest(".news-card");

  modalTitle.textContent = card.querySelector("h3").textContent;
  modalDate.textContent = card.querySelector("time").textContent;
  modalText.textContent = card.dataset.details;

  newsModal.classList.add("open");
  document.body.classList.add("no-scroll");
  modalCloseButton.focus();
}

function closeModal() {
  newsModal.classList.remove("open");
  document.body.classList.remove("no-scroll");
}

openModalButtons.forEach((button) => {
  button.addEventListener("click", () => openModal(button));
});

modalCloseButton.addEventListener("click", closeModal);

newsModal.addEventListener("click", (event) => {
  if (event.target === newsModal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && newsModal.classList.contains("open")) {
    closeModal();
  }
});
