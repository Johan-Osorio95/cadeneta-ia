# PLAN.md — Tablero de seguimiento de Cadeneta

Seguimiento de todas las tareas del proyecto, por rama y por estado. Se actualiza al terminar
cada tarea y antes de cada *merge* a `main`.

**Estados:** ✅ hecho · 🔄 en curso · ⬜ pendiente

## Objetivo

Segunda versión completa de la tienda artesanal **Cadeneta** (HTML5 + CSS3 + JavaScript Vanilla),
construida con apoyo de IA a partir del diseño de Figma de la PEC 3, con 5 páginas navegables,
publicada en GitHub Pages y comparada críticamente con el proyecto manual.

## Resumen por fases

| Fase | Rama | Estado |
|------|------|--------|
| 0. Gobernanza y estructura del repositorio | `ia/gobernanza` | 🔄 En revisión por la alumna |
| 1. Estructura base de las 5 páginas | `ia/estructura-base` | ⬜ |
| 2. Maquetación y responsive | `ia/maquetacion-paginas` | ⬜ |
| 3. Menú móvil, carrusel y tabs | `ia/menu-movil-y-tabs` | ⬜ |
| 4. Carrito, modales y formularios | `ia/carrito-y-formularios` | ⬜ |
| 5. Accesibilidad y validación W3C | `ia/accesibilidad-w3c` | ⬜ |
| 6. Revisión manual, comparación y publicación | `manual/revision-y-comparacion` → `main` | ⬜ |

---

## Fase 0 · Gobernanza — `ia/gobernanza`
- ✅ Crear el repositorio Git con `main` como rama estable.
- ✅ Estructura de carpetas (`css/`, `js/`, `img/logo`, `img/products`, `img/hero`, `video/`, `docs/`).
- ✅ `.gitignore` (sistema, editores, temporales, `node_modules`, originales sin optimizar).
- ✅ `.gitattributes` (`* text=auto eol=lf` y binarios marcados).
- ✅ `AGENTS.md`, `SKILLS.md`, `GIT.md`, `PLAN.md`, `README.md`.
- 🔄 Revisión y aprobación del plan por la alumna.
- ⬜ Conectar con el repositorio de GitHub y hacer el primer `push`.

## Fase 1 · Estructura — `ia/estructura-base`
- ⬜ Plantilla común con `<head>` completo: `lang="es"`, charset, viewport, `<title>` único,
  `description`, Open Graph y `<script src="js/main.js" defer>`.
- ⬜ Header global: logotipo SVG, buscador (`type="search"` + `<button>`), navegación (Inicio,
  Tienda, Mi pedido, Servicio, Usuario), Ubicación y botón Carrito con contador.
- ⬜ Footer global: marca, enlaces (Entérate de nosotros, Seguimiento del pedido, Atención al
  cliente), redes sociales y © 2026 Cadeneta - Todos los derechos reservados.
- ⬜ Crear `index.html`, `shop.html`, `orders.html`, `service.html`, `account.html` con header,
  `<main>` vacío con su `<h1>` y footer.
- ⬜ `css/style.css` con las 9 secciones comentadas, variables `:root` y reset.
- ⬜ `js/main.js` con los 4 bloques comentados.
- ⬜ Optimizar las fotos de producto a `.webp` + `.jpg` (máx. 800 px) con nombres en inglés.
- ⬜ Preparar el vídeo del hero (`.webm` + `.mp4`) y su póster.

## Fase 2 · Maquetación — `ia/maquetacion-paginas`
- ⬜ `index.html`: hero con vídeo y `<h1>`; sección NOVEDADES con 6 tarjetas (`<article>`,
  `<picture>`, precio, botones Carrito y Comprar).
- ⬜ `shop.html`: tabs (Todos, Bolsos, Blusas, Accesorios) y catálogo en CSS Grid.
- ⬜ `orders.html`: «Tus pedidos» con 6 pedidos y botón «Seguir pedido».
- ⬜ `service.html`: «Comunícate con nosotros», acceso rápido, formulario «¿Tienes dudas?», datos
  de contacto y mapa de Ubicación.
- ⬜ `account.html`: formulario «INICIA SESIÓN» y vistas de registro y recuperación.
- ⬜ Responsive *mobile first*: móvil, tablet y escritorio.

## Fase 3 · Interacción I — `ia/menu-movil-y-tabs`
- ⬜ Menú hamburguesa (`menuToggleHandler`, `aria-expanded`, cierre con Escape).
- ⬜ Carrusel de novedades con `scroll-snap` y botones anterior/siguiente.
- ⬜ Tabs de la tienda (`tabClickHandler`, `aria-selected`, flechas del teclado).
- ⬜ Botón de pausa del vídeo del hero.

## Fase 4 · Interacción II — `ia/carrito-y-formularios`
- ⬜ Panel lateral del carrito: añadir, quitar, contador y total (`addToCartHandler`).
- ⬜ Botón «Comprar»: añade al carrito y lo abre.
- ⬜ Modal «Seguir pedido» con el estado del envío de cada pedido.
- ⬜ Formulario de contacto: validación y confirmación visual en el DOM.
- ⬜ Cuenta: alternar Inicia sesión / Crear cuenta / Olvidé mi contraseña.
- ⬜ Buscador del header: filtrado o mensaje en el DOM (sin `alert()`).

