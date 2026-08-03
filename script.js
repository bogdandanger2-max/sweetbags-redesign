const products = [
  {
    id: "64053", category: "small", size: "S · XS", brand: "Impreza", color: "чёрный",
    title: "Impreza 50019 — чёрный", material: "100% полипропилен", feature: "Расширение объёма",
    price: 3990, oldPrice: 6890, image: "assets/products/64053.jpg", palette: ["#171817", "#4d6d74", "#bda994", "#77cdc7"], colors: 8,
    description: "Компактная модель с расширением, кодовым замком и четырьмя спаренными колёсами. Подходит для коротких поездок."
  },
  {
    id: "64017", category: "small", size: "S · XS", brand: "Impreza", color: "мятный",
    title: "Impreza 50019 — мятный", material: "100% полипропилен", feature: "Расширение объёма",
    price: 3990, oldPrice: 6890, image: "assets/products/64017.jpg", palette: ["#77d8d1", "#171817", "#e7c6b8", "#7b75a1"], colors: 8,
    description: "Чемодан из полипропилена с телескопической ручкой, кодовым замком и четырьмя спаренными колёсами."
  },
  {
    id: "75858", category: "small", size: "S · XS", brand: "Sweetbags", color: "тёмно-зелёный",
    title: "Панцирь 50066 — тёмно-зелёный", material: "Полипропилен", feature: "Ударопрочный корпус",
    price: 3990, oldPrice: 6890, image: "assets/products/75858.jpg", palette: ["#30493f", "#a99076", "#7fabc4", "#dba2a0"], colors: 7,
    description: "Маленький пластиковый чемодан с рельефным корпусом, расширением и колёсами для маневрирования на 360°."
  },
  {
    id: "77035", category: "small", size: "S · XS", brand: "Sweetbags", color: "голубой",
    title: "Панцирь 50066 — голубой", material: "Полипропилен", feature: "Ударопрочный корпус",
    price: 3990, oldPrice: 6890, image: "assets/products/77035.jpg", palette: ["#9bcfe3", "#30493f", "#c9b799", "#dba2a0"], colors: 7,
    description: "Компактный чемодан из полипропилена с кодовым замком и расширением. Яркий цвет легко заметить на ленте."
  },
  {
    id: "75866", category: "medium", size: "M", brand: "Sweetbags", color: "тёмно-зелёный",
    title: "Панцирь 50066 M+ — тёмно-зелёный", material: "Полипропилен", feature: "Средний размер",
    price: 4690, oldPrice: 7890, image: "assets/products/75866.jpg", palette: ["#30493f", "#7fabc4", "#dba2a0", "#8b7295"], colors: 7,
    description: "Средний чемодан с расширением и рельефным корпусом. Универсальный размер для отпуска или поездки вдвоём."
  },
  {
    id: "71428", category: "medium", size: "M", brand: "Impreza", color: "серо-зелёный",
    title: "Impreza Waterproof 50015 — серо-зелёный", material: "Текстиль", feature: "Влагостойкая ткань",
    price: 4890, oldPrice: 8490, image: "assets/products/71428.jpg", palette: ["#303532", "#5d6470", "#393839"], colors: 3,
    description: "Текстильная модель серии Waterproof с наружными карманами и четырьмя колёсами. Удобно держать мелочи под рукой."
  },
  {
    id: "77073", category: "medium", size: "M", brand: "Sweetbags", color: "чёрный",
    title: "Slick 50078 M+ — чёрный", material: "Полипропилен", feature: "Расширение объёма",
    price: 5290, oldPrice: 7890, image: "assets/products/77073.jpg", palette: ["#171817", "#9c7776", "#6c797e"], colors: 5,
    description: "Лаконичный чемодан среднего размера из полипропилена. Предусмотрены расширение и кодовый замок."
  },
  {
    id: "74113", category: "medium", size: "M", brand: "King of King", color: "ярко-зелёный",
    title: "Atlantic 50071 M+ — ярко-зелёный", material: "ABS-пластик", feature: "Съёмные колёса",
    price: 3290, oldPrice: 4290, image: "assets/products/74113.jpg", palette: ["#79b65f", "#30493f", "#212121", "#c99a91"], colors: 6,
    description: "Средний чемодан из ABS-пластика со съёмными колёсами. Практичный вариант для путешествий с багажом."
  },
  {
    id: "75825", category: "large", size: "L · XL", brand: "Sweetbags", color: "чайная роза",
    title: "Панцирь 50066 XL — чайная роза", material: "Полипропилен", feature: "Большой размер",
    price: 5490, oldPrice: 8890, image: "assets/products/75825.jpg", palette: ["#d78f87", "#30493f", "#9acde2", "#8b7295"], colors: 7,
    description: "Большой чемодан с расширением, кодовым замком и четырьмя колёсами. Для долгих поездок и семейного багажа."
  },
  {
    id: "77017", category: "large", size: "L · XL", brand: "Sweetbags", color: "голубой",
    title: "Панцирь 50066 XL — голубой", material: "Полипропилен", feature: "Большой размер",
    price: 5490, oldPrice: 8890, image: "assets/products/77017.jpg", palette: ["#9acde2", "#30493f", "#d78f87", "#8b7295"], colors: 7,
    description: "Вместительный полипропиленовый чемодан с рельефным корпусом и расширением для объёмного багажа."
  },
  {
    id: "75716", category: "large", size: "L · XL", brand: "Sweetbags", color: "фиолетовый",
    title: "Панцирь 50066 XL — фиолетовый", material: "Полипропилен", feature: "Большой размер",
    price: 5490, oldPrice: 8890, image: "assets/products/75716.jpg", palette: ["#7f668b", "#30493f", "#9acde2", "#d78f87"], colors: 7,
    description: "Вместительная модель из полипропилена. Четыре поворотных колеса и телескопическая ручка упрощают дорогу."
  },
  {
    id: "75290", category: "large", size: "L · XL", brand: "Sweetbags", color: "сиреневый",
    title: "Beam 50074 XL — сиреневый", material: "Полипропилен", feature: "Кодовый замок",
    price: 5490, oldPrice: 8890, image: "assets/products/75290.jpg", palette: ["#a592bd", "#293b55", "#c4b49b", "#383939"], colors: 9,
    description: "Большой чемодан серии Beam с рельефным корпусом, кодовым замком и четырьмя колёсами."
  }
];

