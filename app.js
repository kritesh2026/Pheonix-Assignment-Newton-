const recordsGrid = document.querySelector("#records-grid");
const searchInput = document.querySelector("#search-input");
const categoryFilter = document.querySelector("#category-filter");
const sortSelect = document.querySelector("#sort-select");
const summaryCount = document.querySelector("#summary-count");
const summaryDetail = document.querySelector("#summary-detail");
const resultsLabel = document.querySelector("#results-label");
const loadError = document.querySelector("#load-error");
const reportForm = document.querySelector("#report-form");

let originalRecords = [];
let records = [];
let favorites = JSON.parse(localStorage.getItem("wasteWiseFavorites") || "[]");
let savedRecords = JSON.parse(localStorage.getItem("wasteWiseAddedRecords") || "[]");

const formatNumber = (number) => new Intl.NumberFormat("en", { maximumFractionDigits: 2 }).format(number);

const createCard = ({ id, name, category, value, location }) => {
  const isFavorite = favorites.includes(String(id));
  return `
    <article class="record-card">
      <div class="card-top">
        <span class="category-tag">${category}</span>
        <button class="favorite-button" type="button" data-favorite="${id}"
          aria-label="${isFavorite ? "Remove from" : "Add to"} favourites: ${name}"
          aria-pressed="${isFavorite}">${isFavorite ? "★" : "☆"}</button>
      </div>
      <h3>${name}</h3>
      <p class="record-value">${value}</p>
      <p class="record-location">${location}</p>
    </article>`;
};

const populateCategories = (items) => {
  const categories = [...new Set(items.map(({ category }) => category))].sort();
  categoryFilter.innerHTML = '<option value="all">All categories</option>' +
    categories.map((category) => `<option value="${category}">${category}</option>`).join("");
};

const getVisibleRecords = () => {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;
  let visible = records.filter(({ name, category, location, value }) => {
    const matchesText = [name, category, location, value].some((field) =>
      String(field).toLowerCase().includes(searchTerm));
    const matchesCategory = selectedCategory === "all" || category === selectedCategory;
    return matchesText && matchesCategory;
  });

  if (sortSelect.value === "ascending") {
    visible = [...visible].sort((a, b) => a.numericValue - b.numericValue);
  } else if (sortSelect.value === "descending") {
    visible = [...visible].sort((a, b) => b.numericValue - a.numericValue);
  }
  return visible;
};

const updateSummary = (visible) => {
  const total = visible.reduce((sum, record) => sum + record.numericValue, 0);
  const average = visible.length ? total / visible.length : 0;
  summaryCount.textContent = `${visible.length} of ${records.length} records`;
  summaryDetail.textContent = visible.length
    ? `Numeric-value total: ${formatNumber(total)} · Average: ${formatNumber(average)}`
    : "Try changing your search or category.";
  resultsLabel.textContent = `${visible.length} record${visible.length === 1 ? "" : "s"} shown`;
};

const renderRecords = () => {
  const visible = getVisibleRecords();
  recordsGrid.setAttribute("aria-busy", "false");
  recordsGrid.innerHTML = visible.length
    ? visible.map(createCard).join("")
    : '<p class="empty-state">No matching records. Try another search term or clear the filters.</p>';
  updateSummary(visible);
};

const saveFavorites = () => localStorage.setItem("wasteWiseFavorites", JSON.stringify(favorites));

const loadRecords = async () => {
  try {
    const response = await fetch("./data.json");
    if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
    originalRecords = await response.json();
    records = [...originalRecords, ...savedRecords];
    populateCategories(records);
    renderRecords();
  } catch (error) {
    recordsGrid.innerHTML = '<p class="empty-state">The community records could not be loaded.</p>';
    recordsGrid.setAttribute("aria-busy", "false");
    loadError.hidden = false;
    summaryCount.textContent = "Data unavailable";
    summaryDetail.textContent = "Please check data.json and reload.";
    console.error("Could not load data.json:", error);
  }
};

const clearFieldError = (field) => {
  const error = document.querySelector(`#${field}-error`);
  if (error) error.textContent = "";
  const input = document.querySelector(`#record-${field}`);
  if (input) input.classList.remove("input-invalid");
};

const setFieldError = (field, message) => {
  const error = document.querySelector(`#${field}-error`);
  const input = document.querySelector(`#record-${field}`);
  if (error) error.textContent = message;
  if (input) input.classList.add("input-invalid");
};

searchInput.addEventListener("input", renderRecords);
categoryFilter.addEventListener("change", renderRecords);
sortSelect.addEventListener("change", renderRecords);

document.querySelector("#show-all").addEventListener("click", () => {
  searchInput.value = "";
  categoryFilter.value = "all";
  sortSelect.value = "default";
  renderRecords();
});

// Event delegation: one listener handles all favourite buttons in the card container.
recordsGrid.addEventListener("click", (event) => {
  const favoriteButton = event.target.closest("[data-favorite]");
  if (!favoriteButton) return;
  const id = String(favoriteButton.dataset.favorite);
  favorites = favorites.includes(id)
    ? favorites.filter((favoriteId) => favoriteId !== id)
    : [...favorites, id];
  saveFavorites();
  renderRecords();
});

["name", "category", "value", "unit", "location"].forEach((field) => {
  const input = document.querySelector(`#record-${field}`);
  input.addEventListener("input", () => clearFieldError(field));
  input.addEventListener("change", () => clearFieldError(field));
});

reportForm.addEventListener("submit", (event) => {
  event.preventDefault();
  ["name", "category", "value", "unit", "location"].forEach(clearFieldError);
  document.querySelector("#form-status").textContent = "";

  const formData = new FormData(reportForm);
  const name = String(formData.get("name")).trim();
  const category = String(formData.get("category")).trim();
  const numericValue = Number(formData.get("numericValue"));
  const unit = String(formData.get("unit")).trim();
  const location = String(formData.get("location")).trim();
  let valid = true;

  if (!name) { setFieldError("name", "Enter a name for this record."); valid = false; }
  if (!category) { setFieldError("category", "Choose a category."); valid = false; }
  if (!String(formData.get("numericValue")).trim() || !Number.isFinite(numericValue)) {
    setFieldError("value", "Enter a valid number."); valid = false;
  }
  if (!unit) { setFieldError("unit", "Enter a unit or display label."); valid = false; }
  if (!location) { setFieldError("location", "Enter the location."); valid = false; }
  if (!valid) {
    document.querySelector(".input-invalid")?.focus();
    return;
  }

  const displayValue = unit.toLowerCase().includes("percent") || unit.includes("%")
    ? `${formatNumber(numericValue)}%`
    : `${formatNumber(numericValue)} ${unit}`;
  const newRecord = {
    id: `local-${Date.now()}`, name, category, value: displayValue,
    numericValue, unit, location, qualifier: "browser-added record"
  };
  savedRecords = [...savedRecords, newRecord];
  localStorage.setItem("wasteWiseAddedRecords", JSON.stringify(savedRecords));
  records = [...originalRecords, ...savedRecords];
  populateCategories(records);
  reportForm.reset();
  searchInput.value = "";
  categoryFilter.value = "all";
  renderRecords();
  document.querySelector("#form-status").textContent = "Record added and saved in this browser.";
});

loadRecords();
