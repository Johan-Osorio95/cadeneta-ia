# SKILLS.md — Checklist obligatoria de calidad

Lista de comprobaciones que **todo** el código (generado por IA o escrito a mano) debe cumplir
antes de fusionar una rama en `main`. Si una casilla no se cumple, se corrige en la misma rama y
se vuelve a revisar (ver `GIT.md`).

> Cómo usarla: copiar la checklist en la descripción del *merge* o del *pull request* y marcar
> cada casilla. Una rama solo se fusiona con **todas** las casillas aplicables marcadas.

---

## 1. Accesibilidad

- [ ] Todas las `<img>` tienen `alt` descriptivo (o `alt=""` si son puramente decorativas).
- [ ] Todos los `<a>` y `<button>` tienen texto visible significativo y, además, `title` o
      `aria-label` (obligatorio si solo contienen un icono).
- [ ] Los botones son siempre `<button type="button">` (o `type="submit"` en formularios), nunca
      un `<div>` o `<span>` con un evento.
- [ ] El contraste de color cumple **AA**: texto normal **≥ 4.5:1** y texto grande (≥ 1.5rem o
      1.2rem en negrita) **≥ 3:1**. Ver tabla de la paleta más abajo.
- [ ] La web se navega por completo con teclado (Tab, Shift+Tab, Enter, Espacio, Escape) en un
      orden lógico, y el foco es **siempre visible** (`:focus-visible` con contorno propio).
- [ ] Cada campo de formulario tiene su `<label for="...">` asociado a un `id` único.
- [ ] Componentes interactivos con sus roles y estados ARIA actualizados por JavaScript:
  - [ ] Menú móvil: `aria-expanded` y `aria-controls` en el botón hamburguesa.
  - [ ] Carrito y modales: `aria-hidden`, `aria-modal="true"`, `role="dialog"`, `aria-labelledby`;
        se cierran con Escape y el foco vuelve al botón que los abrió.
  - [ ] Tabs: `role="tablist"`, `role="tab"`, `aria-selected`, `aria-controls` y
        `role="tabpanel"` con `aria-labelledby`.
  - [ ] Mensajes de confirmación del DOM con `role="status"` o `aria-live="polite"`.
- [ ] El vídeo del hero es decorativo, va silenciado y tiene botón para pausarlo.
- [ ] Se respeta `prefers-reduced-motion` (animaciones y transiciones reducidas).

## 2. HTML semántico

- [ ] `<!DOCTYPE html>`, `<html lang="es">`, `<meta charset="UTF-8">` y
      `<meta name="viewport" content="width=device-width, initial-scale=1.0">`.
- [ ] `<title>` **único** por página y `<meta name="description">` propia.
- [ ] Metadatos Open Graph en cada página: `og:title`, `og:description`, `og:type`, `og:image`,
      `og:locale` (`es_ES`) y `og:site_name`.
- [ ] Estructura con `<header>`, `<nav>`, `<main>`, `<section>`, `<article>` y `<footer>`.
- [ ] **Un único `<h1>`** por página.
- [ ] Jerarquía de encabezados **sin saltos** (h1 → h2 → h3…).
- [ ] Cada `<section>` y cada `<article>` tiene su propio encabezado (`<h2>`–`<h6>`).
- [ ] Header y footer **idénticos** en las 5 páginas; enlace de la página actual con
      `aria-current="page"`.
- [ ] Rutas relativas en todos los enlaces, imágenes, vídeo, CSS y JS.
- [ ] Enlaces externos con `target="_blank" rel="noopener noreferrer"`.
- [ ] Sin `style="..."`, sin `onclick="..."` (ni ningún `on*=""`), sin `width`/`height` en
      `<img>` y sin `rows`/`cols` en `<textarea>`.
- [ ] Los `id` solo existen para vincular `<label for>` con su campo y para relaciones ARIA
      (`aria-controls`, `aria-labelledby`) o anclas internas. **Nunca** se usan en el CSS.

## 3. CSS3

- [ ] Un único archivo `css/style.css`, organizado por secciones comentadas en este orden:
      1. Variables (`:root`) · 2. Reset y base · 3. Utilidades · 4. Layout ·
      5. Componentes globales (header, nav, footer, botones) · 6. Componentes (cards, carrusel,
      tabs, carrito, modal, formularios) · 7. Páginas · 8. Estados (`is-*`) · 9. Media queries.
- [ ] Clases con metodología **BEM** (`bloque__elemento--modificador`), en inglés y kebab-case.
- [ ] Colores, tipografías, espaciados, radios, sombras y duraciones definidos como variables en
      `:root`; nada de valores «mágicos» repetidos.
- [ ] **Más del 80 %** de las medidas en unidades relativas (`rem`, `em`, `%`, `vh`, `vw`,
      `fr`, `ch`). Los `px` solo para bordes finos y sombras.
- [ ] Layout con **Flexbox** y **CSS Grid**.
- [ ] `scroll-snap-type` en algún componente (pestañas de la tienda en móvil, con `scroll-snap-align` en cada pestaña).
- [ ] Media Queries para **escritorio**, **tablet** y **móvil** (enfoque *mobile first*).
- [ ] Prohibido: `!important`, selectores de ID, `transition: all`, `z-index` > 100.
- [ ] Propiedades abreviadas (`margin`, `padding`, `inset`, `border`, `font`, `background`…) en
      lugar de `margin-top`, `padding-left`, etc.
- [ ] Sin propiedades duplicadas ni reglas muertas (que no usa ningún HTML).

## 4. JavaScript

