/* ==========================================================================
   Boot + Lenis
   ========================================================================== */
const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

let Lenis = null;
try {
  ({ default: Lenis } = await import('lenis'));
} catch (err) {
  console.warn('Lenis non disponibile: uso lo scroll nativo.', err);
}
clearTimeout(window.__fioreBoot);
const bootFailed = root.classList.contains('js-failed');

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.scrollTo(0, 0);
// Native fallback with the same surface, used if the CDN is unreachable.
const lenis = Lenis ? new Lenis({ smoothWheel: !reduce }) : {
  raf() {}, stop() {}, start() {}, on() {},
  scrollTo(target, { offset = 0 } = {}) {
    const top = typeof target === 'number' ? target : target.getBoundingClientRect().top + scrollY + offset;
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  },
};
function raf(t) {
  lenis.raf(t);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

/* ==========================================================================
   Adaptive grid (scale up above 1920px)
   ========================================================================== */
function applyAdaptiveGrid() {
  const FONT_BASE = 16;
  const baseWidth = 1920;
  const coef = 0.6666;
  const w = window.innerWidth;
  const widthReduction = ((baseWidth - w) / baseWidth) * 100;
  const size = FONT_BASE - (FONT_BASE * (widthReduction * coef)) / 100;
  if (size > FONT_BASE) {
    document.documentElement.style.fontSize = size + 'px';
  } else {
    document.documentElement.style.removeProperty('font-size');
  }
}
applyAdaptiveGrid();
addEventListener('resize', applyAdaptiveGrid);

/* ==========================================================================
   Scroll lock — one model shared by loader, nav and modal
   ========================================================================== */
const scrollLocks = new Set();
function stopScroll(key = 'default') {
  scrollLocks.add(key);
  lenis.stop();
  root.style.position = 'relative';
  root.style.overflow = 'hidden';
  root.style.height = '100%';
}
function startScroll(key = 'default') {
  scrollLocks.delete(key);
  if (scrollLocks.size) return; // another overlay still holds the lock
  lenis.start();
  root.style.removeProperty('position');
  root.style.removeProperty('overflow');
  root.style.removeProperty('height');
}

/* ==========================================================================
   Spring (tension/friction, mass 1, dt 1/60) + hover bindings
   ========================================================================== */
class Spring {
  constructor(onUpdate, { tension = 320, friction = 18 } = {}) {
    this.x = 0; this.v = 0; this.target = 0;
    this.tension = tension; this.friction = friction;
    this.onUpdate = onUpdate; this.id = 0;
    this.tick = this.tick.bind(this);
  }
  set(target) {
    this.target = target;
    if (!this.id) this.id = requestAnimationFrame(this.tick);
  }
  tick() {
    const dt = 1 / 60;
    const accel = this.tension * (this.target - this.x) - this.friction * this.v;
    this.v += accel * dt;
    this.x += this.v * dt;
    const settled = Math.abs(this.target - this.x) < 0.001 && Math.abs(this.v) < 0.001;
    if (settled) { this.x = this.target; this.v = 0; }
    this.onUpdate(this.x);
    this.id = settled ? 0 : requestAnimationFrame(this.tick);
  }
}
const SPRINGS = {
  fast: { tension: 320, friction: 18 },
  link: { tension: 320, friction: 22 },
  row:  { tension: 240, friction: 26 },
  card: { tension: 210, friction: 26 },
};
function bindHover(el) {
  const spring = new Spring((v) => el.style.setProperty('--h', v.toFixed(4)), SPRINGS[el.dataset.hover] || SPRINGS.fast);
  el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' || e.pointerType === 'pen') spring.set(1); });
  el.addEventListener('pointerleave', () => spring.set(0));
  el.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) spring.set(1); });
  el.addEventListener('focusout', () => spring.set(0));
}
if (canHover && !reduce) $$('[data-hover]').forEach(bindHover);

/* ==========================================================================
   Glow system — cursor-reactive light (CSS does the rest)
   ========================================================================== */