## Fase 5 · Calidad — `ia/accesibilidad-w3c`
- ⬜ Pasar toda la checklist de `SKILLS.md`.
- ⬜ Validador W3C HTML: 0 errores en las 5 páginas.
- ⬜ Validador W3C CSS: 0 errores.
- ⬜ Consola sin errores en las 5 páginas.
- ⬜ Navegación completa con teclado y lector de pantalla.
- ⬜ Comprobar que más del 80 % de las medidas son relativas.

## Fase 6 · Revisión manual y publicación — `manual/revision-y-comparacion`
- ⬜ Correcciones manuales de la alumna (registrarlas con `fix:`).
- ⬜ Capturas de la versión IA y la manual en `docs/screenshots/`.
- ⬜ Completar el README: herramientas, prompts, partes IA vs. manuales y las 5 preguntas.
- ⬜ Añadir el enlace al Figma de la PEC 3.
- ⬜ Publicar en GitHub Pages y anotar la URL en el README.
- ⬜ Entregar el enlace del repositorio en Google Classroom.

---

## Inventario de contenido

### Asignación de imágenes a productos (propuesta, pendiente de confirmar)

| Producto | Página | Imagen de origen | Nombre final |
|----------|--------|------------------|--------------|
| Amigurumi: Marciano | Inicio, Mi pedido | `descarga (4).jpg` | `amigurumi-martian` |
| Bolso rosa oscuro | Inicio | `Captura 185708` | `bag-dark-pink` |
| Suéter fucsia y negro | Inicio | `Pink & Black Crochet Cardigan` | `sweater-fuchsia-black` |
| Amigurumi Chimuelo | Inicio | `Crochet amigurumi.jpg` | `amigurumi-toothless` |
| Bolso verde viche | Inicio | `Captura 185651` | `bag-green` |
| Bolso rosa claro | Inicio | `Captura 185732` | `bag-light-pink` |
| Bolso blanco | Tienda | `Captura 185924` | `bag-white` |
| Bolso marrón suave | Tienda | ❓ Falta imagen | `bag-soft-brown` |
| Bolso café | Tienda | ❓ Falta imagen | `bag-coffee` |
| Blusa Grinch | Tienda | `descarga (5).jpg` | `blouse-grinch` |
| Minibolso gato | Tienda | `descarga (2).jpg` | `mini-bag-cat` |
| Bolso Halloween | Tienda | `Crochet Halloween Bag` | `bag-halloween` |
| Amigurumi Spider-Man | Tienda | ❓ Falta imagen (¿Sonic?) | `amigurumi-spiderman` |
| Guantes cortos | Tienda | `descarga (1).jpg` | `gloves-short` |
| Amigurumi Cuervo | Tienda | `descarga.jpg` | `amigurumi-crow` |
| Amigurumi Terror | Mi pedido | `Creepy or Kawaii Bunny` | `amigurumi-terror` |
| Saco de Jack | Mi pedido | `Captura 193505` | `sweater-jack` |
| Traje de espanto | Mi pedido | `cool knitted sweater.jpg` | `coat-spooky` |
| Bufanda de gato | Mi pedido | ❓ Falta imagen (¿bandana de calavera?) | `scarf-cat` |
| Gorros de pareja | Mi pedido | `descarga (3).jpg` | `hats-couple` |

Imágenes sin asignar: `Captura 190119` (blusa rosa calada), `Captura 193725` (bandana de
calavera), `Black Skull Beanie`, `Cute Fluffy Sonic`, `descarga (23).jpg` (vidriera de El
Principito, no parece un producto).

### Categorías de la tienda
- **Bolsos:** todos los bolsos y el minibolso.
- **Blusas:** Blusa Grinch, Suéter fucsia y negro (y blusa rosa si se añade).
- **Accesorios:** Guantes cortos, amigurumis y gorros.

---

## Decisiones

- Solo frontend: sin backend, CMS, frameworks ni librerías externas.
- Tipografías del sistema (sin Google Fonts) para no tener dependencias externas.
- Paleta basada en los colores del logotipo, ajustada a contraste AA (ver `SKILLS.md`).
- Los `id` se usan en HTML para `label`/`for`, relaciones ARIA y anclas; nunca en CSS.
- El `<iframe>` del mapa es la única carga externa (lo pide el enunciado).
- La IA se usa como apoyo; todo el código lo revisa, corrige y aprueba la alumna.

## Historial del proyecto

| Fecha | Rama | Agente / persona | Acción |
|-------|------|------------------|--------|
| 2026-12-19 | `main` | Claude (Maquetador) | `chore:` inicializa el repositorio. |
| 2026-12-19 | `ia/gobernanza` | Claude (Maquetador) | `ia:` crea estructura de carpetas, `.gitignore`, `.gitattributes` y archivos de gobernanza. Propone el plan por ramas. |
