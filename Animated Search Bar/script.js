
// Get HTML elements
const searchContainer = document.getElementById("searchContainer");
const searchForm = document.getElementById("searchForm");
const searchButton = document.getElementById("searchButton");
const searchInput = document.getElementById("searchInput");

// Open search or submit search
searchButton.addEventListener("click", () => {

    // Open search if currently closed
    if (!searchContainer.classList.contains("active")) {
        searchContainer.classList.add("active");
        searchButton.setAttribute("aria-expanded", "true");

        // Focus input when opened
        searchInput.focus();
        return;
    }

    // Submit search if already open
    searchForm.requestSubmit();
});


// Handle form submission (Enter or button click)
searchForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const searchValue = searchInput.value.trim();

    // Prevent empty searches
    if (!searchValue) return;

    console.log("Search value:", searchValue);
});

// Close search when clicking outside
document.addEventListener("click", (event) => {
    const isOutside = !searchContainer.contains(event.target);

    if (isOutside) {
        searchContainer.classList.remove("active");
        searchButton.setAttribute("aria-expanded", "false");

        // clearing the input when clicking outside the search bar
        resetSearchInput();
    }
});

// Close search with Escape key
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && searchContainer.classList.contains("active")) {
        searchContainer.classList.remove("active");
        searchButton.setAttribute("aria-expanded", "false");

        resetSearchInput();
        searchButton.focus();
    }
});

// Reset search input
function resetSearchInput() {
    searchInput.value = "";
}
