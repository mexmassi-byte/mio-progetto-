// Meder & Tal. Alles hier ist Zugabe: ohne Skript steht jede Seite vollständig und lesbar da.
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var maus = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };
  var klemm = function (x, a, b) { return Math.min(b, Math.max(a, x)); };

  // Eine Feder: Zug und Reibung, Masse 1. Läuft nur, solange sich etwas bewegt.
  function Feder(zug, reibung, zeige, x) { this.x = this.ziel = x || 0; this.v = 0; this.zug = zug; this.reibung = reibung; this.zeige = zeige; this.id = 0; this.zeit = 0; this.lauf = this.lauf.bind(this); }
  Feder.prototype.genau = 0.001;
  Feder.prototype.nach = function (ziel) {
    this.ziel = ziel;
    if (still) { this.x = ziel; this.v = 0; this.zeige(ziel); return; }
    if (!this.id) { this.zeit = 0; this.id = requestAnimationFrame(this.lauf); }
  };
  Feder.prototype.sofort = function (ziel) { cancelAnimationFrame(this.id); this.id = 0; this.x = this.ziel = ziel; this.v = 0; this.zeige(ziel); };
  Feder.prototype.lauf = function (jetzt) {
    var dt = this.zeit ? Math.min(0.05, (jetzt - this.zeit) / 1000) : 1 / 60, n = Math.max(1, Math.round(dt * 240)), h = dt / n;
    this.zeit = jetzt;
    while (n--) { this.v += (this.zug * (this.ziel - this.x) - this.reibung * this.v) * h; this.x += this.v * h; }
    var ruhig = Math.abs(this.ziel - this.x) < this.genau && Math.abs(this.v) < this.genau * 10;
    if (ruhig) { this.x = this.ziel; this.v = 0; }
    this.zeige(this.x);
    this.id = ruhig ? 0 : requestAnimationFrame(this.lauf);
  };

  /* ---------------------------------------------------------------- Startszene
     Die Grenze zwischen Schwarz und Weiß ist elastisch. Sie folgt zuerst der Feder, die das „&“ zeichnet, dann der Maus:
     Wer sich einem der beiden nähert, gibt ihm mehr Platz und sieht Name und direkten Kontakt. Am Handy antippen. */
  (function () {
    var el = $('[data-start]'); if (!el) return;
    var lage = $('.start__lage--s', el), m = $('.start__bild--m', el), t = $('.start__bild--t', el);
    var W = 0, H = 0, hy = 0, cy = 0, hoch = false, frei = false, geplant = 0;
    var planen = function () { if (!geplant) geplant = requestAnimationFrame(male); };
    var mitte = new Feder(120, 17, planen), enden = new Feder(46, 9, planen);   // Mitte straff, Enden weich: die Linie schwingt nach
    var f = function (x) { return x.toFixed(1); };
    function male() {
      geplant = 0;
      var a = mitte.x, e = enden.x, d;
      if (hoch) {                                                               // waagerechte Grenze zwischen den beiden Streifen
        var y = hy + a * H, ye = hy + e * H;
        d = 'M0 0H' + W + 'V' + f(ye) + 'Q' + f(W / 2) + ' ' + f(2 * y - ye) + ' 0 ' + f(ye) + 'ZM0 ' + f(cy) + 'H' + W + 'V' + H + 'H0Z';
        m.style.transform = 'translateY(' + f(a * H) + 'px)';
        t.style.transform = 'scale(' + (1 - Math.max(0, a) * 2.2).toFixed(4) + ')';
      } else {                                                                  // senkrechte Grenze, sie tauscht unten die Farben
        var b = W / 2 + a * W, be = W / 2 + e * W;
        d = 'M0 0H' + f(be) + 'Q' + f(b) + ' ' + f(hy * 0.45) + ' ' + f(b) + ' ' + f(hy) + 'H' + W + 'V' + H + 'H' + f(be) + 'Q' + f(b) + ' ' + f(hy + (H - hy) * 0.55) + ' ' + f(b) + ' ' + f(hy) + 'H0Z';
        m.style.transform = t.style.transform = 'translateX(' + f(a * W * 0.32) + 'px)';
      }
      lage.style.clipPath = 'path("' + d + '")';
    }
    var mess = function () {
      var c = getComputedStyle(el);
      W = el.clientWidth; H = el.clientHeight; hoch = c.getPropertyValue('--a').trim() !== '';
      hy = H * parseFloat(c.getPropertyValue(hoch ? '--a' : '--h')) / 100;
      cy = hoch ? H * parseFloat(c.getPropertyValue('--c')) / 100 : 0;
      male();
    };
    var setze = function (x) { mitte.nach(x); enden.nach(x); };
    var seite = function (s) { if ((el.dataset.seite || '') === s) return; if (s) el.dataset.seite = s; else delete el.dataset.seite; };
    mess(); new ResizeObserver(mess).observe(el);
    if (still) return;

    // während sich das „&“ zeichnet, zieht die Federspitze die Grenze ein Stück mit
    var weg = [[0, 0.37], [0.2, 0.12], [0.33, -0.08], [0.5, -0.42], [0.65, -0.3], [0.78, 0], [0.92, 0.15], [1.05, -0.05], [1.18, -0.16], [1.36, 0.05], [1.55, 0.45]], an = 0;
    if (!hoch) requestAnimationFrame(function zieh(jetzt) {
      if (frei) return;
      an = an || jetzt;
      var s = (jetzt - an) / 1000, i = 1;
      if (s >= 1.55) { setze(0); return; }
      while (weg[i][0] < s) i++;
      var u = (s - weg[i - 1][0]) / (weg[i][0] - weg[i - 1][0]);
      setze((weg[i - 1][1] + (weg[i][1] - weg[i - 1][1]) * u) * 0.13);
      requestAnimationFrame(zieh);
    });

    var nah = function (s) { seite(s); setze(s === 'm' ? (hoch ? 0.035 : 0.09) : s === 't' ? (hoch ? -0.035 : -0.09) : 0); };
    if (maus) {
      el.addEventListener('pointermove', function (e) {
        var x = e.clientX / W, y = e.clientY - el.getBoundingClientRect().top;
        frei = true;
        if (hoch) { nah(y < hy ? 'm' : y < cy ? 't' : ''); return; }
        setze((0.5 - x) * 0.25);
        seite(x < 0.42 ? 'm' : x > 0.58 ? 't' : '');
      });
      el.addEventListener('pointerleave', function () { frei = true; nah(''); });
    } else {
      el.addEventListener('click', function (e) {
        if (e.target.closest('a, button')) return;
        var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / W, y = e.clientY - r.top;
        var s = hoch ? (y < hy ? 'm' : y < cy ? 't' : '') : (y < hy ? (x < 0.5 ? 'm' : 't') : '');
        frei = true; nah(s === (el.dataset.seite || '') ? '' : s);
      });
    }
    // mit der Tastatur zum Namen: dasselbe
    $$('.start__person', el).forEach(function (p) {
      p.addEventListener('focusin', function () { frei = true; nah(p.classList.contains('start__person--m') ? 'm' : 't'); });
      p.addEventListener('focusout', function (e) { if (!p.contains(e.relatedTarget)) nah(''); });
    });
  })();

  /* ---------------------------------------------------------------- Kopf: geht beim Hinunterscrollen weg, kommt beim Hochscrollen zurück */
  (function () {
    var k = $('[data-kopf]'); if (!k) return;
    var y0 = scrollY;
    addEventListener('scroll', function () {
      var y = scrollY; if (Math.abs(y - y0) < 6) return;
      k.toggleAttribute('data-weg', y > y0 && y > 140); y0 = y;
    }, { passive: true });
  })();

  /* ---------------------------------------------------------------- Menü: zwei Hälften schließen sich in der Mitte */
  (function () {
    var knopf = $('[data-menue]'), d = $('#menue'); if (!knopf || !d || !d.showModal) return;
    var warten = 0;
    knopf.setAttribute('role', 'button'); knopf.setAttribute('aria-haspopup', 'dialog'); knopf.setAttribute('aria-expanded', 'false');
    var auf = function (e) {
      e.preventDefault(); clearTimeout(warten);
      d.toggleAttribute('data-sofort', still || e.detail === 0);                 // mit der Tastatur: sofort, ohne Weg
      if (!d.open) { d.showModal(); doc.body.style.paddingRight = innerWidth - root.clientWidth + 'px'; root.style.overflow = 'hidden'; }
      d.getBoundingClientRect(); d.setAttribute('data-offen', ''); knopf.setAttribute('aria-expanded', 'true');
      warten = setTimeout(function () { d.setAttribute('data-da', ''); }, still || e.detail === 0 ? 0 : 760);
    };
    var zu = function (sofort) {
      d.toggleAttribute('data-sofort', still || sofort); d.removeAttribute('data-offen'); d.removeAttribute('data-da'); knopf.setAttribute('aria-expanded', 'false');
      clearTimeout(warten); warten = setTimeout(function () { d.close(); root.style.overflow = doc.body.style.paddingRight = ''; }, still || sofort ? 0 : 500);
    };
    knopf.addEventListener('click', auf);
    knopf.addEventListener('keydown', function (e) { if (e.key === ' ') auf(e); });
    $('[data-zu]', d).addEventListener('click', function (e) { zu(e.detail === 0); });
    d.addEventListener('cancel', function (e) { e.preventDefault(); zu(true); });
    addEventListener('pageshow', function (e) { if (e.persisted && d.open) zu(true); });
  })();

  /* ---------------------------------------------------------------- Hauptknopf: teilt sich in „Anrufen“ und „Schreiben“ */
  $$('[data-split]').forEach(function (el) {
    var wort = $('.split__wort', el);
    el.setAttribute('role', 'group'); el.setAttribute('aria-label', wort.textContent.trim());
    wort.tabIndex = -1; wort.setAttribute('aria-hidden', 'true');
    wort.addEventListener('click', function (e) {
      if (maus && e.pointerType !== 'touch') return;                             // Maus: schneller Klick führt direkt zum Kontakt
      e.preventDefault(); el.setAttribute('data-offen', '');
    });
    doc.addEventListener('pointerdown', function (e) { if (!el.contains(e.target)) el.removeAttribute('data-offen'); });
  });

  /* ---------------------------------------------------------------- Überschriften: Buchstaben gehen von schmal auf breit auf */
  (function () {
    var alle = $$('[data-breit]'); if (still || !alle.length || !('IntersectionObserver' in window)) return;
    var offen = [];
    var zerlegen = function (h) {
      var text = h.textContent, n = 0;
      h.textContent = '';
      var worte = text.split(' ').map(function (w, i) {
        if (i) h.append(' ');
        var el = doc.createElement('span'); el.style.display = 'inline-block'; el.textContent = w; h.append(el); return el;
      });
      var zeilen = [], oben = null;                                              // Zeilen im breiten Zustand messen und festhalten
      worte.forEach(function (w) { if (oben === null || Math.abs(w.offsetTop - oben) > 4) { zeilen.push([]); oben = w.offsetTop; } zeilen[zeilen.length - 1].push(w.textContent); });
      h.textContent = ''; h.setAttribute('aria-label', text);
      zeilen.forEach(function (z) {
        var el = doc.createElement('span'); el.className = 'zeile'; el.setAttribute('aria-hidden', 'true');
        Array.from(z.join(' ')).forEach(function (c) {
          if (c === ' ') { el.append(' '); return; }
          var b = doc.createElement('span'); b.className = 'buchstabe'; b.textContent = c; b.style.setProperty('--i', n++); el.append(b);
        });
        h.append(el);
      });
      h._text = text; h._n = n;
    };
    var fertig = function (h) { h.textContent = h._text; h.removeAttribute('aria-label'); h.classList.remove('auf'); offen.splice(offen.indexOf(h), 1); };
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target); e.target.classList.add('auf');
        setTimeout(fertig, 1080 + e.target._n * 14, e.target);
      });
    }, { rootMargin: '0px 0px -12% 0px' });
    doc.fonts.ready.then(function () { alle.forEach(function (h) { zerlegen(h); offen.push(h); io.observe(h); }); });
    var breite = innerWidth;
    addEventListener('resize', function () {
      if (innerWidth === breite) return; breite = innerWidth;
      offen.forEach(function (h) { if (h.classList.contains('auf')) return; h.textContent = h._text; zerlegen(h); });
    });
  })();

  /* ---------------------------------------------------------------- Sechs Akten
     Jede Akte ist ein Rücken und ein Deckel. Der Deckel füllt immer genau die Lücke bis zum nächsten Rücken, wie bei einem
     Paravent: Was eine Akte aufgeht, gehen die anderen zu. Zuerst steht die Reihe gefaltet da, dann öffnet sich die erste. */
  (function () {
    var el = $('[data-akten]'); if (!el) return;
    var akten = $$('.akte', el).map(function (li) { return { li: li, r: $('h3', li), d: $('.akte__deckel', li), k: $('button', li), x: 1, v: 0, ziel: 1 }; });
    var offen = 0, nah = -1, wach = still, id = 0, zeit = 0, quer = true, L = 0, s = 0, p = 0, D = 1700, breit = matchMedia('(min-width: 56.25rem)');
    var ziele = function () {
      akten.forEach(function (a, i) { a.ziel = !wach ? 1 : i === offen ? 1 : i === nah ? 0.2 : 0; if (wach && a.ziel) a.d.removeAttribute('data-leer'); });
      if (still) { akten.forEach(function (a) { a.x = a.ziel; }); male(); } else if (!id) { zeit = 0; id = requestAnimationFrame(lauf); }
    };
    function male() {
      var summe = akten.reduce(function (n, a) { return n + Math.max(0, a.x); }, 0) || 1, frei = L, x = 0;
      akten.forEach(function (a) {
        a.teil = Math.max(0, a.x) / summe; a.phi = 0.56 * Math.sin(Math.PI * a.teil);                  // die Akte dreht sich, solange sie halb offen ist
        a.b = s * Math.cos(a.phi) * D / (D + s * Math.sin(a.phi)); frei -= a.b;
      });
      akten.forEach(function (a) {
        var luecke = frei * a.teil, u = klemm(luecke / p, 0, 1), k = p / D;
        var th = Math.acos(Math.min(1, u / Math.sqrt(1 + u * u * k * k))) - Math.atan(u * k);
        var r1 = (x + a.b - s).toFixed(2), r2 = (x + a.b).toFixed(2);
        a.r.style.transform = (quer ? 'translateX(' : 'translateY(') + r1 + 'px) perspective(' + D + 'px) ' + (quer ? 'rotateY(' + -a.phi : 'rotateX(' + a.phi) + 'rad)';
        a.d.style.transform = (quer ? 'translateX(' : 'translateY(') + r2 + 'px) perspective(' + D + 'px) ' + (quer ? 'rotateY(' + th : 'rotateX(' + -th) + 'rad)';
        a.d.style.visibility = u < 0.012 ? 'hidden' : 'visible';
        x += a.b + luecke;
      });
    }
    function lauf(jetzt) {
      var dt = zeit ? Math.min(0.05, (jetzt - zeit) / 1000) : 1 / 60, n = Math.max(1, Math.round(dt * 240)), h = dt / n, ruhig = true; zeit = jetzt;
      akten.forEach(function (a) {
        for (var i = 0; i < n; i++) { a.v += (78 * (a.ziel - a.x) - 17 * a.v) * h; a.x += a.v * h; }
        if (Math.abs(a.ziel - a.x) > 0.0006 || Math.abs(a.v) > 0.004) ruhig = false; else { a.x = a.ziel; a.v = 0; }
      });
      male(); id = ruhig ? 0 : requestAnimationFrame(lauf);
    }
    var mess = function () {
      quer = breit.matches;
      akten.forEach(function (a) { a.r.style.transform = a.d.style.transform = 'none'; });
      s = quer ? akten[0].r.offsetWidth : akten[0].r.offsetHeight; L = quer ? el.clientWidth : el.clientHeight; p = L - akten.length * s;
      el.style.setProperty('--p', p + 'px'); origin(); male();
    };
    var origin = function () {
      akten.forEach(function (a) { a.r.style.transformOrigin = quer ? '100% 50%' : '50% 100%'; a.d.style.transformOrigin = quer ? '0 50%' : '50% 0'; });
    };
    var stand = function () {
      akten.forEach(function (a, i) { a.k.setAttribute('aria-expanded', String(i === offen)); a.d.setAttribute('aria-hidden', String(i !== offen)); $('a', a.d).tabIndex = i === offen ? 0 : -1; });
    };
    var wecken = function () { wach = true; ziele(); };
    akten.forEach(function (a, i) {
      a.k.addEventListener('click', function () { offen = i; stand(); wecken(); });
      a.k.addEventListener('focus', function () { if (a.k.matches(':focus-visible')) { nah = i; wecken(); } });
      a.k.addEventListener('blur', function () { if (nah === i) { nah = -1; ziele(); } });
      if (maus) a.li.addEventListener('pointerenter', function () { nah = i; if (wach) ziele(); });
      a.d.addEventListener('click', function (e) { if (offen !== i) { e.preventDefault(); a.k.click(); } });   // auch der gedrehte Deckel öffnet die Akte
    });
    if (maus) el.addEventListener('pointerleave', function () { nah = -1; if (wach) ziele(); });
    stand(); mess(); new ResizeObserver(mess).observe(el);
    if (still) { ziele(); return; }                                              // ohne Bewegung: die erste Akte liegt gleich offen da
    akten.forEach(function (a) { a.d.setAttribute('data-leer', ''); });
    new IntersectionObserver(function (es, io) {
      if (es[0].isIntersecting) { io.disconnect(); setTimeout(wecken, 200); }
    }, { rootMargin: '0px 0px -34% 0px' }).observe(el);
  })();

  /* ---------------------------------------------------------------- Der Film im „&“ */
  (function () {
    var el = $('[data-paare]'); if (!el) return;
    var bahn = $('.paare__bahn', el), b = $('.paare__buehne', el), film = $('video', el), blende = $('.paare__blende path', el);
    var stopp = $('[data-stopp]', el), kopf = $('.paare__kopf', el), weiter = $('.paare__weiter', el), paare = $$('.paare__liste > li', el), schmal = matchMedia('(max-width: 56.24rem) and (max-aspect-ratio: 13/10)');
    var quer = matchMedia('(min-aspect-ratio: 1301/1000) and (max-width: 56.24rem), (min-aspect-ratio: 1301/1000) and (max-height: 34rem)');   // quer gehaltenes Handy
    var halt = still;                                                            // von Hand angehalten
    var zeigStopp = function () { stopp.textContent = halt ? stopp.dataset.start : stopp.dataset.halt; };
    var spiel = function (sicht) { if (!halt && sicht) { var w = film.play(); if (w) w.catch(function () {}); } else film.pause(); };
    var sichtbar = false;
    stopp.addEventListener('click', function () { halt = !halt; zeigStopp(); spiel(true); });
    zeigStopp(); if (still) { film.removeAttribute('autoplay'); film.pause(); }
    new IntersectionObserver(function (es) { sichtbar = es[0].isIntersecting; spiel(sichtbar); }).observe(b);
    if (still) return;

    el.setAttribute('data-bewegt', '');
    var W, H, s0, s1, F, X, g, my, fw, x0, y0, x1, y1, z1, hoch, A = [375, 460], fenster = 0, akt = -2;
    var tore, kx = 0, ky = 0;
    var aufPapier = function (x, y, e) { try { return blende.isPointInFill(new DOMPoint(x, y)); } catch (f) { return e > 0.2; } };   // liegt hinter dem Knopf schon Papier? Dann wird seine Schrift schwarz
    paare.forEach(function (li, i) {
      var l = $('.paar__l span', li), r = $('.paar__r span', li), t = $('.paar__text', li);
      li._f = new Feder(130, 22, function (x) {
        var weg = Math.abs(x) > 0.86;                                             // ganz hinter der Kante: unsichtbar an ihrem Platz, Vorleseprogramme und die Seitensuche finden sie weiter
        l.style.opacity = r.style.opacity = weg ? '0' : ''; l.style.transform = weg ? '' : 'translateY(' + (-x * 118).toFixed(2) + '%)'; r.style.transform = weg ? '' : 'translateY(' + (x * 118).toFixed(2) + '%)';
        t.style.opacity = klemm(1 - Math.abs(x) * 1.7, 0, 1).toFixed(3); li.toggleAttribute('data-oben', Math.abs(x) < 0.5);   // das sichtbare Paar liegt oben, damit man es markieren kann
      }, -1);
      li._f.zeige(-1);
    });
    var mess = function () {
      W = b.clientWidth; H = b.clientHeight; hoch = schmal.matches;
      g = hoch ? Math.min(W * 0.9, H * 0.5) : Math.min(W * (quer.matches ? 0.38 : 0.53), H * 0.81 * 800 / 738);                 // Breite des „&“ am Ende
      my = hoch ? H * 0.44 : H * 0.53; s1 = g / 800; s0 = (W * 0.863 + H * 0.505) / 88 * 1.1;
      var T0 = [W / 2 - A[0] * s0, H / 2 - A[1] * s0], T1 = [W / 2 - 400 * s1, my - 369 * s1];
      X = [(T1[0] - T0[0]) / (s0 - s1), (T1[1] - T0[1]) / (s0 - s1)]; F = [T0[0] + s0 * X[0], T0[1] + s0 * X[1]];
      fw = Math.max(W, H * 16 / 9);
      z1 = Math.max((g / 2 + 14) / (0.22 * fw), 0.9 * g / (0.32 * fw), (g * 0.9225 + 20) / (fw * 9 / 16));
      x1 = W / 2 - 0.78 * fw * z1; y1 = my - 0.5 * fw * 9 / 16 * z1;
      x0 = hoch ? klemm(W / 2 - 0.78 * fw, W - fw, 0) : W - fw; y0 = (H - fw * 9 / 16) / 2;              // am Handy steht der Lichtstrahl in der Mitte
      var rand = parseFloat(getComputedStyle(weiter).left) || 20, platz = hoch ? W - 2 * rand : W / 2 - g * 0.24 - rand;   // die längsten Wörter passen immer
      el.style.setProperty('--w', '100px');
      var weit = Math.max.apply(null, $$('.paar__l, .paar__r', el).map(function (x) { return x.offsetWidth; }));
      var wort = Math.min(hoch ? Math.min(W * 0.2, H * 0.1) : Math.min(W * 0.074, H * 0.15), platz / weit * 100);
      el.style.setProperty('--w', wort + 'px'); el.style.setProperty('--und-b', g + 'px');
      el.style.setProperty('--wy', (hoch ? my - g * 0.4613 - wort * 1.35 : quer.matches ? Math.max(72, my - g * 0.4613 + 14) : my - g * 0.4613 + g * 0.9225 * 0.19) + 'px');
      el.style.setProperty('--wy2', (my + g * 0.4613 + wort * 0.15) + 'px');
      el.style.setProperty('--gl', (g * 0.24) + 'px'); el.style.setProperty('--gr', (g * 0.205) + 'px');
      tore = hoch ? { a: 0.08, b: 0.86, p: [0.72, 1.38, 2.02] } : { a: 0.34, b: 1.3, p: [1.14, 1.8, 2.48] };
      kx = stopp.offsetLeft + stopp.offsetWidth / 2; ky = stopp.offsetTop + stopp.offsetHeight / 2;
      fenster = 0; plane();
    };
    var plane = function () { if (!fenster) fenster = requestAnimationFrame(male); };
    var zug = new Feder(150, 24, function () { plane(); }); zug.genau = 0.0004;
    function male(sofort) {
      fenster = 0;
      var q = zug.x, wie = sofort === true ? 'sofort' : 'nach', t = klemm((q - tore.a) / (tore.b - tore.a), 0, 1), e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      var s = s0 * Math.pow(s1 / s0, e), Tx = F[0] - s * X[0], Ty = F[1] - s * X[1];
      blende.setAttribute('transform', 'translate(' + Tx.toFixed(2) + ' ' + Ty.toFixed(2) + ') scale(' + s.toFixed(5) + ')');
      var k = e, fh = fw * 9 / 16;                                                // der Film rückt nur so weit nach, wie das Papier seine Kanten schon verdeckt
      [[x0, x1, Math.max(0, Tx - 16), 1], [y0, y1, Math.max(0, Ty - 16), 1], [x0 + fw, x1 + fw * z1, Math.min(W, Tx + 800 * s + 16), -1], [y0 + fh, y1 + fh * z1, Math.min(H, Ty + 738 * s + 16), -1]].forEach(function (r) {
        var weg = (r[1] - r[0]) * r[3]; if (weg > 0) k = Math.min(k, klemm((r[2] - r[0]) * r[3] / weg, 0, 1));
      });
      film.style.transform = 'translate(' + (x0 + (x1 - x0) * k).toFixed(2) + 'px,' + (y0 + (y1 - y0) * k).toFixed(2) + 'px) scale(' + (1 + (z1 - 1) * k).toFixed(4) + ')';
      stopp.toggleAttribute('data-hell', aufPapier((kx - Tx) / s, (ky - Ty) / s, e)); kopf.toggleAttribute('data-misch', e > 0.002);
      var n = q < tore.p[0] ? -1 : q < tore.p[1] ? 0 : q < tore.p[2] ? 1 : 2;
      if (n !== akt) { akt = n; paare.forEach(function (li, i) { li._f[wie](i < n ? 1 : i > n ? -1 : 0); }); weiter.toggleAttribute('data-da', n === 2); }
    }
    var rollen = function () {
      var r = bahn.getBoundingClientRect(), z = klemm(-r.top / H, -0.2, 6);
      if (r.bottom >= 0 && r.top <= H) zug.nach(z); else if (zug.ziel !== z) { zug.sofort(z); male(true); }   // außer Sicht: gleich an die richtige Stelle
    };
    mess(); zug.x = zug.ziel = klemm(-bahn.getBoundingClientRect().top / H, -0.2, 6); male();
    new ResizeObserver(mess).observe(b); addEventListener('scroll', rollen, { passive: true });
  })();

  /* ---------------------------------------------------------------- Genua: der Rand schließt sich, das Schild folgt der Maus */
  (function () {
    var el = $('[data-ort]'); if (!el) return;
    var schild = $('.ort__schild', el);
    if (!still) {
      el.setAttribute('data-rand', '');
      var rollen = function () {
        var r = el.getBoundingClientRect(); if (r.top > innerHeight || r.bottom < 0) return;
        el.style.setProperty('--m', (klemm((r.top - innerHeight * 0.12) / (innerHeight * 0.7), 0, 1) * Math.min(72, innerWidth * 0.055)).toFixed(1) + 'px');
      };
      rollen(); addEventListener('scroll', rollen, { passive: true }); addEventListener('resize', rollen);
    }
    if (!maus || still) return;
    schild.setAttribute('data-folgt', '');
    var stelle = function () { schild.style.transform = 'translate(' + fx.x.toFixed(1) + 'px,' + fy.x.toFixed(1) + 'px)'; };
    var fx = new Feder(260, 28, stelle), fy = new Feder(260, 28, stelle), drin = false; fx.genau = fy.genau = 0.1;
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect(), x = klemm(e.clientX - r.left + 18, 8, r.width - schild.offsetWidth - 8), y = klemm(e.clientY - r.top + 20, 8, r.height - schild.offsetHeight - 8);
      if (!drin) { drin = true; fx.x = x; fy.x = y; } fx.nach(x); fy.nach(y);
    });
    el.addEventListener('pointerleave', function () { drin = false; });
  })();

  /* ---------------------------------------------------------------- Fuß: die Lettern wenden sich
     Nur die Platte unter dem Zeiger dreht sich ganz um, ihre Nachbarn neigen sich. Am Handy läuft einmal eine Welle durch. */
  (function () {
    var el = $('[data-lettern]'); if (!el || still) return;
    var L = $$('.letter', el).map(function (b) {
      var f = new Feder(105, 14, function (x) { var ruhe = Math.abs(x) < 0.05; b.style.transform = ruhe ? '' : 'perspective(' + tiefe + 'px) rotateX(' + x.toFixed(2) + 'deg)'; b.style.zIndex = ruhe ? '' : Math.round(Math.abs(x)); });
      f.genau = 0.05; return { b: b, f: f };
    }), tiefe = 900;
    var mess = function () { tiefe = Math.round(L[0].b.offsetHeight * 4.2); }; mess(); addEventListener('resize', mess);
    if (maus) {
      var zeiger = function (e) {
        var r = L.map(function (l) { return { l: l.b.offsetLeft, o: l.b.offsetTop, w: l.b.offsetWidth, h: l.b.offsetHeight }; }), R = el.getBoundingClientRect();
        var x = e.clientX - R.left + el.offsetLeft, y = e.clientY - R.top + el.offsetTop;
        L.forEach(function (l, i) {
          var a = r[i], dx = Math.max(a.l - x, x - a.l - a.w, 0), dy = Math.max(a.o - y, y - a.o - a.h, 0), d = Math.hypot(dx, dy) / a.h;
          l.f.nach(d === 0 ? 180 : d < 0.62 ? 38 * (1 - d / 0.62) : 0);
        });
      };
      el.addEventListener('pointermove', zeiger);
      el.addEventListener('pointerleave', function () { L.forEach(function (l) { l.f.nach(0); }); });
    } else {
      new IntersectionObserver(function (es, io) {
        if (!es[0].isIntersecting) return; io.disconnect();
        L.forEach(function (l, i) { setTimeout(function () { l.f.nach(180); setTimeout(function () { l.f.nach(0); }, 720); }, 150 + i * 95); });
      }, { threshold: 0.6 }).observe(el);
      L.forEach(function (l) { l.b.addEventListener('click', function () { l.f.nach(180); setTimeout(function () { l.f.nach(0); }, 900); }); });
    }
  })();
  /* ---------------------------------------------------------------- Über uns: die Steinlagen schieben sich an ihren Platz, abwechselnd von links und rechts */
  (function () {
    var el = $('[data-bahnen]'); if (!el || still) return;
    var lagen = $$('.bahn', el).map(function (b) { var s = $('.bahn__stein', b); s.setAttribute('data-lose', ''); return { b: b, s: s, oben: 0 }; });
    var W = 0, H = 0, zug = new Feder(150, 24, male, scrollY); zug.genau = 0.4;
    function male() {
      lagen.forEach(function (l, i) {
        var p = klemm((zug.x + H - l.oben) / (H * 0.52), 0, 1), x = Math.pow(1 - p, 2.4) * (i % 2 ? 1 : -1) * W * 0.62;
        l.s.style.transform = Math.abs(x) < 0.3 || l.oben < H || l.oben >= scrollY + H ? '' : 'translateX(' + x.toFixed(1) + 'px)';   // was beim Laden schon zu sehen ist, liegt fest; unterhalb des Bildschirms liegt auch schon alles richtig (Suche, Sprungmarken, Ausdruck)
      });
    }
    var mess = function () { W = el.clientWidth; H = innerHeight; lagen.forEach(function (l) { l.oben = l.b.getBoundingClientRect().top + scrollY; }); male(); };
    mess(); new ResizeObserver(mess).observe(doc.body);
    addEventListener('scroll', function () { zug.nach(scrollY); }, { passive: true });
  })();

  /* ---------------------------------------------------------------- Kompetenzen: das Gebiet unter der Maus dreht seine Farben um, am Handy das in der Bildmitte */
  (function () {
    var el = $('[data-gebiete]'); if (!el) return;
    var alle = $$('.gebiet', el), von = function (g, oben) { g.style.setProperty('--von', oben ? '0%' : '100%'); };
    if (maus) {
      alle.forEach(function (g) {
        var seite = function (e) { var r = g.getBoundingClientRect(); von(g, e.clientY - r.top < r.height / 2); };
        g.addEventListener('pointerenter', function (e) { seite(e); g.getBoundingClientRect(); g.setAttribute('data-an', ''); });
        g.addEventListener('pointerleave', function (e) { seite(e); g.removeAttribute('data-an'); });
      });
      return;
    }
    if (still || !('IntersectionObserver' in window)) return;
    var y0 = scrollY;
    var io = new IntersectionObserver(function (es) {
      var runter = scrollY >= y0; y0 = scrollY;
      es.forEach(function (e) { von(e.target, e.isIntersecting === runter); e.target.getBoundingClientRect(); e.target.toggleAttribute('data-an', e.isIntersecting); });
    }, { rootMargin: '-50% 0px -50% 0px' });
    alle.forEach(function (g) { io.observe(g); });
  })();

  /* ---------------------------------------------------------------- Formular: prüft, schickt ab, und zum Dank zeichnet die Feder das „&“ */
  (function () {
    var form = $('[data-form]'); if (!form) return;
    var ok = $('#gesendet'), nicht = $('#fehler'), knopf = $('[type="submit"]', form), wort = knopf.textContent;
    var thema = new URLSearchParams(location.search).get('thema');               // von einer Akte oder einem Rechtsgebiet: Thema schon gewählt
    $$('[data-thema]', form).forEach(function (r) { if (r.dataset.thema === thema) r.checked = true; });
    form.noValidate = true;
    var felder = [form.elements.name, form.elements.email];
    var pruefe = function (f) {
      var gut = f.value.trim() !== '' && f.checkValidity();
      $('#' + f.id + '-f').hidden = gut; if (gut) f.removeAttribute('aria-invalid'); else f.setAttribute('aria-invalid', 'true');
      return gut;
    };
    felder.forEach(function (f) { f.addEventListener('input', function () { if (f.hasAttribute('aria-invalid')) pruefe(f); }); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var falsch = felder.filter(function (f) { return !pruefe(f); });
      if (falsch.length) { falsch[0].focus(); return; }
      var daten = new FormData(form), frei = function () { knopf.disabled = false; knopf.textContent = wort; };
      knopf.disabled = true; knopf.textContent = knopf.dataset.sendet; nicht.removeAttribute('data-da');
      fetch(form.getAttribute('action'), { method: 'POST', body: daten, headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (a) {
          if (!a.ok) throw new Error('nicht gesendet');
          frei(); form.setAttribute('data-fertig', ''); ok.setAttribute('data-da', ''); $('#feder').classList.remove('feder--warte'); ok.focus();
        })
        .catch(function () { frei(); nicht.setAttribute('data-da', ''); nicht.scrollIntoView({ block: 'center' }); });
    });
  })();
})();
