/* ==========================================================================
   Cadeneta · PEC 6 · Proyecto con IA
   JavaScript Vanilla (ES6+) — enlazado en el <head> con defer
   Estados visuales solo con classList · Texto solo con textContent
   ========================================================================== */

// 1. CONSTANTS (const)
const header = document.querySelector(".header");
const menuToggle = document.querySelector(".header__menu-toggle");
const searchToggle = document.querySelector(".search-toggle");
const searchInput = document.querySelector(".search__input");

const heroVideo = document.querySelector(".hero__video");
const heroPauseButton = document.querySelector(".hero__pause");

const carouselTrack = document.querySelector(".carousel__track");
const carouselPrev = document.querySelector(".carousel__control--prev");
const carouselNext = document.querySelector(".carousel__control--next");

const tabs = document.querySelectorAll(".tabs__tab");
const catalogPanel = document.querySelector(".catalog__panel");
const catalogGroups = document.querySelectorAll(".catalog__group");
const catalogStatus = document.querySelector(".catalog__status");
const catalogCards = document.querySelectorAll(".catalog__grid .product-card");
const searchQuery = new URLSearchParams(window.location.search).get("q");

const CART_STORAGE_KEY = "cadeneta-cart";
const cartToggle = document.querySelector(".cart-toggle");
const cartCount = document.querySelector(".cart-toggle__count");
const cartPanel = document.querySelector(".cart");
const cartClose = document.querySelector(".cart__close");
const cartList = document.querySelector(".cart__list");
const cartEmpty = document.querySelector(".cart__empty");
const cartTotal = document.querySelector(".cart__total-value");
const cartCheckout = document.querySelector(".cart__checkout");
const cartMessage = document.querySelector(".cart__message");
const overlay = document.querySelector(".overlay");
const productButtons = document.querySelectorAll(".product-card__button");

const trackingModal = document.querySelector(".modal");
const trackingClose = document.querySelector(".modal__close");
const trackingProduct = document.querySelector(".modal__product");
const trackingDate = document.querySelector(".modal__date");
const trackingSteps = document.querySelectorAll(".tracking__step");
const orderButtons = document.querySelectorAll(".order-card__button");

const contactForm = document.querySelector(".contact-form");
const authTitle = document.querySelector(".auth__title");
const authViews = document.querySelectorAll(".auth__view");
const authSwitchButtons = document.querySelectorAll(".auth__view [data-target]");
const authForms = document.querySelectorAll(".auth-form");

const STATUS_LABELS = ["Pedido recibido", "En preparación", "Enviado", "Entregado"];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FOCUSABLE_SELECTOR = "a[href], button:not([disabled]), input, textarea, select, [tabindex='0']";

// 2. VARIABLES (let)
let isMenuOpen = false;
let isSearchOpen = false;
let isVideoPaused = false;
let isCartOpen = false;
let isModalOpen = false;
let cart = [];
let lastFocusedElement = null;

// 3. FUNCTIONS (function)

/* --- Menú móvil --- */
function menuToggleHandler() {
  isMenuOpen = !isMenuOpen;
  header.classList.toggle("header--menu-open", isMenuOpen);
  menuToggle.setAttribute("aria-expanded", String(isMenuOpen));
  menuToggle.setAttribute("aria-label", isMenuOpen ? "Cerrar menú" : "Abrir menú");
  menuToggle.setAttribute("title", isMenuOpen ? "Cerrar menú" : "Abrir menú");
}

/* --- Buscador desplegable --- */
function searchToggleHandler() {
  isSearchOpen = !isSearchOpen;
  header.classList.toggle("header--search-open", isSearchOpen);
  searchToggle.setAttribute("aria-expanded", String(isSearchOpen));
  searchToggle.setAttribute("aria-label", isSearchOpen ? "Buscar: ocultar buscador" : "Buscar productos");
  searchToggle.setAttribute("title", isSearchOpen ? "Buscar: ocultar buscador" : "Buscar productos");

  if (isSearchOpen) {
    searchInput.focus();
  }
}

function normalizeText(text) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

/* --- Vídeo del hero --- */
function videoPauseHandler() {
  isVideoPaused = !isVideoPaused;

  if (isVideoPaused) {
    heroVideo.pause();
  } else {
    heroVideo.play();
  }

  const label = isVideoPaused ? "Reproducir vídeo" : "Pausar vídeo";
  heroPauseButton.textContent = label;
  heroPauseButton.setAttribute("aria-pressed", String(isVideoPaused));
  heroPauseButton.setAttribute("aria-label", `${label} de portada`);
  heroPauseButton.setAttribute("title", `${label} de portada`);
}

