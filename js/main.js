"use strict";

initCart();
initCatalog();
initFeatured();
initForms();

// Handle clicks from current and future cards.
document.addEventListener("click", event => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest("[data-add]");
  if (!button || button.disabled) return;
  addToCart(Number(button.dataset.add));
});
