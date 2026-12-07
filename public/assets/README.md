# Medien und Herkunft

Der Vortrag enthält eigene lokale Medien, lokale Forschungsvorschaubilder und extern eingebundene Fremdvideos. Die Original-URLs stehen in [evaluation-video-sources.json](evaluation-video-sources.json). Diese Datei dokumentiert die Herkunft, keine Übertragung von Nutzungsrechten.

## Eigene und bereitgestellte Medien

- `astra-robot-demo-30s.mp4`, `astra-robot-demo-v2.mp4`: eigene Astra-Versuche des Vortragenden (30 bzw. 21 Sekunden, H.264, 1920 × 1080, ohne Ton). Die zugehörigen Poster sind extrahierte Frames. Aussagen zu Aufwand und Korrekturverhalten sind Beobachtungen des Vortragenden.
- `finetune_gr00t.mp4`, `finetune_gr00t.mov`: vom Vortragenden als eigene Medien bestätigt; die MP4-Fassung wird auf „Probiert es selbst aus!“ verwendet, die MOV-Fassung ist das bereitgestellte Ausgangsmaterial.
- `20260416_FORMOVE_ZDF_neu_geschnitten.mp4`: vom Vortragenden als eigenes, zur Veröffentlichung bestimmtes Material bestätigt; gezeigt bei der Datenerfassung.
- `alex-formove.JPG`, `qr_code_alex_linkedin.png`, `formove-logo.svg`: vom Vortragenden bereitgestelltes Porträt, Kontakt-QR-Code und FORMOVE-Logo.
- `robot-utopia.png`: KI-generierte Haushaltsutopie; Illustration eines bügelnden Roboters, kein Nachweis funktionierender Hardware.
- `coding-*.svg`: selbst gezeichnete stilisierte Symbole der genannten Coding-Tools, keine offiziellen Logodateien.
- Die SVG-Vorlagen in `src/assets/` werden durch `src/illustrations.js` beschriftet. Sie zeigen qualitative Illustrationen, keine gemessenen Daten oder Beweise. `proof-background.svg` ist ein ungenutzter früherer Entwurf.

## Externe Videos

- **Optimus:** Cybernews, „Video of Tesla Optimus robot falling down is going viral“, Dezember 2025, [YouTube-Original](https://www.youtube.com/watch?v=ZKHJH2QW9yQ). Einbettung über youtube-nocookie.com erst bei Wiedergabeaktion, maximal 20 Sekunden. Ein Operator ist nicht zu sehen; Teleoperation als Sturzursache ist nicht bestätigt.
- **Mobile ALOHA:** [Projekt von Fu, Zhao und Finn](https://mobile-aloha.github.io/), „Clean Restroom“, Teleoperation mit 10-facher Geschwindigkeit. Menschlich gesteuert, kein autonomer Policy-Rollout.
- **ACT / ALOHA:** [Originalprojekt](https://tonyzhaozh.github.io/aloha/), Batterie einsetzen; autonomer Rollout.
- **RoboLab:** [Originalprojekt](https://research.nvidia.com/labs/srl/projects/robolab/), Zwiebel in eine Holzschüssel; Simulation, im Original 3×.
- **RoboArena:** [Originalprojekt](https://robo-arena.github.io/), Projektmontage; kein einzelner kontrollierter A/B-Vergleich.
- **DreamZero:** [Originalprojekt](https://dreamzero0.github.io/), Bügeln, Hut abnehmen, Schnürsenkel lösen und T-Shirt falten. HLS-Originalvideos; bei fehlender nativer HLS-Unterstützung übernimmt die lokal gebündelte Bibliothek hls.js die Wiedergabe. Bei Ladefehlern Projektlink öffnen. Geschwindigkeit und Testprotokoll stehen bei den Beispielen. Aufgabenfortschritt ist keine binäre Erfolgsquote.
- **RoboTwin:** [Stack Blocks Two](https://robotwin-platform.github.io/doc/tasks/stack_blocks_two.html), offizielles Simulationsvideo; Quelle für den archivierten Vergleichsaufbau.

Die Fremdvideos sind nicht lokal gebündelt. Sie benötigen Internet und können von ihren Anbietern geändert oder gesperrt werden. Ein Original-Link wird zusätzlich zur Einbettung angeboten. AIDOL und Simone Giertz gehören nicht zur aktuellen Folienfolge.

## Forschungsvorschaubilder und Archiv

`eval-*.jpg` und `dreamzero-*.jpg` sind Frames der jeweils gleichnamigen Originalvideos; die Zuordnung steht im Quellenmanifest. `roboarena-leaderboard-2026-11-21.png` ist ein vom Vortragenden bereitgestellter Screenshot der offiziellen Rangliste vom 21. November 2026. Er dokumentiert eine Momentaufnahme, keine aktuelle Live-Rangliste. `src/assets/lecunn.png` ist ein bereitgestelltes Bild für den Ausblick.

`john-von-neumann-credit.html` enthält die Quellenangabe des historischen Porträts aus einem früheren Entwurf; das Porträt ist nicht Teil des aktuellen Karussells.

## Metadaten

Lokale JPEG-/PNG-Dateien und eigene Videos werden mit `scripts/strip-media-metadata.py` bereinigt. EXIF, XMP, IPTC, Kommentare, Text- und Zeitmetadaten sowie Videokapitel werden entfernt. Farbprofile und notwendige Codec-/Containerinformationen bleiben erhalten; Bilddaten und Audio-/Videostreams werden nicht neu kodiert. Herkunftsangaben bleiben in dieser Dokumentation erhalten.
