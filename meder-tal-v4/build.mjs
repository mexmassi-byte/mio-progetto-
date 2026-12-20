// Meder & Tal, built from scratch with veyro-design → hallmark (theme Darkroom). Run: node build.mjs
// One template, two languages: German at the root, English in /en.
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";

const root = dirname(fileURLToPath(import.meta.url));
const privacy = JSON.parse(readFileSync(join(root, "privacy.json"), "utf8"));

// Where the contact form posts: kontakt.php sends it to the firm by email (needs a host with PHP).
// Empty: the form opens the visitor's mail program with the message already written instead.
const FORM_ENDPOINT = "kontakt.php";

// The site's public address: canonical links, language alternates, sitemap and structured data use it.
const SITE = "https://www.medertal.com/";

// Cookie-free visitor statistics with Plausible Analytics (EU). Off until the firm has a Plausible account for the site:
// then put the domain here (e.g. "medertal.com") and run node build.mjs. The script tag, the privacy statement
// (section 4) and the server's security rules (.htaccess) follow automatically.
const ANALYTICS = { domain: "", src: "https://plausible.io/js/script.js" };

const JS_FLAG = "document.documentElement.classList.add('js')";   // the one inline script; its hash goes into the CSP
const TODAY = new Date().toISOString().slice(0, 10);
const short = (x) => createHash("sha256").update(x).digest("hex").slice(0, 10);

/* ---------------------------------------------------------------- one stylesheet
   fonts.css, tokens.css, base.css and site.css are the sources; the pages load a single bundle.css (no @import chain),
   versioned by its content so the server can let browsers keep it for a year. */
const siteCss = readFileSync(join(root, "site.css"), "utf8");
const stampEnd = siteCss.indexOf("@import");
const bundle = siteCss.slice(0, stampEnd) + "/* bundle.css: built by build.mjs from fonts.css, tokens.css, base.css and site.css. Edit those, not this file. */\n"
  + ["fonts.css", "tokens.css", "base.css"].map((n) => readFileSync(join(root, n), "utf8")).join("\n")
  + siteCss.slice(stampEnd).replace(/^@import[^\n]*\n/gm, "");
const minify = (css) => css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").replace(/\s*([{};])\s*/g, "$1").trim();
const stampLen = bundle.indexOf("*/") + 2;
writeFileSync(join(root, "bundle.css"), bundle.slice(0, stampLen) + "\n" + minify(bundle.slice(stampLen)) + "\n");
const CSS_V = short(readFileSync(join(root, "bundle.css"), "utf8")), JS_V = short(readFileSync(join(root, "site.js"), "utf8"));