const money = value => `${new Intl.NumberFormat("ru-RU").format(value)} ₽`;
const discount = product => Math.round((1 - product.price / product.oldPrice) * 100);
const productGrid = document.querySelector("#product-grid");
const filterButtons = [...document.querySelectorAll(".filter-tab")];
const sortSelect = document.querySelector("#catalog-sort");
const materialFilter = document.querySelector("#material-filter");
const priceMinInput = document.querySelector("#price-min");
const priceMaxInput = document.querySelector("#price-max");
const priceMinOutput = document.querySelector("#price-min-output");
const priceMaxOutput = document.querySelector("#price-max-output");
const priceRangeSliders = document.querySelector(".price-range-sliders");
const searchInput = document.querySelector("#catalog-search");
const searchClear = document.querySelector(".catalog-search-clear");
const searchStatus = document.querySelector("#search-status");
const catalogTotal = document.querySelector("#catalog-total");
const filterReset = document.querySelector("#filter-reset");
let activeFilter = "all";
let searchQuery = "";
let currentProduct = null;
let toastTimer;

function productCard(product) {
  const colorDots = product.palette.slice(0, 4).map(color => `<span class="color-dot" style="background:${color}"></span>`).join("");
  return `
    <article class="product-card" data-product-id="${product.id}">
      <div class="product-image-wrap" data-quick-view="${product.id}" tabindex="0" role="button" aria-label="Быстрый просмотр: ${product.title}">
        <span class="sale-badge">−${discount(product)}%</span>
        <img src="${product.image}" alt="${product.title}" loading="lazy">
        <button class="quick-view" type="button" aria-label="Быстрый просмотр" data-quick-view="${product.id}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>
        </button>
      </div>
      <div class="product-info">
        <div class="product-meta"><span>${product.brand} · ${product.size}</span><span class="stock">В наличии</span></div>
        <h3 class="product-title">${product.title}</h3>
        <div class="color-row" aria-label="Доступные цвета">${colorDots}<span class="more-colors">+${Math.max(product.colors - 4, 1)} цветов</span></div>
        <div class="product-bottom">
          <div class="price-block"><strong>${money(product.price)}</strong><span class="old-price">${money(product.oldPrice)}</span></div>
          <button class="add-cart" type="button" data-add-cart="${product.id}" aria-label="Добавить ${product.title} в корзину">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16l-1 13H5L4 7Z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/></svg>
          </button>
        </div>
      </div>
    </article>`;
}

