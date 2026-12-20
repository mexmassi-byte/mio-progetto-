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
- Das Formular auf der Kontaktseite öffnet ohne weitere Einrichtung das E-Mail-Programm des Besuchers mit fertiger Nachricht an info@medertal.com.
  Damit es direkt sendet: bei einem Formulardienst (z. B. Formspree) ein Formular anlegen, dessen URL in `FORM_ENDPOINT` oben in `build.mjs` eintragen, `node build.mjs` ausführen und den Dienst in der Datenschutzerklärung nennen.
