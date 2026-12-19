# AGENTS.md — Agentes de IA de Cadeneta

Contexto, roles y reglas que se dan a cualquier asistente de IA que trabaje en esta web. Sirve
para que todas las herramientas (asistente de código, chat, etc.) generen código coherente con
el proyecto y con la rúbrica de la PEC 6.

## Proyecto

**Cadeneta** es una tienda artesanal de tejidos: crochet, bolsos, prendas y amigurumis. Esta es
la **segunda versión** de la web (PEC 6), desarrollada con apoyo de IA a partir del diseño de
Figma de la PEC 3 y comparada después con el proyecto manual.

Web **estática y multipágina**, con 5 páginas enlazadas entre sí por rutas relativas:

| Archivo | Página | Contenido principal |
|---------|--------|---------------------|
| `index.html` | Inicio | Hero con vídeo y `<h1>`, NOVEDADES en dos filas de tres (como el Figma). |
| `shop.html` | Tienda | Tabs de categorías (Todos, Bolsos, Blusas, Accesorios) y catálogo en Grid. |
| `orders.html` | Mi pedido | Tus pedidos, botón «Seguir pedido» con modal de estado. |
| `service.html` | Servicio | Contacto, formulario «¿Tienes dudas?», datos de contacto y mapa de Ubicación. |
| `account.html` | Usuario | Inicia sesión, crear cuenta y recuperar contraseña. |

## Stack y estructura

```
cadeneta-ia/
├── index.html  shop.html  orders.html  service.html  account.html
├── css/style.css        ← único archivo CSS, organizado por secciones
├── js/main.js           ← único archivo JS, 4 bloques fijos
├── img/logo/            ← logotipo SVG
├── img/products/        ← fotos de producto (.webp + .jpg)
├── img/hero/            ← póster del vídeo
├── video/               ← vídeo del hero (.webm + .mp4)
├── fonts/               ← tipografía alojada en local (.woff2)
├── docs/figma/          ← capturas del diseño de la PEC 3
├── docs/screenshots/    ← capturas para la comparación con el proyecto manual
└── README.md  PLAN.md  AGENTS.md  SKILLS.md  GIT.md  .gitignore  .gitattributes
```

## Agentes configurados

| Agente / rol | Responsabilidad | Ramas en las que trabaja | Entrega |
|--------------|-----------------|--------------------------|---------|
| **Maquetador** | Genera el HTML semántico y el CSS a partir del diseño de la PEC 3: estructura de las 5 páginas, header y footer globales, layout con Flexbox y Grid, responsive. | `ia/gobernanza`, `ia/estructura-base`, `ia/maquetacion-paginas` | Archivos `.html` y `css/style.css` |
| **Interacción** | Programa el JavaScript Vanilla: menú móvil, carrusel, tabs, carrito, modal de pedidos, formularios y vistas de cuenta. | `ia/menu-movil-y-tabs`, `ia/carrito-y-formularios` | `js/main.js` y las clases de estado en `css/style.css` |
| **Revisor de accesibilidad** | Pasa la checklist completa de `SKILLS.md` sobre todo lo anterior y corrige lo que falle: contraste, foco, ARIA, semántica, validación W3C. | `ia/accesibilidad-w3c` | Informe de revisión en el commit y correcciones |

La **alumna** revisa, adapta y decide el resultado final de cada rama antes del *merge* a `main`
(rama `manual/revision-y-comparacion` para sus propias correcciones).

## Reglas estrictas para todos los agentes

### Alcance
- **Solo frontend:** HTML5, CSS3 y JavaScript Vanilla (ES6+).
- **Prohibido:** backend, CMS, frameworks (Bootstrap, Tailwind, React, Vue) y librerías externas
  (jQuery, Swiper, GSAP, Three.js, lightbox externos, fuentes o iconos de CDN). Todo se programa
  desde cero.
- No inventar páginas, secciones ni componentes fuera de lo definido en `PLAN.md`.
- Trabajar **siempre en la rama `ia/` correspondiente** (ver `GIT.md`), nunca en `main`.
- Cada rama debe pasar **`SKILLS.md`** completo antes de proponer el *merge*.

### HTML
- Sin estilos en línea (`style="..."`) ni eventos en línea (`onclick="..."`).
- Sin atributos `width`/`height` en `<img>` ni `rows`/`cols` en `<textarea>` (el tamaño se da en CSS).
- Botones siempre con `<button>`; enlaces solo para navegar.
- Header y footer **idénticos** en las 5 páginas.