function visibleProducts() {
  const normalized = searchQuery.trim().toLowerCase();
  let result = products.filter(product => {
    const matchesSize = activeFilter === "all" || product.category === activeFilter;
    const normalizedMaterial = product.material.toLowerCase();
    const matchesMaterial = materialFilter.value === "all" || normalizedMaterial.includes(materialFilter.value);
    const matchesPrice = product.price >= Number(priceMinInput.value) && product.price <= Number(priceMaxInput.value);
    const haystack = `${product.title} ${product.material} ${product.color} ${product.brand} ${product.size}`.toLowerCase();
    return matchesSize && matchesMaterial && matchesPrice && (!normalized || haystack.includes(normalized));
  });

  if (sortSelect.value === "price-asc") result.sort((a, b) => a.price - b.price);
  if (sortSelect.value === "price-desc") result.sort((a, b) => b.price - a.price);
  return result;
}

function renderProducts() {
  const result = visibleProducts();
  productGrid.innerHTML = result.length
    ? result.map(productCard).join("")
    : `<div class="catalog-empty">По выбранным параметрам моделей не найдено. Измените фильтры или сбросьте их.</div>`;
  catalogTotal.textContent = `${result.length} из ${products.length} моделей`;
  searchClear.hidden = searchQuery.length === 0;
  const priceChanged = priceMinInput.value !== priceMinInput.min || priceMaxInput.value !== priceMaxInput.max;
  const filtersApplied = activeFilter !== "all" || materialFilter.value !== "all" || priceChanged || searchQuery;
  filterReset.disabled = !filtersApplied && sortSelect.value === "popular";
  if (searchQuery) {
    searchStatus.textContent = result.length
      ? `По запросу «${searchQuery}» найдено: ${result.length}`
      : `По запросу «${searchQuery}» ничего не найдено.`;
  } else {
    searchStatus.textContent = filtersApplied ? `По выбранным фильтрам показано: ${result.length}` : `Показаны все ${products.length} моделей`;
  }
}

function setFilter(filter, shouldScroll = false) {
  if (shouldScroll) {
    searchQuery = "";
    searchInput.value = "";
    materialFilter.value = "all";
    priceMinInput.value = priceMinInput.min;
    priceMaxInput.value = priceMaxInput.max;
    syncPriceRange();
  }
  activeFilter = filter;
  filterButtons.forEach(button => button.classList.toggle("is-active", button.dataset.filter === filter));
  renderProducts();
  if (shouldScroll) document.querySelector("#catalog").scrollIntoView({ behavior: "smooth", block: "start" });
}

filterButtons.forEach(button => button.addEventListener("click", () => setFilter(button.dataset.filter)));
sortSelect.addEventListener("change", renderProducts);
materialFilter.addEventListener("change", renderProducts);
priceMinInput.addEventListener("input", () => {
  syncPriceRange("min");
  renderProducts();
});
priceMaxInput.addEventListener("input", () => {
  syncPriceRange("max");
  renderProducts();
});
document.querySelectorAll("[data-filter-target]").forEach(button => button.addEventListener("click", () => setFilter(button.dataset.filterTarget, true)));
document.querySelectorAll("[data-footer-filter]").forEach(link => link.addEventListener("click", () => setFilter(link.dataset.footerFilter, true)));

searchInput.addEventListener("input", event => {
  searchQuery = event.target.value;
  renderProducts();
});
searchClear.addEventListener("click", () => {
  searchInput.value = "";
  searchQuery = "";
  renderProducts();
  searchInput.focus();
});
filterReset.addEventListener("click", () => {
  activeFilter = "all";
  searchQuery = "";
  searchInput.value = "";
  materialFilter.value = "all";
  priceMinInput.value = priceMinInput.min;
  priceMaxInput.value = priceMaxInput.max;
  sortSelect.value = "popular";
  syncPriceRange();
  filterButtons.forEach(button => button.classList.toggle("is-active", button.dataset.filter === "all"));
  renderProducts();
});

function syncPriceRange(changedHandle) {
  const limitMin = Number(priceMinInput.min);
  const limitMax = Number(priceMaxInput.max);
  const step = Number(priceMinInput.step);
  let selectedMin = Number(priceMinInput.value);
  let selectedMax = Number(priceMaxInput.value);

  if (selectedMin >= selectedMax) {
    if (changedHandle === "min") selectedMin = selectedMax - step;
    else selectedMax = selectedMin + step;
  }

  priceMinInput.value = String(Math.max(limitMin, selectedMin));
  priceMaxInput.value = String(Math.min(limitMax, selectedMax));
  priceMinOutput.textContent = `от ${money(Number(priceMinInput.value))}`;
  priceMaxOutput.textContent = `до ${money(Number(priceMaxInput.value))}`;

  const span = limitMax - limitMin;
  const start = ((Number(priceMinInput.value) - limitMin) / span) * 100;
  const end = ((Number(priceMaxInput.value) - limitMin) / span) * 100;
  priceRangeSliders.style.setProperty("--range-from", `${start}%`);
  priceRangeSliders.style.setProperty("--range-to", `${end}%`);
}

