# Órbita para Jellyfin Web

Órbita es el tema de Cloudbit para Jellyfin Web. Usa el arte de cada película como fondo de la ficha y reserva el ámbar para la acción principal, el progreso y el foco. Los favoritos se distinguen en rosa y los títulos vistos en verde.

[Instalación](#instalar-el-tema) · [Personalización](docs/personalizacion.md) · [Guía y problemas frecuentes](docs/instalacion.md) · [Historial de cambios](CHANGELOG.md)

![Ficha de Cielo de Cobre con el fondo panorámico, el cartel y los controles de reproducción](docs/capturas/ficha-escritorio.jpg)

*Jellyfin Web 12.4.0 con una película y arte de demostración. [Ver el acceso y la ficha en móvil](docs/instalacion.md#vistas-en-móvil).*

## Instalar el tema

**Si ya tienes Cloudbit Orbita**, abre **Panel de control → Plugins → Cloudbit Orbita**. Activa **Aplicar el tema Órbita**, guarda y recarga. El plugin incluye el CSS, el logotipo y las fuentes. Retira cualquier importación o copia previa de Órbita en el servidor y en tu perfil. Conserva los demás estilos.

**Para usar solo el CSS**, guarda una copia de tus estilos y elige dónde aplicarlo.

| Alcance | Dónde pegar la línea |
| --- | --- |
| Tu perfil | Ajustes → Pantalla → CSS personalizado, si tu cliente ofrece esta opción |
| Todo el servidor | Panel de control → Marca (Branding) → CSS personalizado, con permisos de administración |

**Para usar las correcciones de esta copia**, sigue los pasos de [alojamiento local](docs/instalacion.md#alojamiento-local). La revisión `1ea6964` compacta las fichas sin fondo y corrige el foco y las preferencias visuales. Si tienes el ZIP de esa revisión, la carpeta `temas/` ya contiene las fuentes y el logotipo.

**Para usar la versión anterior desde jsDelivr**, pega esta línea al principio del campo, antes de las demás reglas. Guarda y recarga Jellyfin Web.

```css
@import url("https://cdn.jsdelivr.net/gh/est3ban129/cloudbit-jellyfin-theme@ebfed1e3e793545961d0320da465d02b82dc86af/orbita.css");
```

La URL fija la [revisión `ebfed1e`](CHANGELOG.md#9-de-diciembre-de-2026--episodios) del 9 de diciembre de 2026, que centra el botón de reproducción de los episodios. Cada dispositivo descarga de jsDelivr la hoja, el logotipo y las fuentes Inter que necesite. Para redes sin acceso al CDN, consulta [cómo alojar el tema localmente](docs/instalacion.md#alojamiento-local).

## Qué cambia

| Vista | Aspecto y comportamiento |
| --- | --- |
| Acceso | Luces en el fondo, campos con foco visible y botón principal ámbar. |
| Inicio y bibliotecas | Cabecera translúcida, carátulas con zoom al pasar el ratón, progreso e índice A–Z. |
| Fichas | Fondo panorámico cuando hay imagen, vista compacta cuando falta, reparto y selectores de audio y subtítulos. |
| Temporadas | Episodios en filas de ancho completo y reproducción centrada en la miniatura. |
| Reproductor | Controles y barras de progreso a juego con el catálogo. |

El CSS cambia el aspecto de los clientes que usan Jellyfin Web. Las aplicaciones con interfaz nativa conservan su propio diseño. Algunos efectos dependen del navegador, de las imágenes disponibles y de las preferencias de movimiento y transparencia.

El **carrusel de portada** con «Sigue donde lo dejaste», las chispas al pulsar y el brillo de las bibliotecas 4K pertenecen al plugin. Para cambiar solo los colores, las esquinas o el logotipo, basta con [añadir tus propias reglas](docs/personalizacion.md).

## Actualizar o volver atrás

- **Con `@import`**, cambia la línea existente por la de la revisión elegida y recarga. Para volver atrás, recupera la línea anterior. Para quitar el tema, elimina esa línea y los ajustes que dependan de ella.
- **Con el plugin**, el tema se actualiza con el complemento. Puedes desmarcar **Aplicar el tema Órbita** y mantener el carrusel.
- **Con una copia local**, conserva juntos el CSS y sus recursos. Sigue la [guía de actualización y retirada](docs/instalacion.md#actualizar-o-retirar).

[Hoja de estilos](orbita.css) · [Logotipo](img/logo-cb.png) · [Personalización CSS en Jellyfin](https://jellyfin.org/docs/general/clients/css-customization/)
