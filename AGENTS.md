# Robot control presentation

## Sprache und Ziel

Vortrag, sichtbare Beschriftungen, Bedienelemente, Notizen und Zusammenarbeit sind auf Deutsch. Etablierte Fachbegriffe, Paper-Titel und Code-Bezeichner dürfen Englisch bleiben.

## Dramaturgie und fachliche Regeln

Der aktuelle Vortrag umfasst 19 Folien mit Einblendungen und Zoomschritten, gegliedert in zehn Themenpunkte:

1. Titel, persönliche Vorstellung und fünf Leitfragen.
2. Erwartung und Wirklichkeit: Coding, Wissenschaft, Hard Takeoff, Haushaltsutopie, Optimus und verbleibende Arbeit.
3. Warum Robotik anders ist: Moravecs Paradoxon und klassische Robotersteuerung.
4. Physische Herausforderungen und Anforderungen an verlässliche Steuerung.
5. Modellschnittstelle: Beobachtungen, Ziele, Aktionsräume, Bezugssysteme, Horizonte und geschlossener Regelkreis.
6. Modellarchitekturen: Autoregression und Diffusion; OAT, Diffusion Policy, RT-2, π₀, VPP und DreamZero.
7. Hierarchische Planung, Training, Datenerfassung und Fine-Tuning.
8. Evaluation durch Originalarbeiten, Simulation und Arena-Vergleiche; Einordnung der Alltagszuverlässigkeit.
9. Ausblick und zwei eigene Astra-Versuche.
10. Selbst ausprobieren, Rückblick auf die fünf Leitfragen und Fragen aus dem Publikum.

Diffusion bezeichnet ein Verfahren zur Aktionsgenerierung, VLA die Modalitäten, World-Action Modeling bezieht zukünftige Weltzustände ein. Diese Achsen überlappen; keine exklusive Taxonomie daraus machen. Quellen aus Originalarbeiten und Projektseiten bei den Folien pflegen. Neue konkrete Beispiele mathematischer Beweise vor Aufnahme verifizieren. Kennzahlen mit Protokoll und Datum einordnen; Aufgabenfortschritt, binäre Erfolgsrate und Arena-Rating unterscheiden. Eigene Versuche nicht als allgemeines Leistungsniveau darstellen.

Prozedurale Animationen als Illustrationen kennzeichnen, niemals als Physiksimulation oder trainierte Modellausgabe. Notizen müssen zur tatsächlich exportierten Folienfolge und den sichtbaren Einblendungen passen; entfernte Stationen nicht weiter dokumentieren.

## Quellenpflicht für KI-Assistenten

- Bei jeder Ergänzung oder Änderung fachlicher Aussagen, Kennzahlen, Paper-Beispiele, Abbildungen und Fremdvideos müssen passende Quellen angegeben werden. Bevorzugt Originalpaper, offizielle Projektseiten und Primärstatistiken verwenden.
- Quellen mit verständlichem Titel und direkter URL sichtbar bei der betreffenden Folie oder Einblendung hinterlegen: in `src/slides.js` unter `sources`, bei Karussellartikeln in `src/texts.js`. Eine Quellenangabe ausschließlich im Chat oder in Vortragsnotizen reicht nicht aus.
- Alle verwendeten Papers und Webseiten im Abschnitt **Quellenangaben** der `README.md` mitführen. Bei hinzugefügten, geänderten oder entfernten Inhalten die Quellenübersicht im selben Arbeitsschritt abgleichen; frühere, nicht mehr gezeigte Quellen entsprechend kennzeichnen oder entfernen.
- Für Medien zusätzlich `public/assets/README.md` und bei externen Videos `public/assets/evaluation-video-sources.json` pflegen. Urheber, Originalquelle und relevante Bearbeitungen dokumentieren; eigene und KI-generierte Illustrationen als solche kennzeichnen.
- Quellen müssen die zugeordnete Aussage tatsächlich stützen. Bei neuen oder geänderten Aussagen Primärquellen prüfen und für Kennzahlen Testbedingungen, Datum und Bedeutung nennen. Fehlende Herkunft offen benennen; keine Quellen, Autorennamen oder Publikationsdaten erfinden.