/* --- Carrusel de novedades --- */
function scrollCarousel(direction) {
  const item = carouselTrack.querySelector(".carousel__item");
  const step = item ? item.getBoundingClientRect().width : carouselTrack.clientWidth;
  carouselTrack.scrollBy({ left: step * direction, behavior: "smooth" });
}

function carouselPrevHandler() {
  scrollCarousel(-1);
}

function carouselNextHandler() {
  scrollCarousel(1);
}

/* --- Tabs de la tienda --- */
function activateTab(selectedTab) {
  const filter = selectedTab.dataset.filter;

  tabs.forEach(function (tab) {
    const isSelected = tab === selectedTab;
    tab.classList.toggle("tabs__tab--active", isSelected);
    tab.setAttribute("aria-selected", String(isSelected));
    tab.setAttribute("tabindex", isSelected ? "0" : "-1");
  });

  catalogGroups.forEach(function (group) {
    const isVisible = filter === "all" || group.dataset.category === filter;
    group.classList.toggle("is-hidden", !isVisible);
  });

  catalogCards.forEach(function (card) {
    card.classList.remove("is-hidden");
  });

  catalogPanel.setAttribute("aria-labelledby", selectedTab.id);
  catalogStatus.textContent = "";
}

function tabClickHandler(event) {
  activateTab(event.currentTarget);
}

function tabKeydownHandler(event) {
  const tabList = Array.from(tabs);
  const currentIndex = tabList.indexOf(event.currentTarget);
  let nextIndex = null;

  if (event.key === "ArrowRight") {
    nextIndex = (currentIndex + 1) % tabList.length;
  } else if (event.key === "ArrowLeft") {
    nextIndex = (currentIndex - 1 + tabList.length) % tabList.length;
  } else if (event.key === "Home") {
    nextIndex = 0;
  } else if (event.key === "End") {
    nextIndex = tabList.length - 1;
  }

  if (nextIndex !== null) {
    event.preventDefault();
    tabList[nextIndex].focus();
    activateTab(tabList[nextIndex]);
  }
}

/* --- Búsqueda en la tienda (?q=) --- */
function applySearch(query) {
  const term = normalizeText(query);
  let results = 0;

  catalogCards.forEach(function (card) {
    const isMatch = normalizeText(card.dataset.name).includes(term);
    card.classList.toggle("is-hidden", !isMatch);

    if (isMatch) {
      results += 1;
    }
  });

  catalogGroups.forEach(function (group) {
    const hasVisibleCards = group.querySelector(".product-card:not(.is-hidden)") !== null;
    group.classList.toggle("is-hidden", !hasVisibleCards);
  });

  searchInput.value = query;
  catalogStatus.textContent = results > 0
    ? `${results} resultado${results === 1 ? "" : "s"} para «${query}».`
    : `No hemos encontrado productos para «${query}». Prueba con «bolso» o «amigurumi».`;
}

/* --- Diálogos: foco y teclado --- */
function trapFocus(event, container) {
  const focusable = Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR));

  if (event.key !== "Tab" || focusable.length === 0) {
    return;
  }

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function documentKeydownHandler(event) {
  if (event.key === "Escape") {
    if (isCartOpen) {
      closeCart();
    }

    if (isModalOpen) {
      closeTrackingModal();
    }

    if (isMenuOpen) {
      menuToggleHandler();
      menuToggle.focus();
    }
  }

  if (isCartOpen) {
    trapFocus(event, cartPanel);
  }

  if (isModalOpen) {
    trapFocus(event, trackingModal);
  }
}

/* --- Carrito --- */
function formatPrice(value) {
  return "$" + value.toLocaleString("es-CO");
}

function loadCart() {
  try {
    const stored = JSON.parse(window.localStorage.getItem(CART_STORAGE_KEY));
    cart = Array.isArray(stored) ? stored : [];
  } catch (error) {
    cart = [];
  }
}

function saveCart() {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    // Sin almacenamiento disponible: el carrito funciona solo en esta página.
  }
}

function createCartItem(item) {
  const listItem = document.createElement("li");
  const name = document.createElement("p");
  const itemPrice = document.createElement("p");
  const removeButton = document.createElement("button");

  listItem.classList.add("cart__item");
  name.classList.add("cart__item-name");
  itemPrice.classList.add("cart__item-price");
  removeButton.classList.add("cart__remove");

  name.textContent = item.quantity > 1 ? `${item.name} × ${item.quantity}` : item.name;
  itemPrice.textContent = formatPrice(item.price * item.quantity);
  removeButton.type = "button";
  removeButton.textContent = "✕";
  removeButton.dataset.id = item.id;
  removeButton.setAttribute("aria-label", `Quitar ${item.name} del carrito`);
  removeButton.setAttribute("title", `Quitar ${item.name} del carrito`);
  removeButton.addEventListener("click", removeFromCartHandler);

  listItem.append(name, itemPrice, removeButton);
  return listItem;
}

