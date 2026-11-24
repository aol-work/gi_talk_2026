> Bearbeiten: Karusselltexte, Videodaten und Grafikbeschriftungen stehen in `src/texts.js`. SVG-Bilder werden von `src/illustrations.js` aus diesen Daten erzeugt; die Layoutvorlagen unter `src/assets/` enthalten nur Textplatzhalter. Die bisherigen statischen SVG-Dateien sind durch diese Erzeugung ersetzt.

# Medien und Herkunft

## Mathematik
`unit-distance.svg` ist eine eigene lokale Illustration der Fragestellung des Einheitsabstandsproblems: 16 Gitterpunkte, 24 Verbindungen der Länge eins. Sie zeigt ausdrücklich **nicht** die neue zahlentheoretische Konstruktion.

Quelle: https://openai.com/index/model-disproves-discrete-geometry-conjecture/ (20. Mai 2026). OpenAI berichtet über ein internes Modell, das die Vermutung u(n) = n^(1+o(1)) widerlegt: Für unendlich viele n existieren Konfigurationen mit mindestens n^(1+δ) Einheitsabständen für ein festes δ > 0. Laut OpenAI extern durch Mathematiker geprüft. Die Quelle verlinkt den Beweis und eine begleitende mathematische Einordnung. Der exakte asymptotische Maximalwert wird damit nicht bestimmt.

Die Formeln schweben nur hinter der Mathematikstation und blenden beim Weitergehen aus. `proof-background.svg` ist eine ungenutzte frühere Grafik.

## Wahrnehmung / Haushaltsutopie
`robot-utopia.png` wurde mit dem eingebauten Imagegen-Werkzeug erzeugt und visuell geprüft. Es ist eine Illustration, keine Aufnahme eines funktionierenden Roboters. Original bleibt im Imagegen-Ausgabeordner erhalten.

Prompt:
> Use case: photorealistic-natural. Asset type: landscape carousel image for a German talk about robotics. A hopeful near-future domestic utopia: a friendly elegant humanoid household robot carefully ironing a pale blue cotton shirt on an ironing board in a beautiful sun-filled lived-in home. One hand holds the iron flat against the shirt, the other gently smooths the fabric safely away from the iron. Warm morning sunlight streams through large windows, soft natural shadows, wood floor, indoor plant, calm welcoming atmosphere. Wide cinematic composition, robot and shirt clearly recognizable, realistic materials, editorial architectural photography. No text, no logos, no watermark.

## Formove
`formove-logo.svg` wurde unverändert aus `/home/alex/src/data/acquisition/prod/ros2/recording_studio/app/static/logo.svg` kopiert. Verwendung auf Wunsch des Nutzers.

## Realität / Optimus
**Video of Tesla Optimus robot falling down is going viral #shorts**, Cybernews, 10. Dezember 2025.
https://www.youtube.com/watch?v=ZKHJH2QW9yQ

Wiedergabe maximal bis Sekunde 20, kürzere Originalclips enden früher. Leertaste/K startet oder pausiert, S stoppt, M schaltet den Ton. Fokus bleibt außerhalb des eingebetteten Players, damit Pfeile weiterhin navigieren. Stations- und Folienwechsel zerstören den Player. Quelle bleibt als Link erreichbar, auch wenn der Player nicht lädt.

Der Clip zeigt keinen Teleoperator und bestätigt die Interpretation einer Headset-Abnahme nicht. Deshalb „Teleoperation?“ und eine entsprechende Einordnung in den Notizen.

Der Buchstabensturz startet automatisch durch das YouTube-Ended-Ereignis; ein Zeitstempel ist nicht nötig. Anschließend läuft die Fallanimation mit einer eigenen Uhr weiter. Die Buchstaben landen mit ihrer gedrehten sichtbaren Glyphenkontur auf der tatsächlichen SVG-Trennlinie und folgen deren Bewegung. Eine Viewport-Ebene verhindert, dass sie am Karussellrand abgeschnitten werden. Bei reduzierter Bewegung erscheinen sie unmittelbar auf der Linie.

