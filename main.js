// Shared interactions for BREW & BLOOM
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector("#menuToggle");
  const primaryNav = document.querySelector("#primaryNav");

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      primaryNav.classList.toggle("is-open", !isOpen);
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        primaryNav.classList.remove("is-open");
      });
    });
  }

  // Keep the cart count consistent across pages. The cart page will use the same key.
  const cartCount = document.querySelector("#cartCount");
  if (cartCount) {
    try {
      const cart = JSON.parse(localStorage.getItem("brewBloomCart")) || [];
      const totalItems = cart.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
      cartCount.textContent = String(totalItems);
    } catch (error) {
      cartCount.textContent = "0";
      console.warn("Cart data could not be read:", error);
    }
  }

  const year = document.querySelector("#currentYear");
  if (year) year.textContent = String(new Date().getFullYear());

  const newsletterForm = document.querySelector("#newsletterForm");
  const newsletterMessage = document.querySelector("#newsletterMessage");

  if (newsletterForm && newsletterMessage) {
    newsletterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      if (!emailInput || !emailInput.checkValidity()) {
        emailInput?.reportValidity();
        return;
      }
      newsletterMessage.textContent = "You're on the list. Thanks for stopping by!";
      newsletterForm.reset();
    });
  }
});
