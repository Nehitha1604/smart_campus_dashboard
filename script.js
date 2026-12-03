
// Get HTML elements
let body = document.body;
let button = document.getElementById("themeBtn");

// Get saved theme
let savedTheme = localStorage.getItem("theme");

// Apply saved theme
if (savedTheme === "dark" || savedTheme === "light") {
    body.setAttribute("data-theme", savedTheme);
}

// Update button text
function updateButton() {

    if (body.getAttribute("data-theme") === "dark") {
        button.innerHTML = "☀️ Light Mode";
        button.setAttribute("aria-label", "Switch to light mode");
        button.setAttribute("aria-pressed", "true");
    } else {
        button.innerHTML = "🌙 Dark Mode";
        button.setAttribute("aria-label", "Switch to dark mode");
        button.setAttribute("aria-pressed", "false");
    }
}

// Toggle Theme
function toggleTheme() {

    if (body.getAttribute("data-theme") === "light") {
        body.setAttribute("data-theme", "dark");
    } else {
        body.setAttribute("data-theme", "light");
    }

    // Save selected theme
    localStorage.setItem(
        "theme",
        body.getAttribute("data-theme")
    );

    updateButton();
}

// Button Click Event
button.addEventListener("click", toggleTheme);

// Set initial button text
updateButton();
