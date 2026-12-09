// Cards from data (R3): builds course cards from data.js, with search and a category filter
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

// Sorting: sorts the course cards by name or by credits, in both directions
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

updateCatalog();