## Umsetzung

- Vite, Vanilla JavaScript, Three.js; nur Browser, kein Backend.
- `src/slides.js`: Inhalte, Notizen, Quellen und endgültige Reihenfolge; `src/texts.js`: Karussell und Bedientexte.
- `src/main.js`: Navigation, Layouts, Medien, Hash-Links, Auswahl, Notizen und Vollbild.
- `src/scene.js`: gemeinsamer Renderer und prozedurale Diagramme; ersetzte Geometrien und Materialien freigeben.
- `src/architecture.js`: zoombare Modellerklärung; `src/interface-tour.js`: Ein-/Ausgabe.
- `src/local-demo.js`: eigene Versuche; `src/youtube.js` und `src/external-media.js`: Fremdmedien; `src/video-source.js`: HLS über lokal gebündeltes hls.js. HLS-Instanzen beim Ersetzen oder Verlassen eines Videos freigeben.
- `src/style.css`: responsive Darstellung.
- Lokale Medien-URLs in JavaScript über `src/asset-url.js` erzeugen, damit der Pages-Unterpfad `/gi_talk_2026/` funktioniert. SVG-`?raw`-Imports und statische HTML-Verweise verarbeitet Vite selbst.
- `public/assets/`: gemeinsamer Ablageort für Bilder, SVG-Vorlagen und lokale Videos. SVG-Textvorlagen werden in `src/illustrations.js` über Vites `?raw`-Import geladen.
- Vorwärts/rückwärts, Tastatursteuerung und direkte Auswahl erhalten. Lesbares HTML und zugängliche Bedienelemente neben Canvas anbieten.
- Reduzierte Bewegung und einen lesbaren Fallback ohne WebGL unterstützen. Abhängigkeiten klein halten.
- Kernvortrag und eigene Medien lokal bündeln. Externe Videos benötigen Internet; Original-Link als Alternative erhalten. YouTube erst bei Wiedergabeaktion laden.

## Medien und Git

Keine heruntergeladenen Fremdvideos einchecken. Originalquellen in `public/assets/evaluation-video-sources.json` und Herkunft in `public/assets/README.md` dokumentieren. Vom Vortragenden bestätigte eigene Astra-, GR00T- und FORMOVE-Videos dürfen lokal bleiben. Mobile-ALOHA-Teleoperation ist Fremdmaterial.

Vor Aufnahme lokaler Rasterbilder und Videos beschreibende Metadaten mit `scripts/strip-media-metadata.py` entfernen. Farbprofile und technisch erforderliche Wiedergabeinformationen erhalten. Bei EXIF-Orientierung zuerst die sichtbare Ausrichtung sichern. Quellen-/Urheberangaben separat dokumentieren. Bei einer ausdrücklich beauftragten Verlaufsbereinigung auch alte Medienversionen berücksichtigen.

Keine Zugangsdaten, Umgebungsdateien, Dependencies oder Build-Ausgaben committen. Kein Remote-Deployment ohne Auftrag. GitHub-Ziel ist `aol-work/gi_talk_2026`; Push erst nach Freigabe der lokalen Durchsicht durch den Nutzer. `.github/workflows/pages.yml` bereitet Tests, Build und Deployment nach einem späteren Push auf `main` vor. Die Vorbereitung im Quellcode ist keine Freigabe für Push oder Änderungen an GitHub-Einstellungen.

## Entwicklung und Prüfung

`npm ci`, danach `npm run dev`. Nach Funktionsänderungen `npm test` und `npm run build` ausführen. Bei Navigation und Rendering zusätzlich erste/letzte Folie, Fokus und Escape in der Auswahl, Hash-Links, Notizen, schmale Fenster und Browserkonsole prüfen, sofern Browserwerkzeuge verfügbar sind. Externe Medien mit und ohne Netzwerk berücksichtigen. Keine Browserprüfung allein aus einem erfolgreichen Build ableiten.