function renderCart() {
  const totalItems = cart.reduce(function (sum, item) {
    return sum + item.quantity;
  }, 0);
  const totalPrice = cart.reduce(function (sum, item) {
    return sum + item.price * item.quantity;
  }, 0);

  cartList.replaceChildren();
  cart.forEach(function (item) {
    cartList.append(createCartItem(item));
  });

  cartCount.textContent = String(totalItems);
  cartToggle.setAttribute("aria-label", `Abrir carrito (${totalItems} producto${totalItems === 1 ? "" : "s"})`);
  cartTotal.textContent = formatPrice(totalPrice);
  cartEmpty.classList.toggle("is-hidden", totalItems > 0);
  cartCheckout.classList.toggle("is-hidden", totalItems === 0);
}

function addToCart(card) {
  const id = card.dataset.id;
  const existing = cart.find(function (item) {
    return item.id === id;
  });

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: id, name: card.dataset.name, price: Number(card.dataset.price), quantity: 1 });
  }

  saveCart();
  renderCart();
  cartMessage.textContent = `${card.dataset.name} se ha añadido al carrito.`;
  cartToggle.classList.remove("cart-toggle--bump");
  window.requestAnimationFrame(function () {
    cartToggle.classList.add("cart-toggle--bump");
  });
}

function productButtonHandler(event) {
  const button = event.currentTarget;
  const card = button.closest(".product-card");
  addToCart(card);

  if (button.dataset.action === "buy") {
    openCart(button);
  }
}

function removeFromCartHandler(event) {
  const id = event.currentTarget.dataset.id;
  cart = cart.filter(function (item) {
    return item.id !== id;
  });
  saveCart();
  renderCart();
  cartMessage.textContent = "Producto eliminado del carrito.";
  cartClose.focus();
}

function checkoutHandler() {
  cart = [];
  saveCart();
  renderCart();
  cartMessage.textContent = "¡Gracias por tu compra! Te enviaremos la confirmación por correo.";
  cartClose.focus();
}

function openCart(trigger) {
  isCartOpen = true;
  lastFocusedElement = trigger || document.activeElement;
  cartPanel.classList.add("is-open");
  overlay.classList.add("is-open");
  document.body.classList.add("page--locked");
  cartPanel.setAttribute("aria-hidden", "false");
  cartToggle.setAttribute("aria-expanded", "true");
  window.requestAnimationFrame(function () {
    cartClose.focus();
  });
}

