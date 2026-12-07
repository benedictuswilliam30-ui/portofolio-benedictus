/* =========================================
   ACADEMIC JOURNEY PAGE
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const scrollLink = document.querySelector(".journey-scroll");

  if (scrollLink) {
    scrollLink.addEventListener("click", (event) => {
      event.preventDefault();

      const target = document.querySelector("#semester-timeline");

      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  }
});
