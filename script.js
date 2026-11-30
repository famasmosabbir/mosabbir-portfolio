
// ============================
// 1. MOBILE MENU
// ============================

let menuToggle = document.getElementById("menuToggle");
let navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");

        if (navLinks.classList.contains("active")) {
            menuToggle.innerHTML = "✕";
        } else {
            menuToggle.innerHTML = "☰";
        }
    });

    let navItems = navLinks.querySelectorAll("a");

    navItems.forEach(function (item) {
        item.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuToggle.innerHTML = "☰";
        });
    });
}


// ============================
// 2. AUTOMATIC FOOTER YEAR
// ============================

let year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


// ============================
// 3. TYPING EFFECT
// ============================

let typingText = document.getElementById("typingText");

if (typingText) {
    let words = [
        "Software Engineering Student",
        "Aspiring Web Developer",
        "Problem Solver"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {
        let currentWord = words[wordIndex];

        if (deleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        typingText.textContent = currentWord.substring(0, charIndex);

        let speed = deleting ? 45 : 90;

        if (!deleting && charIndex === currentWord.length) {
            deleting = true;
            speed = 1400;
        } else if (deleting && charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            speed = 400;
        }

        setTimeout(typeEffect, speed);
    }

    typeEffect();
}


// ============================
// 4. SCROLL REVEAL ANIMATION
// ============================

let revealElements = document.querySelectorAll(
    ".section-heading, .about-card, .skill-item, .project-card, .contact-box"
);

revealElements.forEach(function (element) {
    element.classList.add("reveal");
});

let observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(function (element) {
    observer.observe(element);
});


// ============================
// 5. BACK TO TOP BUTTON
// ============================

let backToTop = document.getElementById("backToTop");

if (backToTop) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 350) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }
    });

    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