function closeCart() {
  isCartOpen = false;
  cartPanel.classList.remove("is-open");
  overlay.classList.remove("is-open");
  document.body.classList.remove("page--locked");
  cartPanel.setAttribute("aria-hidden", "true");
  cartToggle.setAttribute("aria-expanded", "false");

  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

function cartToggleHandler(event) {
  cartMessage.textContent = "";
  openCart(event.currentTarget);
}

function cartCloseHandler() {
  closeCart();
}

/* --- Modal de seguimiento de pedidos --- */
function trackOrderHandler(event) {
  const button = event.currentTarget;
  const status = Number(button.dataset.status);

  trackingProduct.textContent = `${button.dataset.product} · Pedido ${button.dataset.order}`;
  trackingSteps.forEach(function (step, index) {
    step.classList.toggle("tracking__step--done", index < status);
    step.classList.toggle("tracking__step--current", index === status);
  });
  trackingDate.textContent = status === 3
    ? `Entregado el ${button.dataset.date}.`
    : `Estado actual: ${STATUS_LABELS[status]}. Entrega estimada: ${button.dataset.date}.`;

  isModalOpen = true;
  lastFocusedElement = button;
  trackingModal.classList.add("is-open");
  trackingModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("page--locked");
  window.requestAnimationFrame(function () {
    trackingClose.focus();
  });
}

function closeTrackingModal() {
  isModalOpen = false;
  trackingModal.classList.remove("is-open");
  trackingModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("page--locked");

  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

function trackingCloseHandler() {
  closeTrackingModal();
}

function modalBackdropHandler(event) {
  if (event.target === trackingModal) {
    closeTrackingModal();
  }
}

/* --- Validación de formularios --- */
function getFieldError(input) {
  const value = input.value.trim();

  if (input.required && value === "") {
    return "Este campo es obligatorio.";
  }

  if (input.type === "email" && value !== "" && !EMAIL_PATTERN.test(value)) {
    return "Escribe un correo válido, por ejemplo nombre@correo.com.";
  }

  if (input.minLength > 0 && value.length < input.minLength) {
    return `Debe tener al menos ${input.minLength} caracteres.`;
  }

  return "";
}

function validateForm(form) {
  const fields = form.querySelectorAll(".form__input[required]");
  let firstInvalid = null;

  fields.forEach(function (input) {
    const message = getFieldError(input);
    const errorElement = form.querySelector(`#${input.id}-error`);
    const isInvalid = message !== "";

    input.classList.toggle("form__input--invalid", isInvalid);
    input.setAttribute("aria-invalid", String(isInvalid));

    if (errorElement) {
      errorElement.textContent = message;
      input.setAttribute("aria-describedby", errorElement.id);
    }

    if (isInvalid && firstInvalid === null) {
      firstInvalid = input;
    }
  });

  if (firstInvalid) {
    firstInvalid.focus();
  }

  return firstInvalid === null;
}

function showFormStatus(form, message, isSuccess) {
  const status = form.querySelector(".form__status");
  status.textContent = message;
  status.classList.toggle("form__status--success", isSuccess);
  status.classList.toggle("form__status--error", !isSuccess);
}

function contactSubmitHandler(event) {
  event.preventDefault();

  if (!validateForm(contactForm)) {
    showFormStatus(contactForm, "Revisa los campos marcados en rojo.", false);
    return;
  }

  const name = contactForm.querySelector("#contact-name").value.trim();
  contactForm.reset();
  showFormStatus(contactForm, `¡Gracias, ${name}! Hemos recibido tu mensaje y te responderemos en menos de 24 horas.`, true);
}

/* --- Vistas de la cuenta --- */
function showAuthView(viewName) {
  authViews.forEach(function (view) {
    const isActive = view.dataset.view === viewName;
    view.classList.toggle("auth__view--active", isActive);

    if (isActive) {
      authTitle.textContent = view.dataset.title;
      view.querySelector(".form__input").focus();
    }
  });
}

function authSwitchHandler(event) {
  showAuthView(event.currentTarget.dataset.target);
}

function authSubmitHandler(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const viewName = form.closest(".auth__view").dataset.view;

  if (!validateForm(form)) {
    showFormStatus(form, "Revisa los campos marcados en rojo.", false);
    return;
  }

  const messages = {
    login: "¡Bienvenida de nuevo! Has iniciado sesión correctamente.",
    register: "¡Tu cuenta se ha creado! Ya puedes iniciar sesión.",
    recover: "Si el correo está registrado, recibirás un enlace para cambiar tu contraseña.",
  };

  form.reset();
  showFormStatus(form, messages[viewName], true);
}

// 4. EVENTS & INITIALIZATION (addEventListener)

/* Componentes globales (header en todas las páginas) */
if (header && menuToggle) {
  header.classList.add("header--js");
  menuToggle.addEventListener("click", menuToggleHandler);
}

if (searchToggle && searchInput) {
  searchToggle.addEventListener("click", searchToggleHandler);
}

/* Inicio */
if (heroVideo && heroPauseButton) {
  heroPauseButton.addEventListener("click", videoPauseHandler);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    videoPauseHandler();
  }
}

if (carouselTrack && carouselPrev && carouselNext) {
  carouselPrev.addEventListener("click", carouselPrevHandler);
  carouselNext.addEventListener("click", carouselNextHandler);
}

/* Tienda */
if (tabs.length > 0 && catalogPanel) {
  tabs.forEach(function (tab) {
    tab.addEventListener("click", tabClickHandler);
    tab.addEventListener("keydown", tabKeydownHandler);
  });

  if (searchQuery) {
    applySearch(searchQuery);
  }
}

/* Carrito (todas las páginas) */
if (cartToggle && cartPanel) {
  loadCart();
  renderCart();
  cartToggle.addEventListener("click", cartToggleHandler);
  cartClose.addEventListener("click", cartCloseHandler);
  overlay.addEventListener("click", cartCloseHandler);
  cartCheckout.addEventListener("click", checkoutHandler);
  document.addEventListener("keydown", documentKeydownHandler);
}

if (productButtons.length > 0 && cartPanel) {
  productButtons.forEach(function (button) {
    button.addEventListener("click", productButtonHandler);
  });
}

/* Mi pedido */
if (trackingModal && orderButtons.length > 0) {
  orderButtons.forEach(function (button) {
    button.addEventListener("click", trackOrderHandler);
  });
  trackingClose.addEventListener("click", trackingCloseHandler);
  trackingModal.addEventListener("click", modalBackdropHandler);
}

/* Servicio */
if (contactForm) {
  contactForm.addEventListener("submit", contactSubmitHandler);
}

/* Usuario */
if (authViews.length > 0 && authTitle) {
  authSwitchButtons.forEach(function (button) {
    button.addEventListener("click", authSwitchHandler);
  });
  authForms.forEach(function (form) {
    form.addEventListener("submit", authSubmitHandler);
  });
}