const firm = { email: "info@medertal.com", phone: "+49 151 423 25468", tel: "tel:+4915142325468" };
const people = [
  { id: "meder", name: "Dr. Manuel Meder", phone: "+49 151 423 25468", tel: "tel:+4915142325468", email: "m.meder@medertal.com", linkedin: "https://www.linkedin.com/in/dr-manuel-meder-288b5155/" },
  { id: "tal", name: "Dr. Michael Tal", phone: "+49 151 405 27585", tel: "tel:+4915140527585", email: "m.tal@medertal.com", linkedin: "https://www.linkedin.com/in/dr-michael-tal-340b5355/" },
];
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/* ---------------------------------------------------------------- the two languages */
const L = {
  de: {
    lang: "de", dir: "", A: "",
    files: { home: "index.html", about: "ueber-uns.html", expertise: "kompetenzen.html", team: "team.html", contact: "kontakt.html", imprint: "impressum.html", privacy: "datenschutz.html", notfound: "404.html" },
    nav: { home: "Home", about: "Über uns", expertise: "Kompetenzen", team: "Team", contact: "Kontakt" },
    switchLabel: "EN", switchName: "English version", switchLang: "en",
    skip: "Zum Inhalt springen", menu: "Menü", mainNav: "Hauptmenü", banner: "Festpreis für jedes Mandat",
    cta: "Erstgespräch vereinbaren",
    filmPause: "Film anhalten", filmPlay: "Film abspielen",
    film: "Unter Wasser: ein Lichtschacht fällt in dunkles Wasser, ein Schwarm orangefarbener Fische schwimmt darin",
    genoa: "Blick über die Dächer von Genua bis zum Meer, zwischen Palmen",
    genoaCap: "Genua, Blick von Carignano zum Meer", genoaCredit: "Genua, Blick von Carignano zum Meer. Foto: Bbruno, CC BY-SA 4.0.",
    portrait: (n) => `Porträt von ${n}`, role: "Rechtsanwalt, Gründer und Geschäftsführer",
    phone: "Telefon", email: "E-Mail", profile: "Profil öffnen",
    colophon: `MEDER &amp; TAL Partnerschaft von Rechtsanwälten, Via Corsica 15, 16128 Genua, Italien. Registriert beim AG Frankfurt am Main, PR 2015. Partner: Dr. Manuel Meder und Dr. Michael Tal, zugelassen in Deutschland, Rechtsanwaltskammer Frankfurt am Main.`,
    legalLinks: (f) => `<a href="${f.imprint}">Impressum</a>, <a href="${f.privacy}">Datenschutz</a>.`,
    credits: `Film „Unterwasser“ aus der freien Mediathek von MotionSites. Foto von Genua: Bbruno, <a href="https://commons.wikimedia.org/wiki/File:Genova_Carignano.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, zugeschnitten.`,
    phases: [
      ["Gründung", "Rechtsform, Gesellschaftsvertrag und ein sauberer Start, auf dem sich aufbauen lässt.", "Gesellschaftsrecht"],
      ["Shareholder-Agreements", "Klare Regeln zwischen Gründern und Investoren, bevor es darauf ankommt.", "Gesellschaftsrecht"],
      ["Beteiligungsprogramme", "Eine (virtuelle) Mitarbeiterbeteiligung, die Talente bindet und verständlich bleibt.", "Recht der Unternehmensfinanzierung"],
      ["Finanzierungsrunden", "Vom Term Sheet bis zum Closing, mit Blick auf Bewertung und Verhandlung.", "Recht der Unternehmensfinanzierung"],
      ["Verträge und Datenschutz", "Verträge für das Tagesgeschäft und Datenschutz, der zum Geschäftsmodell passt.", "Vertrags- und Datenschutzrecht"],
      ["Exit", "Der Verkauf Deines Unternehmens, begleitet von Anwälten, die selbst verkauft haben.", "Recht der Unternehmensfinanzierung"],
    ],
    stackH: "Von der Gründung bis zum Exit", stackP: "Jede dieser Phasen kennen wir als Gründer und Geschäftsführer, nicht von der Seitenlinie.",
    facts: { h: "Die Kanzlei", p: "Deutsches Recht, beraten vom Meer aus: Sitz in Genua, Zulassung in Frankfurt.", rows: [["Sitz", "Via Corsica 15, Genua"], ["Zulassung", "Rechtsanwaltskammer Frankfurt am Main"], ["Rechtsgebiete", "Gesellschafts-, Finanzierungs-, Vertrags- und Datenschutzrecht"], ["Abrechnung", "Festpreis, oder Stundensatz mit voller Transparenz"], ["Partner", "Dr. Manuel Meder, Dr. Michael Tal"]] },
    home: {
      title: "Meder &amp; Tal: Rechtsberatung für Gründer, zum Festpreis",
      desc: "Zwei Anwälte, die selbst ein Software-Startup gegründet und verkauft haben, beraten Gründer und Wachstumsunternehmen in Genua und Deutschland. Festpreis für jedes Mandat.",
      h1: "Recht für Gründer, zum Festpreis", lead: "Von zwei Anwälten, die selbst gegründet und verkauft haben.",
      storyH: "Unser eigenes Startup", story: "2012 haben wir selbst gegründet. Verkauft haben wir an einen US-Wettbewerber.", by: "Dr. Manuel Meder und Dr. Michael Tal", read: "Unseren Weg lesen",
      partnersH: "Zwei Partner", partnersP: "Du sprichst immer direkt mit einem der beiden.",
    },
    about: {
      title: "Über uns: Meder &amp; Tal, Anwälte mit eigenem Startup",
      desc: "Studium in Frankfurt und Mailand, Promotion in Berkeley und Oxford, Großkanzlei, dann das eigene Startup bis zum Verkauf: der Weg von Dr. Manuel Meder und Dr. Michael Tal.",
      h1: "Zuerst Gründer, dann Kanzlei", lead: "Bis 2012 sahen unsere Lebensläufe aus wie die vieler Anwälte. Dann gründeten wir selbst.",
      wayH: "Vier Stationen", wayP: "Welche Station wer von uns beiden wo absolviert hat, steht in den Profilen auf LinkedIn.",
      strip: [["Studium", "Frankfurt am Main und Mailand"], ["Promotion", "Berkeley und Oxford, zu Corporate Governance und Unternehmensfinanzierung"], ["Großkanzlei", "Über fünf Jahre in internationalen Großkanzleien"], ["Gründung", "2012, ein B2B-Software-Startup, bis zum Verkauf an einen US-Wettbewerber"]],
      bringH: "Was wir mitbringen",
      bring: ["Als Geschäftsführer verantworteten wir alle strategischen, kommerziellen und juristischen Themen unseres Startups: Gründung, Skalierung, Internationalisierung und den Verkauf an einen US-amerikanischen Wettbewerber.", "Diese Erfahrung steckt in jeder Beratung. Deshalb bekommst Du klare Handlungsempfehlungen, die auch die strategische und betriebswirtschaftliche Seite berücksichtigen."],
      todayH: "Heute", today: "Heute beraten wir Gründer, von der Gründung bis zum Exit.", toExpertise: "Unsere Kompetenzen", toTeam: "Das Team",
    },
    expertise: {
      title: "Kompetenzen: Gesellschafts-, Finanzierungs-, Vertrags- und Datenschutzrecht für Gründer",
      desc: "Gründung, Shareholder-Agreements, Beteiligungsprogramme, Finanzierungsrunden, Verträge, Datenschutz und Exit: was Meder & Tal für Wachstumsunternehmen übernimmt.",
      h1: "Drei Gebiete, sechs Phasen", lead: "Was nicht dazugehört, übernehmen Partnerkanzleien, die wir kennen.",
      areasH: "Die Rechtsgebiete", areasP: "Unsere Stärken, und dort beraten wir selbst.",
      areas: [["Unternehmens- und Gesellschaftsrecht", "Gründung, Gesellschaftsverträge, Shareholder-Agreements und die laufende Begleitung Deines Unternehmens."], ["Recht der Unternehmensfinanzierung", "Finanzierungsrunden, (virtuelle) Beteiligungsprogramme und der Verkauf des Unternehmens."], ["Vertrags- und Datenschutzrecht", "Verträge für das Tagesgeschäft und datenschutzrechtliche Fragen, pragmatisch gelöst."]],
      costH: "Kosten", costP: "Überraschungen bei den Kosten gibt es bei uns nicht.",
      cost: [["Festpreis", "Bei jedem Mandat angeboten, vorher vereinbart"], ["Stundensatz", "Auf Wunsch, mit voller Kostentransparenz über das ganze Mandat"], ["Empfehlung", "Klare Handlungsempfehlungen, mit Blick auf Strategie und Zahlen"]],
    },
    team: {
      title: "Team: Dr. Manuel Meder und Dr. Michael Tal, Rechtsanwälte",
      desc: "Die beiden Partner von Meder & Tal: Rechtsanwälte, Gründer und Geschäftsführer. Direkte Telefonnummern, E-Mail-Adressen und LinkedIn-Profile.",
      h1: "Zwei Partner, ein Weg", lead: "Rechtsanwälte, Gründer und Geschäftsführer. Du erreichst beide direkt.",
      partnersH: "Die Partner", togetherH: "Gemeinsam", together: "Promotion, Großkanzlei, Startup, Verkauf. Heute beraten wir gemeinsam.",
    },
    contact: {
      title: "Kontakt: Erstgespräch mit Meder &amp; Tal vereinbaren",
      desc: "Schreib Meder & Tal, worum es geht: Gründung, Finanzierungsrunde, Beteiligungsprogramm, Vertrag oder Verkauf. Via Corsica 15, Genua. info@medertal.com.",
      h1: "Erstgespräch vereinbaren", lead: "Schreib uns in zwei Sätzen, worum es geht. Für das Mandat bekommst Du vorab einen Festpreis.",
      form: {
        topic: "Worum geht es?", topics: ["Gründung", "Shareholder-Agreement", "Beteiligungsprogramm", "Finanzierungsrunde", "Vertrag oder Datenschutz", "Exit", "Etwas anderes"],
        name: "Name", email: "E-Mail", message: "In zwei Sätzen", messageHint: "Optional. Bitte noch keine vertraulichen Details.",
        send: "Anfrage senden", subject: "Erstgespräch",
        note: (f) => `Wir nutzen Deine Angaben nur, um Dir zu antworten. Mehr dazu in der <a href="${f.privacy}">Datenschutzerklärung</a>.`,
        required: "Pflichtfeld", errName: "Bitte gib Deinen Namen an.", errEmail: "Bitte gib eine gültige E-Mail-Adresse an.",
        mailto: "Dein E-Mail-Programm öffnet sich mit der fertigen Nachricht. Du musst sie nur noch absenden.",
        sent: "Danke. Deine Anfrage ist angekommen, wir melden uns innerhalb eines Werktags.", failed: "Das hat nicht geklappt. Schreib uns bitte direkt an",
      },
      directH: "Direkt erreichen", directP: "Jede Anfrage lesen beide Partner.", firmLabel: "Kanzlei",
      placeH: "Via Corsica 15, Genua", place: "16128 Genua, Italien.", way: "Weg zur Kanzlei anzeigen",
    },
    privacyForm: [
      { t: "h3", x: "Kontaktformular" },
      { t: "p", x: "Wenn Sie uns über das Kontaktformular schreiben, verarbeiten wir die Angaben, die Sie dort machen: das gewählte Thema, Ihren Namen, Ihre E-Mail-Adresse und, falls angegeben, Ihre Nachricht. Wir verwenden sie ausschließlich, um Ihre Anfrage zu beantworten." },
      { t: "p", x: "Das Formular wird von unserem Webserver als E-Mail an info@medertal.com übermittelt. Auf der Website selbst werden die Angaben nicht gespeichert. Empfänger sind außer uns nur unser Hosting- und E-Mail-Anbieter, die als Auftragsverarbeiter für uns tätig sind." },
      { t: "p", x: "Rechtsgrundlage ist Art. 6 Abs. 1 S. 1 lit. b DSGVO, soweit Ihre Anfrage auf die Anbahnung eines Mandats gerichtet ist, im Übrigen Art. 6 Abs. 1 S. 1 lit. f DSGVO; unser berechtigtes Interesse liegt in der Beantwortung Ihrer Anfrage. Wir löschen die Angaben, sobald sie für die Bearbeitung nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten entgegenstehen." },
    ],
    privacyStatsH: "4. Analyse-Tools",
    privacyStats: [
      "Wir nutzen Plausible Analytics der Plausible Insights OÜ (Estland), um die Nutzung unserer Website statistisch auszuwerten, etwa welche Seiten wie oft aufgerufen werden. Plausible setzt keine Cookies und speichert keine Informationen auf Ihrem Endgerät.",
      "Ihre IP-Adresse wird nur verwendet, um zusammen mit Angaben zum Browser einen täglich wechselnden, nicht umkehrbaren Kennwert zu bilden; sie wird nicht gespeichert. Ein Rückschluss auf Ihre Person ist uns dadurch nicht möglich. Die Daten werden auf Servern in der Europäischen Union verarbeitet.",
      "Rechtsgrundlage ist Art. 6 Abs. 1 S. 1 lit. f DSGVO; unser berechtigtes Interesse liegt in der Verbesserung unseres Angebots. Mit dem Anbieter besteht ein Vertrag zur Auftragsverarbeitung.",
    ],
    notFound: { title: "Seite nicht gefunden: Meder &amp; Tal", desc: "Diese Seite gibt es nicht.", h1: "Diese Seite gibt es nicht", lead: `Vielleicht hat sich die Adresse geändert. <span lang="en">This page does not exist.</span>`, home: "Zur Startseite", en: "English site" },
    imprintH: "Impressum", privacyH: "Datenschutz", legalDesc: (h) => `${h} der MEDER & TAL Partnerschaft von Rechtsanwälten, Genua.`,
  },
  en: {
    lang: "en", dir: "en", A: "../",
    files: { home: "index.html", about: "about.html", expertise: "expertise.html", team: "team.html", contact: "contact.html", imprint: "legal-notice.html", privacy: "privacy.html" },
    nav: { home: "Home", about: "About", expertise: "Expertise", team: "Team", contact: "Contact" },
    switchLabel: "DE", switchName: "Deutsche Version", switchLang: "de",
    skip: "Skip to content", menu: "Menu", mainNav: "Main menu", banner: "A fixed fee for every mandate",
    cta: "Book a first meeting",
    filmPause: "Pause film", filmPlay: "Play film",
    film: "Under water: a shaft of light falls into dark water, a shoal of orange fish swims through it",
    genoa: "View over the rooftops of Genoa to the sea, between palm trees",
    genoaCap: "Genoa, the view from Carignano to the sea", genoaCredit: "Genoa, the view from Carignano to the sea. Photo: Bbruno, CC BY-SA 4.0.",
    portrait: (n) => `Portrait of ${n}`, role: "Lawyer, founder and managing director",
    phone: "Phone", email: "Email", profile: "Open profile",
    colophon: `MEDER &amp; TAL Partnerschaft von Rechtsanwälten (partnership of lawyers), Via Corsica 15, 16128 Genoa, Italy. Registered at the Local Court of Frankfurt am Main, PR 2015. Partners: Dr. Manuel Meder and Dr. Michael Tal, admitted in Germany, Frankfurt am Main Bar Association.`,
    legalLinks: (f) => `<a href="${f.imprint}">Legal notice</a>, <a href="${f.privacy}">Privacy</a>.`,
    credits: `Film “Underwater” from the free MotionSites library. Photo of Genoa: Bbruno, <a href="https://commons.wikimedia.org/wiki/File:Genova_Carignano.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, cropped.`,
    phases: [
      ["Incorporation", "Legal form, articles of association and a clean start you can build on.", "Corporate law"],
      ["Shareholder agreements", "Clear rules between founders and investors, before it matters.", "Corporate law"],
      ["Equity programmes", "An employee (phantom) equity plan that keeps talent and stays easy to understand.", "Corporate finance law"],
      ["Financing rounds", "From term sheet to closing, with an eye on valuation and negotiation.", "Corporate finance law"],
      ["Contracts and data protection", "Contracts for day-to-day business and data protection that fits the business model.", "Contract and data protection law"],
      ["Exit", "The sale of your company, guided by lawyers who have sold one themselves.", "Corporate finance law"],
    ],
    stackH: "From incorporation to exit", stackP: "We know each of these phases as founders and managing directors, not from the sidelines.",
    facts: { h: "The firm", p: "German law, advised from the sea: based in Genoa, admitted in Frankfurt.", rows: [["Office", "Via Corsica 15, Genoa"], ["Admission", "Frankfurt am Main Bar Association"], ["Practice areas", "Corporate, finance, contract and data protection law"], ["Billing", "Fixed fee, or an hourly rate with full transparency"], ["Partners", "Dr. Manuel Meder, Dr. Michael Tal"]] },
    home: {
      title: "Meder &amp; Tal: German law for founders, at a fixed fee",
      desc: "Two lawyers who founded and sold a software startup themselves advise founders and growth companies in Genoa and Germany. A fixed fee for every mandate.",
      h1: "Law for founders, at a fixed fee", lead: "From two lawyers who founded a company and sold it.",
      storyH: "Our own startup", story: "In 2012 we founded a company ourselves. We sold it to a US competitor.", by: "Dr. Manuel Meder and Dr. Michael Tal", read: "Read our story",
      partnersH: "Two partners", partnersP: "You always speak directly with one of the two.",
    },
    about: {
      title: "About: Meder &amp; Tal, lawyers with a startup of their own",
      desc: "Studies in Frankfurt and Milan, doctorates at Berkeley and Oxford, big law, then their own startup through to its sale: the path of Dr. Manuel Meder and Dr. Michael Tal.",
      h1: "Founders first, then a law firm", lead: "Until 2012 our CVs looked like those of many lawyers. Then we founded a company ourselves.",
      wayH: "Four stations", wayP: "Who did what, and where, is on our LinkedIn profiles.",
      strip: [["Studies", "Frankfurt am Main and Milan"], ["Doctorate", "Berkeley and Oxford, on governance and corporate finance"], ["Big law", "Over five years at international firms"], ["Startup", "2012, B2B software, sold to a US competitor"]],
      bringH: "What we bring",
      bring: ["As managing directors we were responsible for every strategic, commercial and legal matter of our startup: founding, scaling, going international and the sale to a US competitor.", "That experience goes into every piece of advice. So you get clear recommendations that also weigh the strategic and business side."],
      todayH: "Today", today: "Today we advise founders, from incorporation to exit.", toExpertise: "Our expertise", toTeam: "The team",
    },
    expertise: {
      title: "Expertise: corporate, finance, contract and data protection law for founders",
      desc: "Incorporation, shareholder agreements, equity programmes, financing rounds, contracts, data protection and exit: what Meder & Tal takes on for growth companies.",
      h1: "Three areas, six phases", lead: "What falls outside them we hand to partner firms we know.",
      areasH: "Practice areas", areasP: "Our strengths, where we advise ourselves.",
      areas: [["Corporate and company law", "Incorporation, articles of association, shareholder agreements and ongoing support for your company."], ["Corporate finance law", "Financing rounds, (phantom) equity programmes and the sale of the company."], ["Contract and data protection law", "Contracts for day-to-day business and data protection questions, solved pragmatically."]],
      costH: "Fees", costP: "With us there are no surprises on fees.",
      cost: [["Fixed fee", "Offered for every mandate, agreed in advance"], ["Hourly rate", "On request, with full cost transparency throughout"], ["Advice", "Clear recommendations, with an eye on strategy and numbers"]],
    },
    team: {
      title: "Team: Dr. Manuel Meder and Dr. Michael Tal, lawyers",
      desc: "The two partners of Meder & Tal: lawyers, founders and managing directors. Direct phone numbers, email addresses and LinkedIn profiles.",
      h1: "Two partners, one path", lead: "Lawyers, founders and managing directors. You can reach both directly.",
      partnersH: "The partners", togetherH: "Together", together: "Doctorate, big law, startup, sale. Today we advise together.",
    },
    contact: {
      title: "Contact: book a first meeting with Meder &amp; Tal",
      desc: "Tell Meder & Tal what it is about: incorporation, financing round, equity programme, contract or sale. Via Corsica 15, Genoa. info@medertal.com.",
      h1: "Book a first meeting", lead: "Tell us in two sentences what it is about. You get a fixed fee for the mandate up front.",
      form: {
        topic: "What is it about?", topics: ["Incorporation", "Shareholder agreement", "Equity programme", "Financing round", "Contract or data protection", "Exit", "Something else"],
        name: "Name", email: "Email", message: "In two sentences", messageHint: "Optional. Please no confidential details yet.",
        send: "Send request", subject: "First meeting",
        note: (f) => `We use your details only to reply to you. More in our <a href="${f.privacy}">privacy statement</a>.`,
        required: "required", errName: "Please enter your name.", errEmail: "Please enter a valid email address.",
        mailto: "Your email program opens with the message written. You only need to send it.",
        sent: "Thank you. Your request has arrived, we will get back to you within one working day.", failed: "That did not work. Please write to us directly at",
      },
      directH: "Reach us directly", directP: "Both partners read every request.", firmLabel: "Firm",
      placeH: "Via Corsica 15, Genoa", place: "16128 Genoa, Italy.", way: "Show the way to the office",
    },
    privacyForm: [
      { t: "h3", x: "Contact form" },
      { t: "p", x: "If you write to us using the contact form, we process the details you enter there: the topic you choose, your name, your email address and, if given, your message. We use them only to answer your request." },
      { t: "p", x: "Our web server sends the form to info@medertal.com as an email. The details are not stored on the website itself. Apart from us, the only recipients are our hosting and email providers, who act as processors on our behalf." },
      { t: "p", x: "The legal basis is Art. 6 para. 1 p. 1 lit. b GDPR where your request concerns a possible mandate, and otherwise Art. 6 para. 1 p. 1 lit. f GDPR; our legitimate interest lies in answering your request. We delete the details as soon as they are no longer needed for handling it, unless statutory retention obligations apply." },
    ],
    privacyStatsH: "4. Tracking tools",
    privacyStats: [
      "We use Plausible Analytics by Plausible Insights OÜ (Estonia) to evaluate the use of our website statistically, for example which pages are visited how often. Plausible sets no cookies and stores no information on your device.",
      "Your IP address is only used, together with browser details, to form a daily changing, irreversible identifier; it is not stored. This does not allow us to identify you. The data is processed on servers in the European Union.",
      "The legal basis is Art. 6 para. 1 p. 1 lit. f GDPR; our legitimate interest lies in improving our website. We have a data processing agreement with the provider.",
    ],
    imprintH: "Legal notice", privacyH: "Privacy", legalDesc: (h) => `${h} of MEDER & TAL Partnerschaft von Rechtsanwälten, Genoa.`,
  },
};

