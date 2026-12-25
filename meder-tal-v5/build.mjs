// Meder & Tal, fünfte Fassung, von Grund auf neu. Aufruf: node build.mjs
// Baut aus src/ alle Seiten (Deutsch im Hauptordner, Englisch in en/), site.css, site.js, Sitemap, robots.txt und .htaccess.
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { L, kanzlei, partner, karte } from "./src/texte.mjs";
import { impressumDe, impressumEn } from "./src/recht.mjs";


/* ================================================================ Einstellungen */
// Öffentliche Adresse der Seite: für kanonische Links, Sprachverweise, Sitemap und strukturierte Daten.
const ADRESSE = "https://www.medertal.com/";
// Wohin das Formular schickt. kontakt.php verschickt die Anfrage als E-Mail und braucht einen Hoster mit PHP.
const FORMULAR = "kontakt.php";
// Besucherstatistik ohne Cookies mit Plausible Analytics (EU). Aus, bis die Kanzlei dort ein Konto hat: dann hier die Domain
// eintragen (z. B. "medertal.com") und neu bauen. Skript, Datenschutzerklärung (Abschnitt 4) und .htaccess folgen von selbst.
const STATISTIK = { domain: "", src: "https://plausible.io/js/script.js" };

const wurzel = dirname(fileURLToPath(import.meta.url));
const lies = (n) => readFileSync(join(wurzel, n), "utf8");
const kurz = (x) => createHash("sha256").update(x).digest("hex").slice(0, 10);
const HEUTE = new Date().toISOString().slice(0, 10);
const JS_FLAGGE = "document.documentElement.classList.add('js')"; // das einzige Skript in der Seite selbst, sein Hash steht in der .htaccess

/* ================================================================ Stil und Skript */
const TEILE = ["tokens", "base", "teile", "start", "akten", "szenen", "seiten"];
const kompakt = (css) => css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").replace(/\s*([{};])\s*/g, "$1").trim();
const css = lies("src/stempel.css").trim() + "\n/* Gebaut aus src/*.css mit build.mjs. Bitte dort ändern, nicht hier. */\n" + kompakt(TEILE.map((n) => lies(`src/${n}.css`)).join("\n")) + "\n";
writeFileSync(join(wurzel, "site.css"), css);
const js = lies("src/site.js");
writeFileSync(join(wurzel, "site.js"), js);
const V_CSS = kurz(css), V_JS = kurz(js);

const UND = lies("src/und.txt").trim();        // Umriss des „&“ (Baskervville Italic, OFL)
const FEDER = lies("src/feder.txt").trim();    // die neun Striche, mit denen es gezeichnet wird
const datenschutz = JSON.parse(lies("src/datenschutz.json"));
const esc = (s) => s.replace(/&(?!amp;|nbsp;)/g, "&amp;").replace(/</g, "&lt;").replace(/(\p{L})'(\p{L})/gu, "$1’$2");
const glatt = (s) => s.replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/<[^>]+>/g, "");
const adr = (lang, seite) => ADRESSE + (lang === "en" ? "en/" : "") + (seite === "start" ? "" : L[lang].dateien[seite]);

const jsonLd = (t) => `<script type="application/ld+json">${JSON.stringify({
  "@context": "https://schema.org", "@type": "LegalService", "@id": ADRESSE + "#kanzlei",
  name: "Meder & Tal", legalName: "MEDER & TAL Partnerschaft von Rechtsanwälten",
  url: adr(t.lang, "start"), description: glatt(t.beschreibung), image: ADRESSE + "img/vorschau.jpg",
  email: kanzlei.email, telephone: kanzlei.tel.replace("tel:", ""),
  address: { "@type": "PostalAddress", streetAddress: "Via Corsica 15", postalCode: "16128", addressLocality: "Genova", addressCountry: "IT" },
  knowsAbout: t.recht.gebiete.map((g) => g.h),
  member: partner.map((p) => ({ "@type": "Person", name: p.name, jobTitle: t.rolle, email: p.email, telephone: p.tel.replace("tel:", ""), sameAs: [p.linkedin] })),
}).replace(/</g, "\\u003c")}</script>\n`;

