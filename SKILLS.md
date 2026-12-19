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
- [ ] Carrusel de novedades con `scroll-snap-type` (y `scroll-snap-align` en sus elementos).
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
- [ ] Sin dependencias externas: ni CDN, ni librerías, ni fuentes remotas. (Única excepción
      aceptada: el `<iframe>` del mapa de Ubicación que pide el enunciado.)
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

Colores base tomados del logotipo de Cadeneta (`#F3BBCD`, `#BAD2EE`, `#9B8493`) y ajustados para
cumplir AA. Pendiente de confirmar con las capturas de Figma de la PEC 3.

| Variable | Valor | Uso | Contraste |
|----------|-------|-----|-----------|
| `--color-bg` | `#FBF5EF` | Fondo crema | — |
| `--color-text` | `#2E2A2B` | Texto principal (carbón suave) | 13,09:1 sobre `--color-bg` ✅ |
| `--color-text-soft` | `#5E5457` | Texto secundario | 6,74:1 sobre `--color-bg` ✅ |
| `--color-primary` | `#F3BBCD` | Rosa empolvado (fondos de botón, acentos) | Texto `#2E2A2B` encima: 8,64:1 ✅ |
| `--color-accent` | `#BAD2EE` | Azul del logo (etiquetas, fondos) | Texto `#2E2A2B` encima: 9,14:1 ✅ |
| `--color-brand` | `#6B5465` | Malva oscuro (enlaces, títulos) | 6,30:1 sobre `--color-bg` ✅ |
| `--color-strong` | `#A8445F` | Rosa intenso (botón «Comprar», precios) | Blanco encima: 5,74:1 ✅ |
| `#9B8493` (malva del logo) | — | Solo decorativo, **nunca** para texto | 3,17:1 ❌ |

> Antes de fusionar una rama de IA, repasar esta lista. La IA debe corregir lo que no cumpla; la
> alumna verifica el resultado.
