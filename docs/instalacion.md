# Instalar y mantener Órbita

[Volver al README](../README.md) · [Personalizar el tema](personalizacion.md) · [Historial de cambios](../CHANGELOG.md)

## Elegir una instalación

| Si quieres… | Usa… | De dónde se cargan los recursos |
| --- | --- | --- |
| Probar Órbita en tu perfil | CSS personalizado en los ajustes de pantalla | La URL que importes |
| Aplicarlo a los usuarios del servidor | CSS personalizado de Marca | La URL que importes |
| Mantener los recursos en tu red | [Una copia local](#alojamiento-local) | Tu servidor de archivos |
| Usar la copia de Cloudbit Orbita | **Aplicar el tema Órbita** en el plugin | El propio Jellyfin |

Guarda por separado el contenido actual de **Marca** y del CSS de tu perfil. Comprueba primero si alguno de ellos ya contiene `cloudbit-jellyfin-theme`, una importación local de Órbita o la hoja completa. Las reglas personales pueden alterar lo que ves aunque otro usuario del mismo servidor lo vea bien.

### Importación desde jsDelivr

1. Copia el [bloque de instalación del README](../README.md#instalar-el-tema) en **un solo ámbito**. Las líneas `@import` van antes de las reglas de estilo. Coloca después tus [ajustes personales](personalizacion.md).
2. Guarda, recarga y abre una ficha. Comprueba que **Reproducir** aparece en ámbar y que la cabecera muestra el logotipo de Cloudbit cuando hay espacio.
3. Si lo has aplicado al servidor, abre el acceso en una ventana privada. El CSS de tu perfil solo se puede comprobar después de identificarte.

La descarga la hace cada cliente. Si el navegador pierde acceso a jsDelivr, puede faltar toda la hoja o solo la fuente. Inter tiene una alternativa del sistema. Consulta la [guía de CSS de Jellyfin](https://jellyfin.org/docs/general/clients/css-customization/) para los dos ámbitos de configuración.

### Cambio al plugin

1. Guarda tu CSS y retira únicamente la línea o el bloque del tema de **Marca** y del perfil donde lo hayas instalado. Deja las personalizaciones al final.
2. En **Panel de control → Plugins → Cloudbit Orbita**, marca **Aplicar el tema Órbita**. El ajuste **Mostrar el carrusel en la portada** es independiente.
3. Guarda y recarga la web. En **Red** del navegador debe aparecer `CloudbitOrbita/tema.css`. Es normal que aparezca también `CloudbitOrbita/orbita.css`, que contiene los estilos del carrusel y de otros elementos del plugin.

Para volver a la hoja independiente, desactiva primero **Aplicar el tema Órbita**, guarda y restaura tu importación. El logotipo de arranque y los efectos gestionados por el plugin pueden seguir presentes.

## Alojamiento local

Si tienes el ZIP de la revisión `1ea6964`, extrae la carpeta `temas/` y pasa al paso 3. Para preparar la copia a partir del repositorio, sigue todos los pasos.

Elige una ruta que todos los dispositivos puedan abrir. En el ejemplo es `/temas/orbita/1ea6964/`, bajo el mismo origen HTTPS que Jellyfin. Sustituye el prefijo si el servidor usa otra ruta. La carpeta necesita un servidor web que la publique. Copiarla al directorio de configuración de Jellyfin por sí solo no crea una URL.

```text
temas/orbita/1ea6964/
├── orbita.css
├── img/
│   └── logo-cb.png
└── fuentes/
    ├── inter-latin-wght-normal.woff2
    └── inter-latin-ext-wght-normal.woff2
```

1. Copia [orbita.css](../orbita.css) y [el logotipo](../img/logo-cb.png) en esa estructura. La ruta `img/logo-cb.png` se resuelve desde el archivo CSS.
2. Para prescindir del CDN, guarda los dos WOFF2 de Inter de las URL de [latín](https://cdn.jsdelivr.net/npm/@fontsource-variable/inter@5.3.0/files/inter-latin-wght-normal.woff2) y [latín extendido](https://cdn.jsdelivr.net/npm/@fontsource-variable/inter@5.3.0/files/inter-latin-ext-wght-normal.woff2) junto con la licencia de la fuente. En tu copia de la hoja, cambia solo las dos declaraciones `src` de los bloques `@font-face` por las siguientes, en el mismo orden.

   ```css
   src: url("fuentes/inter-latin-wght-normal.woff2") format("woff2");
   ```

   ```css
   src: url("fuentes/inter-latin-ext-wght-normal.woff2") format("woff2");
   ```

   Si prefieres la tipografía del sistema y no necesitas Inter, elimina los dos bloques `@font-face` completos de la copia local y omite la carpeta `fuentes/`. La lista de fuentes de la hoja conservará cualquier Inter instalada en el equipo.
3. Publica la carpeta e importa la copia al principio de **CSS personalizado**.

   ```css
   @import url("/temas/orbita/1ea6964/orbita.css");
   ```

4. Recarga con la pestaña **Red** abierta. La hoja debe responder con CSS y el logotipo con una imagen. Las fuentes se solicitan según el texto visible. Comprueba que Órbita ya no solicita archivos a jsDelivr.

**Si pegas la hoja completa** en lugar de importarla, cambia también las rutas relativas del logo y de las fuentes por rutas desde la raíz del sitio, como `/temas/orbita/1ea6964/img/logo-cb.png`. La hoja pegada pierde la referencia a la carpeta donde la guardaste.

## Vistas en móvil

<p>
  <img src="capturas/acceso-movil.jpg" width="260" alt="Acceso en móvil con el foco en el campo Usuario">
  <img src="capturas/ficha-movil.jpg" width="260" alt="Ficha móvil de Cielo de Cobre con cartel y controles, sin fondo panorámico">
</p>

Las capturas muestran Jellyfin Web 12.4.0 con una biblioteca ficticia y recursos locales. En Chromium a 390 × 844, la ficha sin fondo panorámico coloca el cartel y los botones justo bajo el menú. Cuando Jellyfin proporciona la imagen, se conserva el panorama como en la [ficha de escritorio](capturas/ficha-escritorio.jpg).

## Cuando algo no se ve bien

| Síntoma | Qué comprobar |
| --- | --- |
| Sigue el diseño anterior | Guarda y recarga. Revisa si el cliente usa Jellyfin Web, si la importación precede a las reglas y si la petición de la hoja devuelve CSS en vez de una página HTML. |
| Solo falla un perfil | Revisa el CSS personal y si ese cliente permite aplicar los estilos del servidor. Compara con otro perfil antes de tocar Marca. |
| Falta el logotipo o cambia la tipografía | Comprueba las rutas y la respuesta del PNG y de los WOFF2. En una instalación local, asegúrate de que el dispositivo puede abrir esas URL. |
| Los colores cambian durante el arranque | Busca una segunda copia del tema en Marca o en el perfil. El plugin puede cargar su hoja antes de que Jellyfin aplique el CSS personalizado. |
| Falta la imagen de cabecera | Revisa **Fondos**, el arte panorámico del título y la vista móvil. Algunas series o temporadas pueden reutilizar una miniatura ya cargada si el navegador admite anclajes CSS. |
| No aparece el carrusel de novedades | La hoja independiente solo da estilo a la interfaz. Si usas el plugin, comprueba el ajuste de portada y que haya títulos accesibles con fondo. |
| Una actualización de Jellyfin cambia la distribución | Prueba sin tus reglas adicionales. Si persiste, compara la vista con Órbita desactivado. Anota la versión del cliente y la pantalla afectada. |

## Actualizar o retirar

- **Importación**. Conserva el identificador anterior antes de sustituirlo. El [historial](../CHANGELOG.md) distingue cambios de apariencia y de documentación. Una actualización del README por sí sola no exige cambiar la URL.
- **Copia local**. Publica cada revisión en su propia carpeta con el logo y las fuentes. Cambia la importación y prueba el resultado antes de retirar la carpeta anterior. Para deshacer la actualización, recupera la URL previa.
- **Plugin**. La versión del complemento y la revisión de la hoja son independientes. Para retirar solo la apariencia, desmarca **Aplicar el tema Órbita**, guarda y recarga.
- **Retirada manual**. Quita la importación o el bloque de Órbita y sus ajustes propios en el ámbito donde los añadiste. Recupera la copia guardada si no hiciste otros cambios después.

Al terminar, revisa el acceso, Inicio, una biblioteca, una ficha de serie, una temporada y el reproductor. Recorre las acciones con **Tab** y comprueba en móvil que el menú y los controles se pueden pulsar. Para informar de un fallo, incluye el método de instalación, la revisión del CSS, la versión de Jellyfin Web, el navegador, el tamaño de pantalla y los pasos para reproducirlo. Oculta los datos personales de las capturas.
