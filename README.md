# Let's get physical: Wie KI einen Körper bekommt

Browserbasierter deutscher Vortrag mit Vite, Vanilla JavaScript und einem gemeinsamen Three.js-Renderer.

## Starten

Node.js 20.19+ oder 22.12+:

```sh
npm install
npm run dev
```

Die von Vite ausgegebene lokale URL öffnen. Hot Reloading ist aktiv.

```sh
npm test
npm run build
npm run preview
```

`dist/` über HTTP bereitstellen, nicht direkt als Datei öffnen. Kein Backend erforderlich. Grafiken und Utopie-Bild sind lokal; der Tesla-Clip und das historische von-Neumann-Porträt benötigen Internet.

## Steuerung

- **→ / Page Down**: vorwärts; **← / Page Up**: zurück.
- **Leertaste**: vorwärts; auf der Videostation stattdessen abspielen/pausieren.
- **K**: Video abspielen/pausieren; **S**: stoppen; **M**: Ton umschalten.
- Am Videoende fallen die Buchstaben von „Robotern“ automatisch bis zur animierten Trennlinie. Beim anschließenden AIDOL-Clip fällt die gesamte Überschrift ab dem vorläufigen Auslöser bei Sekunde 18. Beide Player bleiben auf dem letzten sichtbaren Bild pausiert. **Leertaste/K** startet anschließend einen neuen Durchlauf; **R** löst den Buchstabensturz optional vorzeitig aus.
- **Home / End**: erste / letzte Folie.
- **G**: Folienauswahl; **Escape**: schließen.
- **N**: Notizen; **F**: Vollbild. Im Vollbild verschwinden Bedienknöpfe und Tastaturhinweise; Foliennummer, Fortschritt und Tastatursteuerung bleiben erhalten. Im Fenstermodus sind alle Bedienelemente sichtbar.
- `#7`: Direktlink zur siebten Folie.

Das Karussell auf Folie 2 durchläuft Vibe Coding → Mathematik → Singularität → Wahrnehmung (Haushaltsutopie) → Realität (Tesla) → AIDOL → Frühstück mit Roboterarm (Simone Giertz). Vorwärts/rückwärts navigiert erst die Stationen, dann die Folien. Alle Stationen besitzen direkt auswählbare Knöpfe. Auf Vibe Coding führen vier Vorwärtsschritte in die rekursive Folienminiatur; erst danach folgt Mathematik. Zurück führt durch dieselben Zoomebenen. Die Stationsknöpfe erlauben, den Zoom zu überspringen.

Nach der Ausgangsfrage folgt **„Stimmt das überhaupt?“** mit einem Karussell aus zwei lokalen Astra-Roboterarm-Demos (30 und 21 Sekunden). Leertaste/K startet und pausiert. Am Videoende oder mit Pfeil rechts erscheint das **ABER**: 90 Minuten, 30 Euro, Software zur Abstandsschätzung und ein Pfad für diesen Fall. Pfeil links blendet zunächst die Einordnung aus; danach geht es zurück. Danach folgt Versuch 2 mit dem Hinweis „5-mal schneller – der Basiscode war schon vorhanden“. Die Versuche lassen sich auch über die Knöpfe unter dem Karussell direkt auswählen. Beim Wechsel pausiert das vorherige Video. Videos und Poster sind lokal gebündelt. Angaben und Texte stehen im `local-demo`-Eintrag von `src/slides.js` unter `attempts`.

Danach folgt **Moravecs Paradoxon**: subjektiv mühelose Wahrnehmung und Bewegung können schwerer zu automatisieren sein als manche formalen Aufgaben. Die Folie verlinkt Moravecs Primärtext und grenzt die Aussage in den Notizen von einem allgemeinen Unmöglichkeitssatz ab.

## Schnittstellen-Durchgang

