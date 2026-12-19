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

// 2. VARIABLES (let)
let isMenuOpen = false;
let isSearchOpen = false;
let isVideoPaused = false;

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
  searchToggle.setAttribute("aria-label", isSearchOpen ? "Ocultar buscador" : "Mostrar buscador");
  searchToggle.setAttribute("title", isSearchOpen ? "Ocultar buscador" : "Mostrar buscador");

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
  heroPauseButton.setAttribute("aria-label", label);
  heroPauseButton.setAttribute("title", label);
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
