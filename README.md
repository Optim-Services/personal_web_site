# Quantitative Finance Portfolio (Static Site)

Portafolio profesional estático para un perfil de quantitative finance / investment research. Construido con HTML, CSS y JavaScript vanilla, optimizado para GitHub Pages.

## Estructura
- `index.html` — página principal con secciones: hero, about, experience, projects, certifications, skills, contact.
- `styles.css` — estilos con tema dark institucional y modo light opcional.
- `script.js` — interacciones: toggle de tema, smooth scroll, animaciones on-scroll.
- `assets/` — `favicon.svg` y `CV.pdf` placeholder.

## Cómo ejecutarlo localmente
1. Clona o descarga este repositorio.
2. Abre `index.html` directamente en el navegador o sirve la carpeta con un servidor estático simple:
   ```bash
   python3 -m http.server 5500
   ```
   Luego visita `http://localhost:5500`.

## Personalización rápida
- **Nombre y títulos:** edita los placeholders `[TU NOMBRE COMPLETO]` en `index.html`.
- **Hero buttons:** actualiza `href` de "Download CV" (apunta a `/assets/CV.pdf`) y "Contact" (mail, LinkedIn, GitHub).
- **About:** ajusta los párrafos en la sección About.
- **Experience:** rellena cargo, empresa y fechas; ajusta bullets según tu rol.
- **Projects:** reemplaza descripciones, stack y links de GitHub/demo.
- **Certifications/Education:** actualiza títulos y estados.
- **Skills:** añade o quita skills según tu stack.
- **Contacto:** sustituye email, LinkedIn y GitHub por tus enlaces reales.
- **Favicon:** reemplaza `assets/favicon.svg` por tu ícono (mismo nombre) o actualiza el `link rel="icon"` en `index.html`.

## Publicar en GitHub Pages
1. Crea un repositorio en GitHub y sube estos archivos (incluyendo `assets/`).
2. En GitHub, ve a **Settings → Pages**.
3. En "Build and deployment", selecciona **Deploy from a branch**.
4. Elige la rama (p.ej. `main`) y la carpeta `/ (root)`.
5. Guarda los cambios. GitHub generará la URL pública (puede tardar 1-2 minutos).

## Buenas prácticas
- Mantén los enlaces internos con rutas relativas para que funcionen en GitHub Pages.
- Usa imágenes livianas (webp/svg) en `assets/` si agregas gráficos.
- Respeta la semántica HTML y la accesibilidad básica (labels, aria-labels ya incluidos en botones clave).
- Verifica que `CV.pdf` exista en `assets/` al publicar.

## Notas
- El modo principal es dark; el toggle permite cambiar a light para preferencias del visitante.
- El diseño se mantiene minimalista, formal y orientado a perfiles de hedge funds / investment research.