### CSS
- Un único `css/style.css`, metodología **BEM** (`bloque__elemento--modificador`).
- Prohibido `!important`, selectores de ID (`#...`), `transition: all` y `z-index` mayor que 100.
- Propiedades abreviadas (`margin`, `padding`, `inset`, `border`…) en lugar de las sueltas.
- Variables en `:root` para colores, tipografías, espaciados, radios y sombras.

### JavaScript
- Enlazado en el `<head>` con `<script src="js/main.js" defer></script>`.
- Estructura fija en 4 bloques comentados: `// 1. CONSTANTS (const)`, `// 2. VARIABLES (let)`,
  `// 3. FUNCTIONS (function)`, `// 4. EVENTS & INITIALIZATION (addEventListener)`.
- `const` por defecto, `let` solo si se reasigna, **nunca** `var`.
- Booleanos con prefijo `is` (`isMenuOpen`, `isCartOpen`).
- Selección con `document.querySelector()` / `document.querySelectorAll()`.
- Funciones de *listener* con sufijo `Handler` y pasadas **sin paréntesis**.
- Estados visuales **solo con `classList`** (nunca `.style`); texto con `.textContent` (nunca `.innerHTML`).
- Listeners de una página concreta envueltos en `if (elemento) { ... }`.
- Prohibido `alert()`, `prompt()` y `confirm()`: todos los mensajes se muestran en el DOM.

### Nomenclatura e idioma
- Archivos, carpetas (`kebab-case`), clases, IDs, variables y funciones **en inglés**.
- Textos visibles de la web **en español**, con ortografía y tildes correctas.

## Cómo debe trabajar la IA

1. Leer `PLAN.md` para saber qué tarea toca y en qué rama.
2. Proponer cambios pequeños y explicar qué hace cada uno.
3. Hacer commits con el prefijo `ia:` (ver `GIT.md`).
4. Revisar su propio resultado contra `SKILLS.md` y listar lo que no cumpla.
5. Actualizar el estado en `PLAN.md` (✅ / 🔄 / ⬜).
6. Todo lo que genere será revisado, corregido y aprobado por la alumna.

## Registro de intervenciones

| Rama | Agente | Herramienta | Qué generó | Revisión manual |
|------|--------|-------------|------------|-----------------|
| `ia/gobernanza` | Maquetador | Claude (Claude Code) | Estructura de carpetas, `.gitignore`, `.gitattributes`, `AGENTS.md`, `SKILLS.md`, `GIT.md`, `PLAN.md`, `README.md`; extracción de imágenes y paleta desde los PDF de Figma. | ⬜ Pendiente de revisión |
| `ia/estructura-base` | Maquetador | Claude (Claude Code) | 5 páginas con `<head>` SEO/OG, header y footer, CSS base, JS con 4 bloques, imágenes webp + jpg, vídeo y logotipo. | ⬜ Pendiente |
| `ia/maquetacion-paginas` | Maquetador | Claude (Claude Code) | Contenido de las páginas, catálogo en Grid, carrusel con scroll-snap, formularios y responsive. | ⬜ Pendiente |
| `ia/menu-movil-y-tabs` | Interacción | Claude (Claude Code) | Menú hamburguesa, buscador desplegable, carrusel, tabs accesibles, búsqueda y pausa de vídeo. | ⬜ Pendiente |
| `ia/carrito-y-formularios` | Interacción | Claude (Claude Code) | Carrito con localStorage, modal de seguimiento, validación de formularios y vistas de cuenta. | ⬜ Pendiente |
| `ia/diseno-elegante` | Maquetador | Claude (Claude Code) | Vídeo nuevo sin zoom, tarjetas con imagen 4:5 centrada, sombras suaves, franja de ventajas, subtítulos, etiqueta «Nuevo», corrección del desbordamiento en móvil. | ⬜ Pendiente |
| `ia/novedades-cuadricula` | Maquetador | Claude (Claude Code) | NOVEDADES vuelve a la cuadrícula de dos filas del Figma; se elimina el carrusel; `scroll-snap` pasa a las pestañas de la tienda en móvil. | ⬜ Pendiente |
| `ia/accesibilidad-w3c` | Revisor de accesibilidad | Claude (Claude Code) + W3C + axe-core | Validación completa, nombres accesibles (WCAG 2.5.3), foco visible y header que no tapa el foco. | ⬜ Pendiente |
