// ==========================================================
// page3.js — features of page3.html (Courses)
// Uses the "courses" array from data.js
// ==========================================================


// MEMBER 3: FEATURE — CARDS FROM DATA WITH SEARCH AND FILTER
// Builds a card for every course in data.js with createElement.
// The search field and the category buttons filter the cards.
// When nothing matches, the "No courses found" message is shown.
const courseGrid = document.querySelector("#course-grid");
const searchInput = document.querySelector("#course-search");
const filterButtons = document.querySelectorAll(".filter-btn");
const noResultsMessage = document.querySelector("#no-results");
const resultsCount = document.querySelector("#results-count");

const categoryLabels = {
  it: "IT",
  math: "Mathematics",
  business: "Business",
  languages: "Languages"
};

let activeCategory = "all";

function createCourseCard(course) {
  const card = document.createElement("article");
  card.classList.add("course-card", `cat-${course.category}`);

  const top = document.createElement("div");
  top.className = "course-card-top";

  const code = document.createElement("span");
  code.className = "course-code";
  code.textContent = course.code;

  const tag = document.createElement("span");
  tag.className = "course-tag";
  tag.textContent = categoryLabels[course.category];

  top.append(code, tag);

  const title = document.createElement("h3");
  title.textContent = course.name;

  const teacher = document.createElement("p");
  teacher.className = "course-teacher";
  teacher.textContent = `Teacher: ${course.teacher}`;

  const meta = document.createElement("ul");
  meta.className = "course-meta";

  const credits = document.createElement("li");
  const creditsNumber = document.createElement("strong");
  creditsNumber.textContent = course.credits;
  credits.append(creditsNumber, " credits");

  const semester = document.createElement("li");
  semester.textContent = `Semester ${course.semester}`;

  meta.append(credits, semester);
  card.append(top, title, teacher, meta);
  return card;
}

function renderCourses(list) {
  courseGrid.textContent = "";

  list.forEach((course) => {
    courseGrid.appendChild(createCourseCard(course));
  });

  noResultsMessage.classList.toggle("hidden", list.length > 0);
  resultsCount.textContent = `Showing ${list.length} of ${courses.length} courses`;
}

function getFilteredCourses() {
  const query = searchInput.value.trim().toLowerCase();

  return courses.filter((course) => {
    const matchesCategory = activeCategory === "all" || course.category === activeCategory;
    const searchText = `${course.name} ${course.code} ${course.teacher}`.toLowerCase();
    return matchesCategory && searchText.includes(query);
  });
}

function updateCatalog() {
  const filtered = getFilteredCourses();
  renderCourses(sortCourses(filtered));
}

function setActiveCategory(clickedButton) {
  activeCategory = clickedButton.dataset.category;

  filterButtons.forEach((button) => {
    const isActive = button === clickedButton;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  updateCatalog();
}

searchInput.addEventListener("input", updateCatalog);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => setActiveCategory(button));
});
// END MEMBER 3: FEATURE — CARDS FROM DATA WITH SEARCH AND FILTER


// MEMBER 3: FEATURE — SORTING
// Sorts the visible cards by name (A–Z, Z–A) or by number
// of credits (low → high, high → low). The original array
// is not changed: we sort a copy made with [...list].
const sortSelect = document.querySelector("#course-sort");

function sortCourses(list) {
  const sorted = [...list];
  const mode = sortSelect.value;

  if (mode === "name-asc") {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  } else if (mode === "name-desc") {
    sorted.sort((a, b) => b.name.localeCompare(a.name));
  } else if (mode === "credits-asc") {
    sorted.sort((a, b) => a.credits - b.credits);
  } else if (mode === "credits-desc") {
    sorted.sort((a, b) => b.credits - a.credits);
  }

  return sorted;
}

sortSelect.addEventListener("change", updateCatalog);

// first render when the page opens
updateCatalog();
// END MEMBER 3: FEATURE — SORTING
