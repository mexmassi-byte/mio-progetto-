# Meder & Tal – neue Website (von Grund auf, Veyro-Design)

Neu aufgebaut nur aus den Inhalten von Meder & Tal, ohne Vorlage der älteren Versionen.
Skill: `veyro-design` → `hallmark` (Thema **Darkroom**, Bernstein), dazu die Prinzipien von
Design Motion Principles, Impeccable und Taste.

- **Seiten:** Home, Über uns, Kompetenzen, Team, Kontakt, Impressum, Datenschutz.
- **Signatur / persönliche Animation:** das Aquarium (Lichtschacht im dunklen Wasser, Fische) als
  erster Bildschirm; sein Lichtstrahl läuft als bernsteinfarbene Linie durch die sechs Phasen von der
  Gründung bis zum Exit, jede Phase leuchtet auf, wenn das Licht sie erreicht.
- **Regeln:** nur echte Fakten, Titel höchstens zwei Zeilen (1440, 768, 390 px), alle Farben und
  Schriften als Tokens, `prefers-reduced-motion` überall, Inhalt sichtbar ohne JavaScript.
- **Prüfung:** Hallmark `sloplint` über den Server auf allen Seiten (DE, EN, 404): 0 FAIL. Lighthouse
  (Handy-Simulation, Apache mit Kompression): 99–100 in Leistung, Barrierefreiheit, Best Practices und SEO.

Bauen: `node build.mjs`. Ansehen: `python3 -m http.server` im Ordner, dann `index.html`.
Bearbeitet werden `fonts.css`, `tokens.css`, `base.css`, `site.css` und `build.mjs`; `bundle.css`, alle HTML-Seiten,
`sitemap.xml`, `robots.txt` und `.htaccess` erzeugt `build.mjs` daraus. Diese Dateien nicht von Hand ändern.

Vor dem Livegang: das Aquarium-Video stammt aus der freien Mediathek von MotionSites (kein
Material der Kanzlei); die Datenschutzerklärung beschreibt noch Cookies der alten Wix-Seite (siehe unten).

## Zweisprachig und Kontaktformular

- Deutsch liegt im Hauptordner, Englisch in `en/`. Beide Sprachen entstehen aus `build.mjs` (Objekt `L`); der Sprachwechsel oben rechts führt jeweils auf dieselbe Seite in der anderen Sprache.
- Das Formular auf der Kontaktseite schickt Anfragen über `kontakt.php` per E-Mail an info@medertal.com. Gespeichert wird nichts.
  - Der Webspace muss PHP mit `mail()` können (IONOS, Strato, All-Inkl und fast alle klassischen Hoster). `kontakt.php` liegt im Hauptordner und bedient Deutsch und Englisch.
  - Oben in `kontakt.php` stehen Empfänger (`TO`) und Absender (`FROM`). Der Absender sollte eine Adresse der Domain sein, auf der die Seite läuft, sonst landen Mails im Spam.
  - Schutz gegen Spam-Bots: ein unsichtbares Feld; wer es ausfüllt, bekommt ein "ok", es wird aber nichts versendet.
  - Ohne JavaScript funktioniert es auch: das Skript leitet zurück auf die Kontaktseite und meldet Erfolg oder Fehler.
  - Auf einem Hoster ohne PHP (z. B. GitHub Pages) `FORM_ENDPOINT = ""` in `build.mjs` setzen und neu bauen: dann öffnet das Formular das E-Mail-Programm.
  - Vor dem Start nach dem Hochladen einmal selbst eine Anfrage senden und prüfen, ob sie ankommt.

## Einstellungen in build.mjs

- `SITE`: die endgültige Adresse der Website, heute `https://www.medertal.com/`. Daraus entstehen die
  kanonischen Adressen, die Sprachverweise (hreflang), `sitemap.xml`, `robots.txt` und die Weiterleitung auf
  genau diese Adresse (mit oder ohne www). Läuft die Seite unter einer anderen Adresse, hier ändern und neu bauen.
- `ANALYTICS`: Besucherstatistik ohne Cookies (Plausible, Server in der EU). Ausgeschaltet, solange `domain`
  leer ist. Zum Einschalten braucht die Kanzlei ein Plausible-Konto (kostenpflichtig) und einen
  Auftragsverarbeitungsvertrag mit Plausible; dann `domain: "medertal.com"` eintragen und neu bauen.
  Das Skript, die Sicherheitsregel (CSP) und Abschnitt 4 der Datenschutzerklärung werden dabei automatisch angepasst.
  Wer lieber Matomo selbst betreibt: `src` auf die eigene Matomo-Adresse setzen und den Text in `privacyStats` anpassen.

