# Aulas Puente Landing Page

Academic web design and frontend implementation project focused on social impact communication.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/Responsive-Mobile--First-2ECC71)
![Formspree](https://img.shields.io/badge/Form-Formspree-673AB7)
![Academic Project](https://img.shields.io/badge/Context-Academic%20Project-111111)

---

## Architecture Diagram

```mermaid
flowchart TD
	A[index.html] --> B[assets/css/styles.css]
	A --> C[assets/js/main.js]
	A --> D[assets/images/favicon.png]
	A --> E[assets/images/icon.png]
	A --> F[assets/images/screen.png]
	C --> G[UI Interactions]
	C --> H[Modals and Navigation]
	C --> I[Form Validation and Formspree]
	J[docs/DESIGN.md] --> A
	K[docs/AUDIT.md] --> A
```

---

## ES - Descripcion del proyecto

**Aulas Puente** es una landing page academica disenada para comunicar una iniciativa de reintegracion educativa para ninos y ninas en situacion de vulnerabilidad.

Este proyecto prioriza:
- Narrativa visual clara (esperanza, reintegracion, acompanamiento)
- Experiencia responsive (desktop y mobile)
- Interacciones ligeras y utiles con JavaScript
- Estructura de archivos mantenible

### Tecnologias utilizadas

- HTML5 semantico
- CSS3 + utilidades Tailwind (CDN)
- JavaScript Vanilla (sin framework)
- Formspree (envio real del formulario de contacto)
- Google Fonts (Inter + Material Symbols)

### Funcionalidades principales

- Navegacion fija con estado activo por seccion
- Animaciones de entrada al hacer scroll
- Contadores animados en la seccion de impacto
- Modales informativos (donaciones y enlaces legales)
- Blur de fondo cuando hay modales abiertos
- Formulario de contacto con validacion y envio asincrono
- Diseno mobile-first optimizado para pantallas pequenas

### Contexto academico

Este sitio fue desarrollado como **proyecto academico** para practicar:
- arquitectura frontend limpia
- decisiones UI/UX basadas en un brief de diseno
- integracion de interacciones reales en una landing institucional

---

## EN - Project overview

**Aulas Puente** is an academic landing page designed to communicate an educational reintegration initiative for vulnerable children.

This project emphasizes:
- Clear visual storytelling (hope, reintegration, support)
- Responsive experience (desktop and mobile)
- Lightweight, meaningful JavaScript interactions
- Maintainable file organization

### Tech stack

- Semantic HTML5
- CSS3 + Tailwind utility classes (CDN)
- Vanilla JavaScript (no framework)
- Formspree (real contact form submission)
- Google Fonts (Inter + Material Symbols)

### Core features

- Sticky navigation with active section tracking
- Scroll reveal animations
- Animated impact counters
- Informational modals (donations and legal links)
- Background blur while modals are open
- Contact form validation + async submission
- Mobile-first responsive tuning

### Academic purpose

This website was built as an **academic project** to practice:
- clean frontend architecture
- UI/UX decisions guided by a design brief
- real interaction patterns in a social-impact landing page

---

## Project structure

```text
stitch_aulas_puente_landing_page/
|-- index.html
|-- code.html
|-- README.md
|-- assets/
|   |-- css/
|   |   `-- styles.css
|   |-- js/
|   |   `-- main.js
|   `-- images/
|       |-- favicon.png
|       |-- icon.png
|       `-- screen.png
`-- docs/
	|-- DESIGN.md
	`-- AUDIT.md
```

## How to run

### ES
1. Abre `index.html` en tu navegador.
2. Alternativa: usa Live Server en VS Code para una vista mas comoda durante edicion.

### EN
1. Open `index.html` in your browser.
2. Optional: use VS Code Live Server for a smoother development preview.

## Notes

- `code.html` exists for backward compatibility and redirects to `index.html`.
- Form submission requires internet connectivity because it uses Formspree.

---

## Before / After

### ES
- **Antes:** version inicial con estructura simple y menor profundidad visual/interactiva.
- **Despues:** landing responsive con sistema visual mas consistente, modales informativos, formulario funcional y arquitectura de archivos organizada.

### EN
- **Before:** initial version with simpler structure and less visual/interaction depth.
- **After:** responsive landing with a more consistent visual system, informational modals, functional contact form, and organized file architecture.

**Current UI snapshot:**

![Aulas Puente UI snapshot](assets/images/screen.png)

---

## Credits

Academic UI/UX + Frontend implementation project for learning and portfolio presentation.
