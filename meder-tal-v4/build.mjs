// Meder & Tal, built from scratch with veyro-design → hallmark (theme Darkroom). Run: node build.mjs
import { writeFileSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const privacy = JSON.parse(readFileSync(join(root, "privacy.json"), "utf8"));

const firm = { email: "info@medertal.com", phone: "+49 151 423 25468", tel: "tel:+4915142325468" };
const people = [
  { id: "meder", name: "Dr. Manuel Meder", phone: "+49 151 423 25468", tel: "tel:+4915142325468", email: "m.meder@medertal.com", linkedin: "https://www.linkedin.com/in/dr-manuel-meder-288b5155/" },
  { id: "tal", name: "Dr. Michael Tal", phone: "+49 151 405 27585", tel: "tel:+4915140527585", email: "m.tal@medertal.com", linkedin: "https://www.linkedin.com/in/dr-michael-tal-340b5355/" },
];
const nav = [["index.html", "Home"], ["ueber-uns.html", "Über uns"], ["kompetenzen.html", "Kompetenzen"], ["team.html", "Team"], ["kontakt.html", "Kontakt"]];
const cta = "Erstgespräch vereinbaren";
const phases = [
  ["Gründung", "Rechtsform, Gesellschaftsvertrag und ein sauberer Start, auf dem sich aufbauen lässt.", "Gesellschaftsrecht"],
  ["Shareholder-Agreements", "Klare Regeln zwischen Gründern und Investoren, bevor es darauf ankommt.", "Gesellschaftsrecht"],
  ["Beteiligungsprogramme", "Eine (virtuelle) Mitarbeiterbeteiligung, die Talente bindet und verständlich bleibt.", "Recht der Unternehmensfinanzierung"],
  ["Finanzierungsrunden", "Vom Term Sheet bis zum Closing, mit Blick auf Bewertung und Verhandlung.", "Recht der Unternehmensfinanzierung"],
  ["Verträge und Datenschutz", "Verträge für das Tagesgeschäft und Datenschutz, der zum Geschäftsmodell passt.", "Vertrags- und Datenschutzrecht"],
  ["Exit", "Der Verkauf Deines Unternehmens, begleitet von Anwälten, die selbst verkauft haben.", "Recht der Unternehmensfinanzierung"],
];

const head = (title, description) => `<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="color-scheme" content="dark">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="site.css">
<script>document.documentElement.classList.add('js')</script>
</head>`;

const chrome = (current) => {
  const links = nav.map(([h, l]) => `<li><a href="${h}"${h === current ? ' aria-current="page"' : ""}>${l}</a></li>`).join("");
  return `<a class="skip" href="#inhalt">Zum Inhalt springen</a>
<header class="chrome" data-chrome>
  <div class="banner"><div class="container"><span>Festpreis für jedes Mandat</span><span class="banner__more"><a href="mailto:${firm.email}">${firm.email}</a></span></div></div>
  <div class="bar"><div class="container bar__in">
    <a class="bar__mark" href="index.html">Meder &amp; Tal</a>
    <nav aria-label="Hauptmenü"><ul class="bar__links">${links}</ul></nav>
    <a class="btn btn--primary" href="kontakt.html">${cta}</a>
    <details class="bar__menu"><summary>Menü</summary><ul>${links}</ul></details>
  </div></div>
</header>`;
};

const colophon = (tone) => `<footer class="colophon ${tone}">
  <div class="container">
    <p class="colophon__close"><a href="mailto:${firm.email}">${firm.email}</a><br><a class="tel" href="${firm.tel}">${firm.phone}</a></p>
    <p class="colophon__text">MEDER &amp; TAL Partnerschaft von Rechtsanwälten, Via Corsica 15, 16128 Genua, Italien. Registriert beim AG Frankfurt am Main, PR 2015. Partner: Dr. Manuel Meder und Dr. Michael Tal, zugelassen in Deutschland, Rechtsanwaltskammer Frankfurt am Main. <a href="impressum.html">Impressum</a>, <a href="datenschutz.html">Datenschutz</a>. Film „Unterwasser“ aus der freien Mediathek von MotionSites. Foto von Genua: Bbruno, <a href="https://commons.wikimedia.org/wiki/File:Genova_Carignano.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, zugeschnitten. © 2026 Meder &amp; Tal.</p>
    <p class="signature" data-signature aria-hidden="true"><span class="signature__line">Meder &amp; Tal</span><span class="signature__fill">Meder &amp; Tal</span></p>
  </div>
</footer>`;

function page(file, title, description, main) {
  let i = 0;
  main = main.replace(/<section class="([^"]*)"/g, (m, cls) => {
    const base = cls.split(/\s+/).filter((c) => c && c !== "light" && c !== "grained").join(" ");
    return `<section class="${base}${i++ % 2 ? " light" : ""}"`;
  });
  const footTone = i % 2 ? "light" : "";
  writeFileSync(join(root, file), `<!doctype html>
<html lang="de">
${head(title, description)}
<body>
${chrome(file)}
<main id="inhalt">
${main}
</main>
${colophon(footTone)}
<script src="site.js" defer></script>
</body>
</html>
`);
}

