# Órbita para Jellyfin Web

Tema oficial de Cloudbit para Jellyfin Web. Usa los mismos colores, radios y piezas que el panel y su sección Catálogo, para que pasar de uno a otro no se note:

- Carátulas con filo fino, velo y zoom al pasar el ratón, como la rejilla del Catálogo.
- Cabecera de cristal con pastillas; la vista activa en ámbar, como la barra lateral del panel.
- Ficha con la luz ambiental del arte desenfocado detrás. El arte nítido se funde al hacer scroll (en navegadores con animaciones por scroll).
- Temporadas con los episodios en filas de cristal, y acceso con los orbes del login del panel.
- El ámbar se reserva para la acción principal y el estado activo. Favorito en rosa, visto en verde.
- Foco visible con teclado y mando, y respeto a «reducir movimiento» y «reducir transparencia».

La tipografía Inter se carga desde jsDelivr; si falla, se usa la del sistema.

## Instalar

Para cargar esta versión, coloca esta línea al principio del campo **CSS personalizado** y guarda los cambios. La URL va fijada a un commit: al publicar cambios hay que actualizar el identificador.

```css
@import url("https://cdn.jsdelivr.net/gh/est3ban129/cloudbit-jellyfin-theme@12aff3183ee6caf7b97dc3e6bf8e4b95e23981ae/orbita.css");
```

También puedes instalar una copia local del CSS siguiendo estos pasos.

1. Accede como administrador a Jellyfin Web y abre **Panel de control → Branding → CSS personalizado**.
2. Copia los estilos que ya tengas como respaldo. Abre `orbita.css` y pega el contenido en el campo.
3. Guarda y recarga Jellyfin Web. Para retirar Órbita, restaura el contenido anterior.

El CSS se aplica a los clientes basados en Jellyfin Web. La apariencia depende de los selectores disponibles en tu versión. Para comprobarla, abre Inicio, una ficha de serie, una temporada y el reproductor. Las cabeceras usan el fondo panorámico de Jellyfin. Si el cliente omite ese fondo y admite anclajes CSS, el tema reutiliza la imagen de un episodio cuando está disponible. Prueba también el acceso en una ventana privada y recorre el catálogo con el teclado.

[Personalización CSS en Jellyfin](https://jellyfin.org/docs/general/clients/css-customization/)
