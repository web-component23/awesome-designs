// Get HTML elements
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem("theme") || "light";

root.setAttribute("data-theme", savedTheme);
updateToggle(savedTheme);

// Toggle theme
themeToggle.addEventListener("click", () => {
    const currentTheme = root.getAttribute("data-theme");
    const newTheme = currentTheme === "light" ? "dark" : "light";

    root.setAttribute("data-theme", newTheme);

    localStorage.setItem("theme", newTheme);

    updateToggle(newTheme);
});

// Update accessibility
function updateToggle(theme) {
    const isDark = theme === "dark";

    themeToggle.setAttribute("aria-pressed", isDark);
    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );
}