// Writes docs/ (English, and Spanish in es/) from the texts below: node site/build.mjs
// docs/ is a worktree of the branch gh-pages, with the films: the installer clones main and must not download them.
// First time: git worktree add docs gh-pages. Publish: commit and push inside docs/
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
const root = new URL('..', import.meta.url), at = p => new URL(p, root);
const REPO = 'https://github.com/eyvercc/bisel', SITE = 'https://eyver.top/bisel/', RAW = 'https://raw.githubusercontent.com/eyvercc/bisel/main/install.sh';
const LINE = `curl -fsSL ${RAW} | <b>bash</b>`, BACK = `curl -fsSL ${RAW} | bash -s -- <b>--restore</b>`;
const EXT = 'https://discourse.gnome.org/t/gnome-shell-breaks-catastrophically-every-few-months/8124', ZOR = 'https://forum.zorin.com/t/messed-with-the-theme/39113', ACT = 'https://forum.zorin.com/t/installing-the-whitesur-gtk-theme-has-replaced-the-activities-icon-of-the-default-zorin-themes/27479';
const SHOTS = ['windows', 'dock', 'menus', 'photos', 'snip', 'notes'], SYS = ['arch', 'u26', 'u2510', 'u24', 'u22', 'deb'];

const T = {
  en: {
    desc: 'One line in the terminal gives GNOME on Arch, Ubuntu and Debian the look of macOS 27. Another line brings your old desktop back.',
    skip: 'Skip to content', film: 'Film', what: 'What changes', sys: 'Your system', back: 'Go back', other: 'Español', otherHref: 'es/', get: 'Install',
    h1: 'Your whole desktop, in a <em>different light</em>', lead: 'Bisel gives GNOME the look of macOS 27: windows, dock, menus, icons, pointers and fonts. It takes one line in the terminal, on Arch, Ubuntu or Debian.',
    copy: 'Copy', done: 'Copied', free: 'Free, with its code in the open. It asks for your password once.',
    before: 'Ubuntu 26.10, freshly installed', after: 'The same computer with Bisel', sweep: 'Move the light', hint: 'Drag the light across the screen', hint2: 'Real captures',
    filmH: 'One line, <em>thirty seconds</em>', filmA: 'Film: Bisel changes a Linux desktop and brings it back',
    fearH: 'Theming GNOME has a <em>bad name</em>', fears: [
      ['“every time GNOME updates to a new version, basically all extensions break catastrophically”', EXT, 'A thread in the GNOME forum', 'Bisel knows which extensions work <b>from GNOME 42 to 51</b> and installs only those. After an update of your system, the same line adjusts it to the new version.'],
      ['“I uninstalled them and returned to the default settings, but now there are weird colors and other issues.”', ZOR, 'A thread in the Zorin forum', 'Before it changes anything, Bisel <b>saves your settings</b>. If the disk has room, it copies the whole system too.'],
      ['Removing a macOS theme left the apple icon behind', ACT, 'Summary of another Zorin thread, solved in the end', 'Going back returns the bar, the icons, the login screen and your default applications. <a href="#back">What stays on the disk</a> is written below.']],
    whatH: 'Look closer', parts: {
      windows: ['Windows', 'Super and Tab spreads your windows over the wallpaper. They keep their buttons on the left and round corners in every application.'],
      dock: ['Dock', 'A window folds into its icon when you minimize it, and comes back out of it.'],
      menus: ['Menus', 'System menu on the left, Control Center on the right, both of glass. One switch turns the whole screen from light to dark.'],
      photos: ['Photos', 'Circle something in a picture and it goes away. The AI model runs on your computer: the first time it asks before downloading it. The wait is cut in this recording.'],
      snip: ['Snips', 'A glass bar to snip, record, pick a colour or copy the text of an image. Then you can draw on it.'],
      notes: ['Notes', 'An application of its own, with folders, checklists and drawing. It never asks to save.'] },
    sysH: 'Will it work <em>on yours?</em>', sysP: 'It depends on your version of GNOME, so here is the answer for each one. It needs the GNOME desktop: on Kubuntu, Xubuntu or Ubuntu Server it stops without changing anything.', sysL: 'My computer has',
    systems: {
      arch: ['Arch', 'Everything works', 'With GNOME 51. The terminal also gets tabs with a name and a colour, panes and a command palette.', 'Google Chrome comes from the AUR, and the installer builds its package.'],
      u26: ['Ubuntu 26.04 or 26.10', 'Everything works', 'With GNOME 50 and 51.', 'Liquid Glass can be turned on and off in Settings, with the blur you want.'],
      u2510: ['Ubuntu 25.10', 'Everything works', 'With GNOME 49.', 'Canonical no longer updates this version of Ubuntu, so think about moving to 26.04.'],
      u24: ['Ubuntu 24.04', 'Almost everything', 'With GNOME 46. The menus of each application are missing from the top bar and, in Files, so is <i>Send to phone</i>.', 'An application that is open changes between light and dark when you close it and open it again.'],
      u22: ['Ubuntu 22.04', 'The look, with fewer parts', 'With GNOME 42 there are no desktop widgets, Mission Control, system menu, application menus or Liquid Glass, and corners are not rounded in every application.', 'The snipping bar is the one of GNOME. If you can, move to 24.04 first.'],
      deb: ['Debian 13', 'Everything works', 'With GNOME 48. If it says that curl is missing, run <code>sudo apt install curl</code> first.', 'An application that is open changes between light and dark when you close it and open it again.'] },
    backH: 'And if it’s <em>not for you?</em>', backP: 'Close Firefox and run the other line. Then log out and back in.', two: [['What comes back', 'Your settings from before the first install, the top bar, the icons, the login screen, and your browser, text editor and picture viewer. Your notes and original photos are kept.'], ['What stays', 'Google Chrome with its data and VLC stay installed. The extensions, themes, icons and packages stay on the disk, unused.']],
    endH: 'Turn on the <em>other light</em>', steps: [['Paste the line', 'It asks for your password once and works on its own.'], ['Let it finish', 'The first time it copies the whole system, which can take several minutes.'], ['It restarts', 'You have 20 seconds to save your work, or Ctrl and C to do it later.']],
    chrome: 'It also installs Google Chrome and makes it your default browser. <a href="https://github.com/eyvercc/bisel#installation">How to keep yours</a>.',
    foot: ['Code', 'Problems and ideas', 'License'],
    credits: 'The theme is based on MacTahoe, by <a href="https://github.com/vinceliuice">vinceliuice</a>. The icons and folders of macOS 27 are Apple’s: they are not in the repository, and each computer downloads them when installing. Bisel is not affiliated with Apple, Google or Canonical.',
    music: 'Music of the film: “<a href="https://freemusicarchive.org/music/beat-mekanik/single/touch-of-funk/">Touch of Funk</a>” by Beat Mekanik, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, shortened and mixed with sound effects. The voice is AI-generated.', by: 'Made by <a href="https://eyver.top/">eyvercc</a>',
  },
  es: {
    desc: 'Una línea en la terminal da a GNOME el aspecto de macOS 27 en Arch, Ubuntu y Debian. Otra línea te devuelve tu escritorio.',
    skip: 'Ir al contenido', film: 'Video', what: 'Qué cambia', sys: 'Tu sistema', back: 'Volver atrás', other: 'English', otherHref: '../', get: 'Instalar',
    h1: 'Todo tu escritorio, con <em>otra luz</em>', lead: 'Bisel da a GNOME el aspecto de macOS 27: ventanas, dock, menús, iconos, punteros y letra. Basta una línea en la terminal, en Arch, Ubuntu o Debian.',
    copy: 'Copiar', done: 'Copiada', free: 'Gratis y con el código abierto. Pide tu contraseña una sola vez.',
    before: 'Ubuntu 26.10 recién instalado', after: 'El mismo equipo con Bisel', sweep: 'Mover la luz', hint: 'Arrastra la luz por la pantalla', hint2: 'Capturas reales',
    filmH: 'Una línea, <em>treinta segundos</em>', filmA: 'Video: Bisel cambia un escritorio de Linux y lo devuelve',
    fearH: 'Cambiar el tema de GNOME tiene <em>mala fama</em>', fears: [
      ['«cada vez que GNOME pasa a una versión nueva, prácticamente todas las extensiones se rompen de forma catastrófica»', EXT, 'Un hilo del foro de GNOME, traducido', 'Bisel sabe qué extensiones funcionan <b>de GNOME 42 a 51</b> e instala solo esas. Si actualizas el sistema, la misma línea lo ajusta a la versión nueva.'],
      ['«Los desinstalé y volví a los ajustes de fábrica, pero ahora hay colores raros y otros problemas.»', ZOR, 'Un hilo del foro de Zorin, traducido', 'Antes de cambiar nada, Bisel <b>guarda tus ajustes</b>. Si cabe en el disco, copia también el sistema entero.'],
      ['Al quitar un tema de macOS, el icono de la manzana se quedó', ACT, 'Resumen de otro hilo de Zorin, resuelto al final', 'Al volver atrás regresan la barra, los iconos, la pantalla de inicio de sesión y tus programas predeterminados. <a href="#back">Lo que se queda en el disco</a> está escrito más abajo.']],
    whatH: 'Míralo de cerca', parts: {
      windows: ['Ventanas', 'Super y Tab reparte tus ventanas sobre el fondo. Llevan los botones a la izquierda y esquinas redondas en todas las aplicaciones.'],
      dock: ['Dock', 'Al minimizarla, la ventana se pliega dentro de su icono, y vuelve a salir de él.'],
      menus: ['Menús', 'El del sistema a la izquierda y el Centro de control a la derecha, los dos de vidrio. Un interruptor pasa toda la pantalla de claro a oscuro.'],
      photos: ['Fotos', 'Rodea algo en una imagen y desaparece. El modelo de IA corre en tu equipo: la primera vez pregunta antes de descargarlo. En esta grabación la espera está recortada.'],
      snip: ['Recortes', 'Una barra de vidrio para recortar, grabar, tomar un color o copiar el texto de una imagen. Después puedes dibujar encima.'],
      notes: ['Notas', 'Una aplicación propia, con carpetas, listas y dibujo. Nunca pregunta si quieres guardar.'] },
    sysH: '¿Funciona <em>en el tuyo?</em>', sysP: 'Depende de tu versión de GNOME, así que aquí tienes la respuesta para cada una. Necesita el escritorio GNOME: en Kubuntu, Xubuntu o Ubuntu Server se detiene sin cambiar nada.', sysL: 'Mi equipo tiene',
    systems: {
      arch: ['Arch', 'Funciona todo', 'Con GNOME 51. La terminal gana además pestañas con nombre y color, paneles y paleta de comandos.', 'Google Chrome viene del AUR, y el instalador compila su paquete.'],
      u26: ['Ubuntu 26.04 o 26.10', 'Funciona todo', 'Con GNOME 50 y 51.', 'Liquid Glass se enciende y se apaga en Ajustes, con el desenfoque que quieras.'],
      u2510: ['Ubuntu 25.10', 'Funciona todo', 'Con GNOME 49.', 'Canonical ya no actualiza esta versión de Ubuntu: piensa en pasar a la 26.04.'],
      u24: ['Ubuntu 24.04', 'Casi todo', 'Con GNOME 46. Faltan los menús de cada aplicación en la barra superior y, en Archivos, <i>Enviar al teléfono</i>.', 'Una aplicación abierta pasa de claro a oscuro cuando la cierras y la vuelves a abrir.'],
      u22: ['Ubuntu 22.04', 'El aspecto, con menos piezas', 'Con GNOME 42 no hay widgets, Mission Control, menú del sistema, menús de aplicación ni Liquid Glass, y las esquinas no se redondean en todas las aplicaciones.', 'La barra de recorte es la de GNOME. Si puedes, pasa antes a la 24.04.'],
      deb: ['Debian 13', 'Funciona todo', 'Con GNOME 48. Si dice que falta curl, ejecuta antes <code>sudo apt install curl</code>.', 'Una aplicación abierta pasa de claro a oscuro cuando la cierras y la vuelves a abrir.'] },
    backH: '¿Y si <em>no es para ti?</em>', backP: 'Cierra Firefox y ejecuta la otra línea. Después cierra la sesión y vuelve a entrar.', two: [['Lo que vuelve', 'Tus ajustes de antes de la primera instalación, la barra superior, los iconos, la pantalla de inicio de sesión, y tu navegador, editor de texto y visor de imágenes. Tus notas y tus fotos originales se conservan.'], ['Lo que se queda', 'Google Chrome, con sus datos, y VLC siguen instalados. Las extensiones, los temas, los iconos y los paquetes quedan en el disco, sin usarse.']],
    endH: 'Enciende la <em>otra luz</em>', steps: [['Pega la línea', 'Pide tu contraseña una vez y trabaja sola.'], ['Deja que termine', 'La primera vez copia el sistema entero, y eso puede tardar varios minutos.'], ['Se reinicia', 'Tienes 20 segundos para guardar tu trabajo, o Ctrl y C para hacerlo después.']],
    chrome: 'También instala Google Chrome y lo deja como navegador predeterminado. <a href="https://github.com/eyvercc/bisel/blob/main/README-ES.md">Cómo conservar el tuyo</a>.',
    foot: ['Código', 'Problemas e ideas', 'Licencia'],
    credits: 'El tema parte de MacTahoe, de <a href="https://github.com/vinceliuice">vinceliuice</a>. Los iconos y carpetas de macOS 27 son de Apple: no están en el repositorio, cada equipo los descarga al instalar. Bisel no tiene relación con Apple, Google ni Canonical.',
    music: 'Música del video: «<a href="https://freemusicarchive.org/music/beat-mekanik/single/touch-of-funk/">Touch of Funk</a>», de Beat Mekanik, <a href="https://creativecommons.org/licenses/by/4.0/deed.es">CC BY 4.0</a>, recortada y mezclada con efectos de sonido. La voz está generada con IA.', by: 'Hecho por <a href="https://eyver.top/">eyvercc</a>',
  },
};
const attr = s => s.replace(/<[^>]+>/g, '').replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const cmd = (t, line) => `<div class="cmd"><code>${line}</code><button type="button" data-copy="${t.copy}" data-done="${t.done}" aria-live="polite">${t.copy}</button></div>`;