const GLOW_TRIGGERS = '[data-glow], [data-glow-group]';
function glowMembers(trigger) {
  const own = trigger.matches('[data-glow]') ? [trigger] : [];
  const inside = trigger.matches('[data-glow-group]') ? $$('[data-glow]:not([data-glow~="self"])', trigger) : [];
  return own.concat(inside);
}
function lightTargets(glowEl) {
  if (glowEl.matches('[data-lines]')) return $$('.line-inner', glowEl);
  const glyphs = $$('[data-glow-glyphs]', glowEl);
  return glyphs.length ? glyphs : [glowEl];
}
function placeLight(e) {
  let trigger = e.target instanceof Element ? e.target.closest(GLOW_TRIGGERS) : null;
  while (trigger) {
    glowMembers(trigger).forEach((member) => {
      lightTargets(member).forEach((t) => {
        const r = t.getBoundingClientRect();
        t.style.setProperty('--lx', `${(e.clientX - r.left).toFixed(1)}px`);
        t.style.setProperty('--ly', `${(e.clientY - r.top).toFixed(1)}px`);
      });
    });
    trigger = trigger.parentElement?.closest(GLOW_TRIGGERS);
  }
}
if (canHover && !reduce) {
  let lastMove = null;
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    if (!lastMove) requestAnimationFrame(() => { placeLight(lastMove); lastMove = null; });
    lastMove = e;
  }, { passive: true });
}
// Touch screens have no hover: light the signature while it is on screen instead.
if (!canHover) {
  $$('[data-glow~="signature"]').forEach((sig) => {
    new IntersectionObserver(([entry]) => sig.classList.toggle('is-lit', entry.isIntersecting), { threshold: 0.6 }).observe(sig);
  });
}

/* ==========================================================================
   Text + block reveals
   ========================================================================== */
function splitWords(el) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  let i = 0;
  nodes.forEach((node) => {
    const frag = document.createDocumentFragment();
    node.textContent.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
      const w = document.createElement('span');
      w.className = 'w';
      w.textContent = part;
      w.style.transitionDelay = `${i++ * 35}ms`;
      frag.appendChild(w);
    });
    node.replaceWith(frag);
  });
}
function prepareLines(el, base = 0) {
  const stagger = Number(el.dataset.lineStagger || 120);
  $$('.line-inner', el).forEach((line, i) => { line.style.transitionDelay = `${base + i * stagger}ms`; });
}
function prepareStagger(el) {
  const stagger = Number(el.dataset.stagger || 90);
  $$('.st', el).forEach((child, i) => { child.style.transitionDelay = `${i * stagger}ms`; });
}

const revealTargets = $$('.rv:not([data-hero]), [data-lines]:not([data-hero]), [data-words], [data-stagger], .stats-panel');
if (reduce || bootFailed) {
  revealTargets.forEach((el) => el.classList.add('is-in'));
} else {
  $$('[data-words]').forEach(splitWords);
  $$('[data-lines]:not([data-hero])').forEach((el) => prepareLines(el));
  $$('[data-stagger]').forEach(prepareStagger);
  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      revealIO.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0 });
  revealTargets.forEach((el) => revealIO.observe(el));
}

/* ==========================================================================
   Page loader → ready
   ========================================================================== */
window.__fioreReady = false;
const header = $('#header');
function heroEntrance() {
  header.style.transitionDelay = '150ms';
  header.classList.add('is-in');
  $$('[data-hero]').forEach((el) => {
    const delay = Number(el.dataset.hero) || 0;
    if (el.hasAttribute('data-lines')) prepareLines(el, delay);
    else el.style.transitionDelay = `${delay}ms`;
    el.classList.add('is-in');
  });
  // Drop entrance delays so later transitions on these nodes react instantly.
  setTimeout(() => {
    header.style.transitionDelay = '';
    $$('[data-hero]').forEach((el) => { el.style.transitionDelay = ''; });
  }, 2600);
}
function markReady() {
  window.__fioreReady = true;
  document.dispatchEvent(new CustomEvent('fiore:ready'));
  heroEntrance();
  const hashTarget = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
  if (hashTarget) setTimeout(() => lenis.scrollTo(hashTarget, { offset: 0 }), 120);
}
function runLoader() {
  const loader = $('#loader');
  if (!loader || bootFailed) { loader?.remove(); markReady(); return; }
  stopScroll('loader');
  const fill = $('.loader__fill', loader);
  const count = $('.loader__count', loader);
  const duration = reduce ? 300 : 1300;
  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const t0 = performance.now();
  function step(now) {
    const p = Math.min((now - t0) / duration, 1);
    const v = easeInOutCubic(p);
    fill.style.transform = `scaleX(${v})`;
    count.textContent = String(Math.round(v * 100)).padStart(3, '0');
    if (p < 1) { requestAnimationFrame(step); return; }
    loader.classList.add('is-leaving');
    setTimeout(() => {
      loader.remove();
      startScroll('loader');
      markReady();
    }, reduce ? 0 : 720);
  }
  requestAnimationFrame(step);
}
runLoader();