const ledge = ({ h1, lead, actions, field, credit = "" }) => `<section class="ledge" aria-labelledby="hero-h">
  <div class="ledge__field">${field}</div>
  <div class="container ledge__text">
    <h1 id="hero-h">${h1}</h1>
    <div class="ledge__foot"><p class="lead">${lead}</p><div class="ledge__actions">${actions}</div></div>
    ${credit}
  </div>
</section>`;

const aquarium = `<video muted loop playsinline autoplay preload="auto" poster="media/acquario-poster.webp" aria-label="Unter Wasser: ein Lichtschacht fällt in dunkles Wasser, ein Schwarm orangefarbener Fische schwimmt darin" data-film>
  <source src="media/acquario.webm" type="video/webm"><source src="media/acquario.mp4" type="video/mp4"></video>`;
const genoa = `<img class="mono" src="img/photo-f74488434.webp" alt="Blick über die Dächer von Genua bis zum Meer, zwischen Palmen" width="1920" height="1395">`;

const partnerPrint = (p) => `<article class="partner" id="${p.id}">
  <figure class="print is-pending"><div class="print__frame" style="--ratio: 6 / 5"><img src="img/${p.id}.webp" alt="Porträt von ${p.name}" width="1400" height="1167" loading="lazy"></div></figure>
  <h3>${p.name}</h3>
  <p class="role">Rechtsanwalt, Gründer und Geschäftsführer</p>
  <dl class="sheet">
    <div class="sheet__row"><dt>Telefon</dt><dd><a class="tel" href="${p.tel}">${p.phone}</a></dd></div>
    <div class="sheet__row"><dt>E-Mail</dt><dd><a href="mailto:${p.email}">${p.email}</a></dd></div>
    <div class="sheet__row"><dt>LinkedIn</dt><dd><a href="${p.linkedin}" rel="noopener noreferrer" target="_blank">Profil öffnen</a></dd></div>
  </dl>
</article>`;

const stack = (h2id, tone = "") => `<section class="section ${tone}" aria-labelledby="${h2id}">
  <div class="container stack" data-stack>
    <div class="stack__pane">
      <h2 id="${h2id}">Von der Gründung bis zum Exit</h2>
      <p>Jede dieser Phasen kennen wir als Gründer und Geschäftsführer, nicht von der Seitenlinie.</p>
      <p class="stack__count" aria-hidden="true"><span data-count>01</span><small>/06</small></p>
      <p class="stack__now" aria-hidden="true" data-now>${phases[0][0]}</p>
      <p class="stack__cta"><a class="btn" href="kontakt.html">${cta}</a></p>
    </div>
    <ol class="phases" data-phases>
      <li class="phases__beam" aria-hidden="true"><span></span></li>
${phases.map(([t, l, a]) => `      <li class="phase"><h3>${t}</h3><p>${l}</p><p class="phase__area">${a}</p></li>`).join("\n")}
    </ol>
  </div>
</section>`;