const mainNav = document.querySelector(".main-nav");
const menuToggle = document.querySelector(".menu-toggle");
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!open));
  mainNav.classList.toggle("is-open", !open);
});
mainNav.addEventListener("click", event => {
  if (event.target.matches("a")) {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

const productDialog = document.querySelector("#product-dialog");
const productDialogContent = document.querySelector("#product-dialog-content");
function openProduct(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;
  currentProduct = product;
  productDialogContent.innerHTML = `
    <div class="dialog-image"><span class="sale-badge">−${discount(product)}%</span><img src="${product.image}" alt="${product.title}"></div>
    <div class="dialog-info">
      <div class="product-meta"><span>${product.brand} · ${product.size}</span><span class="stock">В наличии</span></div>
      <h2>${product.title}</h2>
      <p>${product.description}</p>
      <div class="dialog-specs">
        <div><span>Материал</span><strong>${product.material}</strong></div>
        <div><span>Размер</span><strong>${product.size}</strong></div>
        <div><span>Цвет</span><strong>${product.color}</strong></div>
        <div><span>Особенность</span><strong>${product.feature}</strong></div>
      </div>
      <div class="dialog-price">
        <div class="price-block"><strong>${money(product.price)}</strong><span class="old-price">${money(product.oldPrice)}</span></div>
        <button class="button button-accent" type="button" data-dialog-add="${product.id}">Добавить в корзину</button>
      </div>
    </div>`;
  productDialog.showModal();
  document.body.classList.add("is-locked");
}
function closeDialog(dialog) {
  if (dialog.open) dialog.close();
  document.body.classList.remove("is-locked");
}
productGrid.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add-cart]");
  if (addButton) {
    addToCart(addButton.dataset.addCart);
    return;
  }
  const quickTarget = event.target.closest("[data-quick-view]");
  if (quickTarget) openProduct(quickTarget.dataset.quickView);
});
productGrid.addEventListener("keydown", event => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-quick-view]")) {
    event.preventDefault();
    openProduct(event.target.dataset.quickView);
  }
});
productDialog.addEventListener("click", event => {
  if (event.target === productDialog) closeDialog(productDialog);
  const addButton = event.target.closest("[data-dialog-add]");
  if (addButton) {
    addToCart(addButton.dataset.dialogAdd);
    closeDialog(productDialog);
    openCart();
  }
});

let cart = [];
try {
  const saved = JSON.parse(localStorage.getItem("sweetbags-cart") || "[]");
  cart = saved.filter(id => products.some(product => product.id === id));
} catch (_) {
  cart = [];
}
const cartDrawer = document.querySelector(".cart-drawer");
const drawerBackdrop = document.querySelector(".drawer-backdrop");
const cartItems = document.querySelector("#cart-items");
const cartEmpty = document.querySelector("#cart-empty");
const cartSummary = document.querySelector("#cart-summary");
const cartTotal = document.querySelector("#cart-total");

function saveCart() {
  try { localStorage.setItem("sweetbags-cart", JSON.stringify(cart)); } catch (_) { /* storage can be unavailable */ }
}
function showToast(message) {
  const toast = document.querySelector(".toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
}
function addToCart(id) {
  if (cart.includes(id)) {
    showToast("Этот чемодан уже в корзине");
    return;
  }
  cart.push(id);
  saveCart();
  renderCart();
  showToast("Товар добавлен в корзину");
}
function removeFromCart(id) {
  cart = cart.filter(item => item !== id);
  saveCart();
  renderCart();
}
function renderCart() {
  const items = cart.map(id => products.find(product => product.id === id)).filter(Boolean);
  document.querySelectorAll(".cart-count").forEach(counter => counter.textContent = String(items.length));
  cartItems.innerHTML = items.map(product => `
    <div class="cart-item">
      <img src="${product.image}" alt="${product.title}">
      <div class="cart-item-info"><strong>${product.title}</strong><span>${money(product.price)}</span></div>
      <button class="cart-item-remove" type="button" data-remove-cart="${product.id}" aria-label="Удалить ${product.title}">×</button>
    </div>`).join("");
  cartEmpty.hidden = items.length > 0;
  cartSummary.classList.toggle("is-visible", items.length > 0);
  cartTotal.textContent = money(items.reduce((total, product) => total + product.price, 0));
}
function openCart() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  drawerBackdrop.classList.add("is-open");
  document.body.classList.add("is-locked");
  cartDrawer.querySelector(".drawer-close").focus();
}
function closeCart() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  drawerBackdrop.classList.remove("is-open");
  document.body.classList.remove("is-locked");
}
document.querySelectorAll(".cart-button").forEach(button => button.addEventListener("click", openCart));
document.querySelectorAll("[data-close-cart]").forEach(button => button.addEventListener("click", () => {
  closeCart();
  if (button.hasAttribute("data-scroll-catalog")) document.querySelector("#catalog").scrollIntoView({ behavior: "smooth" });
}));
cartItems.addEventListener("click", event => {
  const button = event.target.closest("[data-remove-cart]");
  if (button) removeFromCart(button.dataset.removeCart);
});

