
// Always open website from the top
if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}

window.addEventListener("load", function () {
    window.scrollTo(0, 0);
});
// 1. Navbar shadow on scroll
const navbar = document.querySelector("header");

window.addEventListener("scroll", function () {
    if (window.scrollY > 30) {
        navbar.style.boxShadow = "0 3px 12px rgba(23, 43, 77, 0.08)";
    } else {
        navbar.style.boxShadow = "none";
    }
});


// 2. Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
        const targetId = this.getAttribute("href");

        if (targetId === "#") {
            event.preventDefault();
            return;
        }

        const target = document.querySelector(targetId);

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});


// 3. Reveal sections when they enter the screen
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

sections.forEach(function (section) {
    section.classList.add("reveal");
    observer.observe(section);
});


// 4. Update footer year automatically
const footerText = document.querySelector("footer p");

if (footerText) {
    footerText.textContent =
        `© ${new Date().getFullYear()} Gaurav Kumar Yadav. All Rights Reserved.`;
}