const facts = `<section class="section well grained" aria-labelledby="kanzlei-h">
  <div class="container">
    <div class="head"><h2 id="kanzlei-h">Die Kanzlei</h2><p>Deutsches Recht, beraten vom Meer aus: Sitz in Genua, Zulassung in Frankfurt.</p></div>
    <dl class="sheet">
      <div class="sheet__row"><dt>Sitz</dt><dd>Via Corsica 15, Genua</dd></div>
      <div class="sheet__row"><dt>Zulassung</dt><dd>Rechtsanwaltskammer Frankfurt am Main</dd></div>
      <div class="sheet__row"><dt>Rechtsgebiete</dt><dd>Gesellschafts-, Finanzierungs-, Vertrags- und Datenschutzrecht</dd></div>
      <div class="sheet__row"><dt>Abrechnung</dt><dd>Festpreis, oder Stundensatz mit voller Transparenz</dd></div>
      <div class="sheet__row"><dt>Partner</dt><dd>Dr. Manuel Meder, Dr. Michael Tal</dd></div>
    </dl>
  </div>
</section>`;

/* ---------------------------------------------------------------- Home */
page("index.html", "Meder &amp; Tal: Rechtsberatung für Gründer, zum Festpreis", "Zwei Anwälte, die selbst ein Software-Startup gegründet und verkauft haben, beraten Gründer und Wachstumsunternehmen in Genua und Deutschland. Festpreis für jedes Mandat.", `
${ledge({ h1: "Recht für Gründer, zum Festpreis", lead: "Von zwei Anwälten, die selbst gegründet und verkauft haben.", actions: `<a class="btn btn--primary" href="kontakt.html">${cta}</a><a class="btn tel" href="${firm.tel}">${firm.phone}</a>`, field: aquarium, credit: `<p class="ledge__credit"><button class="film-control" type="button" data-film-toggle aria-pressed="false">Film anhalten</button></p>` })}

${stack("phasen-h")}

${facts.replace('class="section well grained"', 'class="section light"')}

<section class="section light" aria-labelledby="fall-h">
  <div class="container">
    <h2 id="fall-h" class="visually-hidden">Unser eigenes Startup</h2>
    <p class="statement">2012 haben wir selbst gegründet. Verkauft haben wir an einen US-Wettbewerber.</p>
    <div class="statement__by"><span>Dr. Manuel Meder und Dr. Michael Tal</span><a href="ueber-uns.html">Unseren Weg lesen</a></div>
  </div>
</section>

<section class="section light" aria-labelledby="partner-h">
  <div class="container">
    <div class="head"><h2 id="partner-h">Zwei Partner</h2><p>Du sprichst immer direkt mit einem der beiden.</p></div>
    <div class="pair">${people.map(partnerPrint).join("")}</div>
  </div>
</section>`);

