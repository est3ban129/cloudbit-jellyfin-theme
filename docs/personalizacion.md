# Personalizar Órbita

[Instalación y compatibilidad](../README.md) · [Hoja de estilos original](../orbita.css)

Guarda una copia del **CSS personalizado** de Jellyfin antes de cambiarlo. Los ajustes del servidor afectan a quienes usan esa hoja. Para probar un color en una sola pestaña, modifica la variable en el inspector del navegador y recarga para descartarla.

## Dónde pegar los ajustes

- Si usas **`@import`**, deja las importaciones al principio y añade tus reglas al final.
- Si pegaste **el CSS completo**, añade tus reglas después de la última línea de Órbita.
- Si activaste **Aplicar el tema Órbita** en el plugin, pega solo tus ajustes en **CSS personalizado**. El plugin ya carga la hoja y utiliza estilos propios para el carrusel.

Los ejemplos son independientes. Guarda y recarga Jellyfin Web después de cada cambio. Para volver al aspecto original, elimina el bloque que añadiste. Conserva las demás reglas.

## Cambiar el color de las acciones

Este ejemplo usa turquesa para los botones principales, el foco y las barras de progreso. Mantiene un texto oscuro sobre los botones claros. Los valores de `mainChannel` son los canales rojo, verde y azul separados por espacios.

```css
html:root {
  --orb-brand: #2dd4bf;
  --orb-brand-2: #5eead4;
  --orb-brand-3: #99f6e4;
  --orb-brand-ink: #042f2e;
  --orb-ring: 0 0 0 3px rgb(45 212 191 / 25%);
}

html body {
  --jf-palette-primary-dark: #0f766e;
  --jf-palette-primary-mainChannel: 45 212 191;
  --jf-palette-secondary-mainChannel: 94 234 212;
  --jf-palette-action-selected: rgb(45 212 191 / 12%);
}
```

Algunos detalles conservan el ámbar, entre ellos el degradado de la pestaña activa y el borde de las carátulas al pasar el ratón. Sus reglas usan valores RGB fijos. Para retocarlos, busca `242 154 46` y `255 180 94` en [orbita.css](../orbita.css) y copia únicamente la regla que quieras modificar.

## Ajustar las carátulas solo en Inicio

El selector `#homeTab` limita el cambio a los elementos de Inicio que usan estas variables. El ejemplo reduce el radio de las esquinas y aclara los bordes y los datos secundarios. Para aplicarlo en todas las vistas, sustituye `#homeTab` por `html:root`.

```css
#homeTab {
  --orb-poster-radius: 8px;
  --orb-poster-line: rgb(237 246 255 / 24%);
  --orb-meta: #c5d3e3;
}
```

## Usar tu logotipo en la cabecera

Sustituye la ruta de ejemplo por la de una imagen que tus clientes puedan abrir. La barra inicial apunta a la raíz del sitio. Si sirves la imagen bajo una subruta, inclúyela.

```css
html body header.MuiAppBar-root .MuiStack-root > a.MuiButton-sizeLarge .MuiButton-startIcon img {
  content: url("/marca/logo.png");
  height: 1.5em;
  width: auto;
}
```

Esta regla cambia la imagen de la cabecera de Jellyfin Web. El icono del navegador y el logotipo de arranque del plugin se gestionan por separado.

## Referencia rápida

| Variable | Valor original | Dónde se aprecia |
| --- | --- | --- |
| `--orb-bg` | `#070b12` | Fondo general |
| `--orb-panel` | `#101925` | Paneles y diálogos |
| `--orb-text` | `#edf6ff` | Texto principal |
| `--orb-muted` | `#b9c5d5` | Texto secundario y descripciones |
| `--orb-meta` | `#99aac0` | Datos bajo las carátulas y en episodios |
| `--orb-brand` | `#f29a2e` | Acción principal |
| `--orb-brand-2` | `#ffb45e` | Foco, progreso y selección |
| `--orb-brand-ink` | `#15100a` | Texto e iconos sobre el color principal |
| `--orb-fav` / `--orb-ok` | `#fb7185` / `#34d399` | Favorito y visto |
| `--orb-poster-radius` | `14px` | Esquinas de las carátulas |
| `--orb-control` / `--orb-card` | `11px` / `18px` | Controles y diálogos, respectivamente |
| `--orb-glass` | `rgb(7 11 18 / 70%)` | Fondo de indicadores y botones superpuestos |

## Comprobar la legibilidad

1. Recorre Inicio con **Tab** y **Mayús + Tab**. El foco debe distinguirse del borde que aparece al pasar el ratón. Conserva los estilos de `:focus-visible`.
2. Abre una ficha clara y otra oscura. Comprueba el texto de **Reproducir**, los iconos de favorito y visto, el progreso y las miniaturas de una temporada.
3. Prueba la cabecera en una pantalla estrecha. Si el logotipo desplaza los controles, reduce su altura o usa una imagen más compacta.
4. Si el navegador admite las preferencias del sistema, prueba **Reducir movimiento** y **Reducir transparencia**. Órbita desactiva el zoom de las carátulas y reduce la transparencia de la cabecera y las filas de episodios con esas preferencias. También contempla el modo de colores forzados para el foco.

Si un ajuste no se ve, inspecciona el elemento y busca la variable en los estilos calculados. Una regla tachada indica que otra tiene prioridad. Si el selector ya no coincide con la interfaz, revisa la estructura de tu versión de Jellyfin Web antes de añadir `!important`.
