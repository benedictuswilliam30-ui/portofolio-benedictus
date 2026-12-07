/* =========================================================
   BENEDICTUS WILLIAM PORTFOLIO
   HOME PAGE JAVASCRIPT
   ========================================================= */

"use strict";

/* 01. INITIALIZE HOME PAGE */
document.addEventListener("DOMContentLoaded", () => {
  initializeHeroAnimation();
  initializeProjectCardInteractions();
});

/* 02. HERO ANIMATION */
function initializeHeroAnimation() {
  const heroVisual = document.querySelector(".hero-visual");

  if (!heroVisual) return;

  // Disable parallax on touch devices and reduced-motion users
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const hasFinePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)",
  ).matches;

  if (prefersReducedMotion || !hasFinePointer) return;

  heroVisual.addEventListener("mousemove", (event) => {
    const rect = heroVisual.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const moveX = (event.clientX - centerX) / 30;
    const moveY = (event.clientY - centerY) / 30;

    const profileCard = heroVisual.querySelector(".profile-card");

    if (profileCard) {
      profileCard.style.transform = `translate(${moveX}px, ${moveY}px)`;
    }
  });

  heroVisual.addEventListener("mouseleave", () => {
    const profileCard = heroVisual.querySelector(".profile-card");

    if (profileCard) {
      profileCard.style.transform = "";
    }
  });
}

/* 03. PROJECT CARD INTERACTIONS */
function initializeProjectCardInteractions() {
  const projectCards = document.querySelectorAll(".project-card");

  projectCards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.classList.add("project-card-active");
    });

    card.addEventListener("mouseleave", () => {
      card.classList.remove("project-card-active");
    });
  });
}
