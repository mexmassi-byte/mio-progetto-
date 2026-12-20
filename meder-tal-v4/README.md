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
- **Prüfung:** Hallmark `sloplint --render` auf allen fünf Seiten: 0 FAIL.

Bauen: `node build.mjs`. Ansehen: `python3 -m http.server` im Ordner, dann `index.html`.

Vor dem Livegang: das Aquarium-Video stammt aus der freien Mediathek von MotionSites (kein
Material der Kanzlei); die Datenschutzerklärung beschreibt noch Cookies der alten Wix-Seite.

## Zweisprachig und Kontaktformular

- Deutsch liegt im Hauptordner, Englisch in `en/`. Beide Sprachen entstehen aus `build.mjs` (Objekt `L`); der Sprachwechsel oben rechts führt jeweils auf dieselbe Seite in der anderen Sprache.
- Das Formular auf der Kontaktseite schickt Anfragen über `kontakt.php` per E-Mail an info@medertal.com. Gespeichert wird nichts.
  - Der Webspace muss PHP mit `mail()` können (IONOS, Strato, All-Inkl und fast alle klassischen Hoster). `kontakt.php` liegt im Hauptordner und bedient Deutsch und Englisch.
  - Oben in `kontakt.php` stehen Empfänger (`TO`) und Absender (`FROM`). Der Absender sollte eine Adresse der Domain sein, auf der die Seite läuft, sonst landen Mails im Spam.
  - Schutz gegen Spam-Bots: ein unsichtbares Feld; wer es ausfüllt, bekommt ein "ok", es wird aber nichts versendet.
  - Ohne JavaScript funktioniert es auch: das Skript leitet zurück auf die Kontaktseite und meldet Erfolg oder Fehler.
  - Auf einem Hoster ohne PHP (z. B. GitHub Pages) `FORM_ENDPOINT = ""` in `build.mjs` setzen und neu bauen: dann öffnet das Formular das E-Mail-Programm.
  - Vor dem Start nach dem Hochladen einmal selbst eine Anfrage senden und prüfen, ob sie ankommt.
