function toggleMode() {
    document.body.classList.toggle("dark-mode");

    const button = document.getElementById("modeButton");

    if (document.body.classList.contains("dark-mode")) {
        button.textContent = "☀️ Light Mode";
    } else {
        button.textContent = "🌙 Dark Mode";
    }
}