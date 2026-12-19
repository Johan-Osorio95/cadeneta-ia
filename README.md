# Cadeneta · Tienda artesanal de tejidos (PEC 6 · Proyecto con IA)

Segunda versión completa de la web de **Cadeneta**, tienda artesanal de crochet, bolsos, prendas
y amigurumis, desarrollada **con apoyo de herramientas de IA** a partir del diseño de Figma de la
PEC 3 y comparada críticamente con el proyecto manual.

> Esta PEC se evalúa como PEC, pero **no forma parte del proyecto final** (el final es solo el
> proyecto manual). Esta web es, además, una pieza para el portafolio.

| | |
|---|---|
| **Web publicada** | _Pendiente: `https://<usuario>.github.io/<repositorio>/`_ |
| **Repositorio** | _Pendiente: enlace al repositorio de GitHub_ |
| **Diseño Figma (PEC 3)** | Capturas en [`docs/figma/`](docs/figma/) · _Pendiente: enlace público al archivo de Figma_ |
| **Autora** | Jeidy |
| **Asignatura** | Diseño Web · Curso 2025/2026 |

---

## Arquitectura

```mermaid
flowchart LR
    Figma["Diseño Figma · PEC 3"] --> IA["IA · Claude<br/>(Maquetador, Interacción,<br/>Revisor de accesibilidad)"]
    IA --> HTML["HTML5 semántico<br/>5 páginas"]
    IA --> CSS["CSS3 · BEM<br/>css/style.css"]
    IA --> JS["JavaScript Vanilla<br/>js/main.js"]
    HTML --> Revision["Revisión manual<br/>SKILLS.md + W3C"]
    CSS --> Revision
    JS --> Revision
    Revision --> Pages["GitHub Pages<br/>rama main"]
```

## Páginas

| Página | Archivo | Contenido | Interacción JS |
|--------|---------|-----------|----------------|
| Inicio | `index.html` | Hero con vídeo artesanal y NOVEDADES. | Carrusel, carrito, pausa de vídeo. |
| Tienda | `shop.html` | Catálogo completo en CSS Grid. | Tabs de categorías, carrito. |
| Mi pedido | `orders.html` | Tus pedidos. | Modal «Seguir pedido». |
| Servicio | `service.html` | Contacto, formulario y mapa de Ubicación. | Validación y confirmación del formulario. |
| Usuario | `account.html` | Inicia sesión. | Alternar registro y recuperación de contraseña. |

Comunes a todas: header con logotipo, buscador, navegación, Ubicación y carrito (menú
hamburguesa en móvil) y footer con enlaces, redes sociales y copyright.

## Estructura del repositorio

```
cadeneta-ia/
├── index.html  shop.html  orders.html  service.html  account.html
├── css/style.css
├── js/main.js
├── img/  (logo/, products/, hero/)
├── video/
├── fonts/           ← tipografía alojada en local (.woff2)
├── docs/ (figma/, screenshots/)
├── README.md   ← este documento
├── PLAN.md     ← tablero de tareas e historial
├── AGENTS.md   ← roles y reglas de la IA
├── SKILLS.md   ← checklist de calidad
├── GIT.md      ← estrategia de ramas
├── .gitignore
└── .gitattributes
```

## Diseño de referencia

| Inicio | Tienda | Mi pedido | Servicio | Usuario |
|---|---|---|---|---|
| ![Figma Inicio](docs/figma/home.jpg) | ![Figma Tienda](docs/figma/shop.jpg) | ![Figma Mi pedido](docs/figma/orders.jpg) | ![Figma Servicio](docs/figma/service.jpg) | ![Figma Usuario](docs/figma/account.jpg) |

Paleta: rosa `#FFD8D8`, azul `#8EC5FF`, añil `#372AAC`, rosa etiqueta `#FAB1D9`, texto
`#1F1B2E` y fondo blanco (contrastes comprobados en [`SKILLS.md`](SKILLS.md)).

## Tecnologías y reglas

- **HTML5** semántico, **CSS3** (BEM, variables, Flexbox, Grid, scroll-snap, media queries) y
  **JavaScript Vanilla (ES6+)**.
