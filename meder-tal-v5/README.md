# Meder & Tal – neue Website, von Grund auf

Neu gebaut mit der Skill `veyro-design`, ohne Vorlage der älteren Versionen. Sieben deutsche und sieben englische
Seiten, dazu die 404-Seite. Kein Baukasten, keine fremden Bibliotheken, nichts wird von fremden Servern geladen.

**Ansehen:** `index.html` im Browser öffnen oder im Ordner `python3 -m http.server` starten. Das Kontaktformular braucht PHP.

**Bearbeiten:** Texte in `src/texte.mjs`, Rechtstexte in `src/recht.mjs` und `src/datenschutz.json`, Gestaltung in `src/*.css`,
Bewegung in `src/site.js`. Danach `node build.mjs`. Alle HTML-Seiten, `site.css`, `site.js`, `sitemap.xml`, `robots.txt` und
`.htaccess` entstehen daraus und werden nicht von Hand geändert.

## Designentscheidungen (Antworten des Auftraggebers, drei Fragerunden)

| Teil | Entscheidung | Nummer in der Skill |
| --- | --- | --- |
| Leitidee | Das große „&“: Alles an der Kanzlei kommt zu zweit | eigene Idee, Strich aus R4 |
| Farben | Nur Schwarz und Weiß, gleich oft, im Wechsel nach Thema; Fotos in Farbe | |
| Titelschrift | Grotesk mit klassischem „&“ (Archivo, „&“ aus Baskervville Italic) | |
| Bilder | Nur die beiden Porträts, der Aquarium-Film und das Genua-Foto | |
| Hero | Beide Partner in zwei Hälften, dazwischen das „&“; die Grenze folgt der Maus | aus R57 und R60 |
| Vorspann | Keiner; das „&“ zeichnet sich in rund 1,5 Sekunden | |
| Überschriften | Buchstaben gehen von schmal auf breit auf | eigene Idee |
| Menü | Zwei Hälften schließen sich: links Seiten, rechts Kontakt und Sprache | eigene Idee, aus R34 |
| Film und Foto | Aquarium in den Strichen des „&“, Paare wechseln daneben; Genua-Foto randlos bei der Adresse | aus R49, R20 |
| Sechs Phasen | Sechs Akten zum Herausziehen | R63 |
| Name im Fuß | Buchstaben wenden sich wie Lettern-Platten; am Handy eine Welle | eigene Idee, Regel aus R15 |
| Hauptknopf | Teilt sich in „Anrufen“ und „Schreiben“ | eigene Idee |

Regler: Layout 6, Bewegung 6, Dichte 3. Eine Animation je Teil, keine doppelt. Auf Über uns schieben sich dazu Steinlagen wie am
gestreiften Dom San Lorenzo an ihren Platz, auf Kompetenzen dreht das Gebiet unter der Maus seine Farben um.

Wer im Betriebssystem „Bewegung reduzieren“ eingeschaltet hat, sieht alles sofort und ruhig. Ohne JavaScript steht jede Seite
vollständig und lesbar da, auch das Formular funktioniert.

## Vor dem Start: bitte lesen und bestätigen

- **Die sechs kurzen Erklärungen in den Akten** (Startseite, `themen` in `src/texte.mjs`) sind neu formuliert. Die Kanzlei sollte sie
  fachlich gegenlesen. Alle übrigen Aussagen stammen aus den bisherigen Texten von Meder & Tal.
- **Datenschutz:** Im alten Website-Teil steht noch, dass Cookies und Analysedienste eingesetzt werden (Rest der Wix-Seite). Die neue
  Seite setzt keine Cookies und misst nichts, solange `STATISTIK` leer ist. Diesen Satz sollte die Kanzlei streichen oder anpassen.
  Der Abschnitt zum Kontaktformular ist ein Entwurf.
- **Impressum:** verweist auf § 5 DDG, den Nachfolger des TMG seit 2024.

## Einstellungen oben in `build.mjs`

- `ADRESSE`: die endgültige Adresse, heute `https://www.medertal.com/`. Daraus entstehen kanonische Adressen, Sprachverweise,
  `sitemap.xml`, `robots.txt` und die Weiterleitung auf genau diese Adresse. Bei einer anderen Adresse hier ändern und neu bauen.
- `FORMULAR`: `kontakt.php`. Auf einem Hoster ohne PHP leer lassen, dann öffnet das Formular das E-Mail-Programm.
- `STATISTIK`: Besucherzahlen ohne Cookies (Plausible, Server in der EU), ausgeschaltet. Zum Einschalten braucht die Kanzlei ein
  kostenpflichtiges Konto und einen Auftragsverarbeitungsvertrag, dann `domain: "medertal.com"` eintragen und neu bauen.
  Sicherheitsregel und Datenschutztext passen sich dabei an.

## Hochladen (Apache, zum Beispiel IONOS, Strato, All-Inkl)

