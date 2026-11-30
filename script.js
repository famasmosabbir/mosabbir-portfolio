
let menuToggle = document.getElementById("menuToggle");
let navLinks = document.getElementById("navLinks");

// Mobile menu open and close
menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuToggle.innerHTML = "✕";
        menuToggle.setAttribute("aria-label", "Close menu");
    } else {
        menuToggle.innerHTML = "☰";
        menuToggle.setAttribute("aria-label", "Open menu");
    }
});

// Close menu after clicking a navigation link
let navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {
    item.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.innerHTML = "☰";
        menuToggle.setAttribute("aria-label", "Open menu");
    });
});

// Automatically show current year in footer
let year = document.getElementById("year");
year.textContent = new Date().getFullYear();
