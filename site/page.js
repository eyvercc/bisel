import { glass } from './glass.js';
const $ = s => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.glass').forEach(el => glass(el));

// The sheet of light: its edge is the ribbon of the logo, and the visitor moves it
const screen = $('.sweep'), range = $('.sweep input'), after = $('.sweep .after'), ribbons = document.querySelectorAll('.sweep path');
const edge = v => Array.from({ length: 33 }, (_, i) => { const y = i / 32; return [-34 + 168 * v + (.5 - y) * 44 + 9 * Math.sin(y * Math.PI * 2), y * 100]; });
let at = 0;
function light(v) {
  at = v; const e = edge(v);
  after.style.clipPath = `polygon(-80% 0, ${e.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(',')}, -80% 100%)`;
  const d = 'M' + e.map(([x, y]) => `${(x * 16).toFixed(1)} ${(y * 9).toFixed(1)}`).join('L');
  ribbons.forEach(p => p.setAttribute('d', d));
}
let moving;
function sweep(to, ms) {
  cancelAnimationFrame(moving); const from = at, t0 = performance.now();
  const step = t => { const k = Math.min(1, (t - t0) / ms), q = k < .5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2; light(from + (to - from) * q); range.value = at * 100; if (k < 1) moving = requestAnimationFrame(step); };
  moving = requestAnimationFrame(step);
}
range.addEventListener('input', () => { cancelAnimationFrame(moving); light(range.value / 100); });
const place = ev => { const r = screen.getBoundingClientRect(), y = (ev.clientY - r.top) / r.height; const x = (ev.clientX - r.left) / r.width * 100; return Math.min(1, Math.max(0, (x + 34 - (.5 - y) * 44 - 9 * Math.sin(y * Math.PI * 2)) / 168)); };
screen.addEventListener('pointerdown', ev => { if (ev.button) return; ev.preventDefault(); range.focus({ preventScroll: true }); screen.setPointerCapture(ev.pointerId); sweep(place(ev), 260); });
screen.addEventListener('pointermove', ev => { if (!screen.hasPointerCapture(ev.pointerId)) return; cancelAnimationFrame(moving); light(place(ev)); range.value = at * 100; });
light(calm ? .56 : 0); range.value = at * 100;
if (!calm) Promise.all([...document.querySelectorAll('.sweep img')].map(i => i.decode().catch(() => {}))).then(() => setTimeout(() => sweep(.56, 1900), 350));

// Copy buttons
document.querySelectorAll('.cmd button').forEach(b => b.addEventListener('click', async () => {
  const code = b.parentElement.querySelector('code');
  try { await navigator.clipboard.writeText(code.textContent); } catch { getSelection().selectAllChildren(code); document.execCommand('copy'); }
  b.textContent = b.dataset.done; clearTimeout(b.t); b.t = setTimeout(() => { b.textContent = b.dataset.copy; }, 1800);
}));

// What changes: one real recording at a time
const shot = $('.show img'), say = $('.show figcaption'), tabs = [...document.querySelectorAll('.parts button')];
const choose = b => { tabs.forEach(t => t.setAttribute('aria-pressed', t === b)); shot.src = shot.dataset.base + b.dataset.shot + (calm ? '-still' : '') + '.webp'; shot.alt = b.dataset.alt; say.textContent = b.dataset.say; };
tabs.forEach(b => b.addEventListener('click', () => choose(b)));
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { choose(tabs.find(t => t.ariaPressed === 'true')); o.disconnect(); } }, { rootMargin: '300px' }).observe(shot);

// Your system
const systems = [...document.querySelectorAll('.systems input')];
const pick = () => { const v = systems.find(i => i.checked).value; document.querySelectorAll('.fits > div').forEach(d => { d.hidden = d.dataset.for !== v; }); };
systems.forEach(i => i.addEventListener('change', pick)); pick();

// Headings get their line of light when they come into view
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('lit'); seen.unobserve(e.target); } }), { threshold: .6 });
document.querySelectorAll('h2').forEach(h => seen.observe(h));