/* ---------------------------------------------------------------- Über uns */
const strip = [
  ["Studium", "Frankfurt am Main und Mailand"],
  ["Promotion", "Berkeley und Oxford, zu Corporate Governance und Unternehmensfinanzierung"],
  ["Großkanzlei", "Über fünf Jahre in internationalen Großkanzleien"],
  ["Gründung", "2012, ein B2B-Software-Startup, bis zum Verkauf an einen US-Wettbewerber"],
];
page("ueber-uns.html", "Über uns: Meder &amp; Tal, Anwälte mit eigenem Startup", "Studium in Frankfurt und Mailand, Promotion in Berkeley und Oxford, Großkanzlei, dann das eigene Startup bis zum Verkauf: der Weg von Dr. Manuel Meder und Dr. Michael Tal.", `
${ledge({ h1: "Zuerst Gründer, dann Kanzlei", lead: "Bis 2012 sahen unsere Lebensläufe aus wie die vieler Anwälte. Dann gründeten wir selbst.", actions: `<a class="btn btn--primary" href="kontakt.html">${cta}</a>`, field: genoa, credit: `<p class="ledge__credit">Genua, Blick von Carignano zum Meer. Foto: Bbruno, CC BY-SA 4.0.</p>` })}

<section class="section light" aria-labelledby="weg-h">
  <div class="container">
    <div class="head"><h2 id="weg-h">Vier Stationen</h2><p>Welche Station wer von uns beiden wo absolviert hat, steht in den Profilen auf LinkedIn.</p></div>
    <ol class="strip">
${strip.map(([t, l], i) => `      <li><span class="figure" aria-hidden="true">${i + 1}</span><h3>${t}</h3><p>${l}</p></li>`).join("\n")}
    </ol>
  </div>
</section>

<section class="section well grained" aria-labelledby="erfahrung-h">
  <div class="container split">
    <h2 id="erfahrung-h">Was wir mitbringen</h2>
    <div class="prose"><p>Als Geschäftsführer verantworteten wir alle strategischen, kommerziellen und juristischen Themen unseres Startups: Gründung, Skalierung, Internationalisierung und den Verkauf an einen US-amerikanischen Wettbewerber.</p><p>Diese Erfahrung steckt in jeder Beratung. Deshalb bekommst Du klare Handlungsempfehlungen, die auch die strategische und betriebswirtschaftliche Seite berücksichtigen.</p></div>
  </div>
</section>

<section class="section" aria-labelledby="fall-h">
  <div class="container">
    <h2 id="fall-h" class="visually-hidden">Heute</h2>
    <p class="statement">Heute beraten wir Gründer, von der Gründung bis zum Exit.</p>
    <div class="statement__by"><a href="kompetenzen.html">Unsere Kompetenzen</a><a href="team.html">Das Team</a></div>
  </div>
</section>`);

/* ---------------------------------------------------------------- Kompetenzen */
page("kompetenzen.html", "Kompetenzen: Gesellschafts-, Finanzierungs-, Vertrags- und Datenschutzrecht für Gründer", "Gründung, Shareholder-Agreements, Beteiligungsprogramme, Finanzierungsrunden, Verträge, Datenschutz und Exit: was Meder & Tal für Wachstumsunternehmen übernimmt.", `
${ledge({ h1: "Drei Gebiete, sechs Phasen", lead: "Was nicht dazugehört, übernehmen Partnerkanzleien, die wir kennen.", actions: `<a class="btn btn--primary" href="kontakt.html">${cta}</a>`, field: aquarium.replace(" data-film", ""), })}

<section class="section" aria-labelledby="gebiete-h">
  <div class="container">
    <div class="head"><h2 id="gebiete-h">Die Rechtsgebiete</h2><p>Unsere Stärken, und dort beraten wir selbst.</p></div>
    <ul class="rows">
      <li><h3>Unternehmens- und Gesellschaftsrecht</h3><p>Gründung, Gesellschaftsverträge, Shareholder-Agreements und die laufende Begleitung Deines Unternehmens.</p></li>
      <li><h3>Recht der Unternehmensfinanzierung</h3><p>Finanzierungsrunden, (virtuelle) Beteiligungsprogramme und der Verkauf des Unternehmens.</p></li>
      <li><h3>Vertrags- und Datenschutzrecht</h3><p>Verträge für das Tagesgeschäft und datenschutzrechtliche Fragen, pragmatisch gelöst.</p></li>
    </ul>
  </div>
</section>

${stack("phasen-h", "light")}

<section class="section well" aria-labelledby="kosten-h">
  <div class="container">
    <div class="head"><h2 id="kosten-h">Kosten</h2><p>Überraschungen bei den Kosten gibt es bei uns nicht.</p></div>
    <dl class="sheet">
      <div class="sheet__row"><dt>Festpreis</dt><dd>Bei jedem Mandat angeboten, vorher vereinbart</dd></div>
      <div class="sheet__row"><dt>Stundensatz</dt><dd>Auf Wunsch, mit voller Kostentransparenz über das ganze Mandat</dd></div>
      <div class="sheet__row"><dt>Empfehlung</dt><dd>Klare Handlungsempfehlungen, mit Blick auf Strategie und Zahlen</dd></div>
    </dl>
  </div>
</section>`);