Der Player bleibt eingebettet und pausiert kurz vor dem Endpunkt auf dem letzten sichtbaren Bild (Seek 0,08 Sekunden vor Clipende; YouTube garantiert keine bildgenaue Positionierung). Die dabei erzeugten Player-Zustandswechsel setzen die Buchstaben nicht zurück. Leertaste/K lädt den Clip ausdrücklich neu, inklusive 20-Sekunden-Grenze. S, Stationswechsel und Folienwechsel setzen die Animation zurück. R bleibt ein optionaler manueller Auslöser. Browser- und Videowiedergabe sind hier weiterhin nicht visuell verifiziert.

## Netzwerk
Mathematikgrafik, Utopie-Bild und Logo sind lokal gebündelt. YouTube-API, Vorschaubild, Video und das historische von-Neumann-Porträt benötigen Internet. Der Terminator wurde aus dem Karussell entfernt.


## Coding-Tool-Collage
Die sechs lokalen `coding-*.svg` sind eigens gezeichnete, stilisierte Symbole, keine offiziellen Logo-Dateien: Claude Code (Strahlenstern), Codex (Terminal), Cursor (Zeiger), Pi (π), Hermes (geflügelter Stab) und Grok Bot (Kreis/Pfeil). Namen und Reihenfolge stehen in `src/texts.js`. Die Collage benötigt kein Netzwerk.
Pi bezeichnet den Coding-Agent unter https://pi.dev/, Hermes den Agent von Nous Research unter https://hermes-agent.nousresearch.com/.

## Singularität
`singularity.svg` ist eine eigene qualitative Illustration einer Beschleunigung bis zur Grenze der Vorhersagbarkeit. Keine Datenkurve, kein numerisches Modell, kein Ereignisdatum; kein Beleg dafür, dass eine Singularität eintreten wird.

Historische Einordnung: John von Neumanns frühe Begriffsverwendung ist durch Stanisław Ulams Nachruf von 1958 überliefert. Vernor Vinge erläutert in seinem Essay von 1993 den Bezug zu übermenschlicher Intelligenz und unterscheidet diese Interpretation von von Neumanns ursprünglichem Kontext. Die Folie vermeidet deshalb die Behauptung eines alleinigen Erfinders.
Primärtext: https://frc.ri.cmu.edu/~hpm/book98/com.ch1/vinge.singularity.html
Ulams Nachruf: https://www.ams.org/journals/bull/1958-64-03/S0002-9904-1958-10189-5/S0002-9904-1958-10189-5.pdf (direkter Abruf hier durch 403 gesperrt; Einordnung über Vinges Text).

Porträt: https://commons.wikimedia.org/wiki/File:JohnvonNeumann-LosAlamos.jpg
Direktbild: https://upload.wikimedia.org/wikipedia/commons/d/d6/JohnvonNeumann-LosAlamos.jpg
Foto: Los Alamos National Laboratory. Nutzung unter dem Attribution-Hinweis auf Commons; vollständiger Nutzungshinweis lokal in `john-von-neumann-credit.html`, auf der Folie verlinkt. Das Bild wird unverändert eingepasst. Der lokale Download scheiterte an der DNS-Sperre, daher ist das Foto zurzeit extern eingebunden. Bei Ladefehler bleiben Name, Einordnung und Bildquelle sichtbar.


## AIDOL nach Tesla
Euronews, veröffentlicht am 13. November 2025: russischer Humanoid AIDOL beim Bühnendebüt.
Video: https://www.youtube.com/watch?v=WVKxw72vlmo
Bericht: https://www.euronews.com/video/2025/11/13/russias-first-ai-powered-humanoid-robot-aidol-collapses-during-its-onstage-debut

