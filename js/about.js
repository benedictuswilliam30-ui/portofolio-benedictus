/* =========================================================
   ABOUT PAGE JAVASCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initializeAboutPage();
});

function initializeAboutPage() {
  console.log("About page loaded successfully.");

  initializeAboutSmoothScroll();
}

/* =========================================================
   SMOOTH SCROLL
   ========================================================= */

function initializeAboutSmoothScroll() {
  const links = document.querySelectorAll('.about-cta a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") {
        return;
      }

      const target = document.querySelector(targetId);

      if (!target) {
        return;
      }

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  });
}
