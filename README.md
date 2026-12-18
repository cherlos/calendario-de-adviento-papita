# Calendario de adviento (6 al 31 de diciembre de 2026)

Página web estática: no necesita instalar nada ni tener servidor. Se abre con `index.html`.

## Estructura

- `index.html`: estructura de la página (fondo, título, puertas, ventana del mensaje).
- `css/style.css`: estilos (puertas de establo, paisaje, ventana).
- `js/days.js`: **el contenido de cada día** (título, mensaje, premio y foto).
- `js/app.js`: la lógica (desbloqueo por fecha, puertas, paisaje según la hora, avisos).
- `images/dia-NN.jpg`: las fotos de cada día.

## Cómo agregar o cambiar un día

Edita la línea del día en `js/days.js`. El formato es:

    16:["Título","Mensaje","Premio","images/dia-16.jpg"],

La foto es opcional: si un día no tiene foto, se quita el cuarto campo. Guarda las fotos en `images/` como JPG, de unos 1000 px de ancho como máximo, para que carguen rápido.

## Cómo funciona

- Cada puerta se desbloquea sola según la fecha del aparato de quien la mira.
- Las puertas abiertas se guardan en el navegador de esa persona.
- El paisaje cambia según la hora local (amanecer, día, atardecer y noche).
- Al final de la dirección se pueden agregar: `#reiniciar` (cierra las puertas abiertas en ese aparato y lo marca como el tuyo) y `#vista` (muestra un botón para abrir todo y revisar).
- El aviso al celular usa ntfy.sh. El nombre del tema está en `js/app.js`, en la variable `NTFY`. No publiques este proyecto en un repositorio abierto, porque ese nombre es el que protege tus avisos.

## Cómo publicarlo

Sube la carpeta completa (con `index.html`, `css`, `js` e `images`) a un servicio de hosting estático, como Netlify Drop. Para actualizarlo, vuelve a subir la carpeta.
