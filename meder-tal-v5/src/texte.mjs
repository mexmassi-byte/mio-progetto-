// Alle Texte der Seite, Deutsch und Englisch nebeneinander. Grundlage sind die Originaltexte der Kanzlei (www.medertal.com).
// Neu formuliert sind nur die kurzen Erklärungen zu den sechs Themen (themen[].text): bitte von der Kanzlei gegenlesen lassen.

export const kanzlei = { email: "info@medertal.com", telefon: "+49 151 423 25468", tel: "tel:+4915142325468" };

export const partner = [
  { id: "meder", name: "Dr. Manuel Meder", nach: "Meder", telefon: "+49 151 423 25468", tel: "tel:+4915142325468", email: "m.meder@medertal.com", linkedin: "https://www.linkedin.com/in/dr-manuel-meder-288b5155/" },
  { id: "tal", name: "Dr. Michael Tal", nach: "Tal", telefon: "+49 151 405 27585", tel: "tel:+4915140527585", email: "m.tal@medertal.com", linkedin: "https://www.linkedin.com/in/dr-michael-tal-340b5355/" },
];

export const karte = "https://www.openstreetmap.org/search?query=Via%20Corsica%2015%2016128%20Genova";

export const L = {
  de: {
    lang: "de", ordner: "", A: "",
    dateien: { start: "index.html", ueber: "ueber-uns.html", recht: "kompetenzen.html", team: "team.html", kontakt: "kontakt.html", impressum: "impressum.html", datenschutz: "datenschutz.html", fehlt: "404.html" },
    nav: { start: "Start", ueber: "Über uns", recht: "Kompetenzen", team: "Team", kontakt: "Kontakt" },
    sprung: "Zum Inhalt springen", menue: "Menü", zu: "Schließen", hauptmenue: "Hauptmenü", seiten: "Alle Seiten",
    andere: { name: "English", lang: "en" },
    cta: "Erstgespräch vereinbaren", anrufen: "Anrufen", schreiben: "Schreiben",
    rolle: "Rechtsanwalt, Gründer und Geschäftsführer", profil: "LinkedIn-Profil",
    portraet: (n) => `${n}, Rechtsanwalt`,
    film: "Unter Wasser: Licht fällt durch eine Öffnung in dunkles Wasser, ein Schwarm orangefarbener Fische schwimmt hindurch",
    filmStopp: "Film anhalten", filmStart: "Film abspielen",
    genua: "Genua von oben: die Altstadt mit dem schwarz-weiß gestreiften Turm von San Lorenzo, dahinter der Hügel Carignano mit seiner Kuppel und das Meer",
    adresse: ["Via Corsica 15", "16128 Genua, Italien"],
    impressum: "Impressum", datenschutz: "Datenschutz",

    titel: "Meder &amp; Tal: Rechtsberatung für Unternehmer von Unternehmern",
    beschreibung: "Dr. Manuel Meder und Dr. Michael Tal sind Rechtsanwälte, Gründer und Geschäftsführer. Sie beraten Wachstumsunternehmen von der Gründung bis zum Exit und bieten bei jedem Mandat einen Festpreis an.",
    start: {
      h1: ["Anwälte", "Gründer"],
      satz: "Rechtsberatung für Unternehmer von&nbsp;Unternehmern, von&nbsp;der&nbsp;Gründung bis&nbsp;zum&nbsp;Exit.",
    },
    akten: {
      h: "Sechs Themen, selbst erlebt",
      p: "Nicht nur als Rechtsberater von der Seitenlinie, sondern als Gründer und Geschäftsführer.",
      knopf: "Darüber sprechen",
    },
    themen: [
      { id: "gruendung", name: "Gründung", text: "Rechtsform, Gesellschaftsvertrag, erste Gesellschafter: Hier wird festgelegt, was später gilt." },
      { id: "shareholder-agreement", name: "Shareholder-Agreement", text: "Was Gründer und Investoren untereinander regeln: Stimmrechte, Vorkaufsrechte und was passiert, wenn jemand geht." },
      { id: "beteiligung", name: "Beteiligungsprogramm", text: "Mitarbeiter am Erfolg des Unternehmens beteiligen, mit echten oder virtuellen Anteilen." },
      { id: "finanzierung", name: "Finanzierungsrunde", text: "Wer gibt wie viel Geld, zu welcher Bewertung und mit welchen Rechten?" },
      { id: "datenschutz", name: "Datenschutz", text: "Welche Daten Dein Produkt verarbeitet, auf welcher Grundlage, und was dazu in Deine Verträge gehört." },
      { id: "verkauf", name: "Verkauf", text: "Unser eigenes Startup haben wir an einen US-amerikanischen Wettbewerber verkauft. Wir kennen die Fragen, die dabei kommen." },
    ],
    paare: {
      h: "Wir kennen beide Seiten",
      p: "Bis 2012 ähnelten unsere Lebensläufe denen vieler Anwälte. Dann haben wir selbst gegründet.",
      liste: [
        ["Frankfurt", "Mailand", "Hier haben wir Jura studiert."],
        ["Berkeley", "Oxford", "Hier haben wir promoviert, über Corporate Governance und Unternehmensfinanzierung."],
        ["Gründung", "Verkauf", "2012 gründeten wir ein B2B-Software-Startup und führten es bis zum Verkauf an einen US-amerikanischen Wettbewerber."],
      ],
      weiter: "Unseren Weg lesen",
    },
    preis: {
      h: "Festpreis &amp; keine Überraschungen",
      gross: "Wir bieten bei jedem Mandat einen Festpreis an.",
      p: "Solltest Du eine Abrechnung auf Stundensatzbasis bevorzugen, garantieren wir über das gesamte Mandat hinweg volle Kostentransparenz.",
    },
    ort: {
      h: "Via Corsica&nbsp;15, Genua",
      p: "Unsere Kanzlei liegt im Viertel Carignano, auf dem Hügel mit der Kuppel. Zugelassen sind wir in Deutschland, bei der Rechtsanwaltskammer Frankfurt am Main.",
      karte: "Auf der Karte zeigen", kontakt: "Direkt erreichen",
      nachweis: `Genua, Blick von der Spianata di Castelletto auf die Altstadt und den Hügel Carignano. Foto: Bbruno, CC&nbsp;BY-SA&nbsp;4.0.`,
    },
    fuss: {
      satz: "Wende Dich an uns, wenn Du rechtliche Beratung für Dein Unternehmen benötigst.",
      kolophon: "MEDER &amp; TAL Partnerschaft von Rechtsanwälten, Via Corsica 15, 16128 Genua, Italien. AG Frankfurt am Main, PR 2015.",
      nachweis: `Foto von Genua: Bbruno, <a href="https://commons.wikimedia.org/wiki/File:Genova_Carignano.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.de">CC BY-SA 4.0</a>, zugeschnitten. Film: MotionSites, freie Mediathek.`,
    },

    ueber: {
      titel: "Über uns: Meder &amp; Tal, Anwälte mit eigenem Startup",
      beschreibung: "Studium in Frankfurt und Mailand, Promotion in Berkeley und Oxford, internationale Großkanzleien, dann das eigene B2B-Software-Startup bis zum Verkauf: der Weg von Dr. Manuel Meder und Dr. Michael Tal.",
      h1: ["Großkanzlei", "Startup"], satz: "Wir haben in beiden Welten gearbeitet. Diese Erfahrung steckt heute in jeder Beratung.",
      wegH: "Der Weg hierher",
      weg: [
        ["Studium", "Frankfurt am Main und Mailand."],
        ["Promotion", "Berkeley und Oxford, zu Themen der Corporate Governance und Unternehmensfinanzierung."],
        ["Großkanzlei", "Über fünf Jahre in internationalen Großkanzleien, während der Ausbildung und als Berufseinsteiger."],
        ["Startup", "2012 gründen wir ein B2B-Software-Startup. Als Geschäftsführer verantworten wir alle strategischen, kommerziellen und juristischen Themen."],
        ["Verkauf", "Nach Skalierung und Internationalisierung geht das Unternehmen an einen US-amerikanischen Wettbewerber."],
        ["Kanzlei", "Heute beraten wir Unternehmer, von der Gründung bis zum Exit."],
      ],
      statement: "Wir sind Unternehmer und versetzen uns in die Lage unserer Mandanten.",
      statementH: "Was uns auszeichnet",
      statementP: "Unsere Handlungsempfehlungen berücksichtigen neben den juristischen auch die strategischen und betriebswirtschaftlichen Aspekte des Einzelfalls.",
      zumTeam: "Die Partner kennenlernen",
    },
    recht: {
      titel: "Kompetenzen: Gesellschafts-, Finanzierungs-, Vertrags- und Datenschutzrecht | Meder &amp; Tal",
      beschreibung: "Unternehmens- und Gesellschaftsrecht, Recht der Unternehmensfinanzierung, Vertrags- und Datenschutzrecht: klare Handlungsempfehlungen für Wachstumsunternehmen, mit Festpreis bei jedem Mandat.",
      h1: ["Recht", "Strategie"], satz: "Exzellenter Rechtsrat ist nur dann wertvoll, wenn er in klare Handlungsempfehlungen mündet.",
      gebieteH: "Drei Rechtsgebiete",
      gebiete: [
        { h: "Unternehmens- und Gesellschaftsrecht", p: "Vom ersten Gesellschaftsvertrag bis zum Verkauf des Unternehmens.", themen: ["gruendung", "shareholder-agreement", "verkauf"] },
        { h: "Recht der Unternehmensfinanzierung", p: "Wenn Investoren oder Mitarbeiter einsteigen.", themen: ["finanzierung", "beteiligung"] },
        { h: "Vertrags- und Datenschutzrecht", p: "Für das, was Du mit Kunden, Partnern und Nutzern vereinbarst.", themen: ["datenschutz"] },
      ],
      dazu: "Themen",
      bekommstH: "Was Du bekommst",
      bekommst: [
        ["Klare Handlungsempfehlungen", "Unser Rat berücksichtigt immer auch die strategischen und betriebswirtschaftlichen Facetten des Einzelfalls."],
        ["Volle Kostenkontrolle", "Ein Festpreis bei jedem Mandat. Oder, wenn Dir das lieber ist, ein Stundensatz mit voller Kostentransparenz."],
        ["Die richtigen Leute", "Berührt ein Mandat Rechtsgebiete, in denen wir nicht selbst exzellent beraten können, ziehen wir Partnerkanzleien hinzu."],
      ],
    },
    team: {
      titel: "Team: Dr. Manuel Meder und Dr. Michael Tal, Rechtsanwälte",
      beschreibung: "Die beiden Partner von Meder &amp; Tal: Rechtsanwälte, Gründer und Geschäftsführer. Mit direkter Telefonnummer, E-Mail-Adresse und LinkedIn-Profil.",
      gemeinsamH: "Gemeinsam gegründet",
      gemeinsam: "2012 gründeten beide ein B2B-Software-Startup. Als Geschäftsführer verantworteten sie alle strategischen, kommerziellen und juristischen Themen, von der Gründung, Skalierung und Internationalisierung bis zum Verkauf an einen US-amerikanischen Wettbewerber.",
      weiter: "Den ganzen Weg lesen",
    },
    kontakt: {
      titel: "Kontakt: Meder &amp; Tal anrufen oder schreiben",
      beschreibung: "Dr. Manuel Meder und Dr. Michael Tal direkt erreichen, per Telefon, E-Mail oder Formular. Via Corsica 15, 16128 Genua. info@medertal.com.",
      h1: ["Anrufen", "Schreiben"], anrufenP: "Beide Partner sind direkt erreichbar.", schreibenP: "Zwei Sätze genügen.",
      form: {
        thema: "Worum geht es?", anderes: "Etwas anderes",
        name: "Name", email: "E-Mail", nachricht: "Nachricht", hinweis: "Freiwillig. Bitte noch keine vertraulichen Details.",
        senden: "Anfrage senden", sendet: "Wird gesendet",
        notiz: (f) => `Wir nutzen Deine Angaben nur, um Dir zu antworten. Mehr dazu im <a href="${f.datenschutz}">Datenschutz</a>.`,
        fehlerName: "Bitte gib Deinen Namen an.", fehlerEmail: "Bitte gib eine gültige E-Mail-Adresse an.",
        ok: "Danke, Deine Anfrage ist angekommen. Wir melden uns bei Dir.", nicht: "Das hat nicht geklappt. Schreib uns bitte direkt an",
      },
      ortH: "Vor Ort in Genua",
    },
    fehlt: { titel: "Seite nicht gefunden: Meder &amp; Tal", beschreibung: "Diese Seite gibt es nicht.", h1: ["Gesucht", "nicht gefunden"], satz: `Diese Seite gibt es nicht oder nicht mehr. <span lang="en">This page does not exist.</span>`, heim: "Zur Startseite", en: "English site" },
    rechtlich: (h) => `${h} der MEDER &amp; TAL Partnerschaft von Rechtsanwälten, Genua.`,

    // Ergänzung der Datenschutzerklärung um das Kontaktformular und, falls eingeschaltet, um die Statistik (wie in der letzten Fassung)
    dsFormular: [
      { t: "h3", x: "Kontaktformular" },
      { t: "p", x: "Wenn Sie uns über das Kontaktformular schreiben, verarbeiten wir die Angaben, die Sie dort machen: das gewählte Thema, Ihren Namen, Ihre E-Mail-Adresse und, falls angegeben, Ihre Nachricht. Wir verwenden sie ausschließlich, um Ihre Anfrage zu beantworten." },
      { t: "p", x: "Das Formular wird von unserem Webserver als E-Mail an info@medertal.com übermittelt. Auf der Website selbst werden die Angaben nicht gespeichert. Empfänger sind außer uns nur unser Hosting- und E-Mail-Anbieter, die als Auftragsverarbeiter für uns tätig sind." },
      { t: "p", x: "Rechtsgrundlage ist Art. 6 Abs. 1 S. 1 lit. b DSGVO, soweit Ihre Anfrage auf die Anbahnung eines Mandats gerichtet ist, im Übrigen Art. 6 Abs. 1 S. 1 lit. f DSGVO; unser berechtigtes Interesse liegt in der Beantwortung Ihrer Anfrage. Wir löschen die Angaben, sobald sie für die Bearbeitung nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten entgegenstehen." },
    ],
    dsStatistikH: "4. Analyse-Tools",
    dsStatistik: [
      "Wir nutzen Plausible Analytics der Plausible Insights OÜ (Estland), um die Nutzung unserer Website statistisch auszuwerten, etwa welche Seiten wie oft aufgerufen werden. Plausible setzt keine Cookies und speichert keine Informationen auf Ihrem Endgerät.",
      "Ihre IP-Adresse wird nur verwendet, um zusammen mit Angaben zum Browser einen täglich wechselnden, nicht umkehrbaren Kennwert zu bilden; sie wird nicht gespeichert. Ein Rückschluss auf Ihre Person ist uns dadurch nicht möglich. Die Daten werden auf Servern in der Europäischen Union verarbeitet.",
      "Rechtsgrundlage ist Art. 6 Abs. 1 S. 1 lit. f DSGVO; unser berechtigtes Interesse liegt in der Verbesserung unseres Angebots. Mit dem Anbieter besteht ein Vertrag zur Auftragsverarbeitung.",
    ],
  },

  en: {
    lang: "en", ordner: "en", A: "../",
    dateien: { start: "index.html", ueber: "about.html", recht: "expertise.html", team: "team.html", kontakt: "contact.html", impressum: "legal-notice.html", datenschutz: "privacy.html" },
    nav: { start: "Home", ueber: "About", recht: "Expertise", team: "Team", kontakt: "Contact" },
    sprung: "Skip to content", menue: "Menu", zu: "Close", hauptmenue: "Main menu", seiten: "All pages",
    andere: { name: "Deutsch", lang: "de" },
    cta: "Book a first meeting", anrufen: "Call", schreiben: "Write",
    rolle: "Lawyer, founder and managing director", profil: "LinkedIn profile",
    portraet: (n) => `${n}, lawyer`,
    film: "Under water: light falls through an opening into dark water, a shoal of orange fish swims through it",
    filmStopp: "Pause film", filmStart: "Play film",
    genua: "Genoa from above: the old town with the black and white striped tower of San Lorenzo, behind it the hill of Carignano with its dome, and the sea",
    adresse: ["Via Corsica 15", "16128 Genoa, Italy"],
    impressum: "Legal notice", datenschutz: "Privacy",

    titel: "Meder &amp; Tal: legal advice from entrepreneurs for entrepreneurs",
    beschreibung: "Dr. Manuel Meder and Dr. Michael Tal are lawyers, founders and managing directors. They advise growth companies from formation to exit and offer a fixed price for every mandate.",
    start: {
      h1: ["Lawyers", "Founders"],
      satz: "Legal advice from entrepreneurs for&nbsp;entrepreneurs, from&nbsp;formation to&nbsp;exit.",
    },
    akten: {
      h: "Six topics, lived first-hand",
      p: "Not only as legal advisors from the sidelines, but as founders and managing directors.",
      knopf: "Talk about this",
    },
    themen: [
      { id: "gruendung", name: "Formation", text: "Legal form, articles of association, first shareholders: this is where you settle what will apply later." },
      { id: "shareholder-agreement", name: "Shareholder agreement", text: "What founders and investors agree among themselves: voting rights, pre-emption rights and what happens when someone leaves." },
      { id: "beteiligung", name: "Participation programme", text: "Giving employees a share in the success of the company, with real or virtual shares." },
      { id: "finanzierung", name: "Financing round", text: "Who invests how much, at what valuation and with which rights?" },
      { id: "datenschutz", name: "Data protection", text: "Which data your product processes, on what legal basis, and what your contracts need to say about it." },
      { id: "verkauf", name: "Sale", text: "We sold our own startup to a US competitor. We know the questions that come up." },
    ],
    paare: {
      h: "We know both sides",
      p: "Until 2012 our CVs looked like those of many lawyers. Then we founded a company ourselves.",
      liste: [
        ["Frankfurt", "Milan", "This is where we studied law."],
        ["Berkeley", "Oxford", "This is where we wrote our doctorates, on corporate governance and corporate finance."],
        ["Founded", "Sold", "In 2012 we founded a B2B software startup and ran it until we sold it to a US competitor."],
      ],
      weiter: "Read our story",
    },
    preis: {
      h: "Fixed price &amp; no surprises",
      gross: "We offer a fixed price for every mandate.",
      p: "If you prefer to be billed on an hourly rate basis, we guarantee full cost transparency throughout the entire mandate.",
    },
    ort: {
      h: "Via Corsica&nbsp;15, Genoa",
      p: "Our office is in the Carignano quarter, on the hill with the dome. We are admitted in Germany, at the Frankfurt am Main Bar Association.",
      karte: "Show on the map", kontakt: "Reach us directly",
      nachweis: `Genoa, the view from the Spianata di Castelletto over the old town to the hill of Carignano. Photo: Bbruno, CC&nbsp;BY-SA&nbsp;4.0.`,
    },
    fuss: {
      satz: "Contact us if you need legal advice for your company.",
      kolophon: "MEDER &amp; TAL Partnerschaft von Rechtsanwälten (partnership of lawyers), Via Corsica 15, 16128 Genoa, Italy. Local Court of Frankfurt am Main, PR 2015.",
      nachweis: `Photo of Genoa: Bbruno, <a href="https://commons.wikimedia.org/wiki/File:Genova_Carignano.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>, cropped. Film: MotionSites, free library.`,
    },

    ueber: {
      titel: "About: Meder &amp; Tal, lawyers with a startup of their own",
      beschreibung: "Studies in Frankfurt and Milan, doctorates at Berkeley and Oxford, international law firms, then their own B2B software startup through to its sale: the path of Dr. Manuel Meder and Dr. Michael Tal.",
      h1: ["Big law", "Startup"], satz: "We have worked in both worlds. That experience goes into every piece of advice today.",
      wegH: "How we got here",
      weg: [
        ["Studies", "Law in Frankfurt am Main and Milan."],
        ["Doctorate", "Berkeley and Oxford, on corporate governance and corporate finance."],
        ["Big law", "Five years at major international law firms, during our legal training and as young professionals."],
        ["Startup", "In 2012 we found a B2B software startup. As managing directors we are responsible for all strategic, commercial and legal issues."],
        ["Sale", "After scaling and internationalisation, the company goes to a US competitor."],
        ["Law firm", "Today we advise entrepreneurs, from formation to exit."],
      ],
      statement: "We are entrepreneurs and can put ourselves in our clients’ shoes.",
      statementH: "What makes us stand out",
      statementP: "Our recommendations take into account not only the legal but also the strategic and business aspects of the particular case.",
      zumTeam: "Meet the partners",
    },
    recht: {
      titel: "Expertise: corporate, finance, contract and data protection law | Meder &amp; Tal",
      beschreibung: "Commercial and corporate law, corporate finance, contract and data protection law: clear recommendations for growth companies, with a fixed price for every mandate.",
      h1: ["Law", "Strategy"], satz: "Excellent legal advice is only valuable if it results in clear recommendations for action.",
      gebieteH: "Three areas of law",
      gebiete: [
        { h: "Commercial and corporate law", p: "From the first articles of association to the sale of the company.", themen: ["gruendung", "shareholder-agreement", "verkauf"] },
        { h: "Corporate finance", p: "When investors or employees come on board.", themen: ["finanzierung", "beteiligung"] },
        { h: "Contract and data protection law", p: "For what you agree with customers, partners and users.", themen: ["datenschutz"] },
      ],
      dazu: "Topics",
      bekommstH: "What you get",
      bekommst: [
        ["Clear recommendations", "Our advice always takes into account the strategic and business aspects of the individual matter."],
        ["Full cost control", "A fixed price for every mandate. Or, if you prefer, an hourly rate with full cost transparency."],
        ["The right people", "If a mandate involves areas of law in which we cannot provide excellent advice ourselves, we consult partner law firms."],
      ],
    },
    team: {
      titel: "Team: Dr. Manuel Meder and Dr. Michael Tal, lawyers",
      beschreibung: "The two partners of Meder &amp; Tal: lawyers, founders and managing directors. With direct phone number, email address and LinkedIn profile.",
      gemeinsamH: "Founded together",
      gemeinsam: "In 2012 both founded a B2B software startup. As managing directors they were responsible for all strategic, commercial and legal issues, from founding, scaling and internationalisation to the sale to a US competitor.",
      weiter: "Read the whole story",
    },
    kontakt: {
      titel: "Contact: call or write to Meder &amp; Tal",
      beschreibung: "Reach Dr. Manuel Meder and Dr. Michael Tal directly, by phone, email or form. Via Corsica 15, 16128 Genoa. info@medertal.com.",
      h1: ["Call", "Write"], anrufenP: "You can reach both partners directly.", schreibenP: "Two sentences are enough.",
      form: {
        thema: "What is it about?", anderes: "Something else",
        name: "Name", email: "Email", nachricht: "Message", hinweis: "Optional. Please no confidential details yet.",
        senden: "Send request", sendet: "Sending",
        notiz: (f) => `We use your details only to reply to you. More in our <a href="${f.datenschutz}">privacy statement</a>.`,
        fehlerName: "Please enter your name.", fehlerEmail: "Please enter a valid email address.",
        ok: "Thank you, your request has arrived. We will get back to you.", nicht: "That did not work. Please write to us directly at",
      },
      ortH: "In person in Genoa",
    },
    rechtlich: (h) => `${h} of MEDER &amp; TAL Partnerschaft von Rechtsanwälten, Genoa.`,
    dsFormular: [
      { t: "h3", x: "Contact form" },
      { t: "p", x: "If you write to us using the contact form, we process the details you enter there: the topic you choose, your name, your email address and, if given, your message. We use them only to answer your request." },
      { t: "p", x: "Our web server sends the form to info@medertal.com as an email. The details are not stored on the website itself. Apart from us, the only recipients are our hosting and email providers, who act as processors on our behalf." },
      { t: "p", x: "The legal basis is Art. 6 para. 1 p. 1 lit. b GDPR where your request concerns a possible mandate, and otherwise Art. 6 para. 1 p. 1 lit. f GDPR; our legitimate interest lies in answering your request. We delete the details as soon as they are no longer needed for handling it, unless statutory retention obligations apply." },
    ],
    dsStatistikH: "4. Tracking tools",
    dsStatistik: [
      "We use Plausible Analytics by Plausible Insights OÜ (Estonia) to evaluate the use of our website statistically, for example which pages are visited how often. Plausible sets no cookies and stores no information on your device.",
      "Your IP address is only used, together with browser details, to form a daily changing, irreversible identifier; it is not stored. This does not allow us to identify you. The data is processed on servers in the European Union.",
      "The legal basis is Art. 6 para. 1 p. 1 lit. f GDPR; our legitimate interest lies in improving our website. We have a data processing agreement with the provider.",
    ],
  },
};
