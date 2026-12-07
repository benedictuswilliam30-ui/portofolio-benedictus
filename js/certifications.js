/* =========================================
   CERTIFICATIONS PAGE
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  // =====================================
  // CATEGORY FILTER
  // =====================================

  const filterButtons = document.querySelectorAll(".filter-button");
  const certificateCards = document.querySelectorAll(".certificate-card");
  const emptyState = document.querySelector("#certificate-empty");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.filter;

      // Update active button
      filterButtons.forEach((item) => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      let visibleCount = 0;

      // Filter certificate cards
      certificateCards.forEach((card) => {
        const cardCategory = card.dataset.category;

        const shouldShow =
          selectedCategory === "all" || cardCategory === selectedCategory;

        card.classList.toggle("hidden", !shouldShow);

        if (shouldShow) {
          visibleCount++;
        }
      });

      // Show empty state if no cards are available
      if (emptyState) {
        emptyState.classList.toggle("visible", visibleCount === 0);
      }
    });
  });

  // =====================================
  // CERTIFICATE LIGHTBOX
  // =====================================

  const imageButtons = document.querySelectorAll(".certificate-image-button");

  const lightbox = document.querySelector("#certificate-lightbox");
  const lightboxImage = document.querySelector("#lightbox-image");
  const lightboxTitle = document.querySelector("#lightbox-title");
  const closeButton = document.querySelector("#lightbox-close");

  // Open lightbox
  imageButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const imagePath = button.dataset.image;
      const imageTitle = button.dataset.title;

      if (!imagePath || !lightbox || !lightboxImage) {
        return;
      }

      lightboxImage.src = imagePath;
      lightboxImage.alt = imageTitle || "Certificate preview";

      if (lightboxTitle) {
        lightboxTitle.textContent = imageTitle || "";
      }

      lightbox.classList.add("active");
      lightbox.setAttribute("aria-hidden", "false");

      document.body.classList.add("lightbox-open");
    });
  });

  // Close lightbox function
  function closeLightbox() {
    if (!lightbox) {
      return;
    }

    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");

    document.body.classList.remove("lightbox-open");

    if (lightboxImage) {
      lightboxImage.src = "";
    }
  }

  // Close using X button
  if (closeButton) {
    closeButton.addEventListener("click", closeLightbox);
  }

  // Close by clicking outside the image
  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  // Close using Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox?.classList.contains("active")) {
      closeLightbox();
    }
  });

  // =====================================
  // SMOOTH SCROLL
  // =====================================

  const scrollLink = document.querySelector(".certifications-scroll");

  if (scrollLink) {
    scrollLink.addEventListener("click", (event) => {
      event.preventDefault();

      const target = document.querySelector("#certificate-gallery");

      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  }
});