Ab „Was geht rein? Was kommt raus?“ führen einzelne Folien durch Eingabe, Ziel und Ausgabe mit hervorgehobenen Begriffen. Schon bei „Bilder“ erscheint die Drahtgitter-Tischszene. Im nächsten Schritt zeigt eine zweite Perspektivkamera dieselbe 3D-Geometrie als 2D-Bild im Ausschnitt rechts unten. Danach folgt dieselbe Drahtgitter-Tischszene mit externer Kamera, Wrist-, Kopf- und Torsokamera sowie aktiver Infrarot-Tiefe. Die Ansichten teilen dieselbe Geometrie; die virtuelle Präsentationskamera fährt zwischen ihnen. Rotes Licht illustriert unsichtbares Infrarot. Tiefe ist eine Modalität und keine zusätzliche Montageposition.

Alle Schritte sind per Pfeiltasten, Folienauswahl und Hash-Link erreichbar, auch rückwärts. Reduced Motion und lesbarer Text ohne WebGL werden berücksichtigt. Alle 3D-Szenen sind Illustrationen, keine Simulationen oder trainierten Modellausgaben.

## Texte bearbeiten

Texte sind normale JavaScript-Strings, ohne HTML. `\n` erzeugt einen Zeilenumbruch. Änderungen erscheinen über Vite Hot Reloading.

| Was ändern? | Datei / Bereich |
| --- | --- |
| Karussell-Überschriften, Bildunterschriften, Alternativtexte | `src/texts.js` → `carouselText` |
| Video-Titel, Quellen, Ende und Buchstaben-Auslöser | `src/texts.js` → `videoMedia` |
| Name, Kopfzeile, Buttons, Fehlermeldungen | `src/texts.js` → `uiText` und `videoText` |
| Texte in Mathematik- und Singularitätsgrafik | `src/texts.js` → `diagramText` |
| Folientitel, Einleitung, Stichpunkte, Notizen, Quellen | `src/slides.js` (ein Feld pro Zeile) |
| Eingabe/Ziel/Ausgabe und Kameradurchgang | `src/interface-tour.js` |

Beispiel in `carouselText.optimus`: `heading: 'Realität'`. Der Titel steht dann automatisch auf der Karte. Die rekursive Miniatur übernimmt die Vibe-Coding-Texte, Kopfzeile und Folienanzahl ebenfalls automatisch aus diesen Daten.

Platzhalter in UI-Meldungen wie `{title}`, `{seconds}` oder `{depth}` beibehalten. Quellen-URLs sind eigene Felder. Die technischen IDs (`optimus`, `aidol`, `work` usw.) müssen gleich bleiben. Formulierungen mit `<`, `>` oder `&` werden als Text angezeigt, nicht als HTML ausgeführt.

`index.html` und `src/title-media.js` enthalten nur noch Layout und Textverweise. `src/illustrations.js` erzeugt die beschrifteten lokalen SVG-Bilder aus `src/texts.js`; die SVG-Layoutvorlagen liegen unter `src/assets/`. Die alten statischen Versionen werden nicht mehr verwendet.

Weitere Dateien: `src/scene.js` (Three.js), `src/main.js` (Navigation), `src/video-controls.js` (Player), `src/title-robots.js` (Titelfiguren). Medienherkunft und Quellen: `public/assets/README.md`.

## Prüfung

Tests und Produktionsbuild laufen lokal. Der Build meldet einen Größenhinweis für das gemeinsame Three.js-Bundle. Browserdarstellung und YouTube-Wiedergabe sind in dieser Umgebung nicht verifiziert: kein Browser-MCP verfügbar, lokaler Snap-Firefox nicht ausführbar.

## Git

Die initiale Umgebung stellte `.git/` nur lesbar bereit; deshalb wurde kein Repository initialisiert. Sobald Git-Metadaten beschreibbar sind:

```sh
git init -b main
git add .gitignore AGENTS.md README.md package.json package-lock.json index.html src public
git commit -m "Bootstrap Three.js robot control presentation"
```
