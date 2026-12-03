"use strict";

function createProductCard(product, heading = "h3") {
  const card = document.createElement("article");
  card.classList.add("card");

  const image = document.createElement("img");
  image.src = `images/${product.image}`;
  image.alt = product.title;
  image.width = 320;
  image.height = 250;
  image.loading = "lazy";

  const title = document.createElement(heading);
  title.textContent = product.title;

  const category = document.createElement("p");
  category.classList.add("muted");
  category.textContent = categoryNames[product.category];

  const price = document.createElement("p");
  price.classList.add("price");
  price.textContent = formatPrice(product.price);

  const badge = document.createElement("span");
  badge.classList.add("badge");
  badge.textContent = product.isAvailable ? "В наличии" : "Нет в наличии";
  if (!product.isAvailable) badge.classList.add("unavailable");

  const actions = document.createElement("div");
  actions.classList.add("actions");

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "В корзину";
  button.disabled = !product.isAvailable;
  button.dataset.add = String(product.id);
  button.setAttribute("aria-label", `Добавить ${product.title} в корзину`);
  actions.append(button);

  // The detail page describes the Wave model.
  if (product.id === 1) {
    const link = document.createElement("a");
    link.href = "product.html";
    link.textContent = "Подробнее";
    actions.append(link);
  }

  card.append(image, title, category, price, badge, actions);
  return card;
}

function initCatalog() {
  const grid = document.querySelector("#catalog-grid");
  if (!grid) return;

  const search = document.querySelector("#search");
  const category = document.querySelector("#category");
  const sort = document.querySelector("#sort");
  const available = document.querySelector("#available");
  const count = document.querySelector("#result-count");
  const empty = document.querySelector("#empty");

  function render() {
    const query = search.value.trim().toLocaleLowerCase("ru-RU");

    // Filter first, then sort a copy.
    const filtered = products.filter(product =>
      product.title.toLocaleLowerCase("ru-RU").includes(query) &&
      (category.value === "all" || product.category === category.value) &&
      (!available.checked || product.isAvailable)
    );

    const result = [...filtered];
    if (sort.value === "price-asc") result.sort((a, b) => a.price - b.price);
    if (sort.value === "price-desc") result.sort((a, b) => b.price - a.price);
    if (sort.value === "title") {
      result.sort((a, b) => a.title.localeCompare(b.title, "ru"));
    }

    grid.replaceChildren();
    result.forEach(product => grid.append(createProductCard(product)));
    count.textContent = `Найдено товаров: ${result.length}`;
    empty.hidden = result.length > 0;
  }

  function reset() {
    search.value = "";
    category.value = "all";
    sort.value = "default";
    available.checked = false;
    render();
    search.focus();
  }

  search.addEventListener("input", render);
  category.addEventListener("change", render);
  sort.addEventListener("change", render);
  available.addEventListener("change", render);
  document.querySelector("#reset").addEventListener("click", reset);
  document.querySelector("#empty-reset").addEventListener("click", reset);
  render();
}

function initFeatured() {
  const container = document.querySelector("[data-featured]");
  if (!container) return;
  products.slice(0, 3).forEach(product => {
    container.append(createProductCard(product));
  });
}