const callbackDialog = document.querySelector("#callback-dialog");
const callbackForm = document.querySelector("#callback-form");
function openCallback(order = false) {
  closeCart();
  callbackForm.reset();
  callbackForm.style.display = "grid";
  callbackDialog.querySelector(".form-success").classList.remove("is-visible");
  callbackDialog.querySelector("h2").textContent = order ? "Оформим ваш заказ" : "Поможем выбрать чемодан";
  callbackDialog.querySelector(".form-dialog-content > p").textContent = order
    ? "Оставьте номер — менеджер подтвердит товары, доставку и способ оплаты."
    : "Оставьте номер — консультант уточнит маршрут, размер и удобный способ доставки.";
  callbackDialog.showModal();
  document.body.classList.add("is-locked");
}
document.querySelectorAll(".callback-open").forEach(button => button.addEventListener("click", () => openCallback(false)));
document.querySelector(".order-open").addEventListener("click", () => openCallback(true));
document.querySelectorAll("[data-dialog-close]").forEach(button => button.addEventListener("click", () => closeDialog(button.closest("dialog"))));
callbackDialog.addEventListener("click", event => { if (event.target === callbackDialog) closeDialog(callbackDialog); });
document.querySelectorAll("dialog").forEach(dialog => dialog.addEventListener("close", () => document.body.classList.remove("is-locked")));

const phoneInput = callbackForm.querySelector("input[name='phone']");
phoneInput.addEventListener("input", event => {
  let digits = event.target.value.replace(/\D/g, "");
  if (digits.startsWith("8")) digits = `7${digits.slice(1)}`;
  if (!digits.startsWith("7") && digits.length) digits = `7${digits}`;
  digits = digits.slice(0, 11);
  const parts = [];
  if (digits.length) parts.push("+7");
  if (digits.length > 1) parts.push(` (${digits.slice(1, 4)}` + (digits.length >= 4 ? ")" : ""));
  if (digits.length > 4) parts.push(` ${digits.slice(4, 7)}`);
  if (digits.length > 7) parts.push(`-${digits.slice(7, 9)}`);
  if (digits.length > 9) parts.push(`-${digits.slice(9, 11)}`);
  event.target.value = parts.join("");
  event.target.classList.remove("is-invalid");
});
callbackForm.addEventListener("submit", event => {
  event.preventDefault();
  const digits = phoneInput.value.replace(/\D/g, "");
  if (digits.length !== 11) {
    phoneInput.classList.add("is-invalid");
    phoneInput.focus();
    return;
  }
  callbackForm.style.display = "none";
  callbackDialog.querySelector(".form-success").classList.add("is-visible");
});

document.querySelectorAll(".accordion-trigger").forEach(trigger => trigger.addEventListener("click", () => {
  const willOpen = trigger.getAttribute("aria-expanded") !== "true";
  document.querySelectorAll(".accordion-trigger").forEach(item => item.setAttribute("aria-expanded", "false"));
  trigger.setAttribute("aria-expanded", String(willOpen));
}));

document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  if (cartDrawer.classList.contains("is-open")) closeCart();
});

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .09, rootMargin: "0px 0px -35px" });
  revealItems.forEach(item => observer.observe(item));
  window.setTimeout(() => revealItems.forEach(item => item.classList.add("is-visible")), 1200);
} else {
  revealItems.forEach(item => item.classList.add("is-visible"));
}

syncPriceRange();
renderProducts();
renderCart();