/* ==========================================================================
   Live clock (visitor's local time, Italian format)
   ========================================================================== */
const timeFmt = new Intl.DateTimeFormat('it-IT', { hour: '2-digit', minute: '2-digit' });
const dateFmt = new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
function tickClock() {
  const now = new Date();
  const time = timeFmt.format(now);
  const date = dateFmt.format(now);
  $$('[data-clock-time]').forEach((n) => {
    n.textContent = time;
    if (n.tagName === 'TIME') n.dateTime = now.toISOString();
  });
  $$('[data-clock-date]').forEach((n) => { n.textContent = date; });
}
tickClock();
setInterval(tickClock, 1000);
$$('[data-year]').forEach((n) => { n.textContent = new Date().getFullYear(); });

/* ==========================================================================
   Hero — liquid image reveal
   ========================================================================== */
function initLiquid(media) {
  const img = $('.hero-base', media);
  const canvas = $('.hero-canvas', media);
  img.addEventListener('error', () => media.classList.add('is-fallback'));
  if (reduce || !canHover || !canvas.getContext) return; // static base image only

  const ctx = canvas.getContext('2d');
  const colour = document.createElement('canvas');
  const cctx = colour.getContext('2d');
  const mask = document.createElement('canvas');
  const mctx = mask.getContext('2d');
  const brush = document.createElement('canvas');
  const bctx = brush.getContext('2d');

  const brushRadius = 143;
  const decay = 0.016;
  const IDLE_FRAMES = 120;
  const MAX_POINTS = 60;
  let dpr = 1;
  let imageReady = false;
  let running = false;
  let idle = 0;
  let last = null;
  let visible = true;
  const queue = [];

  function objectPosition() {
    const [x = '50%', y = '50%'] = getComputedStyle(img).objectPosition.split(' ');
    return [parseFloat(x) / 100, parseFloat(y) / 100];
  }
  function buildBrush() {
    const r = brushRadius * dpr;
    brush.width = brush.height = Math.ceil(r * 2);
    const g = bctx.createRadialGradient(r, r, 0, r, r, r);
    g.addColorStop(0, 'rgba(0,0,0,1)');
    g.addColorStop(0.55, 'rgba(0,0,0,0.82)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    bctx.fillStyle = g;
    bctx.fillRect(0, 0, brush.width, brush.height);
  }
  function drawColourLayer() {
    if (!imageReady) return;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale = Math.max(colour.width / iw, colour.height / ih); // cover, no distortion
    const dw = iw * scale;
    const dh = ih * scale;
    const [px, py] = objectPosition();
    cctx.clearRect(0, 0, colour.width, colour.height);
    cctx.drawImage(img, (colour.width - dw) * px, (colour.height - dh) * py, dw, dh);
  }
  function clearAll() {
    mctx.clearRect(0, 0, mask.width, mask.height);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  function resize() {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    [canvas, colour, mask].forEach((c) => {
      c.width = Math.max(1, Math.round(rect.width * dpr));
      c.height = Math.max(1, Math.round(rect.height * dpr));
    });
    buildBrush();
    drawColourLayer();
    clearAll();
  }
  function frame() {
    const fade = decay + Math.min(idle * 0.004, 0.5);
    mctx.globalCompositeOperation = 'destination-out';
    mctx.fillStyle = `rgba(0,0,0,${fade})`;
    mctx.fillRect(0, 0, mask.width, mask.height);
    mctx.globalCompositeOperation = 'source-over';
    const half = brush.width / 2;
    for (const p of queue) mctx.drawImage(brush, p.x * dpr - half, p.y * dpr - half);
    queue.length = 0;

    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(colour, 0, 0);
    ctx.globalCompositeOperation = 'destination-in';
    ctx.drawImage(mask, 0, 0);
    ctx.globalCompositeOperation = 'source-over';

    idle += 1;
    if (idle > IDLE_FRAMES) { clearAll(); running = false; return; } // stop redrawing when idle
    requestAnimationFrame(frame);
  }
  function start() {
    if (running) return;
    running = true;
    requestAnimationFrame(frame);
  }

  window.addEventListener('pointermove', (e) => {
    if (!imageReady || !visible || (e.pointerType !== 'mouse' && e.pointerType !== 'pen')) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (x < -brushRadius || y < -brushRadius || x > rect.width + brushRadius || y > rect.height + brushRadius) {
      last = null;
      return;
    }
    if (last) {
      const dx = x - last.x;
      const dy = y - last.y;
      const step = Math.max(brushRadius * 0.3, 1);
      const n = Math.min(Math.floor(Math.hypot(dx, dy) / step), MAX_POINTS);
      for (let i = 1; i < n; i++) queue.push({ x: last.x + (dx * i) / n, y: last.y + (dy * i) / n });
    }
    queue.push({ x, y });
    last = { x, y };
    idle = 0;
    start();
  }, { passive: true });

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) last = null;
  }).observe(media);

  const onReady = () => { imageReady = img.naturalWidth > 0; drawColourLayer(); };
  if (img.complete && img.naturalWidth) onReady();
  else img.addEventListener('load', onReady, { once: true });
}
$$('[data-liquid]').forEach(initLiquid);

