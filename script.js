
/* ======================================
   ABOUT DROPDOWN (ONLY ONE OPEN)
====================================== */
const aboutCards = document.querySelectorAll(".about-card");

aboutCards.forEach(card => {
  card.addEventListener("click", () => {

    aboutCards.forEach(c => {
      if (c !== card) c.classList.remove("active");
    });

    card.classList.toggle("active");
  });
});


/* ======================================
   PROJECT DROPDOWN (ONLY ONE OPEN)
====================================== */
const projectItems = document.querySelectorAll(".project-item");

projectItems.forEach(item => {
  item.addEventListener("click", (e) => {

    // Prevent GitHub icon click from opening dropdown
    if (e.target.closest("a")) return;

    projectItems.forEach(p => {
      if (p !== item) p.classList.remove("active");
    });

    item.classList.toggle("active");
  });
});


/* ======================================
   HAMBURGER MENU (MOBILE)
====================================== */
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}


/* ======================================
   CLOSE NAV ON LINK CLICK
====================================== */
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});


/* ======================================
   SCROLL REVEAL (FADE-IN SECTIONS)
====================================== */
const sections = document.querySelectorAll(".section");

function revealSections() {
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();

    if (rect.top < window.innerHeight - 100) {
      section.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealSections);
window.addEventListener("load", revealSections);


/* ======================================
   3D TILT EFFECT
====================================== */
const tiltElements = document.querySelectorAll(".card, .project-item, .cert-card");

tiltElements.forEach(el => {

  el.addEventListener("mousemove", (e) => {
    const rect = el.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = -(y - centerY) / 15;
    const rotateY = (x - centerX) / 15;

    el.style.transform =
      `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
  });

  el.addEventListener("mouseleave", () => {
    el.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
  });

});


/* ======================================
   AUTO YEAR (FOOTER)
====================================== */
const year = new Date().getFullYear();
const footerText = document.getElementById("copyright");

if (footerText) {
  footerText.innerText = `© ${year} Ryan Antao. All Rights Reserved.`;
}