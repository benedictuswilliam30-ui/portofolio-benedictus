document.addEventListener("DOMContentLoaded", () => {
  // Smooth scrolling untuk link yang mengarah ke bagian halaman
  const contactLinks = document.querySelectorAll('.contact-scroll[href^="#"]');

  contactLinks.forEach((link) => {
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