- [ ] `js/main.js` enlazado en el `<head>` con `<script src="js/main.js" defer></script>`.
- [ ] Archivo dividido en 4 bloques comentados, en este orden exacto:
      `// 1. CONSTANTS (const)` · `// 2. VARIABLES (let)` · `// 3. FUNCTIONS (function)` ·
      `// 4. EVENTS & INITIALIZATION (addEventListener)`.
- [ ] `const` por defecto, `let` solo si se reasigna, **ningún** `var`.
- [ ] Booleanos con prefijo `is` (`isMenuOpen`, `isCartOpen`…).
- [ ] Selección con `document.querySelector()` / `document.querySelectorAll()`.
- [ ] Toda función pasada a `addEventListener` termina en `Handler` y se pasa **sin paréntesis**.
- [ ] Estados visuales con `classList.add/remove/toggle`; **nunca** se modifica `.style`.
- [ ] Texto con `.textContent`; **nunca** `.innerHTML`.
- [ ] Listeners específicos de una página envueltos en `if (elemento) { ... }`.
- [ ] Sin `alert()`, `prompt()` ni `confirm()`.
- [ ] Nombres de variables y funciones en inglés y en `camelCase`.

## 5. Rendimiento y validación

- [ ] Imágenes de producto con `<picture>`: `<source type="image/webp">` + `<img>` `.jpg`/`.png`
      de respaldo, redimensionadas (máx. 800 px de lado) y comprimidas.
- [ ] `loading="lazy"` en todas las imágenes que no se ven al cargar y en el `<iframe>` del mapa.
- [ ] Vídeo del hero en `.webm` + `.mp4`, con `poster`, `autoplay`, `muted`, `loop` y
      `playsinline`, y peso contenido (< 3 MB).
- [ ] Sin dependencias externas: ni CDN, ni librerías, ni fuentes remotas (la tipografía va en
      `fonts/` dentro del repositorio). Única excepción aceptada: el `<iframe>` del mapa de
      Ubicación que pide el enunciado.
- [ ] **Validador W3C de HTML** (<https://validator.w3.org/>) con **0 errores** en las 5 páginas.
- [ ] **Validador W3C de CSS** (<https://jigsaw.w3.org/css-validator/>) con **0 errores**.
- [ ] Consola del navegador **sin errores** en las 5 páginas.
- [ ] Probado en móvil (≈ 375 px), tablet (≈ 768 px) y escritorio (≥ 1200 px).

## 6. Contenido y ortografía

- [ ] Textos visibles en español, con tildes, «¿?» y «¡!» de apertura correctos.
- [ ] Precios con el formato acordado (`Valor: $…`) en todas las tarjetas.
- [ ] Nombres de archivos, carpetas, clases, IDs, variables y funciones en inglés.

---

## Paleta de referencia y contraste (comprobado)

Colores tomados directamente del diseño de Figma de la PEC 3 (`docs/figma/`).

| Variable | Valor | Uso en el Figma | Contraste |
|----------|-------|-----------------|-----------|
| `--color-bg` | `#FFFFFF` | Fondo del contenido | — |
| `--color-header` | `#FFD8D8` | Franja superior del header | Texto `--color-text` encima: 12,81:1 ✅ |
| `--color-band` | `#8EC5FF` | Franja de navegación, bandas de tarjetas, formularios y footer | Texto `--color-text` encima: 9,23:1 ✅ |
| `--color-pill` | `#372AAC` | Botones-píldora de navegación (añil) | Texto blanco encima: 10,05:1 ✅ · Sobre `--color-band`: 5,54:1 ✅ |
| `--color-pink` | `#FAB1D9` | Etiquetas de producto y píldora de la página activa | Texto `--color-text` encima: 9,85:1 ✅ · Texto `--color-pill`: 5,91:1 ✅ |
| `--color-text` | `#1F1B2E` | Texto principal (carbón suave) | 16,74:1 sobre blanco ✅ |
| `--color-arrow` | `#FF0000` | Flechas de bajar / volver arriba (icono, no texto) | 4,00:1 sobre blanco ✅ (mínimo 3:1 para iconos) |
| `--color-error` | `#D00000` | Mensajes de error de formulario (texto) | 5,70:1 sobre blanco ✅ |
| Colores del logotipo | `#F3BBCD`, `#BAD2EE`, `#9B8493` | Solo dentro del SVG del logo | — |

## Registro de revisiones

| Rama | W3C HTML | W3C CSS | axe-core | Consola | Fallos encontrados y corregidos |
|------|----------|---------|----------|---------|---------------------------------|
| `ia/estructura-base` | ✅ 0 | ✅ 0 | — | ✅ | — |
| `ia/maquetacion-paginas` | ✅ 0 | ✅ 0 | — | ✅ | — |
| `ia/menu-movil-y-tabs` | ✅ 0 | ✅ 0 | — | ✅ | — |
| `ia/carrito-y-formularios` | ❌ 10 → ✅ 0 | ✅ 0 | — | ✅ | `role="dialog"` en `<aside>`; foco que no entraba en el carrito. |
| `ia/diseno-elegante` | ✅ 0 | ✅ 0 | ✅ 0 | ✅ | Desbordamiento horizontal en móvil (carrusel dentro de Grid sin `min-width: 0`). |
| `ia/novedades-cuadricula` | ✅ 0 | ✅ 0 | ✅ 0 | ✅ | — |
| `ia/accesibilidad-w3c` | ✅ 0 | ✅ 0 | ✅ 0 | ✅ | 7 `aria-label` sin el texto visible (WCAG 2.5.3); foco poco visible sobre el vídeo y las píldoras añil; header fijo que tapaba el campo enfocado. |

> Antes de fusionar una rama de IA, repasar esta lista. La IA debe corregir lo que no cumpla; la
> alumna verifica el resultado.
