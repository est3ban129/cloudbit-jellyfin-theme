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

Si tienes el plugin Cloudbit Orbita y has activado **Aplicar el tema Órbita**, el plugin ya incluye el CSS, el logotipo y las fuentes. Retira únicamente la importación de Órbita de **CSS personalizado** para evitar que se cargue dos veces. Conserva los demás estilos que hayas añadido.

Para instalar el tema por separado, coloca esta línea al principio de **CSS personalizado** y guarda los cambios. La URL apunta a la última revisión que modificó el CSS. Actualiza el identificador al cambiar de versión.

```css
@import url("https://cdn.jsdelivr.net/gh/est3ban129/cloudbit-jellyfin-theme@ebfed1e3e793545961d0320da465d02b82dc86af/orbita.css");
```

También puedes instalar una copia local del CSS siguiendo estos pasos.

1. Accede como administrador a Jellyfin Web y abre **Panel de control → Branding → CSS personalizado**.
2. Guarda una copia de los estilos existentes. Si pegas el contenido de `orbita.css` directamente, sustituye la ruta relativa `img/logo-cb.png` por la URL donde sirvas el logotipo. Para prescindir de jsDelivr también tendrás que servir localmente las dos fuentes Inter y cambiar sus URL.
3. Guarda y recarga Jellyfin Web. Para retirar Órbita, restaura el contenido anterior.

El CSS se aplica a los clientes basados en Jellyfin Web. La apariencia depende de los selectores disponibles en tu versión. Para comprobarla, abre Inicio, una ficha de serie, una temporada y el reproductor. Las cabeceras usan el fondo panorámico de Jellyfin. Si el cliente omite ese fondo y admite anclajes CSS, el tema reutiliza la imagen de un episodio cuando está disponible. Prueba también el acceso en una ventana privada y recorre el catálogo con el teclado.

[Personalización CSS en Jellyfin](https://jellyfin.org/docs/general/clients/css-customization/)
