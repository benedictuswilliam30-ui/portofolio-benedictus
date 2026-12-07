/* =========================================
   PROJECTS PAGE JAVASCRIPT
   Benedictus William Portfolio
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const scrollLinks = document.querySelectorAll('.projects-scroll[href^="#"]');

  scrollLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        event.preventDefault();

        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
});
