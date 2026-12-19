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
