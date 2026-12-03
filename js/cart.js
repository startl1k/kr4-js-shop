"use strict";

const CART_KEY = "nord-shop-cart-v1";
let storageWarning = "";
let cart = readCart();

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    if (!Array.isArray(saved)) return [];

    // Validate stored values before use.
    const merged = new Map();
    saved.forEach(item => {
      if (!item || !Number.isInteger(item.id)) return;
      const product = products.find(p => p.id === item.id && p.isAvailable);
      if (!product || !Number.isInteger(item.quantity) || item.quantity < 1) return;
      const quantity = Math.min(99, item.quantity);
      merged.set(item.id, Math.min(99, (merged.get(item.id) || 0) + quantity));
    });
    return [...merged].map(([id, quantity]) => ({ id, quantity }));
  } catch {
    storageWarning = "Сохранение недоступно или данные повреждены. Корзина работает в памяти.";
    return [];
  }
}

function formatPrice(value) {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0
  }).format(value);
}

function notify(text) {
  document.querySelectorAll("[data-shop-status]").forEach(node => {
    node.textContent = text;
  });
}

function persistCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    return true;
  } catch {
    storageWarning = "Корзина изменена, но браузер не разрешил её сохранить.";
    return false;
  }
}

function cartTotal() {
  return cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll("[data-cart-count]").forEach(node => {
    node.textContent = String(count);
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product || !product.isAvailable) return;

  const item = cart.find(row => row.id === id);
  if (item && item.quantity >= 99) {
    notify("Можно добавить не более 99 единиц одного товара.");
    return;
  }
  if (item) item.quantity += 1;
  else cart.push({ id, quantity: 1 });

  const saved = persistCart();
  updateCartCount();
  notify(saved ? `${product.title}: добавлено в корзину.` : storageWarning);
}

let activePromo = false;

function updateCartTotal() {
  const node = document.querySelector("#cart-total");
  if (!node) return;
  const total = cartTotal();
  const discount = activePromo ? Math.round(total * 0.1) : 0;
  node.textContent =
    `Сумма: ${formatPrice(total)}. Скидка: ${formatPrice(discount)}. ` +
    `Итого: ${formatPrice(total - discount)}.`;
}

function renderCart() {
  const list = document.querySelector("#cart-list");
  if (!list) return;
  list.replaceChildren();

  const empty = document.querySelector("#cart-empty");
  const checkout = document.querySelector("#checkout");
  empty.hidden = cart.length > 0;
  checkout.hidden = cart.length === 0;

  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return;

    const row = document.createElement("article");
    row.classList.add("panel", "cart-row");

    const info = document.createElement("div");
    info.classList.add("item-info");
    const title = document.createElement("h2");
    title.textContent = product.title;
    const price = document.createElement("p");
    price.textContent = `${formatPrice(product.price)} за штуку`;
    info.append(title, price);

    const label = document.createElement("label");
    label.textContent = "Количество";
    label.htmlFor = `quantity-${item.id}`;

    const input = document.createElement("input");
    input.id = `quantity-${item.id}`;
    input.type = "number";
    input.min = "1";
    input.max = "99";
    input.step = "1";
    input.value = String(item.quantity);
    input.addEventListener("change", () => {
      const quantity = Number(input.value);
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
        input.value = String(item.quantity);
        notify("Количество должно быть целым числом от 1 до 99.");
        return;
      }
      item.quantity = quantity;
      const saved = persistCart();
      updateCartCount();
      updateCartTotal();
      notify(saved ? "Количество обновлено." : storageWarning);
    });

    const remove = document.createElement("button");
    remove.type = "button";
    remove.classList.add("secondary");
    remove.textContent = "Удалить";
    remove.setAttribute("aria-label", `Удалить ${product.title}`);
    remove.addEventListener("click", () => {
      const index = cart.findIndex(entry => entry.id === item.id);
      cart = cart.filter(entry => entry.id !== item.id);
      const saved = persistCart();
      renderCart();
      updateCartCount();
      notify(saved ? "Товар удалён." : storageWarning);

      // Keep focus near the removed item.
      const buttons = list.querySelectorAll("button");
      const target = buttons[Math.min(index, buttons.length - 1)];
      if (target) target.focus();
      else empty.querySelector("a").focus();
    });

    row.append(info, label, input, remove);
    list.append(row);
  });

  updateCartTotal();
}

function initCart() {
  updateCartCount();
  renderCart();
  if (storageWarning) notify(storageWarning);

  const promoForm = document.querySelector("#promo-form");
  if (promoForm) {
    promoForm.addEventListener("submit", event => {
      event.preventDefault();
      const value = document.querySelector("#promo").value.trim().toUpperCase();
      activePromo = value === "STUDENT10";
      document.querySelector("#promo-status").textContent = activePromo
        ? "Промокод применён: скидка 10%."
        : "Промокод не найден. Попробуйте STUDENT10.";
      updateCartTotal();
    });
  }
}
