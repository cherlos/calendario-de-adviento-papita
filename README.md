# Calendario de adviento de mi papita (6 al 31 de diciembre)

Página web estática lista para abrir en el navegador o subir directamente a Vercel.

## Estructura

- `index.html`: página principal del calendario y ventana del mensaje.
- `css/style.css`: estilos del paisaje (cambia según la hora), puertas dobles de establo, animación 3D al abrir y tarjeta del día.
- `js/days.js`: título, frase, premio y ruta de foto para cada día del 6 al 31.
- `js/app.js`: desbloqueo por fecha local, guardado en `localStorage`, caballos SVG y modos `#vista` / `#reiniciar`.
- `images/`: carpeta para colocar tus fotos (`dia-06.jpg` hasta `dia-31.jpg`).

## Cómo editar los días y fotos

1. Guarda tus fotos en `images/` con el nombre `dia-06.jpg`, `dia-07.jpg`, ..., `dia-31.jpg` (si un día no tiene foto, la tarjeta oculta el espacio de la imagen automáticamente).
2. Edita los títulos, frases y premios en `js/days.js`.

## Modos útiles en la URL

- `#vista`: muestra botones arriba para abrir o cerrar todas las puertas y probar el calendario completo.
- `#reiniciar`: borra las puertas abiertas guardadas en ese navegador.

## Cómo subir a Vercel

Sube esta carpeta completa a un repositorio privado de GitHub (o usa `vercel` desde esta carpeta). No necesita configuración ni paso de compilación.
