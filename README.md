# Órbita para Jellyfin Web

Tema oscuro de Cloudbit con superficies azul noche, controles ámbar y foco visible para navegar por el catálogo. La tipografía Inter se carga desde jsDelivr y dispone de una alternativa local del sistema.

## Instalar en tu servidor beta

Para cargar esta versión, coloca esta línea al principio del campo **CSS personalizado** y guarda los cambios.

```css
@import url("https://cdn.jsdelivr.net/gh/est3ban129/cloudbit-jellyfin-theme@bafd6e7a5e8e7c273b109453041ddc17e67a1269/orbita.css");
```

También puedes instalar una copia local del CSS siguiendo estos pasos.

1. Accede como administrador a Jellyfin Web y abre **Panel de control → Branding → CSS personalizado**.
2. Copia los estilos que ya tengas como respaldo. Abre `orbita.css` y pega el contenido en el campo.
3. Guarda y recarga Jellyfin Web. Para retirar Órbita, restaura el contenido anterior.

El CSS se aplica a los clientes basados en Jellyfin Web. La apariencia depende de los selectores disponibles en tu versión. Para comprobarla, abre Inicio, una ficha de serie, una temporada y el reproductor. Las cabeceras usan el fondo panorámico de Jellyfin. Si el cliente omite ese fondo y admite anclajes CSS, el tema reutiliza la imagen de un episodio cuando está disponible. Prueba también el acceso en una ventana privada y recorre el catálogo con el teclado.

[Personalización CSS en Jellyfin](https://jellyfin.org/docs/general/clients/css-customization/)