/* ---------------------------------------------------------------- Team */
page("team.html", "Team: Dr. Manuel Meder und Dr. Michael Tal, Rechtsanwälte", "Die beiden Partner von Meder & Tal: Rechtsanwälte, Gründer und Geschäftsführer. Direkte Telefonnummern, E-Mail-Adressen und LinkedIn-Profile.", `
${ledge({ h1: "Zwei Partner, ein Weg", lead: "Rechtsanwälte, Gründer und Geschäftsführer. Du erreichst beide direkt.", actions: `<a class="btn btn--primary" href="kontakt.html">${cta}</a>`, field: aquarium.replace(" data-film", "") })}

<section class="section light" aria-labelledby="partner-h">
  <div class="container">
    <h2 id="partner-h" class="visually-hidden">Die Partner</h2>
    <div class="pair">${people.map(partnerPrint).join("")}</div>
  </div>
</section>

<section class="section well grained" aria-labelledby="gemeinsam-h">
  <div class="container">
    <h2 id="gemeinsam-h" class="visually-hidden">Gemeinsam</h2>
    <p class="statement">Promotion, Großkanzlei, Startup, Verkauf. Heute beraten wir gemeinsam.</p>
    <div class="statement__by"><a href="ueber-uns.html">Unseren Weg lesen</a></div>
  </div>
</section>`);

/* ---------------------------------------------------------------- Kontakt */
page("kontakt.html", "Kontakt: Erstgespräch mit Meder &amp; Tal vereinbaren", "Schreib Meder & Tal, worum es geht: Gründung, Finanzierungsrunde, Beteiligungsprogramm, Vertrag oder Verkauf. Via Corsica 15, Genua. info@medertal.com.", `
<section class="section" aria-labelledby="hero-h">
  <div class="container">
    <div class="head"><h1 id="hero-h" style="font-size: var(--hero-head); line-height: 0.9">Erstgespräch vereinbaren</h1><p>Schreib uns in zwei Sätzen, worum es geht. Für das Mandat bekommst Du vorab einen Festpreis.</p></div>
    <p><a class="btn btn--primary" href="mailto:${firm.email}?subject=Erstgespr%C3%A4ch">E-Mail schreiben</a></p>
  </div>
</section>

<section class="section light" aria-labelledby="direkt-h">
  <div class="container">
    <div class="head"><h2 id="direkt-h">Direkt erreichen</h2><p>Jede Anfrage lesen beide Partner.</p></div>
    <dl class="sheet">
      <div class="sheet__row"><dt>Kanzlei</dt><dd><a href="mailto:${firm.email}">${firm.email}</a><br><a class="tel" href="${firm.tel}">${firm.phone}</a></dd></div>
${people.map((p) => `      <div class="sheet__row"><dt>${p.name}</dt><dd><a href="mailto:${p.email}">${p.email}</a><br><a class="tel" href="${p.tel}">${p.phone}</a></dd></div>`).join("\n")}
    </dl>
  </div>
</section>

<section class="section" aria-labelledby="ort-h">
  <div class="container split">
    <div><h2 id="ort-h">Via Corsica 15, Genua</h2><p style="margin-top: var(--space-lg)">16128 Genua, Italien. <a href="https://www.openstreetmap.org/search?query=Via%20Corsica%2015%2016128%20Genova">Weg zur Kanzlei anzeigen</a></p></div>
    <figure class="print is-pending"><div class="print__frame" style="--ratio: 4 / 3"><img src="img/photo-f74488434.webp" alt="Blick über die Dächer von Genua bis zum Meer, zwischen Palmen" width="1920" height="1395" loading="lazy"></div><figcaption><span>Genua, Blick von Carignano zum Meer</span><span>Bbruno, CC BY-SA 4.0</span></figcaption></figure>
  </div>
</section>`);

