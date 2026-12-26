# Historial de Órbita para Jellyfin Web

El tema se identifica por la revisión de [`orbita.css`](orbita.css). La última que cambió la apariencia es [`ebfed1e`](https://github.com/est3ban129/cloudbit-jellyfin-theme/commit/ebfed1e3e793545961d0320da465d02b82dc86af), del 9 de diciembre de 2026. El plugin Cloudbit Orbita lleva su propia numeración.

## Sin publicar

- Se añaden capturas de escritorio y móvil, una [guía de instalación y retirada](docs/instalacion.md) y [ejemplos para personalizar la apariencia](docs/personalizacion.md). El CSS sigue en `ebfed1e`.

## 14 de diciembre de 2026 · Instalación

- El [README](README.md) actualizó la referencia de jsDelivr y explicó cómo evitar que el tema se cargue dos veces cuando lo aplica el plugin. Si ya usabas `ebfed1e`, puedes conservar esa importación en una instalación independiente.

## 9 de diciembre de 2026 · Episodios

- El botón **Reproducir** queda centrado sobre la miniatura de cada episodio. Antes se desplazaba al borde izquierdo. [Ver la corrección](https://github.com/est3ban129/cloudbit-jellyfin-theme/commit/ebfed1e3e793545961d0320da465d02b82dc86af).

## 4 de diciembre de 2026 · Primera versión y rediseño

### Acceso y catálogo

- La [primera revisión](https://github.com/est3ban129/cloudbit-jellyfin-theme/commit/ba743dfee636f5337497721d99bef43c63e890b6) introdujo el fondo azul noche y el acento ámbar. El acceso manual y la recuperación de contraseña pasaron a compartir diseño.
- El [rediseño inspirado en el Catálogo de Cloudbit](https://github.com/est3ban129/cloudbit-jellyfin-theme/commit/12aff3183ee6caf7b97dc3e6bf8e4b95e23981ae) unificó la tipografía Inter, las carátulas, la búsqueda y los controles del reproductor. Los favoritos se distinguen en rosa y los títulos vistos en verde. Los destellos de las primeras revisiones [se retiraron ese mismo día](https://github.com/est3ban129/cloudbit-jellyfin-theme/commit/c3f44efc557ca874ee6ddd22e8e60a6bcd49a8b0).
- La [cabecera](https://github.com/est3ban129/cloudbit-jellyfin-theme/commit/79ce30891e97b6a77f30023a94caf3a09ee21d8d) creció a 64 px en escritorio y 56 px en móvil. Se incorporó el [logotipo de Cloudbit](https://github.com/est3ban129/cloudbit-jellyfin-theme/commit/2388fa8348abbd661dc304a0fd985cf5bd0a7ab2).

### Fichas, series y temporadas

- Las fichas incorporaron arte panorámico y una luz de fondo basada en la imagen del título. Si falta el fondo de una serie o temporada, los navegadores compatibles con anclajes CSS pueden [reutilizar una miniatura de episodio](https://github.com/est3ban129/cloudbit-jellyfin-theme/commit/bafd6e7a5e8e7c273b109453041ddc17e67a1269) ya cargada.
- Los episodios pasaron a ocupar [filas de ancho completo](https://github.com/est3ban129/cloudbit-jellyfin-theme/commit/9a047af559acffe5784cada7f2715ed9f22cb01a). Se ajustaron el cartel, el reparto y el espacio del índice A–Z para pantallas pequeñas.

### Navegación y accesibilidad

- El [borde de las carátulas](https://github.com/est3ban129/cloudbit-jellyfin-theme/commit/6f0c8c34a3185c5c0e572f3f260b71f957d05a58) pasó a medir 2 px al apuntar con el ratón y 3 px al navegar con teclado o mando. Se añadieron ajustes para reducir el movimiento y la transparencia según las preferencias del sistema.
- Las [flechas de los carruseles](https://github.com/est3ban129/cloudbit-jellyfin-theme/commit/a91fffbe6fb5d439dab1bd0d0c8a00178b976ea0) se alinearon con el título para dejar libre la primera carátula. Una [segunda corrección](https://github.com/est3ban129/cloudbit-jellyfin-theme/commit/bb0d101f75c89849e2956b1d4dd243f5efaacbca) evitó que Jellyfin Web sobrescribiera ese ajuste al cargar sus estilos.