/* ==========================================================================
   Hero card carousel
   ========================================================================== */
function initCarousel(card) {
  const slides = $$('[data-slide]', card);
  const dots = $$('[data-dot]', card);
  const flower = $('[data-carousel-flower]', card);
  const num = $('[data-carousel-num]', card);
  const total = slides.length;
  let index = 0;

  function go(next, dir) {
    next = (next + total) % total;
    if (next === index) return;
    const from = slides[index];
    const to = slides[next];
    to.classList.add('no-t');
    to.classList.toggle('is-before', dir < 0);
    void to.offsetWidth; // commit the start position before animating
    to.classList.remove('no-t', 'is-before');
    to.classList.add('is-active');
    to.removeAttribute('aria-hidden');
    from.classList.remove('is-active');
    from.classList.toggle('is-before', dir > 0);
    from.setAttribute('aria-hidden', 'true');
    index = next;
    dots.forEach((d, i) => d.setAttribute('aria-current', String(i === index)));
    flower.style.transform = `rotate(${index * 72}deg)`;
    num.textContent = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  }
  $('[data-next]', card).addEventListener('click', () => go(index + 1, 1));
  $('[data-prev]', card).addEventListener('click', () => go(index - 1, -1));
  dots.forEach((d, i) => d.addEventListener('click', () => go(i, i > index ? 1 : -1)));
  card.addEventListener('click', (e) => {
    if (e.target.closest('button, a')) return;
    go(index + 1, 1);
  });
}
$$('[data-carousel]').forEach(initCarousel);

/* ==========================================================================
   Stats — count up with scroll progress (top bottom → center center)
   ========================================================================== */
function initStats(grid) {
  const nums = $$('[data-count]', grid);
  const render = (p) => nums.forEach((n) => { n.textContent = Math.round(p * Number(n.dataset.count)) + (n.dataset.suffix || ''); });
  if (reduce || bootFailed) { render(1); return; }
  let lastRun = 0;
  let queued = false;
  function update() {
    lastRun = performance.now();
    const rect = grid.getBoundingClientRect();
    const vh = window.innerHeight;
    const start = vh;                          // grid top reaches viewport bottom
    const end = vh / 2 - rect.height / 2;      // grid centre reaches viewport centre
    const p = Math.min(Math.max((start - rect.top) / (start - end), 0), 1);
    render(p);
  }
  function onScroll() {
    const wait = 30 - (performance.now() - lastRun);
    if (wait <= 0) { update(); return; }
    if (queued) return;
    queued = true;
    setTimeout(() => { queued = false; update(); }, wait);
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  update();
}
$$('[data-stats]').forEach(initStats);

/* ==========================================================================
   Overlays: focus trap helpers
   ========================================================================== */
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select, [tabindex]:not([tabindex="-1"])';
function trapFocus(container, e) {
  const items = $$(FOCUSABLE, container).filter((el) => el.offsetParent !== null || el === document.activeElement);
  if (!items.length) return;
  const first = items[0];
  const lastItem = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastItem.focus(); }
  else if (!e.shiftKey && document.activeElement === lastItem) { e.preventDefault(); first.focus(); }
}

