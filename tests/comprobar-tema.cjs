// Node y Playwright con Chromium. Solo DOM ficticio y el CSS del repositorio.
'use strict';
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');

async function probar(page) {
  const errores = [];
  let casos = 0;
  function comprobar(caso, valor, esperado) {
    casos++;
    if (valor !== esperado) errores.push({ caso, valor, esperado });
  }
  const cdp = await page.context().newCDPSession(page);
  async function preferencias(...nombres) {
    const features = nombres.map(name => ({ name, value: name === 'forced-colors' ? 'active' : 'reduce' }));
    await cdp.send('Emulation.setEmulatedMedia', { features });
    for (const f of features) {
      assert(await page.evaluate(({name, value}) => matchMedia('(' + name + ': ' + value + ')').matches, f));
    }
  }
  const estilo = (selector, propiedad, pseudo) => page.locator(selector).evaluate(
    (el, [p, pe]) => getComputedStyle(el, pe)[p], [propiedad, pseudo]);
  const ancho = width => page.setViewportSize({ width, height: 850 });
  await page.route('**/*', route => route.abort());
  await page.setContent(`<!doctype html><html lang="es"><style>
    body { margin: 0; } .cardScalable { position: relative; display: block; }
    .itemBackdrop { position: relative; } .listItemImage { display: flex; }
    .layout-mobile .itemBackdrop { margin-top: -48px !important; }
    .layout-desktop .detailRibbon { margin-top: -107px; }
    .listItem-content { display:flex; } .listItemButton { width: 34px; }
    .detailImageContainer .card { aspect-ratio: 2 / 3; } .hide { display:none }
  </style><body class="skinBody">
    <div class="skinHeader semiTransparent"></div>
    <div class="mainDrawer"><a class="navMenuOption navMenuOption-selected">Cine</a></div>
    <div id="moviesPage"><div class="alphaPicker-fixed-right" style="height:90px">
      <div class="MuiPaper-root"><button class="MuiToggleButton-root Mui-selected">A</button>
        <div style="height:350px"></div><button class="MuiToggleButton-root">Z</button>
      </div>
    </div></div>
    <div class="playedIndicator indicator"><svg class="indicatorIcon" width="20" height="20"></svg></div>
    <div class="cardOverlayButton-br">
      <svg class="MuiSvgIcon-colorError" data-testid="CheckIcon" width="18" height="18"></svg>
      <svg class="MuiSvgIcon-colorError" data-testid="FavoriteIcon" width="18" height="18"></svg>
    </div>
    <div class="mdl-slider-background-lower"></div>
    <select class="emby-select emby-select-withcolor"><option>Idioma</option></select>
    <div class="dialog"><button class="actionSheetMenuItem emby-button">Opciones</button></div>
    <div id="forgotPasswordPage"><button class="submit">Recuperar</button></div>
    <button class="button-submit">Enviar</button><button class="MuiButton-containedPrimary">Aceptar</button>
    <div class="itemDetailPage">
      <div class="itemBackdrop"></div>
      <div class="detailPagePrimaryContainer">
        <div class="detailRibbon"><div class="infoWrapper">
          <div class="detailImageContainer"><div class="card portraitCard"><button class="cardScalable">Cartel</button></div></div>
          <div class="nameContainer"><h1 class="itemName">Título de prueba</h1></div>
        </div><div class="mainDetailButtons"><button class="btnPlaystate detailButton" data-type="Movie">Visto</button></div></div>
      </div>
    </div>
    <div id="childrenContent"><div class="vertical-list">
      <div class="listItem" data-type="Episode"><div class="listItem-content">
        <div class="listItemImage"><button class="listItemImageButton">Play</button></div>
        <div class="listItemBody">Capítulo</div><div class="listViewUserDataButtons"><button class="listItemButton">…</button></div>
      </div></div>
      <div class="listItem" data-type="Audio"><div class="listItemImage">Audio</div></div>
    </div></div>
    <div class="nowPlayingBar"></div></body></html>`);
  await page.addStyleTag({ path: path.resolve(__dirname, '../orbita.css') });
  // El cliente carga parte de sus reglas después de la hoja del tema.
  await page.addStyleTag({ content: `
    .playedIndicator .indicatorIcon { fill: #15100a; }
    .alphaPicker-fixed-right .MuiPaper-root { overflow: hidden; }
    .mdl-slider-background-lower:not(.mdl-slider-background-lower-clear) { background: #00a4dc; }
  ` });
  const activo = 'rgb(255, 180, 94)';
  comprobar('Menú activo', await estilo('.navMenuOption', 'color'), activo);
  await page.hover('.Mui-selected');
  comprobar('Letra seleccionada bajo el puntero', await estilo('.Mui-selected', 'backgroundColor'), 'rgb(242, 154, 46)');
  comprobar('La marca de visto es verde', await estilo('.playedIndicator svg', 'fill'), 'rgb(52, 211, 153)');
  comprobar('Control de visto', await estilo('[data-testid="CheckIcon"]', 'color'), 'rgb(52, 211, 153)');
  comprobar('Control de favorito', await estilo('[data-testid="FavoriteIcon"]', 'color'), 'rgb(251, 113, 133)');
  comprobar('Progreso en ámbar', await estilo('.mdl-slider-background-lower', 'backgroundColor'), activo);
  comprobar('El índice admite desplazamiento', await estilo('.alphaPicker-fixed-right .MuiPaper-root', 'overflowY'), 'auto');
  comprobar('La Z queda al alcance en pantallas bajas', await page.locator('.alphaPicker-fixed-right').evaluate(el => {
    const lista = el.firstElementChild;
    lista.scrollTop = lista.scrollHeight;
    return lista.scrollTop > 0 && lista.lastElementChild.getBoundingClientRect().bottom <= el.getBoundingClientRect().bottom;
  }), true);
  await page.focus('select');
  await page.evaluate(() => document.getAnimations().filter(a => a instanceof CSSTransition).forEach(a => a.finish()));
  comprobar('Borde del selector con foco', await estilo('select', 'borderTopColor'), activo);
  await page.keyboard.press('Tab');
  await preferencias('forced-colors');
  comprobar('Foco de alto contraste', await estilo('.actionSheetMenuItem', 'outlineStyle'), 'solid');
  await page.evaluate(() => {
    document.documentElement.className = 'layout-tv';
    const cartel = document.querySelector('.card');
    cartel.classList.add('show-focus');
    cartel.tabIndex = -1;
    cartel.focus();
  });
  comprobar('Cartel con foco en TV y alto contraste', await estilo('.cardScalable', 'outlineStyle', '::after'), 'solid');
  await page.evaluate(() => document.documentElement.className = '');
  await preferencias('prefers-reduced-motion', 'prefers-reduced-transparency');
  for (const btn of ['.submit', '.button-submit', '.MuiButton-containedPrimary']) {
    await page.hover(btn);
    comprobar('Sin salto ' + btn, await estilo(btn, 'transform'), 'none');
  }
  await page.hover('.button-submit');
  await page.mouse.down();
  comprobar('Sin escala al pulsar', await estilo('.button-submit', 'transform'), 'none');
  await page.mouse.up();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.hover('.cardScalable');
  comprobar('Cartel con teclado y ratón', (await estilo('.cardScalable', 'boxShadow', '::after')).includes('3px'), true);
  comprobar('Cabecera sin transparencia', await estilo('.skinHeader', 'backgroundColor'), 'rgb(7, 11, 18)');
  comprobar('Barra del reproductor', await estilo('.nowPlayingBar', 'backdropFilter'), 'none');
  comprobar('Las filas de otro tipo conservan su tamaño', await estilo('[data-type="Audio"] .listItemImage', 'aspectRatio'), 'auto');
  await page.hover('[data-type="Episode"]');
  await page.evaluate(() => document.getAnimations().filter(a => a instanceof CSSTransition).forEach(a => a.finish()));
  comprobar('Episodio opaco bajo el puntero', await estilo('[data-type="Episode"]', 'backgroundColor'), 'rgb(24, 35, 51)');
  for (const width of [320, 390, 600, 768, 1280]) {
    await ancho(width);
    const centrado = await page.evaluate(() => {
      const centro = el => { const r = el.getBoundingClientRect(); return r.left + r.width / 2; };
      return Math.abs(centro(document.querySelector('.listItemImage')) - centro(document.querySelector('.listItemImageButton'))) < 1;
    });
    comprobar('Play centrado a ' + width, centrado, true);
    if (width <= 800) comprobar('Sin franja vacía a ' + width, parseFloat(await estilo('.itemBackdrop','height')) <= 16, true);
  }
  await ancho(390);
  await page.evaluate(() => {
    document.documentElement.className = 'layout-mobile';
    document.querySelector('.detailImageContainer').classList.add('hide-desktop');
    document.querySelector('.itemName').textContent = 'UnTítuloSinEspacios'.repeat(5);
  });
  comprobar('El cartel no invade la cabecera móvil', await estilo('.itemBackdrop', 'marginTop'), '0px');
  comprobar('Cartel y título en columnas', await estilo('.infoWrapper', 'display'), 'grid');
  comprobar('Título móvil sin desbordamiento', await page.locator('.itemName').evaluate(e => e.scrollWidth <= e.clientWidth), true);
  await ancho(1024);
  comprobar('Tableta móvil sin franja vacía', parseFloat(await estilo('.itemBackdrop', 'height')) <= 16, true);
  comprobar('Cartel en tableta móvil', await estilo('.detailImageContainer > .card', 'position'), 'relative');
  await ancho(390);
  await page.evaluate(() => {
    document.querySelector('.itemDetailPage').append(document.querySelector('#childrenContent'));
    document.querySelector('.btnPlaystate').dataset.type = 'Season';
    document.querySelector('.listItemImage').style.backgroundImage = 'url("data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==")';
  });
  if (await page.evaluate(() => CSS.supports('height:anchor-size(height)'))) {
    comprobar('Cabecera con fotograma de episodio', parseFloat(await estilo('.itemBackdrop', 'height')) > 150, true);
    comprobar('Primer episodio sin transparencia', await estilo('[data-type="Episode"]', 'backgroundColor'), 'rgb(16, 25, 37)');
  }
  await page.evaluate(() => document.querySelector('.itemBackdrop').style.backgroundImage = document.querySelector('.listItemImage').style.backgroundImage);
  comprobar('Conserva arte propio', parseFloat(await estilo('.itemBackdrop', 'height')) > 150, true);
  await preferencias();
  await ancho(820);
  await page.evaluate(() => {
    document.documentElement.className = 'layout-desktop';
    document.querySelector('.btnPlaystate').dataset.type = 'Movie';
    document.querySelector('.itemBackdrop').style.backgroundImage = 'none';
    const cartel = document.querySelector('.detailImageContainer');
    cartel.classList.replace('hide-desktop', 'hide-mobile');
    document.querySelector('.detailPagePrimaryContainer').prepend(cartel);
  });
  comprobar('Ficha sin fondo a 820 px', parseFloat(await estilo('.itemBackdrop','height')) <= 16, true);
  comprobar('Controles bajo la cabecera', await estilo('.detailRibbon','marginTop'), '0px');
  comprobar('Título de escritorio sin desbordamiento', await page.locator('.itemName').evaluate(e => e.scrollWidth <= e.clientWidth), true);
  await page.evaluate(() => document.querySelector('.itemDetailPage').insertAdjacentHTML('afterbegin', '<div class="detailLogo">Logo</div>'));
  comprobar('Respeta el espacio del logotipo', parseFloat(await estilo('.itemBackdrop', 'height')) > 150, true);
  await page.evaluate(() => {
    document.querySelector('.detailLogo').classList.add('hide');
    document.body.insertAdjacentHTML('beforeend', '<div class="backdropContainer"><div class="displayingBackdropImage"></div></div>');
    document.querySelector('.displayingBackdropImage').style.backgroundImage = document.querySelector('.listItemImage').style.backgroundImage;
  });
  comprobar('Respeta el fondo global', parseFloat(await estilo('.itemBackdrop', 'height')) > 150, true);
  comprobar('Sin preferencias se conserva el cristal', (await estilo('.nowPlayingBar', 'backdropFilter')).includes('blur'), true);
  if (errores.length) console.table(errores);
  assert.equal(errores.length, 0, 'Regresiones en el tema');
  console.log(casos + ' comprobaciones de Órbita superadas.');
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.ORBITA_CHROMIUM, args: ['--disable-background-networking'] });
  try {
    await probar(await browser.newPage({ offline: true, serviceWorkers: 'block' }));
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