/* ---------------------------------------------------------------- Legal */
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const legal = (file, h1, body) => page(file, `${h1}: Meder &amp; Tal`, `${h1} der MEDER & TAL Partnerschaft von Rechtsanwälten, Genua.`, `
<section class="section" aria-labelledby="hero-h">
  <div class="container">
    <h1 id="hero-h" style="font-size: var(--text-display)">${h1}</h1>
    <div class="prose" style="margin-top: var(--space-2xl)">
${body}
    </div>
  </div>
</section>`);
legal("impressum.html", "Impressum", `<p>Angaben zur Partnerschaft, nach § 5 TMG und § 2 DL-InfoV</p>
<p>Name und Rechtsform: MEDER &amp; TAL Partnerschaft von Rechtsanwälten<br>Sitz: Via Corsica 15, 16128 Genua, Italien<br>Registrierung: AG Frankfurt am Main, PR 2015<br>Partner: Dr. Manuel Meder, Dr. Michael Tal<br>E-Mail: <a href="mailto:info@medertal.com">info@medertal.com</a><br>Umsatzsteuer-Identifikationsnummer: DE282750208<br>Berufshaftpflichtversicherung: R+V Allgemeine Versicherung AG, Raiffeisenplatz 1, 65189 Wiesbaden</p>
<h2>Rechtsanwälte</h2>
<p>Zuständige Kammer ist die Rechtsanwaltskammer Frankfurt am Main. Die Anschrift der Kammer findet sich unter www.rechtsanwaltskammer.de.</p>
<p>Alle Rechtsanwälte sind in der Bundesrepublik Deutschland zugelassen.</p>
<p>Die maßgeblichen berufsrechtlichen Regelungen sind u.a. die Bundesrechtsanwaltsordnung, die Berufsordnung, die Fachanwaltsordnung, das Rechtsanwaltsvergütungsgesetz und die Berufsregeln der Rechtsanwälte der Europäischen Union. Sie finden sich unter <a href="https://www.brak.de">www.brak.de</a> in der Rubrik „Informationspflichten gemäß § 5 TMG“.</p>
<h2>Urheberrecht</h2>
<p>Das Urheberrecht an dem Inhalt dieser Webseite oder Teilen davon steht MEDER &amp; TAL oder demjenigen zu, dem MEDER &amp; TAL ein entsprechendes Nutzungsrecht eingeräumt hat.</p>
<p>Einzelne Seiten dieser Webseite dürfen zum ausschließlichen Gebrauch innerhalb Ihres Unternehmens heruntergeladen, vorübergehend gespeichert und/oder gedruckt werden.</p>
<p>Jede andere Vervielfältigung, Übertragung oder Verbreitung jeglichen Inhalts dieser Webseite, insbesondere durch Herunterladen, Speichern oder Drucken, ist ohne die ausdrückliche Einwilligung von MEDER &amp; TAL verboten. Anfragen hierzu richten Sie bitte an Herrn Dr. Manuel Meder (<a href="mailto:m.meder@medertal.com">m.meder@medertal.com</a>; <span class="tel">+49 151 423 25468</span>).</p>
<h2>Informationen und Haftung</h2>
<p>Es wurden alle Anstrengungen unternommen, um die Richtigkeit der auf diesen Webseiten enthaltenen Informationen und Links zu gewährleisten. Jedoch ist jegliche Haftung im Zusammenhang mit der Nutzung der Informationen, der Links oder dem Vertrauen auf deren Richtigkeit ausgeschlossen.</p>
<p>Die auf diesen Webseiten enthaltenen Informationen stellen keine Rechtsberatung dar.</p>
<h2>Anwendbares Recht</h2>
<p>Etwaige rechtliche Hinweise auf dieser Seite sowie alle Fragen und Streitigkeiten im Zusammenhang mit dieser Webseite unterliegen dem Recht der Bundesrepublik Deutschland.</p>`);
legal("datenschutz.html", "Datenschutz", privacy.de.filter((b) => b.t !== "title").map((b) => b.t === "h" ? `<h2>${esc(b.x)}</h2>` : b.t === "ul" ? `<ul>${b.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : `<p>${esc(b.x)}</p>`).join("\n"));

console.log("built 7 pages");