const page = (l, t, up) => `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; media-src 'self'">
<title>Bisel</title>
<meta name="description" content="${attr(t.desc)}">
<meta name="theme-color" content="#fcf6f5" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#1c0e1b" media="(prefers-color-scheme: dark)">
<meta property="og:title" content="Bisel"><meta property="og:description" content="${attr(t.desc)}"><meta property="og:image" content="${SITE}film-${l}.jpg"><meta property="og:url" content="${SITE}${l === 'es' ? 'es/' : ''}"><meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${SITE}${l === 'es' ? 'es/' : ''}"><link rel="alternate" hreflang="en" href="${SITE}"><link rel="alternate" hreflang="es" href="${SITE}es/">
<link rel="icon" href="${up}icon.svg" type="image/svg+xml"><link rel="preload" href="${up}figtree.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="${up}style.css">
</head>
<body>
<a class="skip" href="#content">${t.skip}</a>
<nav class="glass"><a class="name" href="#content"><img src="${up}icon.svg" alt="" width="32" height="32">bisel</a><a class="wide" href="#film">${t.film}</a><a class="wide" href="#what">${t.what}</a><a class="wide" href="#system">${t.sys}</a><a class="wide" href="#back">${t.back}</a><a href="${t.otherHref}" hreflang="${l === 'es' ? 'en' : 'es'}">${t.other}</a><a class="go" href="#install">${t.get}</a></nav>
<main id="content">
  <section class="hero">
    <h1>${t.h1}</h1>
    <div class="under"><p class="lead">${t.lead}</p><div>${cmd(t, LINE)}<p class="small">${t.free}</p></div></div>
    <div class="sweep"><img src="${up}img/before.webp" alt="${t.before}" width="1600" height="900"><img class="after" src="${up}img/after.webp" alt="${t.after}" width="1600" height="900"><svg viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true"><path class="halo"/><path class="core"/></svg><input type="range" min="0" max="100" value="56" aria-label="${t.sweep}"></div>
    <p class="hint"><span>${t.hint}</span><span>${t.hint2}</span></p>
  </section>
  <section class="film" id="film"><h2>${t.filmH}</h2><video data-sonido controls muted playsinline preload="none" poster="${up}film-${l}.jpg" src="${up}film-${l}.mp4" aria-label="${t.filmA}"></video></section>
  <section><h2>${t.fearH}</h2><div class="fear">${t.fears.map(([q, u, by, a]) => `
    <div><blockquote cite="${u}">${q}<cite><a href="${u}">${by}</a></cite></blockquote><p>${a}</p></div>`).join('')}</div></section>
  <section id="what"><h2>${t.whatH}</h2><div class="parts"><ul>${SHOTS.map((s, i) => `<li><button type="button" aria-pressed="${!i}" data-shot="${s}" data-alt="Bisel: ${attr(t.parts[s][0])}" data-say="${attr(t.parts[s][1])}">${t.parts[s][0]}</button></li>`).join('')}</ul><figure class="show"><img src="${up}img/windows-still.webp" data-base="${up}img/" alt="Bisel: ${t.parts.windows[0]}" width="1120" height="630" loading="lazy"><figcaption aria-live="polite">${t.parts.windows[1]}</figcaption></figure></div></section>
  <section class="sys" id="system"><div><h2>${t.sysH}</h2><p class="lead" style="margin-top:28px">${t.sysP}</p><fieldset class="systems"><legend>${t.sysL}</legend>${SYS.map((s, i) => `<label><input type="radio" name="sys" value="${s}"${i === 1 ? ' checked' : ''}><span>${t.systems[s][0]}</span></label>`).join('')}</fieldset></div><div class="fits" aria-live="polite">${SYS.map(s => `<div data-for="${s}"><h3>${t.systems[s][1]}</h3><p>${t.systems[s][2]}</p><p>${t.systems[s][3]}</p></div>`).join('')}</div></section>
  <section class="back" id="back"><h2>${t.backH}</h2>${cmd(t, BACK)}<p class="small">${t.backP}</p><div class="two">${t.two.map(([h, p]) => `<div><h3>${h}</h3><p>${p}</p></div>`).join('')}</div></section>
  <section class="end" id="install"><h2>${t.endH}</h2>${cmd(t, LINE)}<ol>${t.steps.map(([h, p]) => `<li><b>${h}</b>${p}</li>`).join('')}</ol><p class="small" style="margin-top:44px">${t.chrome}</p></section>
</main>
<footer><nav aria-label="GitHub"><a href="${REPO}">${t.foot[0]}</a><a href="${REPO}/issues">${t.foot[1]}</a><a href="${REPO}/blob/main/LICENSE">${t.foot[2]}</a><a href="${up}figtree-OFL.txt">Figtree, OFL</a><a href="${up}geologica-OFL.txt">Geologica, OFL</a><a href="${up}liquid-glass-LICENSE.txt">Liquid Glass, MIT</a></nav><p>${t.credits}</p><p>${t.music}</p><p>${t.by}</p></footer>
<script src="${up}autoplay.js" data-acento="#ef9a6e" data-icono="#fff3ee" data-fondo="#2a1428" defer></script>
<script type="module" src="${up}page.js"></script>
</body>
</html>
`;
mkdirSync(at('docs/es/'), { recursive: true });
writeFileSync(at('docs/index.html'), page('en', T.en, '')); writeFileSync(at('docs/es/index.html'), page('es', T.es, '../'));
for (const f of ['page.js', 'glass.js', 'autoplay.js', 'style.css', 'icon.svg', 'img', 'figtree.woff2', 'geologica.woff2', 'figtree-OFL.txt', 'geologica-OFL.txt', 'liquid-glass-LICENSE.txt']) cpSync(at('site/' + f), at('docs/' + f), { recursive: true });
for (const l of ['en', 'es']) for (const x of ['mp4', 'jpg']) if (!existsSync(at(`docs/film-${l}.${x}`))) console.warn(`missing docs/film-${l}.${x}`);
