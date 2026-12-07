/* =========================================================
   ORGANIZATION PAGE JAVASCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initializeOrganizationPage();
});

function initializeOrganizationPage() {
  console.log("Organization page loaded successfully.");

  initializeOrganizationInteractions();
}

/* =========================================================
   ORGANIZATION INTERACTIONS
   ========================================================= */

function initializeOrganizationInteractions() {
  const contributionCards = document.querySelectorAll(".contribution-card");

  contributionCards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.classList.add("is-active");
    });

    card.addEventListener("mouseleave", () => {
      card.classList.remove("is-active");
    });
  });
}