/* ==========================================================================
   Navigation overlay
   ========================================================================== */
const nav = $('#nav');
const menuBtn = $('#menu-btn');
let navOpen = false;
let navReturnFocus = null;
function openNav() {
  if (navOpen) return;
  navOpen = true;
  navReturnFocus = document.activeElement;
  nav.inert = false;
  nav.setAttribute('aria-hidden', 'false');
  $$('.nav-link', nav).forEach((link, i) => { link.style.transitionDelay = `${i * 45 + 80}ms`; });
  nav.classList.add('is-open');
  menuBtn.setAttribute('aria-expanded', 'true');
  stopScroll('nav');
  setTimeout(() => $('[data-nav-close]', nav).focus(), 60);
}
function closeNav({ restoreFocus = true } = {}) {
  if (!navOpen) return;
  navOpen = false;
  $$('.nav-link', nav).forEach((link) => { link.style.transitionDelay = '0ms'; });
  nav.classList.remove('is-open');
  nav.setAttribute('aria-hidden', 'true');
  nav.inert = true;
  menuBtn.setAttribute('aria-expanded', 'false');
  startScroll('nav');
  if (restoreFocus) (navReturnFocus || menuBtn).focus({ preventScroll: true });
}
menuBtn.addEventListener('click', openNav);
$('[data-nav-close]', nav).addEventListener('click', () => closeNav());

/* ==========================================================================
   Request modal
   ========================================================================== */
const modal = $('#modal');
const form = $('#request-form');
const formView = $('[data-modal-form-view]', modal);
const successView = $('[data-modal-success]', modal);
const submitBtn = $('button[type="submit"]', form);
const submitLabel = $('[data-submit-label]', form);
const fields = {
  name: $('#f-name'),
  email: $('#f-email'),
  request: $('#f-request'),
};
let modalOpen = false;
let modalReturnFocus = null;
let resetTimer = 0;
let submitTimer = 0;

function setError(input, message) {
  const err = $(`#${input.id}-err`);
  err.textContent = message;
  if (message) input.setAttribute('aria-invalid', 'true');
  else input.removeAttribute('aria-invalid');
}
function resetModal() {
  clearTimeout(submitTimer);
  form.reset();
  Object.values(fields).forEach((input) => setError(input, ''));
  submitBtn.disabled = false;
  submitLabel.textContent = 'Invia richiesta';
  formView.hidden = false;
  successView.hidden = true;
}
function openModal({ service = '', returnFocus = null } = {}) {
  if (modalOpen) return;
  clearTimeout(resetTimer);
  modalOpen = true;
  modalReturnFocus = returnFocus || document.activeElement;
  if (service && !fields.request.value.trim()) fields.request.value = `Vorrei prenotare: ${service}. `;
  modal.inert = false;
  modal.setAttribute('aria-hidden', 'false');
  modal.classList.add('is-open');
  stopScroll('modal');
  setTimeout(() => fields.name.focus({ preventScroll: true }), 80);
}
function closeModal() {
  if (!modalOpen) return;
  modalOpen = false;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  modal.inert = true;
  startScroll('modal');
  modalReturnFocus?.focus?.({ preventScroll: true });
  resetTimer = setTimeout(resetModal, 300 + (reduce ? 0 : 450)); // ~300ms after the exit animation
}
$$('[data-modal-close]', modal).forEach((el) => el.addEventListener('click', closeModal));
Object.values(fields).forEach((input) => input.addEventListener('input', () => setError(input, '')));

