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
})();
