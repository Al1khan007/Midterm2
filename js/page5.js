// ==========================================================
// page5.js — features of page5.html (Library & Help)
// Uses "resources" from data.js and getFavorites(),
// FAVORITES_KEY, updateFavoritesBadge() from common.js
// ==========================================================


// MEMBER 5: FEATURE — FAVORITES WITH LOCALSTORAGE
// Builds a row for every library resource. The "☆ Save" button
// adds the resource id to favorites, "★ Saved" removes it.
// The list of ids is stored in localStorage as a JSON string,
// so favorites stay after reload. Counters update immediately.
const resourceList = document.querySelector("#resource-list");
const savedCounter = document.querySelector("#saved-count");

function saveFavorites(favoriteIds) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds));
}

function toggleFavorite(resourceId) {
  const favorites = getFavorites();
  let updated;

  if (favorites.includes(resourceId)) {
    updated = favorites.filter((id) => id !== resourceId);
  } else {
    updated = [...favorites, resourceId];
  }

  saveFavorites(updated);
  renderResources();
  updateFavoritesBadge();
}

function createResourceRow(resource, isFavorite) {
  const row = document.createElement("li");
  row.className = "resource-row";
  row.classList.toggle("is-favorite", isFavorite);

  const icon = document.createElement("span");
  icon.className = "resource-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = resource.icon;

  const info = document.createElement("div");
  info.className = "resource-info";

  const type = document.createElement("span");
  type.className = "resource-type";
  type.textContent = `${resource.type} · ${resource.author}`;

  const title = document.createElement("h3");
  title.textContent = resource.title;

  const description = document.createElement("p");
  description.textContent = resource.description;

  info.append(type, title, description);

  const button = document.createElement("button");
  button.type = "button";
  button.className = "fav-btn";
  button.classList.toggle("active", isFavorite);
  button.setAttribute("aria-pressed", String(isFavorite));
  button.textContent = isFavorite ? "★ Saved" : "☆ Save";
  button.addEventListener("click", () => toggleFavorite(resource.id));

  row.append(icon, info, button);
  return row;
}

function renderResources() {
  const favorites = getFavorites();
  resourceList.textContent = "";

  resources.forEach((resource) => {
    const isFavorite = favorites.includes(resource.id);
    resourceList.appendChild(createResourceRow(resource, isFavorite));
  });

  savedCounter.textContent = String(favorites.length);
}

renderResources();
// END MEMBER 5: FEATURE — FAVORITES WITH LOCALSTORAGE


// MEMBER 5: FEATURE — ACCORDION / FAQ
// A click on a question opens its answer and closes the others.
// A second click on the same question closes it.
const faqItems = document.querySelectorAll(".faq-item");

function closeAllFaqItems() {
  faqItems.forEach((item) => {
    item.classList.remove("open");
    item.querySelector(".faq-question").setAttribute("aria-expanded", "false");
  });
}

function toggleFaqItem(item) {
  const wasOpen = item.classList.contains("open");
  closeAllFaqItems();

  if (!wasOpen) {
    item.classList.add("open");
    item.querySelector(".faq-question").setAttribute("aria-expanded", "true");
  }
}

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");
  question.addEventListener("click", () => toggleFaqItem(item));
});
// END MEMBER 5: FEATURE — ACCORDION / FAQ