## Hochladen und Hoster (Apache, z. B. IONOS, Strato, All-Inkl)

- Den ganzen Ordner hochladen, **einschließlich `.htaccess`** (versteckte Datei, im FTP-Programm sichtbar machen),
  dazu `fonts/`, `img/`, `media/`, `en/`, `bundle.css`, `site.js`, `kontakt.php`, `404.html`, `sitemap.xml`, `robots.txt`.
  Nicht nötig, aber unschädlich: `build.mjs`, `*.css`-Quellen, `README.md` (die `.htaccess` sperrt sie für Besucher).
- `.htaccess` regelt:
  - immer HTTPS und immer die Adresse aus `SITE`,
  - die eigene 404-Seite,
  - Sicherheits-Header (u. a. Content-Security-Policy, HSTS nur über HTTPS, kein Einbetten in fremde Seiten),
  - Zwischenspeicher: HTML immer frisch; CSS, JS und Schriften ein Jahr, weil ihre Adresse bei jeder Änderung wechselt,
  - Kompression mit Brotli oder gzip.

  Alle Regeln brauchen nur `AllowOverride FileInfo`, das Shared-Hoster erlauben. Getestet mit Apache 2.4 und PHP 8.3.
- **SSL-Zertifikat** im Kundenmenü des Hosters für `medertal.com` und `www.medertal.com` aktivieren (meist kostenlos,
  Let's Encrypt). Erst danach hochladen, sonst leitet die Seite auf eine Adresse ohne Zertifikat um.
- Erzwingt der Hoster HTTPS schon selbst und die Seite lädt dann endlos (Weiterleitungsschleife): in `.htaccess`
  die vier Zeilen unter "HTTPS always" löschen.
- `upgrade-insecure-requests` fehlt in der CSP mit Absicht: die Seite lädt nichts über http, und lokal soll sie ohne HTTPS laufen.
- Nach dem Start: `https://www.medertal.com/sitemap.xml` in der Google Search Console einreichen.

## Damit die Formular-Mails nicht im Spam landen (SPF, DKIM, DMARC)

`kontakt.php` verschickt als `info@medertal.com`. Damit Empfänger-Server das glauben, braucht die Domain drei
DNS-Einträge. Sie werden dort gesetzt, wo die Domain verwaltet wird (meist beim Hoster oder E-Mail-Anbieter):

- **SPF** (TXT auf `medertal.com`): erlaubt den Servern des Hosters, für die Domain zu senden. Den genauen Wert
  nennt der Hoster, z. B. `v=spf1 include:_spf-eu.ionos.com ~all` bei IONOS. Es darf nur **einen** SPF-Eintrag geben;
  läuft die E-Mail über einen anderen Anbieter (z. B. Microsoft 365 oder Google), beide `include:` in denselben Eintrag.
- **DKIM**: im Kundenmenü des E-Mail-Anbieters einschalten; er nennt die CNAME- oder TXT-Einträge.
- **DMARC** (TXT auf `_dmarc.medertal.com`): zum Start `v=DMARC1; p=none; rua=mailto:info@medertal.com`,
  nach einigen Wochen ohne Fehlermeldungen auf `p=quarantine` erhöhen.

Prüfen: eine Testanfrage senden, in der empfangenen Mail die Kopfzeilen ansehen: `spf=pass`, `dkim=pass`, `dmarc=pass`.
Schickt der Webserver über einen anderen Server als das Postfach, muss der Hoster das Versenden über `mail()` für die
Domain freigeben (bei manchen Hostern eine Einstellung im Kundenmenü).

## Rechtstexte (von der Kanzlei zu prüfen)

- Impressum: Rechtsgrundlage auf **§ 5 DDG** aktualisiert (das Digitale-Dienste-Gesetz hat 2024 das TMG abgelöst),
  deutsch und englisch.
- Datenschutz: neuer Abschnitt **Kontaktformular** (welche Angaben, Versand per E-Mail, keine Speicherung auf der
  Website, Rechtsgrundlage Art. 6 Abs. 1 S. 1 lit. b und f DSGVO), deutsch und englisch. Entwurf, bitte prüfen.
- Offener Widerspruch im bestehenden Text: im Website-Teil steht noch, dass Cookies und Analysedienste eingesetzt
  werden (Rest der alten Wix-Seite), während Abschnitt 3 und 4 sagen, dass es keine gibt. Die neue Seite setzt keine
  Cookies und hat keine Analyse, solange `ANALYTICS` aus ist. Den Satz sollte die Kanzlei streichen oder anpassen.
