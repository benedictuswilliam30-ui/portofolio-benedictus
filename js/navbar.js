/* =========================================================
   BENEDICTUS WILLIAM PORTFOLIO
   NAVBAR JAVASCRIPT
   ========================================================= */

"use strict";

function initializeNavbar() {
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (!navbar || !menuToggle || !navMenu) return;

  // Mobile menu
  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu",
    );
  });

  // Active page detection
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  navMenu.querySelectorAll(".nav-link").forEach((link) => {
    const isActive = link.dataset.page === currentPage;

    link.classList.toggle("active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }

    link.addEventListener("click", closeMobileMenu);
  });

  // Close menu helper
  function closeMobileMenu() {
    navMenu.classList.remove("open");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  }

  // Close menu when clicking outside
  document.addEventListener("click", (event) => {
    if (!navbar.contains(event.target)) {
      closeMobileMenu();
    }
  });

  // Navbar scroll effect
  function handleScroll() {
    navbar.classList.toggle("scrolled", window.scrollY > 30);
  }

  handleScroll();

  window.addEventListener("scroll", handleScroll, {
    passive: true,
  });

  // Reset mobile menu on desktop resize
  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) {
      closeMobileMenu();
    }
  });
}
