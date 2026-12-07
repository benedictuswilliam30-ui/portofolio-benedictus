/* =========================================================
   BENEDICTUS WILLIAM PORTFOLIO
   GLOBAL JAVASCRIPT
   ========================================================= */

"use strict";

document.addEventListener("DOMContentLoaded", async () => {
  await loadSharedComponents();

  // Initialize shared features after components load
  if (typeof initializeNavbar === "function") {
    initializeNavbar();
  }

  initializeGlobalFeatures();
});

/* 01. LOAD SHARED COMPONENTS */
async function loadSharedComponents() {
  const components = [
    {
      id: "navbar-placeholder",
      file: "../components/navbar.html",
    },
    {
      id: "footer-placeholder",
      file: "../components/footer.html",
    },
  ];

  const results = await Promise.allSettled(
    components.map(async (component) => {
      const placeholder = document.getElementById(component.id);

      if (!placeholder) return;

      const response = await fetch(component.file);

      if (!response.ok) {
        throw new Error(`Failed to load ${component.file}`);
      }

      placeholder.innerHTML = await response.text();
    }),
  );

  results.forEach((result, index) => {
    if (result.status === "rejected") {
      console.error(
        `Component loading error (${components[index].id}):`,
        result.reason,
      );
    }
  });
}

/* 02. GLOBAL FEATURES */
function initializeGlobalFeatures() {
  updateCurrentYear();
  initializeScrollReveal();
  initializeBackToTop();
}

/* 03. CURRENT YEAR */
function updateCurrentYear() {
  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });
}

/* 04. SCROLL REVEAL */
function initializeScrollReveal() {
  const revealElements = document.querySelectorAll("[data-reveal]");

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((element) => {
      element.classList.add("is-visible");
    });

    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");

          currentObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    },
  );

  revealElements.forEach((element) => observer.observe(element));
}

/* 05. BACK TO TOP */
function initializeBackToTop() {
  const button = document.querySelector("[data-back-to-top]");

  if (!button) return;

  window.addEventListener(
    "scroll",
    () => {
      button.classList.toggle("is-visible", window.scrollY > 400);
    },
    { passive: true },
  );

  button.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}