- Sin backend, CMS, frameworks ni librerías externas.
- Reglas completas en [`AGENTS.md`](AGENTS.md) y checklist en [`SKILLS.md`](SKILLS.md).
- Flujo de ramas `ia/*` → revisión → `main` en [`GIT.md`](GIT.md).
- Estado del trabajo en [`PLAN.md`](PLAN.md).

## Cómo verla en local

1. Clonar el repositorio: `git clone <url-del-repositorio>`.
2. Abrir `index.html` en el navegador (o usar la extensión *Live Server* de VS Code).

---

## Proceso de trabajo con IA

### Herramientas de IA utilizadas

| Herramienta | Para qué se ha usado |
|-------------|----------------------|
| Claude (Claude Code, modelo Claude Opus 5.5) | Estructura del repositorio, archivos de gobernanza, HTML, CSS y JavaScript por ramas. |
| _Completar_ | _Por ejemplo: generación de textos, revisión de errores, optimización de imágenes…_ |

### Prompts principales

> Copiar aquí los prompts más importantes, tal como se escribieron, indicando en qué rama se
> usaron.

1. **Prompt inicial (`ia/gobernanza`)** — «Actúa como un desarrollador web senior especializado
   en HTML5 semántico, CSS3 moderno y JavaScript Vanilla (ES6+). Vamos a desarrollar la PEC 6:
   segunda versión completa de la tienda artesanal "Cadeneta"… MODO PLAN PRIMERO: antes de
   generar código HTML/CSS/JS, crea primero la estructura del repositorio, los archivos de
   gobernanza Markdown y los archivos de Git, preséntame el plan paso a paso por ramas y espera
   mi confirmación.» _(Resumido: el prompt completo incluía las reglas de AGENTS.md y SKILLS.md y
   el contenido de las 5 páginas.)_
2. **`ia/estructura-base`** — _Completar_
3. **`ia/maquetacion-paginas`** — _Completar_
4. **`ia/menu-movil-y-tabs`** — _Completar_
5. **`ia/carrito-y-formularios`** — _Completar_
6. **`ia/accesibilidad-w3c`** — _Completar_

### Partes generadas con IA vs. cambios manuales

| Parte | Generado con IA | Corregido / mejorado a mano | Rama |
|-------|-----------------|-----------------------------|------|
| Estructura y gobernanza | Carpetas, `.gitignore`, `.gitattributes`, AGENTS, SKILLS, GIT, PLAN, README. | _Completar_ | `ia/gobernanza` |
| HTML de las 5 páginas | _Completar_ | _Completar_ | `ia/estructura-base`, `ia/maquetacion-paginas` |
| CSS | _Completar_ | _Completar_ | `ia/maquetacion-paginas` |
| Menú, carrusel y tabs | _Completar_ | _Completar_ | `ia/menu-movil-y-tabs` |
| Carrito, modales y formularios | _Completar_ | _Completar_ | `ia/carrito-y-formularios` |
| Accesibilidad y W3C | _Completar_ | _Completar_ | `ia/accesibilidad-w3c` |
| Textos de la web | _Completar_ | _Completar_ | — |

> El historial de Git lo demuestra: los commits `ia:` son de la IA y los `fix:` son correcciones
> manuales (`git log --oneline --graph`).

---

## Comparación con el proyecto manual

> Respuestas personales de la alumna. Rellenar al terminar la Fase 6, apoyándose en las capturas
> de `docs/screenshots/` y en los commits `fix:`.

### 1. Qué ha sido más rápido con IA

_Completar._

### 2. Qué ha sido más difícil de controlar

_Completar._

### 3. Qué partes del código he tenido que corregir

_Completar._

### 4. Qué resultado visual es más fiel al diseño de la PEC 3

_Completar._

### 5. Qué he aprendido al comparar ambos procesos

_Completar._

---

## Créditos

- Diseño: Jeidy (PEC 3, Figma).
- Fotografías de producto: _indicar origen o autoría de las imágenes_.
- © 2026 Cadeneta - Todos los derechos reservados.
