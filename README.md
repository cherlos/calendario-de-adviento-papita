# Calendario de Adviento de mi Papita 🐴✨

Calendario de adviento virtual con temática de establo (del 6 al 31 de diciembre), con puertas que se abren en 3D, caballos en cada box, paisaje dinámico según la hora del día (amanecer, día, atardecer y noche) y tarjetas con foto, frase y premio.

## Cómo personalizarlo

1. **Fotos**: Guarda las imágenes de cada día en `assets/photos/` (`dia-06.jpg` hasta `dia-31.jpg`).
2. **Textos y premios**: Edita `data.js` para cambiar el `title`, `image`, `phrase` y `prize` de cada día.
3. **Ocultar barra de pruebas**: Antes de enviárselo a ella, cambia `showCreatorControls: false` en `data.js`.

## Subir a GitHub y Vercel

1. Sube esta carpeta a un repositorio en GitHub.
2. En **Vercel**, haz clic en **Add New Project** → importa tu repositorio de GitHub.
3. Framework Preset: **Other** (sitio estático), Root Directory: `./`, sin comando de build.
4. Pulsa **Deploy**.
