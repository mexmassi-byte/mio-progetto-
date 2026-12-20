// Meder & Tal: the film control, the retracting banner, the safelight beam through the six phases
// and the one rise of a print. Everything here is progressive: without script every element is in place.
(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // the aquarium film: muted, playing while on screen, with a pause control (it loops past 5 s)
  document.querySelectorAll('video').forEach(function (video) {
    if (reduced) { video.removeAttribute('autoplay'); video.pause(); }
    new IntersectionObserver(function (e) {
      if (e[0].isIntersecting && !reduced && !video.dataset.paused) { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
      else video.pause();
    }, { threshold: 0.05 }).observe(video);
  });
  var toggle = document.querySelector('[data-film-toggle]');
  var film = document.querySelector('[data-film]');
  if (toggle && film) {
    var show = function () { var paused = film.paused; toggle.setAttribute('aria-pressed', String(paused)); toggle.textContent = paused ? 'Film abspielen' : 'Film anhalten'; };
    toggle.addEventListener('click', function () {
      if (film.paused) { delete film.dataset.paused; film.play(); } else { film.dataset.paused = '1'; film.pause(); }
    });
    film.addEventListener('play', show); film.addEventListener('pause', show); show();
  }

  // the banner retracts once the visitor reads down, and returns at the top
  var chrome = document.querySelector('[data-chrome]');
  if (chrome) {
    var onScroll = function () { chrome.classList.toggle('is-retracted', window.scrollY > 80); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  // the signature: the aquarium's shaft of light carried down the six phases as one amber hairline;
  // each phase lights up when the beam reaches it, and the counter in the sticky pane follows
  document.querySelectorAll('[data-stack]').forEach(function (stack) {
    var list = stack.querySelector('[data-phases]');
    var beam = list.querySelector('.phases__beam');
    var items = Array.prototype.slice.call(list.querySelectorAll('.phase'));
    var count = stack.querySelector('[data-count]');
    var now = stack.querySelector('[data-now]');
    var ticking = false;
    var update = function () {
      ticking = false;
      var r = list.getBoundingClientRect();
      var line = window.innerHeight * 0.55;              // where the light falls on the screen
      var p = Math.min(1, Math.max(0, (line - r.top) / r.height));
      beam.style.setProperty('--beam', reduced ? 1 : p.toFixed(4));
      var lit = 0;
      items.forEach(function (li, i) {
        var on = reduced || li.getBoundingClientRect().top < line;
        li.classList.toggle('is-lit', on);
        if (on) lit = i;
      });
      if (count) count.textContent = String(lit + 1).padStart(2, '0');
      if (now) now.textContent = items[lit].querySelector('h3').textContent;
    };
    var request = function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    update();
  });

  // a print rises once from the ground, as in the tray
  var prints = document.querySelectorAll('.print.is-pending');
  if (reduced || !('IntersectionObserver' in window)) prints.forEach(function (p) { p.classList.remove('is-pending'); });
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.remove('is-pending'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px' });
    prints.forEach(function (p) { io.observe(p); });
  }
})();

// the name at the foot: the cursor carries a soft pool of light; the letters fill where it falls.
// The pool trails the pointer a little (eased each frame), so it glides instead of snapping.
(function () {
  var sig = document.querySelector('[data-signature]');
  if (!sig || !window.matchMedia('(hover: hover)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var tx = 50, ty = 50, x = 50, y = 50, raf = 0;
  var step = function () {
    x += (tx - x) * 0.14; y += (ty - y) * 0.14;
    sig.style.setProperty('--lamp-x', x.toFixed(2) + '%'); sig.style.setProperty('--lamp-y', y.toFixed(2) + '%');
    raf = (Math.abs(tx - x) + Math.abs(ty - y) > 0.05) ? requestAnimationFrame(step) : 0;
  };
  var aim = function (e) {
    var r = sig.getBoundingClientRect();
    tx = (e.clientX - r.left) / r.width * 100; ty = (e.clientY - r.top) / r.height * 100;
    if (!raf) raf = requestAnimationFrame(step);
  };
  sig.addEventListener('pointerenter', function (e) { aim(e); x = tx; y = ty; sig.classList.add('is-lit'); });
  sig.addEventListener('pointermove', aim);
  sig.addEventListener('pointerleave', function () { sig.classList.remove('is-lit'); });
})();
