# Danilore Invitaciones

Sitio web comercial estático (HTML, CSS y JavaScript) para **Danilore Invitaciones** — invitaciones digitales interactivas para todo tipo de celebraciones en el Perú, con enlace personalizado por invitado, pase QR y panel `Control de Invitados`.

## Estructura del sitio público

- `index.html` — Estructura principal, SEO y etiquetas Open Graph / Twitter.
- `styles.css` — Hoja de estilos responsiva.
- `app.js` — Lógica interactiva (enlaces prellenados a WhatsApp, menú móvil accesible y selector de vistas de la demo).
- `assets/` — Capturas optimizadas de la demo real e imagen de vista previa (`og-danilore.jpg`).
- `vercel.json` y `.vercelignore` — Configuración de cabeceras y archivos públicos para Vercel.

## Vista previa local

Puedes abrir `index.html` directamente en tu navegador o levantar un servidor estático local:

```bash
npx serve .
```

## Despliegue en Vercel

1. Sube este repositorio a GitHub.
2. En **Vercel**, importa el repositorio desde **Add New Project**.
3. En la configuración del proyecto deja:
   - **Framework Preset:** `Other`
   - **Build Command:** *(vacío)*
   - **Output Directory:** `.`
4. Haz clic en **Deploy**.
5. **Recomendado para WhatsApp:** una vez publicado, actualiza `og:image` y `twitter:image` en `index.html` con la URL absoluta de tu dominio (por ejemplo `https://tu-dominio.vercel.app/assets/og-danilore.jpg`) para asegurar que la vista previa de imagen cargue siempre al compartir el enlace por WhatsApp.