/* ================================================================ Bausteine */
const MASSE = { meder: [1579, 1240, [662, 1070, 1579]], tal: [1522, 1240, [638, 1031, 1522]] };

function bauen(t) {
  const f = t.dateien, A = t.A, andere = t === L.de ? L.en : L.de;
  const drueben = (seite) => (t === L.de ? "en/" : "../") + (andere.dateien[seite] || andere.dateien.start);
  mkdirSync(join(wurzel, t.ordner), { recursive: true });

  const und = (maske = "") => `<svg class="und" viewBox="0 0 800 738" aria-hidden="true"><use href="#und"${maske ? ` mask="url(#${maske})"` : ""}/></svg>`;

  const portraet = (p, klasse, { sizes, alt = "", zuerst = false }) => {
    const [w, h, br] = MASSE[p.id], set = (e) => [520, 840, 1240].map((n, i) => `${A}img/${p.id}-${n}.${e} ${br[i]}w`).join(", ");
    return `<picture><source type="image/avif" srcset="${set("avif")}" sizes="${sizes}"><img class="${klasse}" src="${A}img/${p.id}-840.webp" srcset="${set("webp")}" sizes="${sizes}" width="${w}" height="${h}" alt="${alt}"${zuerst ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"></picture>`;
  };

  const split = () => `<div class="split" data-split><a class="split__wort" href="${f.kontakt}" data-wort="${t.cta}">${t.cta}</a><div class="split__paar"><a href="${kanzlei.tel}">${t.anrufen}</a><a href="${f.kontakt}#schreiben">${t.schreiben}</a><span class="split__und" aria-hidden="true">&amp;</span></div></div>`;

  const genua = (klasse, sizes) => `<img${klasse ? ` class="${klasse}"` : ""} src="${A}img/genua-1920.webp" srcset="${A}img/genua-960.webp 960w, ${A}img/genua-1920.webp 1920w" sizes="${sizes}" width="1920" height="1395" alt="${t.genua}" loading="lazy" decoding="async">`;

  const lettern = () => {
    const platte = (c) => c === " " ? `<span class="letter letter--leer" aria-hidden="true"><span></span><span></span></span>` : `<span class="letter"><span>${c}</span><span>${c}</span></span>`;
    const zeile = (cs) => `<span class="lettern__zeile">${cs.map(platte).join("")}</span>`;
    return `<p class="lettern" data-lettern aria-hidden="true">${zeile(["M", "e", "d", "e", "r", " "])}${zeile(["&amp;", " ", "T", "a", "l"])}</p>`;
  };

  /* ---------------------------------------------------------------- Rahmen jeder Seite */
  const kopf = (seite) => `<a class="sprung" href="#inhalt">${t.sprung}</a>
<header class="kopf" data-kopf>
  <a class="kopf__marke" href="${f.start}">Meder &amp; Tal</a>
  <div class="kopf__rechts"><a class="kopf__tel tel" href="${kanzlei.tel}">${kanzlei.telefon}</a><a class="kopf__menue" href="#seiten" data-menue>${t.menue}</a></div>
</header>`;

  const seitenListe = (seite) => ["start", "ueber", "recht", "team", "kontakt"].map((k) => `<li><a href="${f[k]}"${k === seite ? ' aria-current="page"' : ""}>${t.nav[k]}</a></li>`).join("");

  const menue = (seite) => `<dialog class="menue" id="menue" aria-label="${t.menue}">
  <div class="menue__haelfte menue__haelfte--s schwarz">
    <a class="menue__marke" href="${f.start}">Meder &amp; Tal</a>
    <nav aria-label="${t.hauptmenue}"><ul class="menue__seiten">${seitenListe(seite)}</ul></nav>
    ${und()}
  </div>
  <div class="menue__haelfte menue__haelfte--w weiss">
    <button class="menue__zu" type="button" data-zu>${t.zu}</button>
    <div class="menue__kontakt">
${partner.map((p) => `      <div><h2>${p.name}</h2><p><a class="tel" href="${p.tel}">${p.telefon}</a><br><a href="mailto:${p.email}">${p.email}</a></p></div>`).join("\n")}
      <p><a href="${drueben(seite)}" hreflang="${andere.lang}" lang="${andere.lang}">${t.andere.name}</a></p>
    </div>
    ${und()}
  </div>
</dialog>`;

  const fuss = (seite) => `<footer class="fuss schwarz">
  <div class="breite">
    <div class="fuss__oben">
      <div><p class="fuss__satz">${t.fuss.satz}</p>${split()}</div>
      <nav id="seiten" aria-label="${t.seiten}"><ul class="fuss__seiten">${seitenListe(seite)}<li><a href="${f.impressum}"${seite === "impressum" ? ' aria-current="page"' : ""}>${t.impressum}</a></li><li><a href="${f.datenschutz}"${seite === "datenschutz" ? ' aria-current="page"' : ""}>${t.datenschutz}</a></li><li><a href="${drueben(seite)}" hreflang="${andere.lang}" lang="${andere.lang}">${t.andere.name}</a></li></ul></nav>
    </div>
    <div class="fuss__klein"><p>${t.fuss.kolophon}</p><p data-credits>${t.fuss.nachweis}</p></div>
  </div>
  ${lettern()}
</footer>`;

  function seite(key, { titel, beschreibung, main, feder = false }) {
    let html = `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titel}</title>
<meta name="description" content="${beschreibung}">
<meta name="theme-color" content="#000000">
${key === "fehlt" ? `<meta name="robots" content="noindex">` : `<link rel="canonical" href="${adr(t.lang, key)}">
<link rel="alternate" hreflang="de" href="${adr("de", key)}">
<link rel="alternate" hreflang="en" href="${adr("en", key)}">
<link rel="alternate" hreflang="x-default" href="${adr("de", key)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Meder &amp; Tal">
<meta property="og:title" content="${titel}">
<meta property="og:description" content="${beschreibung}">
<meta property="og:url" content="${adr(t.lang, key)}">
<meta property="og:image" content="${ADRESSE}img/vorschau.jpg">
<meta name="twitter:card" content="summary_large_image">`}
<link rel="preload" href="${A}fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${A}fonts/und.woff2" as="font" type="font/woff2" crossorigin>
<link rel="icon" href="${A}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${A}apple-touch-icon.png">
<link rel="stylesheet" href="${A}site.css?v=${V_CSS}">
<script>${JS_FLAGGE}</script>
${STATISTIK.domain ? `<script defer data-domain="${STATISTIK.domain}" src="${STATISTIK.src}"></script>\n` : ""}${key === "start" ? jsonLd(t) : ""}</head>
<body>
<svg class="lager" aria-hidden="true"><defs><path id="und" d="${UND}"/>${feder ? `<mask id="feder" class="feder${key === "kontakt" ? " feder--warte" : ""}" maskUnits="userSpaceOnUse" x="-60" y="-60" width="920" height="860">${FEDER}</mask>` : ""}</defs></svg>
${kopf(key)}
<main id="inhalt">
${main.trim()}
</main>
${fuss(key)}
${menue(key)}
<script src="${A}site.js?v=${V_JS}" defer></script>
</body>
</html>
`;
    // Die 404-Seite erscheint unter jeder Adresse, ihre Verweise beginnen deshalb an der Wurzel
    if (key === "fehlt") html = html.replace(/\b(href|src|srcset)="(?!https?:|mailto:|tel:|#|\/|data:)([^"]*)"/g, (m, a, b) => a === "srcset" ? `srcset="${b.split(", ").map((x) => "/" + x).join(", ")}"` : `${a}="/${b}"`);
    writeFileSync(join(wurzel, t.ordner, f[key]), html);
  }

  /* ================================================================ Startseite */
  const person = (p, k) => `<div class="start__person start__person--${k}" role="group" aria-label="${p.name}"><p class="start__name">${p.name}</p><p class="start__kontakt"><a class="tel" href="${p.tel}">${p.telefon}</a><a href="mailto:${p.email}">${p.email}</a></p></div>`;
  const [M, T] = partner, S = t.start, K = t.akten, P = t.paare, R = t.preis, O = t.ort;
  const heroSizes = "(max-width: 56.24rem) 82vw, 47vw";
  seite("start", { titel: t.titel, beschreibung: t.beschreibung, feder: true, main: `
<section class="start" data-start aria-labelledby="titel">
  <div class="start__lage">${portraet(T, "start__bild start__bild--t", { sizes: heroSizes, alt: t.portraet(T.name), zuerst: true })}${und("feder")}</div>
  <div class="start__lage start__lage--s">${portraet(M, "start__bild start__bild--m", { sizes: heroSizes, alt: t.portraet(M.name), zuerst: true })}${und("feder")}</div>
  <div class="start__oben">
    <h1 id="titel"><span class="l auf-weiss">${S.h1[0]}</span> <span class="u">&amp;</span> <span class="r">${S.h1[1]}</span></h1>
    <p class="start__satz">${S.satz}</p>
    <div class="start__knopf">${split()}</div>
    ${person(M, "m")}
    ${person(T, "t")}
  </div>
</section>

<section class="teil weiss" aria-labelledby="akten-h">
  <div class="breite">
    <div class="teil__kopf"><h2 class="gross" id="akten-h" data-breit>${K.h}</h2><p>${K.p}</p></div>
    <ol class="akten" data-akten>
${t.themen.map((a) => `      <li class="akte"><h3><button type="button" aria-controls="akte-${a.id}"><span class="akte__name">${a.name}</span></button></h3><div class="akte__deckel" id="akte-${a.id}"><p>${a.text}</p><a class="knopf" href="${f.kontakt}?thema=${a.id}#schreiben">${K.knopf}<span class="nur-vorlesen">: ${a.name}</span></a></div></li>`).join("\n")}
    </ol>
  </div>
</section>

<section class="paare" data-paare aria-labelledby="paare-h">
  <div class="paare__kopf"><div class="breite"><h2 class="gross" id="paare-h">${P.h}</h2><p>${P.p}</p></div></div>
  <div class="paare__bahn"><div class="paare__buehne">
  <div class="paare__bild">
    <video class="paare__film" muted loop playsinline preload="metadata" width="1920" height="1080" poster="${A}media/aquarium.webp" aria-label="${t.film}"><source src="${A}media/aquarium.webm" type="video/webm"><source src="${A}media/aquarium.mp4" type="video/mp4"></video>
    <svg class="paare__blende" aria-hidden="true"><path fill-rule="evenodd" d="M-90000 -90000H90000V90000H-90000Z${UND}"/></svg>
    <button class="paare__stopp" type="button" data-stopp data-halt="${t.filmStopp}" data-start="${t.filmStart}">${t.filmStopp}</button>
  </div>
  <ol class="paare__liste">
${P.liste.map(([l, r, x]) => `    <li><p class="paar"><span class="paar__l"><span>${l}</span></span> <span class="paar__u">&amp;</span> <span class="paar__r"><span>${r}</span></span></p><p class="paar__text">${x}</p></li>`).join("\n")}
  </ol>
  <p class="paare__weiter"><a class="weiter" href="${f.ueber}">${P.weiter}</a></p>
  </div></div>
</section>

<section class="teil preis schwarz" aria-labelledby="preis-h">
  <div class="breite">
    <h2 class="gross" id="preis-h" data-breit>${R.h}</h2>
    <div class="preis__zeile"><p class="preis__gross">${R.gross}</p><div class="preis__klein"><p>${R.p}</p>${split()}</div></div>
  </div>
</section>

<section class="ort weiss" aria-labelledby="ort-h">
  <a class="ort__foto" data-ort href="${karte}">${genua("", "100vw")}<span class="ort__schild">${O.karte}</span></a>
  <div class="breite ort__text">
    <h2 class="gross" id="ort-h" data-breit>${O.h}</h2>
    <div class="ort__zeile"><p>${O.p}</p><p class="ort__direkt"><a class="tel" href="${kanzlei.tel}">${kanzlei.telefon}</a><a href="mailto:${kanzlei.email}">${kanzlei.email}</a></p></div>
    <p class="ort__nachweis" data-credits>${O.nachweis}</p>
  </div>
</section>` });

  /* ================================================================ Unterseiten */
  const paarkopf = ({ h1: [l, r], satz, art = "", bild = "" }) => `<section class="paarkopf${art && ` paarkopf--${art}`}" aria-labelledby="titel">
  <div class="paarkopf__lage">${und()}</div>
  <div class="paarkopf__lage paarkopf__lage--s">${bild}${und()}</div>
  <h1 id="titel"><span class="l">${l}<span class="nur-vorlesen"> &amp;</span></span> <span class="r auf-weiss">${r}</span></h1>
  <p class="paarkopf__satz">${satz}</p>
</section>`;
  const anfrage = (id) => `${f.kontakt}?thema=${id}#schreiben`;

  /* ---------------------------------------------------------------- Über uns */
  const U = t.ueber;
  seite("ueber", { titel: U.titel, beschreibung: U.beschreibung, main: `
${paarkopf(U)}

<section class="weg weiss" aria-labelledby="weg-h">
  <div class="breite weg__kopf"><h2 class="gross" id="weg-h" data-breit>${U.wegH}</h2></div>
  <ol data-bahnen>
${U.weg.map(([h, p]) => `    <li class="bahn"><div class="bahn__stein"><div class="breite"><h3>${h}</h3><p>${p}</p></div></div></li>`).join("\n")}
  </ol>
</section>

<div class="lage-foto">${genua("", "100vw")}</div>

<section class="teil weiss" aria-labelledby="aussage-h">
  <div class="breite">
    <h2 class="gross" id="aussage-h" data-breit>${U.statementH}</h2>
    <div class="aussage"><p class="aussage__gross">${U.statement}</p><div class="aussage__klein"><p>${U.statementP}</p><a class="weiter" href="${f.team}">${U.zumTeam}</a></div></div>
  </div>
</section>` });

  /* ---------------------------------------------------------------- Kompetenzen */
  const G = t.recht;
  seite("recht", { titel: G.titel, beschreibung: G.beschreibung, main: `
${paarkopf({ ...G, art: "quer", bild: `<img class="paarkopf__bild" src="${A}media/aquarium.webp" width="1920" height="1080" alt="${t.film}" fetchpriority="high" decoding="async">` })}

<section class="gebiete schwarz" aria-labelledby="gebiete-h">
  <div class="breite gebiete__kopf"><h2 class="gross" id="gebiete-h" data-breit>${G.gebieteH}</h2></div>
  <ul data-gebiete>
${G.gebiete.map((g) => `    <li class="gebiet"><div class="breite gebiet__innen"><h3>${g.h}</h3><div><p>${g.p}</p><ul class="gebiet__themen">${g.themen.map((id) => `<li><a href="${anfrage(id)}"><span class="nur-vorlesen">${K.knopf}: </span>${t.themen.find((x) => x.id === id).name}</a></li>`).join("")}</ul></div></div></li>`).join("\n")}
  </ul>
</section>

<section class="teil weiss" aria-labelledby="bekommst-h">
  <div class="breite bekommst">
    <h2 class="gross" id="bekommst-h" data-breit>${G.bekommstH}</h2>
    <ul class="bekommst__liste">${G.bekommst.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join("")}</ul>
  </div>
</section>` });

  /* ---------------------------------------------------------------- Team */
  const E = t.team;
  const haelfte = (p, farbe) => `<div class="partner__haelfte ${farbe}">
    <div class="partner__daten" role="group" aria-label="${p.name}"><p>${t.rolle}</p><p><a class="tel" href="${p.tel}">${p.telefon}</a><a href="mailto:${p.email}">${p.email}</a><a href="${p.linkedin}">${t.profil}<span class="nur-vorlesen">: ${p.name}</span></a></p></div>
    ${portraet(p, "partner__bild", { sizes: "(max-width: 56.24rem) 92vw, 50vw", alt: t.portraet(p.name), zuerst: true })}
    ${und()}
  </div>`;
  seite("team", { titel: E.titel, beschreibung: E.beschreibung, main: `
<section class="partner" aria-labelledby="titel">
  <h1 id="titel"><span class="l">${M.name}<span class="nur-vorlesen"> &amp;</span></span> <span class="r auf-weiss">${T.name}</span></h1>
  ${haelfte(M, "schwarz")}
  ${haelfte(T, "weiss")}
</section>

<section class="gemeinsam" aria-labelledby="gemeinsam-h">
  <div class="weiss"><h2 class="gross" id="gemeinsam-h" data-breit>${E.gemeinsamH}</h2></div>
  <div class="schwarz"><p>${E.gemeinsam}</p><a class="weiter" href="${f.ueber}">${E.weiter}</a></div>
</section>` });

  /* ---------------------------------------------------------------- Kontakt */
  const C = t.kontakt, F = C.form;
  const thema = (id, name) => `<label><input type="radio" name="topic" value="${name}" data-thema="${id}"><span>${name}</span></label>`;
  seite("kontakt", { titel: C.titel, beschreibung: C.beschreibung, feder: true, main: `
<section class="kontakt" aria-labelledby="titel">
  <h1 id="titel"><span class="l">${C.h1[0]}<span class="nur-vorlesen"> &amp;</span></span> <span class="r auf-weiss">${C.h1[1]}</span></h1>
  <div class="kontakt__haelfte schwarz" id="anrufen">
    <div class="kontakt__fest"><p class="kontakt__satz">${C.anrufenP}</p>
    <div class="kontakt__leute">
${partner.map((p) => `      <div class="kontakt__person">${portraet(p, "", { sizes: "20rem", alt: t.portraet(p.name), zuerst: true })}<div role="group" aria-label="${p.name}"><h2>${p.name}</h2><a class="tel" href="${p.tel}">${p.telefon}</a><a href="mailto:${p.email}">${p.email}</a></div></div>`).join("\n")}
    </div></div>
    ${und()}
  </div>
  <div class="kontakt__haelfte weiss" id="schreiben">
    <div class="form__antwort" id="gesendet" tabindex="-1"><p>${F.ok}</p>${und("feder")}</div>
    <p class="form__antwort" id="fehler" role="alert">${F.nicht} <a href="mailto:${kanzlei.email}">${kanzlei.email}</a>.</p>
    <form class="form" action="${A}${FORMULAR}" method="post" data-form>
      <input type="hidden" name="lang" value="${t.lang}">
      <p class="kontakt__satz">${C.schreibenP}</p>
      <fieldset class="form__themen"><legend>${F.thema}</legend><div>${t.themen.map((x) => thema(x.id, x.name)).join("")}${thema("anderes", F.anderes)}</div></fieldset>
      <div class="form__zwei"><div class="feld"><label for="name">${F.name}</label><input id="name" name="name" autocomplete="name" required minlength="2" maxlength="120" aria-describedby="name-f"><p class="feld__fehler" id="name-f" hidden>${F.fehlerName}</p></div>
      <div class="feld"><label for="email">${F.email}</label><input id="email" name="email" type="email" inputmode="email" autocomplete="email" required maxlength="254" aria-describedby="email-f"><p class="feld__fehler" id="email-f" hidden>${F.fehlerEmail}</p></div></div>
      <div class="feld"><label for="nachricht">${F.nachricht}</label><textarea id="nachricht" name="message" rows="3" maxlength="2000" aria-describedby="nachricht-h"></textarea><p class="feld__hinweis" id="nachricht-h">${F.hinweis}</p></div>
      <div class="form__falle" aria-hidden="true"><label>Website <input name="website" tabindex="-1" autocomplete="off"></label></div>
      <div class="form__ende"><button class="knopf" type="submit" data-sendet="${F.sendet}">${F.senden}</button><p class="form__notiz">${F.notiz(f)}</p></div>
    </form>
    ${und()}
  </div>
</section>

<section class="ort weiss" aria-labelledby="ort-h">
  <a class="ort__foto" data-ort href="${karte}">${genua("", "100vw")}<span class="ort__schild">${O.karte}</span></a>
  <div class="breite ort__text">
    <h2 class="gross" id="ort-h" data-breit>${C.ortH}</h2>
    <div class="ort__zeile"><p>${O.p}</p><p>${t.adresse.join("<br>")}</p></div>
    <p class="ort__nachweis" data-credits>${O.nachweis}</p>
  </div>
</section>` });

  /* ---------------------------------------------------------------- Impressum und Datenschutz, Wortlaut unverändert */
  const recht = (key, andereSeite, text) => seite(key, { titel: `${t[key]}: Meder &amp; Tal`, beschreibung: t.rechtlich(t[key]), main: `
<article class="recht">
  <div class="recht__kopf schwarz"><header class="recht__paar"><h1>${t[key]}</h1>${und()}<a href="${f[andereSeite]}">${t[andereSeite]}</a></header></div>
  <div class="recht__text weiss">
${text}
  </div>
</article>` });
  recht("impressum", "datenschutz", t === L.de ? impressumDe : impressumEn);

  const bloecke = datenschutz[t.lang].filter((b) => b.t !== "title");
  const stelle = bloecke.findIndex((b) => b.t === "h" && /^2\. (Weitergabe von Daten|Transfer of data)$/.test(b.x));
  if (stelle < 0) throw new Error("Datenschutz: Überschrift 2 nicht gefunden");
  bloecke.splice(stelle, 0, ...t.dsFormular);
  if (STATISTIK.domain) {
    const vier = bloecke.findIndex((b) => b.t === "h" && b.x === t.dsStatistikH);
    if (vier < 0) throw new Error("Datenschutz: Überschrift 4 nicht gefunden");
    let ende = vier + 1; while (ende < bloecke.length && bloecke[ende].t !== "h") ende++;
    bloecke.splice(vier + 1, ende - vier - 1, ...t.dsStatistik.map((x) => ({ t: "p", x })));
  }
  const verweise = (x) => esc(x).replace(/\b([\w.]+@medertal\.com)\b/g, '<a href="mailto:$1">$1</a>');
  recht("datenschutz", "impressum", bloecke.map((b) => b.t === "h" ? `<h2>${esc(b.x)}</h2>` : b.t === "h3" ? `<h3>${esc(b.x)}</h3>` : b.t === "ul" ? `<ul>${b.items.map((i) => `<li>${verweise(i)}</li>`).join("")}</ul>` : `<p>${verweise(b.x)}</p>`).join("\n"));

  /* ---------------------------------------------------------------- 404, eine für beide Sprachen */
  if (t.fehlt) seite("fehlt", { titel: t.fehlt.titel, beschreibung: t.fehlt.beschreibung, main: `
<section class="fehlt" aria-labelledby="titel">
  <h1 id="titel"><span class="l">${t.fehlt.h1[0]}<span class="nur-vorlesen"> &amp;</span></span> <span class="r auf-weiss">${t.fehlt.h1[1]}</span></h1>
  <div class="fehlt__haelfte schwarz">${und()}</div>
  <div class="fehlt__haelfte weiss">${und()}</div>
  <div class="fehlt__text"><p>${t.fehlt.satz}</p><p><a class="knopf fehlt__heim" href="${f.start}">${t.fehlt.heim}</a></p><p><a href="en/index.html" hreflang="en" lang="en">${t.fehlt.en}</a></p></div>
</section>` });
}