1. Im Kundenmenü des Hosters das SSL-Zertifikat für `medertal.com` und `www.medertal.com` einschalten.
2. Den ganzen Ordner hochladen, **auch die versteckte Datei `.htaccess`**. Die `.htaccess` sperrt Quellen und README für Besucher.
3. Eine Testanfrage über das Formular senden und prüfen, ob sie ankommt.
4. `https://www.medertal.com/sitemap.xml` in der Google Search Console einreichen.

Die `.htaccess` regelt HTTPS, eine einzige Adresse, die 404-Seite, Sicherheits-Header, Zwischenspeicher und Kompression. Sie braucht nur
`AllowOverride FileInfo`. Lädt die Seite endlos, weil der Hoster HTTPS schon selbst erzwingt: die vier Zeilen unter „Immer HTTPS“ löschen.

## Formular und E-Mail

- `kontakt.php` schickt Anfragen an `info@medertal.com` und speichert nichts. Empfänger (`AN`) und Absender (`VON`) stehen oben in der Datei.
- Ein unsichtbares Feld hält Bots ab. Fällt der Server aus, bleibt der Text im Formular stehen und die E-Mail-Adresse wird genannt.
- Damit die Mails nicht im Spam landen, braucht die Domain drei DNS-Einträge:
  - **SPF** (TXT auf `medertal.com`): erlaubt dem Hoster das Senden, den Wert nennt der Hoster. Es darf nur einen SPF-Eintrag geben.
  - **DKIM**: im Kundenmenü des E-Mail-Anbieters einschalten.
  - **DMARC** (TXT auf `_dmarc.medertal.com`): zum Start `v=DMARC1; p=none; rua=mailto:info@medertal.com`, später `p=quarantine`.

## Quellen und Lizenzen

- **Porträts:** aus dem Material der Kanzlei, freigestellt, Haare vollständig, sonst unverändert.
- **Genua:** „Genova, panoramica sul centro storico e il colle di Carignano dalla spianata di Castelletto“, Foto Bbruno, Wikimedia Commons,
  CC BY-SA 4.0, zugeschnitten. Nachweis und Lizenz stehen auf den Seiten, dort müssen sie bleiben.
- **Aquarium-Film:** freie Mediathek von MotionSites, kein Material der Kanzlei.
- **Schriften:** Archivo und das „&“ aus Baskervville Italic, beide SIL Open Font License 1.1 (`fonts/LIZENZ.txt`).

## Prüfung

Gemessen auf einem lokalen Apache 2.4 mit PHP 8.3 und den Regeln aus der `.htaccess`:

- **Lighthouse:** Leistung 99 bis 100, Barrierefreiheit, Best Practices und SEO je 100 (fünf deutsche Seiten am Handy, Startseite auch am Desktop).
- **Breiten:** 15 Seiten in 16 Breiten von 320 bis 2560 px und sechs Querformaten, nirgends Überlauf, keine Fehler, keine fehlenden Dateien.
- **Antippen:** jeder Link, Knopf und jedes Feld ist frei, auf Handy hoch und quer, Tablet und Desktop.
- **Tastatur:** jede Station sichtbar, das Menü hält den Fokus und schließt mit Escape.
- **Formular:** deutsch und englisch, mit und ohne JavaScript, leere und falsche Eingaben, Serverausfall, Bot.

Prüfprogramme der Skill im Browser: `inspect.mjs` ohne Fehler auf allen zehn Inhaltsseiten und der 404-Seite, `sloplint` ebenso. Auf den
vier Rechtsseiten bleibt bei `sloplint` ein Fehler stehen (58, zu viele Wörter auf einem Bildschirm), weil Rechtstexte im Wortlaut bleiben.

Bewusst zugelassene Hinweise:

| Hinweis | Grund |
| --- | --- |
| `few-pictures`, `no-footage` | Der Auftraggeber wollte nur Porträts, Film und Genua-Foto |
| `blend-text` | Das „&“ wechselt an der Grenze die Farbe, das ist die Leitidee |
| `outlined-box`, `39b` | Weiße Akten auf Weiß brauchen eine Linie, jede Akte ist am ganzen Rücken greifbar |
| `pinned-over-picture` | Die Paare stehen auf Weiß neben dem Film, das Programm rechnet dessen ganze Fläche |
| `lopsided` | Die Überschrift steht links, rechts läuft der Film |
| `59` | Schwarz und Weiß stoßen Kante an Kante, der Farbwechsel trennt die Themen |
| `body-size` 15 px | Beschriftungen, Hinweise und Kleingedrucktes; Fließtext hat 17 px und mehr |
| `off-centre` | optischer Ausgleich der großen Buchstaben |

Nicht ausgeführt: der Detektor der Skill `impeccable`, weil er ein Programm aus dem Internet nachladen würde. Deren Regeln sind von Hand geprüft.