function validate() {
  const checks = [
    [fields.name, (v) => (v ? '' : 'Inserisci il tuo nome.')],
    [fields.email, (v) => (!v ? 'Inserisci la tua email.' : (fields.email.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) ? 'Inserisci un indirizzo email valido.' : '')],
    [fields.request, (v) => (v ? '' : 'Scrivi due parole sulla tua richiesta.')],
  ];
  let firstInvalid = null;
  checks.forEach(([input, rule]) => {
    const message = rule(input.value.trim());
    setError(input, message);
    if (message && !firstInvalid) firstInvalid = input;
  });
  firstInvalid?.focus();
  return !firstInvalid;
}
form.addEventListener('submit', (e) => {
  e.preventDefault(); // local demo: nothing is sent anywhere
  if (!validate()) return;
  submitBtn.disabled = true;
  submitLabel.textContent = 'Un momento…';
  submitTimer = setTimeout(() => {
    const firstName = fields.name.value.trim().split(/\s+/)[0];
    $('[data-success-title]', modal).textContent = `Grazie, ${firstName}!`;
    formView.hidden = true;
    successView.hidden = false;
    $('[data-success-title]', modal).focus({ preventScroll: true });
  }, 900);
});

/* ==========================================================================
   Global wiring: modal triggers, anchors, keyboard
   ========================================================================== */
document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-open-modal]');
  if (trigger) {
    e.preventDefault();
    const fromNav = navOpen && nav.contains(trigger);
    openModal({ service: trigger.dataset.service || '', returnFocus: fromNav ? menuBtn : trigger });
    if (fromNav) closeNav({ restoreFocus: false }); // modal already holds the scroll lock
    return;
  }
  if (e.target.closest('[data-scroll-top]')) {
    const wasOpen = navOpen;
    closeNav({ restoreFocus: false });
    setTimeout(() => lenis.scrollTo(0), wasOpen ? 380 : 0);
    return;
  }
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;
  const hash = link.getAttribute('href');
  const target = hash.length > 1 ? document.querySelector(hash) : null;
  if (!target) return;
  e.preventDefault();
  const wasOpen = navOpen;
  closeNav({ restoreFocus: false });
  setTimeout(() => {
    if (hash === '#home') lenis.scrollTo(0);
    else lenis.scrollTo(target, { offset: 0 });
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }, wasOpen ? 380 : 0);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (modalOpen) closeModal();
    else if (navOpen) closeNav();
    return;
  }
  if (e.key !== 'Tab') return;
  if (modalOpen) trapFocus($('.modal-panel', modal), e);
  else if (navOpen) trapFocus(nav, e);
});

/* ==========================================================================
   Reels carousel: active video in the centre, neighbours smaller at the sides
   ========================================================================== */
$$('[data-reels]').forEach((stage) => {
  const slides = $$('.reel', stage);
  const videos = slides.map((s) => $('video', s));
  const count = $('[data-reel-count]', stage);
  const hint = $('.reels-hint', stage);
  const n = slides.length;
  let active = 0;
  let inView = false;
  let sound = false;
  const pad = (v) => String(v).padStart(2, '0');
  function layout() {
    slides.forEach((slide, i) => {
      let o = i - active;
      if (o > n / 2) o -= n;
      if (o < -n / 2) o += n; // wrap around
      const a = Math.abs(o);
      slide.style.transform = `translateX(${o * 68}%) scale(${a ? 0.8 - (a - 1) * 0.1 : 1})`;
      slide.style.opacity = a ? 0.5 : 1;
      slide.style.zIndex = String(10 - a);
      slide.setAttribute('aria-hidden', a ? 'true' : 'false');
    });
    count.textContent = `${pad(active + 1)} / ${pad(n)}`;
    videos.forEach((v, i) => {
      if (i === active && inView && !reduce) { v.muted = !sound; v.play().catch(() => {}); }
      else v.pause();
    });
  }
  const go = (i) => { active = (i + n) % n; layout(); };
  $('[data-reel-next]', stage).addEventListener('click', () => go(active + 1));
  $('[data-reel-prev]', stage).addEventListener('click', () => go(active - 1));
  const track = $('.reels-track', stage);
  let x0 = null;
  track.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
  track.addEventListener('pointerup', (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 40) { go(active + (dx < 0 ? 1 : -1)); return; }
    const i = slides.indexOf(e.target.closest('.reel'));
    if (i < 0) return;
    if (i !== active) { go(i); return; }
    sound = !sound;
    videos[active].muted = !sound;
    if (videos[active].paused) videos[active].play().catch(() => {});
    hint.textContent = sound ? 'Audio attivo: tocca di nuovo per toglierlo' : "Tocca il video per attivare l'audio";
  });
  new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; layout(); }, { threshold: 0.35 }).observe(stage);
  layout();
});