Lokale Konfiguration: `videoMedia.aidol` in `src/texts.js`, Ende bei Sekunde 24, vorläufiger Buchstaben-Auslöser `fallAt: 18`. Der Sturzzeitpunkt ist nicht bildgenau geprüft; der Zeitverweis in einer öffentlichen Verlinkung dient nur zur Orientierung. Vor dem Vortrag visuell abgleichen. Ab dem Auslöser fällt die komplette Überschrift bis zur animierten Trennlinie. Pause hält die laufende Fallanimation an; nach Clipende kann sie vollständig landen. Beim erneuten Abspielen wird sie zurückgesetzt. Gleiche Tastatursteuerung und Standbildbehandlung wie beim Tesla-Clip.

Keine gesicherte Fehlerursache aus dem Video ableiten; keine Behauptung, dies sei der erste russische KI-Roboter.


## Frühstück mit Roboterarm nach AIDOL
**The Breakfast Machine**, Simone Giertz, 4. November 2015. Originalvideo auf ihrem verifizierten Kanal: https://www.youtube.com/watch?v=E2evC2xTNWg
Die Beschreibung nennt ausdrücklich einen uArm zum Füttern von Cheerios. Eingebunden als höchstens 30 Sekunden langer Clip mit derselben Tastatursteuerung und Standbildbehandlung wie die anderen Videos. Keine zusätzliche Buchstaben-Fallanimation auf dieser Station.

Humorvolles DIY-Projekt als Übergang von Humanoiden zu Manipulationsarmen, keine Bewertung heutiger Robotik und keine behauptete autonome KI-Policy. Video benötigt Internet; Wiedergabe hier nicht im Browser verifiziert.


## Eigener Astra-Versuch nach der Ausgangsfrage
`astra-robot-demo-30s.mp4` ist eine unveränderte Kopie von `/home/alex/Downloads/VID_20261116_193326_30s.mp4`, auf Wunsch des Nutzers eingebunden. Metadaten: 30,000 Sekunden, H.264, 1920 × 1080, ohne Tonspur. `astra-robot-demo-poster.jpg` zeigt einen aus Sekunde 10 extrahierten und verkleinerten Frame. Der Frame wurde visuell geprüft; Browserwiedergabe wurde nicht verifiziert. Beide Dateien liegen lokal und benötigen kein Netzwerk.

Die Angaben **90 Minuten** und **30 Euro** sowie Software zur Abstandsschätzung und ein konkret geplanter Pfad stammen vom Vortragenden und betreffen diesen Versuch. Sie sind keine allgemeinen Leistungs- oder Preisaussagen über Astra. Das ABER erscheint nach dem Clip oder mit Vorwärtsnavigation; das Video bleibt dabei auf dem erreichten Bild. Inhalt: `src/slides.js`, Bedientexte: `localDemoText` in `src/texts.js`.


## Zweiter Astra-Versuch
`astra-robot-demo-v2.mp4` wurde vom Nutzer im Projekt bereitgestellt und als zweite Station des Versuchskarussells eingebunden. Metadaten: H.264, 1920 × 1080, 21 Sekunden, keine Tonspur. `astra-robot-demo-v2-poster.jpg` ist ein verkleinerter Frame aus Sekunde 2. Beide Videos wurden vollständig mit FFmpeg dekodiert; Browserwiedergabe wurde nicht verifiziert.

`tesla-optimus-miami.mp4` ist der lokal gespeicherte Cybernews-Clip (Quelle: https://www.youtube.com/watch?v=ZKHJH2QW9yQ). Die heruntergeladene Datei dauert rund 8,3 Sekunden; `tesla-optimus-miami.jpg` ist ein daraus extrahiertes Vorschaubild.

Aussage des Vortragenden: Der zweite Versuch ging **5-mal schneller**, weil der Basiscode bereits vorhanden war. Der Faktor bezieht sich auf den Versuch, nicht auf eine beschleunigte Videowiedergabe. Keine Kosten für Versuch 2 genannt oder abgeleitet. Der Prompt von Versuch 2 ergänzt „Nutze den Code vom letzten Mal.“ Laut Vortragendem zeigt Astra in diesem Durchlauf Korrekturverhalten, nachdem der Würfel einmal herunterfällt; das steht nur in den Notizen und wurde hier nicht anhand des Videos geprüft. Texte und Dateipfade: `src/slides.js` → `attempts`.
