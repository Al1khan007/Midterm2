// campus.js — Campus Guide features.

// ===== R3 · Cards from data, with search and filter (Member 3) =====
// The place cards are not written in HTML: they are created here
// from an array of objects. The visitor can filter by category
// (buttons) and search by text (input). If nothing matches,
// a message is shown.
const placesGrid = document.querySelector("#places-grid");
const placeSearch = document.querySelector("#place-search");
const filterButtons = document.querySelectorAll(".filter-btn");
const placesEmpty = document.querySelector("#places-empty");

let campusPlaces = [];
let currentCategory = "all";

function createPlaceCard(place) {
  const card = document.createElement("article");
  card.className = "card";

  const image = document.createElement("img");
  image.src = place.image;
  image.alt = place.name;
  image.loading = "lazy";

  const body = document.createElement("div");
  body.className = "card-body";

  const tag = document.createElement("span");
  tag.className = "tag";
  tag.textContent = place.category;

  const title = document.createElement("h3");
  title.textContent = place.name;

  const text = document.createElement("p");
  text.textContent = place.description;

  const moreButton = document.createElement("button");
  moreButton.className = "card-more";
  moreButton.type = "button";
  moreButton.textContent = "More info →";
  moreButton.dataset.id = place.id;

  body.append(tag, title, text, moreButton);
  card.append(image, body);
  return card;
}

function renderCards(places) {
  placesGrid.replaceChildren();
  places.forEach((place) => placesGrid.append(createPlaceCard(place)));
}

function filterPlaces() {
  const query = placeSearch.value.trim().toLowerCase();

  const result = campusPlaces.filter((place) => {
    const matchesCategory = currentCategory === "all" || place.category === currentCategory;
    const matchesSearch =
      place.name.toLowerCase().includes(query) ||
      place.description.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  renderCards(result);

  if (result.length === 0) {
    // textContent, not innerHTML: the visitor's text is shown safely (no XSS)
    placesEmpty.textContent = query === ""
      ? "No places in this category yet."
      : `Nothing found for "${placeSearch.value.trim()}". Try another word or category.`;
    placesEmpty.classList.add("show");
  } else {
    placesEmpty.classList.remove("show");
  }
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    currentCategory = button.dataset.category;
    filterPlaces();
  });
});

placeSearch.addEventListener("input", filterPlaces);


// ===== Bonus · Load the places from data/items.json with fetch (Member 3) =====
// While the file is loading, "Loading…" is shown. If the file cannot be
// loaded, an error message is shown instead of the cards.
async function loadPlaces() {
  placesEmpty.textContent = "Loading…";
  placesEmpty.classList.add("show");

  try {
    const response = await fetch("data/items.json");
    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }
    campusPlaces = await response.json();
    filterPlaces();
  } catch (error) {
    placesEmpty.textContent = "Could not load campus places. Please try again later.";
    console.warn("loadPlaces:", error.message);
  }
}

loadPlaces();


// ===== Extra · Modal window with place details (Member 3) =====
// "More info" on a card opens a window with details.
// It closes with the × button, a click outside the box and the Esc key.
const placeModal = document.querySelector("#place-modal");
const modalClose = document.querySelector("#modal-close");
const modalImage = document.querySelector("#modal-image");
const modalCategory = document.querySelector("#modal-category");
const modalTitle = document.querySelector("#modal-title");
const modalText = document.querySelector("#modal-text");
const modalTip = document.querySelector("#modal-tip");

let lastFocusedButton = null;

function openModal(place) {
  modalImage.src = place.image;
  modalImage.alt = place.name;
  modalCategory.textContent = place.category;
  modalTitle.textContent = place.name;
  modalText.textContent = place.description;
  modalTip.textContent = place.tip;

  placeModal.classList.add("open");
  document.body.classList.add("no-scroll");
  modalClose.focus();
}

function closeModal() {
  placeModal.classList.remove("open");
  document.body.classList.remove("no-scroll");
  if (lastFocusedButton) {
    lastFocusedButton.focus();
  }
}

// One listener on the grid (event delegation): the cards are created
// by JavaScript, so we listen on their parent instead of each button.
placesGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".card-more");
  if (!button) {
    return;
  }
  const place = campusPlaces.find((item) => item.id === Number(button.dataset.id));
  if (place) {
    lastFocusedButton = button;
    openModal(place);
  }
});

modalClose.addEventListener("click", closeModal);

placeModal.addEventListener("click", (event) => {
  if (event.target === placeModal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && placeModal.classList.contains("open")) {
    closeModal();
  }
});
