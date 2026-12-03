# 🥒 Pepin's Tars

Juego web de arena en 2D hecho con HTML, CSS y JavaScript.

## Cómo jugar localmente
Abrí `index.html` en un navegador moderno. Para una experiencia más fiel a GitHub Pages, también podés usar la extensión Live Server de VS Code.

## Publicar en GitHub Pages
1. Subí todos los archivos y la carpeta `assets` a la raíz del repositorio.
2. Abrí **Settings → Pages**.
3. En **Build and deployment**, elegí **Deploy from a branch**.
4. Seleccioná `main` y `/(root)`, y guardá.
5. Esperá a que GitHub publique el sitio.

## Controles
- WASD: moverse.
- Click o toque en el área de juego: disparar hacia esa dirección.
- Espacio: habilidad especial de área.
- En celular: controles direccionales en pantalla.

## Guardado
Los personajes creados se guardan en LocalStorage del navegador. No se sincronizan entre dispositivos.

## Estado
Esta es una base jugable inicial con bots locales. No incluye multijugador online, cuentas, tienda conectada ni servidor. GitHub Pages aloja archivos estáticos; para partidas online hace falta un servidor externo.

## Personalización
- `characters.js`: agrega personajes.
- `maps.js`: agrega mapas y obstáculos.
- `modes.js`: agrega modos.
- `creator.js`: editor y guardado de personajes.
- `game.js`: lógica de la partida.
- `style.css`: apariencia.
- `index.html`: estructura de la página.
