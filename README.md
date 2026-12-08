# Let's get physical: Wie KI einen Körper bekommt

Deutscher Vortrag über KI in der Robotersteuerung, als browserbasierte Präsentation mit Vite, Vanilla JavaScript und Three.js. Die Leitfrage lautet: Warum kann KI neue mathematische Sätze beweisen, aber ein Roboter bügelt zu Hause noch nicht zuverlässig unsere Hemden? Das ist eine rhetorische Frage nach Alltagstauglichkeit; Bügeldemonstrationen werden ausdrücklich gezeigt.

## Lokal starten und prüfen

```sh
npm ci
npm run dev
```

Die von Vite ausgegebene URL öffnen. Empfohlen ist Node.js 22.12 oder neuer. Für die Produktionsfassung:

```sh
npm test
npm run build
npm run preview
```

`dist/` über HTTP bereitstellen; nicht per `file://` öffnen. Es gibt kein Backend. Folientexte, Diagramme, Bilder und eigene Videos sind lokal. Externe Forschungsvideos und YouTube benötigen Internet. Quellenlinks bleiben auch bei fehlender oder gesperrter Videowiedergabe erreichbar. DreamZero verwendet HLS: Browser mit nativer Unterstützung spielen es direkt ab, andere über die lokal gebündelte, bei Bedarf geladene Bibliothek hls.js (Apache-2.0). Bei Netzwerk- oder Wiedergabefehlern bleibt der Link zur Projektseite verfügbar. Der [Lizenzhinweis zu hls.js](public/licenses/hls.js.txt) wird mit ausgeliefert.

## Inhalt

Die 19 Folien führen in zehn thematischen Schritten durch den Vortrag. Einzelne Folien enthalten mehrere Einblendungen und Zoomschritte:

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

Diffusion, VLA und World-Action Modeling beschreiben überlappende Entwurfsachsen. Die 3D-Szenen und Zahlenanimationen sind Illustrationen, keine Physiksimulationen oder Ausgaben trainierter Modelle. Quellen und Einordnungen stehen bei den Folien und in den Vortragsnotizen. Forschungsstände und Ranglisten sind datierte Momentaufnahmen.

## Bedienung

- **→ / Page Down / Leertaste**: nächster Schritt; **← / Page Up**: zurück. Auf Videostationen kann die Leertaste die Wiedergabe steuern.
- **Home / End**: erste / letzte Folie; **G**: Folienauswahl; **Escape**: Auswahl schließen.
- **N**: Vortragsnotizen; **F**: Vollbild.
- **K**: Video abspielen/pausieren, soweit die aktive Station dies unterstützt; **S**: stoppen; **M**: Ton umschalten; **R**: optionaler Buchstabensturz im Einstieg.
- `#7`: Direktlink zur siebten Folie. Knöpfe erlauben direkte Folien- und Karussellauswahl.

YouTube wird erst bei einer Wiedergabeaktion eingebettet. Der Player hat eigene Bedienelemente; bei Fokus im Player gelten dessen Tastenkürzel. Ein Stationswechsel beendet die Wiedergabe. Eigene Videos werden lokal abgespielt. Reduzierte Bewegung wird berücksichtigt; ohne WebGL bleiben Texte und HTML-Bedienelemente lesbar.

## Dateien und Bearbeitung

| Datei | Inhalt |
| --- | --- |
| `src/slides.js` | Folien, endgültige Reihenfolge, Einblendungsdaten, Notizen und Quellen |
| `src/texts.js` | Karussell, Bedientexte, Quellen und Videoangaben |
| `src/main.js` | Navigation, Folienlayouts, Notizen, Vollbild und Medien |
| `src/scene.js`, `src/architecture.js` | Three.js-Szenen und zoombare Architekturerklärung |
| `src/interface-tour.js` | Eingabe-/Ausgabedurchgang |
| `src/local-demo.js` | Eigene Astra-Versuche |
| `src/youtube.js`, `src/external-media.js`, `src/video-source.js` | Externe Videoeinbindung und Quellenlinks |
| `src/style.css` | Layout und responsive Darstellung |
| `public/assets/` | Alle Bilder, SVG-Vorlagen und lokalen Videos; Herkunft in `README.md` |
| `public/assets/evaluation-video-sources.json` | Originalquellen der externen Videos |

Texte sind normale JavaScript-Strings, kein HTML; `\n` erzeugt einen Zeilenumbruch. Technische IDs und Platzhalter wie `{title}` beibehalten. Nach Funktionsänderungen Tests und Build ausführen. Navigation, Medien, schmale Fenster und Browserkonsole zusätzlich im Browser prüfen; ein erfolgreicher Build ersetzt das nicht.

## Medien und Veröffentlichung

Fremde Videos werden von ihren Originalquellen eingebunden oder verlinkt; heruntergeladene Videokopien gehören nicht ins Repository. Eigene Videos und lokale Vorschaubilder sind gebündelt. Die Herkunftsdokumentation ist keine pauschale Lizenz für fremde Bilder, Logos oder verlinkte Videos.

Vor dem Hinzufügen neuer Bilder und Videos beschreibende Metadaten entfernen:

```sh
python3 scripts/strip-media-metadata.py PFAD_ZUR_DATEI
```

Das Skript entfernt EXIF/XMP/IPTC, Bildkommentare und Text-/Zeitmetadaten sowie Video-Metadaten und Kapitel. JPEG-/PNG-Bilddaten und Video-/Audiostreams werden nicht neu kodiert; Farbprofile und technisch notwendige Containerangaben bleiben erhalten. Videos benötigen FFmpeg. Bilder mit EXIF-Drehung vorab korrekt ausrichten.

Vorgesehenes GitHub-Repository: [aol-work/gi_talk_2026](https://github.com/aol-work/gi_talk_2026). Veröffentlichung erst nach lokaler Durchsicht. Kein automatisches Deployment eingerichtet. `node_modules/`, `dist/`, Zugangsdaten und Umgebungsdateien bleiben außerhalb von Git.