// absolute address of a page, for search engines
const url = (lang, key) => SITE + (lang === "en" ? "en/" : "") + (key === "home" ? "" : L[lang].files[key]);

// structured data on each home page: the firm as a legal service, with its two partners
const jsonLd = (t) => `<script type="application/ld+json">${JSON.stringify({
  "@context": "https://schema.org", "@type": "LegalService", "@id": SITE + "#kanzlei",
  name: "Meder & Tal", legalName: "MEDER & TAL Partnerschaft von Rechtsanwälten",
  url: url(t.lang, "home"), description: t.home.desc.replace(/&amp;/g, "&"),
  email: firm.email, telephone: firm.tel.replace("tel:", ""),
  address: { "@type": "PostalAddress", streetAddress: "Via Corsica 15", postalCode: "16128", addressLocality: "Genova", addressCountry: "IT" },
  knowsAbout: t.expertise.areas.map(([a]) => a),
  member: people.map((p) => ({ "@type": "Person", name: p.name, jobTitle: t.role, email: p.email, telephone: p.tel.replace("tel:", ""), sameAs: [p.linkedin] })),
}).replace(/</g, "\\u003c")}</script>\n`;

/* ---------------------------------------------------------------- the shell */
function site(t) {
  const f = t.files, A = t.A, other = t === L.de ? L.en : L.de;
  const otherHref = (key) => (t === L.de ? "en/" : "../") + (other.files[key] || other.files.home);
  const outDir = join(root, t.dir);
  mkdirSync(outDir, { recursive: true });

  const head = (title, description, key) => `<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="color-scheme" content="dark">
${key === "notfound" ? `<meta name="robots" content="noindex">` : `<link rel="canonical" href="${url(t.lang, key)}">
<link rel="alternate" hreflang="de" href="${url("de", key)}">
<link rel="alternate" hreflang="en" href="${url("en", key)}">
<link rel="alternate" hreflang="x-default" href="${url("de", key)}">`}
<link rel="preload" href="${A}fonts/newsreader-300.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${A}fonts/inter-tight-400.woff2" as="font" type="font/woff2" crossorigin>
${key === "home" ? `<link rel="preload" href="${A}media/acquario-poster.webp" as="image" fetchpriority="high">\n` : ""}<link rel="icon" href="${A}favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${A}bundle.css?v=${CSS_V}">
<script>${JS_FLAG}</script>
${ANALYTICS.domain ? `<script defer data-domain="${ANALYTICS.domain}" src="${ANALYTICS.src}"></script>\n` : ""}${key === "home" ? jsonLd(t) : ""}</head>`;

  const chrome = (key) => {
    const links = Object.keys(t.nav).map((k) => `<li><a href="${f[k]}"${k === key ? ' aria-current="page"' : ""}>${t.nav[k]}</a></li>`).join("");
    const sw = `<a class="lang" href="${otherHref(key)}" hreflang="${other.lang}" lang="${other.lang}">${t.switchLabel}<span class="visually-hidden"> (${t.switchName})</span></a>`;
    return `<a class="skip" href="#inhalt">${t.skip}</a>
<header class="chrome" data-chrome>
  <div class="banner"><div class="container"><span>${t.banner}</span><span class="banner__more"><a href="mailto:${firm.email}">${firm.email}</a></span></div></div>
  <div class="bar"><div class="container bar__in">
    <a class="bar__mark" href="${f.home}">Meder <em class="amp">&amp;</em> Tal</a>
    <nav aria-label="${t.mainNav}"><ul class="bar__links">${links}</ul></nav>
    ${sw}
    <a class="btn btn--primary" href="${f.contact}">${t.cta}</a>
    <details class="bar__menu"><summary>${t.menu}</summary><ul>${links}</ul></details>
  </div></div>
</header>`;
  };

  const colophon = (tone) => `<footer class="colophon ${tone}">
  <div class="container">
    <p class="colophon__close"><a href="mailto:${firm.email}">${firm.email}</a><br><a class="tel" href="${firm.tel}">${firm.phone}</a></p>
    <p class="colophon__text">${t.colophon} ${t.legalLinks(f)} ${t.credits} © 2026 Meder &amp; Tal.</p>
    <p class="signature" data-signature aria-hidden="true"><span class="signature__line">Meder <em class="amp">&amp;</em> Tal</span><span class="signature__fill">Meder <em class="amp">&amp;</em> Tal</span></p>
  </div>
</footer>`;

  function page(key, title, description, main) {
    let i = 0;   // black and white alternate per topic, starting black; the footer continues the rhythm
    main = main.replace(/<section class="([^"]*)"/g, (m, cls) => {
      const base = cls.split(/\s+/).filter((c) => c && c !== "light" && c !== "grained").join(" ");
      return `<section class="${base}${i++ % 2 ? " light" : ""}"`;
    });
    let html = `<!doctype html>
<html lang="${t.lang}">
${head(title, description, key)}
<body>
${chrome(key)}
<main id="inhalt">
${main}
</main>
${colophon(i % 2 ? "light" : "")}
<script src="${A}site.js?v=${JS_V}" defer></script>
</body>
</html>
`;
    // the 404 page is served at any address, so its links and assets point from the site root
    if (key === "notfound") html = html.replace(/\b(href|src)="(?!https?:|mailto:|tel:|#|\/|data:)/g, '$1="/');
    writeFileSync(join(outDir, f[key]), html);
  }

  // the hero: over the aquarium on the home page, over Genoa on About, on plain ground elsewhere
  const ledge = ({ h1, lead, actions, field = "", credit = "" }) => `<section class="ledge${field ? "" : " ledge--plain"}" aria-labelledby="hero-h">
  ${field ? `<div class="ledge__field">${field}</div>` : ""}
  <div class="container ledge__text">
    <h1 id="hero-h">${h1}</h1>
    <div class="ledge__foot"><p class="lead">${lead}</p><div class="ledge__actions">${actions}</div></div>
    ${credit}
  </div>
</section>`;
  const ctaBtn = `<a class="btn btn--primary" href="${f.contact}">${t.cta}</a>`;
  const aquarium = `<video muted loop playsinline autoplay preload="auto" poster="${A}media/acquario-poster.webp" aria-label="${t.film}" data-film>
  <source src="${A}media/acquario.webm" type="video/webm"><source src="${A}media/acquario.mp4" type="video/mp4"></video>`;
  const genoaSet = `srcset="${A}img/photo-f74488434-960.webp 960w, ${A}img/photo-f74488434.webp 1920w"`;
  const genoa = `<img class="mono" src="${A}img/photo-f74488434.webp" ${genoaSet} sizes="100vw" alt="${t.genoa}" width="1920" height="1395" fetchpriority="high">`;

  const partnerPrint = (p, near) => `<article class="partner" id="${p.id}">
  <figure class="print is-pending"><div class="print__frame" style="--ratio: 6 / 5"><img src="${A}img/${p.id}-700.webp" srcset="${A}img/${p.id}-700.webp 700w, ${A}img/${p.id}-1050.webp 1050w, ${A}img/${p.id}.webp 1400w" sizes="(max-width: 40rem) 100vw, 46vw" alt="${t.portrait(p.name)}" width="1400" height="1167" ${near ? 'fetchpriority="high"' : 'loading="lazy"'}></div></figure>
  <h3>${p.name}</h3>
  <p class="role">${t.role}</p>
  <dl class="sheet">
    <div class="sheet__row"><dt>${t.phone}</dt><dd><a class="tel" href="${p.tel}">${p.phone}</a></dd></div>
    <div class="sheet__row"><dt>${t.email}</dt><dd><a href="mailto:${p.email}">${p.email}</a></dd></div>
    <div class="sheet__row"><dt>LinkedIn</dt><dd><a href="${p.linkedin}" rel="noopener noreferrer" target="_blank">${t.profile}</a></dd></div>
  </dl>
</article>`;

  const sheet = (rows) => `<dl class="sheet">
${rows.map(([k, v]) => `      <div class="sheet__row"><dt>${k}</dt><dd>${v}</dd></div>`).join("\n")}
    </dl>`;

  const stack = (h2id) => `<section class="section" aria-labelledby="${h2id}">
  <div class="container stack" data-stack>
    <div class="stack__pane">
      <h2 id="${h2id}">${t.stackH}</h2>
      <p>${t.stackP}</p>
      <p class="stack__count" aria-hidden="true"><span data-count>01</span><small>/06</small></p>
      <p class="stack__now" aria-hidden="true" data-now>${t.phases[0][0]}</p>
      <p class="stack__cta"><a class="btn" href="${f.contact}">${t.cta}</a></p>
    </div>
    <ol class="phases" data-phases>
      <li class="phases__beam" aria-hidden="true"><span></span></li>
${t.phases.map(([h, l, a]) => `      <li class="phase"><h3>${h}</h3><p>${l}</p><p class="phase__area">${a}</p></li>`).join("\n")}
    </ol>
  </div>
</section>`;

  /* ---------------------------------------------------------------- Home */
  const H = t.home;
  page("home", H.title, H.desc, `
${ledge({ h1: H.h1, lead: H.lead, actions: `${ctaBtn}<a class="btn tel" href="${firm.tel}">${firm.phone}</a>`, field: aquarium, credit: `<p class="ledge__credit"><button class="film-control" type="button" data-film-toggle data-play="${t.filmPlay}" data-pause="${t.filmPause}" aria-pressed="false">${t.filmPause}</button></p>` })}

${stack("phasen-h")}

<section class="section" aria-labelledby="kanzlei-h">
  <div class="container">
    <div class="head"><h2 id="kanzlei-h">${t.facts.h}</h2><p>${t.facts.p}</p></div>
    ${sheet(t.facts.rows)}
  </div>
</section>

<section class="section" aria-labelledby="fall-h">
  <div class="container">
    <h2 id="fall-h" class="visually-hidden">${H.storyH}</h2>
    <p class="statement">${H.story}</p>
    <div class="statement__by"><span>${H.by}</span><a href="${f.about}">${H.read}</a></div>
  </div>
</section>

<section class="section" aria-labelledby="partner-h">
  <div class="container">
    <div class="head"><h2 id="partner-h">${H.partnersH}</h2><p>${H.partnersP}</p></div>
    <div class="pair">${people.map(partnerPrint).join("")}</div>
  </div>
</section>`);

  /* ---------------------------------------------------------------- About */
  const U = t.about;
  page("about", U.title, U.desc, `
${ledge({ h1: U.h1, lead: U.lead, actions: ctaBtn, field: genoa, credit: `<p class="ledge__credit">${t.genoaCredit}</p>` })}

<section class="section" aria-labelledby="weg-h">
  <div class="container">
    <div class="head"><h2 id="weg-h">${U.wayH}</h2><p>${U.wayP}</p></div>
    <ol class="strip">
${U.strip.map(([h, l], i) => `      <li><span class="figure" aria-hidden="true">${i + 1}</span><h3>${h}</h3><p>${l}</p></li>`).join("\n")}
    </ol>
  </div>
</section>

<section class="section well" aria-labelledby="erfahrung-h">
  <div class="container split">
    <h2 id="erfahrung-h">${U.bringH}</h2>
    <div class="prose">${U.bring.map((p) => `<p>${p}</p>`).join("")}</div>
  </div>
</section>

<section class="section" aria-labelledby="fall-h">
  <div class="container">
    <h2 id="fall-h" class="visually-hidden">${U.todayH}</h2>
    <p class="statement">${U.today}</p>
    <div class="statement__by"><a href="${f.expertise}">${U.toExpertise}</a><a href="${f.team}">${U.toTeam}</a></div>
  </div>
</section>`);

  /* ---------------------------------------------------------------- Expertise */
  const K = t.expertise;
  page("expertise", K.title, K.desc, `
${ledge({ h1: K.h1, lead: K.lead, actions: ctaBtn })}

<section class="section" aria-labelledby="gebiete-h">
  <div class="container">
    <div class="head"><h2 id="gebiete-h">${K.areasH}</h2><p>${K.areasP}</p></div>
    <ul class="rows">
${K.areas.map(([h, l]) => `      <li><h3>${h}</h3><p>${l}</p></li>`).join("\n")}
    </ul>
  </div>
</section>

${stack("phasen-h")}

<section class="section well" aria-labelledby="kosten-h">
  <div class="container">
    <div class="head"><h2 id="kosten-h">${K.costH}</h2><p>${K.costP}</p></div>
    ${sheet(K.cost)}
  </div>
</section>`);

  /* ---------------------------------------------------------------- Team */
  const T = t.team;
  page("team", T.title, T.desc, `
${ledge({ h1: T.h1, lead: T.lead, actions: ctaBtn })}

<section class="section" aria-labelledby="partner-h">
  <div class="container">
    <h2 id="partner-h" class="visually-hidden">${T.partnersH}</h2>
    <div class="pair">${people.map((p) => partnerPrint(p, true)).join("")}</div>
  </div>
</section>

<section class="section well" aria-labelledby="gemeinsam-h">
  <div class="container">
    <h2 id="gemeinsam-h" class="visually-hidden">${T.togetherH}</h2>
    <p class="statement">${T.together}</p>
    <div class="statement__by"><a href="${f.about}">${t.home.read}</a></div>
  </div>
</section>`);

  /* ---------------------------------------------------------------- Contact, with the short form */
  const C = t.contact, F = C.form;
  const form = `<form class="enquiry" data-enquiry action="${FORM_ENDPOINT ? A + FORM_ENDPOINT : `mailto:${firm.email}?subject=${encodeURIComponent(F.subject)}`}" method="post"${FORM_ENDPOINT ? "" : ' enctype="text/plain"'} novalidate
      data-to="${firm.email}" data-subject="${F.subject}" data-mailto="${F.mailto}" data-sent="${F.sent}" data-failed="${F.failed}" data-err-name="${F.errName}" data-err-email="${F.errEmail}">
      <input type="hidden" name="lang" value="${t.lang}">
      <p class="enquiry__trap" aria-hidden="true"><label>Website <input type="text" name="website" tabindex="-1" autocomplete="off"></label></p>
      <fieldset class="enquiry__topics">
        <legend>${F.topic}</legend>
        <div class="chips">
${F.topics.map((x, i) => `          <label class="chip"><input type="radio" name="topic" value="${x}"${i === 0 ? " checked" : ""}><span>${x}</span></label>`).join("\n")}
        </div>
      </fieldset>
      <div class="enquiry__row">
        <div class="field"><label for="f-name">${F.name}</label><input id="f-name" name="name" type="text" autocomplete="name" required aria-describedby="f-name-err"><p class="field__err" id="f-name-err" aria-live="polite"></p></div>
        <div class="field"><label for="f-email">${F.email}</label><input id="f-email" name="email" type="email" autocomplete="email" required aria-describedby="f-email-err"><p class="field__err" id="f-email-err" aria-live="polite"></p></div>
      </div>
      <div class="field"><label for="f-msg">${F.message}</label><textarea id="f-msg" name="message" rows="3" aria-describedby="f-msg-hint"></textarea><p class="field__hint" id="f-msg-hint">${F.messageHint}</p></div>
      <div class="enquiry__send"><button class="btn btn--primary" type="submit">${F.send}</button><p class="enquiry__note">${F.note(f)}</p></div>
      <p class="enquiry__status" role="status" aria-live="polite"></p>
    </form>`;
  page("contact", C.title, C.desc, `
<section class="section contact-top" aria-labelledby="hero-h">
  <div class="container split split--top">
    <div><h1 id="hero-h" class="contact__h1">${C.h1}</h1><p class="contact__lead">${C.lead}</p></div>
    ${form}
  </div>
</section>

<section class="section" aria-labelledby="direkt-h">
  <div class="container">
    <div class="head"><h2 id="direkt-h">${C.directH}</h2><p>${C.directP}</p></div>
    <dl class="sheet">
      <div class="sheet__row"><dt>${C.firmLabel}</dt><dd><a href="mailto:${firm.email}">${firm.email}</a><br><a class="tel" href="${firm.tel}">${firm.phone}</a></dd></div>
${people.map((p) => `      <div class="sheet__row"><dt>${p.name}</dt><dd><a href="mailto:${p.email}">${p.email}</a><br><a class="tel" href="${p.tel}">${p.phone}</a></dd></div>`).join("\n")}
    </dl>
  </div>
</section>

<section class="section" aria-labelledby="ort-h">
  <div class="container split">
    <div><h2 id="ort-h">${C.placeH}</h2><p style="margin-top: var(--space-lg)">${C.place} <a href="https://www.openstreetmap.org/search?query=Via%20Corsica%2015%2016128%20Genova">${C.way}</a></p></div>
    <figure class="print is-pending"><div class="print__frame" style="--ratio: 4 / 3"><img src="${A}img/photo-f74488434-960.webp" ${genoaSet} sizes="(max-width: 60rem) 100vw, 56vw" alt="${t.genoa}" width="1920" height="1395" loading="lazy"></div><figcaption><span>${t.genoaCap}</span><span>Bbruno, CC BY-SA 4.0</span></figcaption></figure>
  </div>
</section>`);

  /* ---------------------------------------------------------------- Legal */
  const legal = (key, h1, body) => page(key, `${h1}: Meder &amp; Tal`, t.legalDesc(h1), `
<section class="section" aria-labelledby="hero-h">
  <div class="container">
    <h1 id="hero-h" style="font-size: var(--text-display)">${h1}</h1>
    <div class="prose" style="margin-top: var(--space-2xl)">
${body}
    </div>
  </div>
</section>`);
  legal("imprint", t.imprintH, t === L.de ? imprintDe : imprintEn);
  // the firm's privacy statement, with the contact form added to the website part (section 1) and, once
  // statistics are switched on, section 4 describing them
  const blocks = privacy[t.lang].filter((b) => b.t !== "title");
  blocks.splice(blocks.findIndex((b) => b.t === "h" && /^2\. (Weitergabe von Daten|Transfer of data)$/.test(b.x)), 0, ...t.privacyForm);
  if (ANALYTICS.domain) {
    const at = blocks.findIndex((b) => b.t === "h" && b.x === t.privacyStatsH);
    blocks.splice(at + 1, 1, ...t.privacyStats.map((x) => ({ t: "p", x })));
  }
  legal("privacy", t.privacyH, blocks.map((b) => b.t === "h" ? `<h2>${esc(b.x)}</h2>` : b.t === "h3" ? `<h3>${esc(b.x)}</h3>` : b.t === "ul" ? `<ul>${b.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : `<p>${esc(b.x)}</p>`).join("\n"));

  /* ---------------------------------------------------------------- 404, one page for both languages */
  if (t.notFound) {
    const N = t.notFound;
    page("notfound", N.title, N.desc, `
${ledge({ h1: N.h1, lead: N.lead, actions: `<a class="btn btn--primary" href="${f.home}">${N.home}</a><a class="btn" href="en/index.html" lang="en">${N.en}</a>` })}`);
  }
}

const imprintDe = `<p>Angaben zur Partnerschaft nach § 5 DDG und § 2 DL-InfoV</p>
<p>Name und Rechtsform: MEDER &amp; TAL Partnerschaft von Rechtsanwälten<br>Sitz: Via Corsica 15, 16128 Genua, Italien<br>Registrierung: AG Frankfurt am Main, PR 2015<br>Partner: Dr. Manuel Meder, Dr. Michael Tal<br>E-Mail: <a href="mailto:info@medertal.com">info@medertal.com</a><br>Umsatzsteuer-Identifikationsnummer: DE282750208<br>Berufshaftpflichtversicherung: R+V Allgemeine Versicherung AG, Raiffeisenplatz 1, 65189 Wiesbaden</p>
<h2>Rechtsanwälte</h2>
<p>Zuständige Kammer ist die Rechtsanwaltskammer Frankfurt am Main. Die Anschrift der Kammer findet sich unter www.rechtsanwaltskammer.de.</p>
<p>Alle Rechtsanwälte sind in der Bundesrepublik Deutschland zugelassen.</p>
<p>Die maßgeblichen berufsrechtlichen Regelungen sind u.a. die Bundesrechtsanwaltsordnung, die Berufsordnung, die Fachanwaltsordnung, das Rechtsanwaltsvergütungsgesetz und die Berufsregeln der Rechtsanwälte der Europäischen Union. Sie finden sich unter <a href="https://www.brak.de">www.brak.de</a>.</p>
<h2>Urheberrecht</h2>
<p>Das Urheberrecht an dem Inhalt dieser Webseite oder Teilen davon steht MEDER &amp; TAL oder demjenigen zu, dem MEDER &amp; TAL ein entsprechendes Nutzungsrecht eingeräumt hat.</p>
<p>Einzelne Seiten dieser Webseite dürfen zum ausschließlichen Gebrauch innerhalb Ihres Unternehmens heruntergeladen, vorübergehend gespeichert und/oder gedruckt werden.</p>
<p>Jede andere Vervielfältigung, Übertragung oder Verbreitung jeglichen Inhalts dieser Webseite, insbesondere durch Herunterladen, Speichern oder Drucken, ist ohne die ausdrückliche Einwilligung von MEDER &amp; TAL verboten. Anfragen hierzu richten Sie bitte an Herrn Dr. Manuel Meder (<a href="mailto:m.meder@medertal.com">m.meder@medertal.com</a>; <span class="tel">+49 151 423 25468</span>).</p>
<h2>Informationen und Haftung</h2>
<p>Es wurden alle Anstrengungen unternommen, um die Richtigkeit der auf diesen Webseiten enthaltenen Informationen und Links zu gewährleisten. Jedoch ist jegliche Haftung im Zusammenhang mit der Nutzung der Informationen, der Links oder dem Vertrauen auf deren Richtigkeit ausgeschlossen.</p>
<p>Die auf diesen Webseiten enthaltenen Informationen stellen keine Rechtsberatung dar.</p>
<h2>Anwendbares Recht</h2>
<p>Etwaige rechtliche Hinweise auf dieser Seite sowie alle Fragen und Streitigkeiten im Zusammenhang mit dieser Webseite unterliegen dem Recht der Bundesrepublik Deutschland.</p>`;

const imprintEn = `<p>This is a translation for convenience. The <a href="../impressum.html">German legal notice</a> is the binding version.</p>
<p>Information on the partnership under § 5 DDG (German Digital Services Act) and § 2 DL-InfoV</p>
<p>Name and legal form: MEDER &amp; TAL Partnerschaft von Rechtsanwälten (partnership of lawyers)<br>Office: Via Corsica 15, 16128 Genoa, Italy<br>Register: Local Court of Frankfurt am Main, PR 2015<br>Partners: Dr. Manuel Meder, Dr. Michael Tal<br>Email: <a href="mailto:info@medertal.com">info@medertal.com</a><br>VAT identification number: DE282750208<br>Professional liability insurance: R+V Allgemeine Versicherung AG, Raiffeisenplatz 1, 65189 Wiesbaden, Germany</p>
<h2>Lawyers</h2>
<p>The competent bar association is the Rechtsanwaltskammer Frankfurt am Main. Its address can be found at www.rechtsanwaltskammer.de.</p>
<p>All lawyers are admitted in the Federal Republic of Germany.</p>
<p>The relevant professional rules include the Federal Lawyers' Act (BRAO), the Professional Code of Conduct (BORA), the Specialist Lawyers' Regulations (FAO), the Lawyers' Remuneration Act (RVG) and the Code of Conduct for European Lawyers. They can be found at <a href="https://www.brak.de">www.brak.de</a>.</p>
<h2>Copyright</h2>
<p>The copyright in the content of this website, or parts of it, belongs to MEDER &amp; TAL or to whoever MEDER &amp; TAL has granted a corresponding right of use.</p>
<p>Individual pages of this website may be downloaded, temporarily stored and/or printed for use exclusively within your company.</p>
<p>Any other reproduction, transmission or distribution of any content of this website, in particular by downloading, storing or printing, is prohibited without the express consent of MEDER &amp; TAL. Please send such requests to Dr. Manuel Meder (<a href="mailto:m.meder@medertal.com">m.meder@medertal.com</a>; <span class="tel">+49 151 423 25468</span>).</p>
<h2>Information and liability</h2>
<p>Every effort has been made to ensure that the information and links on these pages are accurate. However, any liability in connection with the use of the information or links, or reliance on their accuracy, is excluded.</p>
<p>The information on these pages does not constitute legal advice.</p>
<h2>Applicable law</h2>
<p>Any legal notices on this page and all questions and disputes in connection with this website are governed by the law of the Federal Republic of Germany.</p>`;

site(L.de);
site(L.en);

/* ---------------------------------------------------------------- for search engines */
const keys = ["home", "about", "expertise", "team", "contact", "imprint", "privacy"];
writeFileSync(join(root, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${["de", "en"].flatMap((lang) => keys.map((k) => `  <url><loc>${url(lang, k)}</loc><lastmod>${TODAY}</lastmod>${["de", "en"].map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${url(l, k)}"/>`).join("")}<xhtml:link rel="alternate" hreflang="x-default" href="${url("de", k)}"/></url>`)).join("\n")}
</urlset>
`);
writeFileSync(join(root, "robots.txt"), `User-agent: *
Disallow: /kontakt.php
Sitemap: ${SITE}sitemap.xml
`);

/* ---------------------------------------------------------------- the server (Apache: IONOS, Strato, All-Inkl and most classic hosts) */
const siteHost = new URL(SITE).hostname;
const otherHost = siteHost.startsWith("www.") ? siteHost.slice(4) : "www." + siteHost; // the address that redirects to SITE
const extra = ANALYTICS.domain ? " " + new URL(ANALYTICS.src).origin : "";
const csp = [
  "default-src 'self'",
  `script-src 'self' 'sha256-${createHash("sha256").update(JS_FLAG).digest("base64")}'${extra}`,
  "style-src 'self' 'unsafe-inline'", "img-src 'self' data:", "font-src 'self'", "media-src 'self'",
  `connect-src 'self'${extra}`, `form-action 'self'${FORM_ENDPOINT ? "" : " mailto:"}`,
  "frame-ancestors 'none'", "base-uri 'self'", "object-src 'none'",
].join("; ");
writeFileSync(join(root, ".htaccess"), `# Meder & Tal: server rules for Apache. Generated by build.mjs; edit there.
# Every rule here needs only "AllowOverride FileInfo", which shared hosts grant.

AddDefaultCharset utf-8
AddType image/webp .webp
AddType font/woff2 .woff2
AddType video/webm .webm
ErrorDocument 404 /404.html

# HTTPS always, and always the one address in SITE (with or without www). (Skipped on a local test server.)
# If the host already forces HTTPS in its control panel and this causes a redirect loop, delete these lines.
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{HTTP_HOST} !^(localhost|127\\.0\\.0\\.1)(:\\d+)?$ [NC]
  RewriteCond %{HTTPS} !=on
  RewriteCond %{HTTP:X-Forwarded-Proto} !=https
  RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
  RewriteCond %{HTTP_HOST} ^${otherHost.replace(/\./g, "\\.")}$ [NC]
  RewriteRule ^ ${SITE.replace(/\/$/, "")}%{REQUEST_URI} [L,R=301]
</IfModule>

# Files that belong to the build, not to the visitors
RedirectMatch 404 "(^|/)\\.(?!well-known/)"
RedirectMatch 404 "(?i)/(build\\.mjs|privacy\\.json|readme\\.md|tokens\\.css|base\\.css|fonts\\.css|site\\.css)$"
RedirectMatch 404 "^/(fonts|img|media)/?$"

<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set X-Frame-Options "DENY"
  Header always set Cross-Origin-Opener-Policy "same-origin"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()"
  Header always set Content-Security-Policy "${csp}"
  Header always set Strict-Transport-Security "max-age=31536000" "expr=%{HTTPS} == 'on' || %{HTTP:X-Forwarded-Proto} == 'https'"
  # pages are always checked for a newer version; the stylesheet and script carry a version in their address
  <FilesMatch "\\.html$">
    Header set Cache-Control "no-cache"
  </FilesMatch>
  <FilesMatch "\\.(css|js|woff2)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  <FilesMatch "\\.(webp|svg|mp4|webm)$">
    Header set Cache-Control "public, max-age=2592000"
  </FilesMatch>
</IfModule>

<IfModule mod_brotli.c>
  AddOutputFilterByType BROTLI_COMPRESS text/html text/css text/javascript application/javascript image/svg+xml application/xml text/plain
</IfModule>
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript image/svg+xml application/xml text/plain
</IfModule>
`);

console.log("built 7 pages in German, 7 in English, a 404, sitemap.xml, robots.txt, .htaccess and bundle.css");