bauen(L.de);
bauen(L.en);

/* ================================================================ Für Suchmaschinen */
const SEITEN = ["start", "ueber", "recht", "team", "kontakt", "impressum", "datenschutz"];
writeFileSync(join(wurzel, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${["de", "en"].flatMap((lang) => SEITEN.map((k) => `  <url><loc>${adr(lang, k)}</loc><lastmod>${HEUTE}</lastmod>${["de", "en"].map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${adr(l, k)}"/>`).join("")}<xhtml:link rel="alternate" hreflang="x-default" href="${adr("de", k)}"/></url>`)).join("\n")}
</urlset>
`);
writeFileSync(join(wurzel, "robots.txt"), `User-agent: *
Disallow: /${FORMULAR}
Sitemap: ${ADRESSE}sitemap.xml
`);

/* ================================================================ Der Server (Apache: IONOS, Strato, All-Inkl und die meisten klassischen Hoster) */
const wirt = new URL(ADRESSE).hostname, anderer = wirt.startsWith("www.") ? wirt.slice(4) : "www." + wirt;   // „anderer“ leitet auf ADRESSE um
const extra = STATISTIK.domain ? " " + new URL(STATISTIK.src).origin : "";
const csp = [
  "default-src 'self'", `script-src 'self' 'sha256-${createHash("sha256").update(JS_FLAGGE).digest("base64")}'${extra}`,
  "style-src 'self'", "img-src 'self'", "font-src 'self'", "media-src 'self'", `connect-src 'self'${extra}`,
  "form-action 'self'", "frame-ancestors 'none'", "base-uri 'self'", "object-src 'none'",
].join("; ");
writeFileSync(join(wurzel, ".htaccess"), `# Meder & Tal: Regeln für Apache. Erzeugt von build.mjs, bitte dort ändern.
# Alle Regeln brauchen nur "AllowOverride FileInfo", das Shared-Hoster erlauben.

AddDefaultCharset utf-8
AddType image/webp .webp
AddType image/avif .avif
AddType font/woff2 .woff2
AddType video/webm .webm
ErrorDocument 404 /404.html

<IfModule mod_rewrite.c>
  RewriteEngine On
  # Immer HTTPS (nicht auf einem lokalen Testserver). Erzwingt der Hoster HTTPS schon selbst und die Seite lädt dann endlos:
  # die nächsten vier Zeilen löschen.
  RewriteCond %{HTTP_HOST} !^(localhost|127\\.0\\.0\\.1)(:\\d+)?$ [NC]
  RewriteCond %{HTTPS} !=on
  RewriteCond %{HTTP:X-Forwarded-Proto} !=https
  RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
  # Immer dieselbe Adresse, mit oder ohne www
  RewriteCond %{HTTP_HOST} ^${anderer.replace(/\./g, "\\.")}$ [NC]
  RewriteRule ^ ${ADRESSE.replace(/\/$/, "")}%{REQUEST_URI} [L,R=301]
</IfModule>

# Dateien, die nur zum Bauen gehören, und Ordnerlisten
RedirectMatch 404 "(^|/)\\.(?!well-known/)"
RedirectMatch 404 "(?i)^/(src(/.*)?|build\\.mjs|readme\\.md)$"
RedirectMatch 404 "^/(fonts|img|media)/?$"

<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set X-Frame-Options "DENY"
  Header always set Cross-Origin-Opener-Policy "same-origin"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()"
  Header always set Content-Security-Policy "${csp}"
  Header always set Strict-Transport-Security "max-age=31536000" "expr=%{HTTPS} == 'on' || %{HTTP:X-Forwarded-Proto} == 'https'"
  # Seiten werden immer frisch geprüft, Stil und Skript tragen ihre Version in der Adresse
  <FilesMatch "\\.html$">
    Header set Cache-Control "no-cache"
  </FilesMatch>
  <FilesMatch "\\.(css|js|woff2)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  <FilesMatch "\\.(webp|avif|jpg|png|svg|mp4|webm)$">
    Header set Cache-Control "public, max-age=2592000"
  </FilesMatch>
</IfModule>

<IfModule mod_brotli.c>
  AddOutputFilterByType BROTLI_COMPRESS text/html text/css application/javascript text/javascript image/svg+xml application/xml text/plain
</IfModule>
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript text/javascript image/svg+xml application/xml text/plain
</IfModule>
`);
console.log("gebaut: " + (SEITEN.length * 2 + 1) + " Seiten");
