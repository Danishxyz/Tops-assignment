
export function initializeTheme() {
    const savedTheme = localStorage.getItem("shelfTheme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark");
    } else {
        document.body.classList.remove("dark");
    }

    updateThemeButton();
}

export function toggleTheme() {
    document.body.classList.toggle("dark");

    const currentTheme = document.body.classList.contains("dark")
        ? "dark"
        : "light";

    localStorage.setItem("shelfTheme", currentTheme);

    updateThemeButton();
}

function updateThemeButton() {
    const themeToggle = document.getElementById("themeToggle");

    if (document.body.classList.contains("dark")) {
        themeToggle.textContent = "Switch to Light Mode";
    } else {
        themeToggle.textContent = "Switch to Dark Mode";
    }
}
