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

`dist/` über HTTP bereitstellen; nicht per `file://` öffnen. Es gibt kein Backend. Folientexte, Diagramme, Bilder und eigene Videos sind lokal. Externe Forschungsvideos und YouTube benötigen Internet. Quellenlinks bleiben auch bei fehlender oder gesperrter Videowiedergabe erreichbar. DreamZero verwendet HLS: Browser mit nativer Unterstützung spielen es direkt ab, andere über die lokal gebündelte, bei Bedarf geladene Bibliothek hls.js (Apache-2.0). Bei Netzwerk- oder Wiedergabefehlern bleibt der Link zur Projektseite verfügbar. Die [Lizenz von hls.js](public/licenses/hls.js.txt) und die [Lizenz von Three.js](public/licenses/three.js.txt) werden mit ausgeliefert.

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

Vorgesehenes GitHub-Repository: [aol-work/gi_talk_2026](https://github.com/aol-work/gi_talk_2026). Veröffentlichung erst nach lokaler Durchsicht. Der GitHub-Pages-Workflow ist lokal vorbereitet; Veröffentlichung und Aktivierung auf GitHub stehen noch aus. `node_modules/`, `dist/`, Zugangsdaten und Umgebungsdateien bleiben außerhalb von Git.

## Hosting mit GitHub Pages

Die Konfiguration in [`.github/workflows/pages.yml`](.github/workflows/pages.yml) folgt dem [Workflow von robotics-model-overview](https://github.com/aol-work/robotics-model-overview/blob/master/.github/workflows/ci.yml): GitHub Actions prüft und baut die Präsentation und veröffentlicht ausschließlich `dist/`. Hier ist der Zielbranch `main`.

Nach Freigabe und Push muss im GitHub-Repository einmal **Settings → Pages → Build and deployment → Source: GitHub Actions** eingestellt sein. Die Einrichtung ist in der [GitHub-Pages-Dokumentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) beschrieben. Repository-Einstellungen werden durch diese Quellcodeänderung nicht verändert.

- Pushes auf `main` und manuelle Workflow-Starts auf `main` führen Tests, Build und Deployment aus.
- Pull Requests führen nur Tests und Build aus, kein Deployment.
- Geplante Adresse nach Veröffentlichung: <https://aol-work.github.io/gi_talk_2026/>.
- Der Pages-Build verwendet `/gi_talk_2026/` als Basispfad. Lokale Medienpfade werden über `src/asset-url.js` angepasst; externe Video-URLs bleiben erhalten.

Den Pages-Build lokal prüfen:

```sh
npm test
npm run build:pages
npm run preview:pages
```

Die ausgegebene Vorschau unter `/gi_talk_2026/` öffnen, zum Beispiel `http://127.0.0.1:4173/gi_talk_2026/#4`. `npm run dev` und `npm run build` verwenden weiterhin den lokalen Wurzelpfad. Externe Videos benötigen auch auf GitHub Pages Internet.

## Quellenangaben

Die folgenden Papers, Projektseiten, Dokumentationen und Berichte sind die Quellen der gezeigten Inhalte. Die Gliederung folgt den Themen des Vortrags; mehrfach verwendete URLs sind nur einmal aufgeführt. Die Zuordnung zu einzelnen Folien steht in `src/slides.js`, die Artikel-Collagen in `src/texts.js`. Kennzahlen und Forschungsberichte beziehen sich auf die in den Folien genannten Stände, nicht auf eine laufend aktualisierte Bewertung.

### Einstieg: Wissenschaft, Engineering und kreative Arbeit

- [Alpöge & Claude · Mathematik (20.11.2026)](https://alpo.ge/remark.pdf)
- [Mathematik · ergänzende Forschungsquelle](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)
- [Adobe · Animation (30.01.2026)](https://blog.adobe.com/en/publish/2026/01/30/sundance-dispatch-expanding-creative-expression-filmmaking-generative-ai)
- [Anthropic · Biologie (04.11.2026)](https://www.anthropic.com/research/investigating-vault-particles-with-claude)
- [OpenAI · Informatik (26.10.2026)](https://openai.com/index/building-scientific-understanding-with-academic-communities/)
- [Anthropic · Physik (17.11.2026)](https://www.anthropic.com/research/claude-black-hole-physics)
- [OpenAI · Engineering (03.11.2026)](https://openai.com/index/accelerating-engineering-for-the-physical-world/)
- [Anthropic · Elektronik (09.11.2026)](https://www.anthropic.com/research/claude-electronics-design)

### Coding, Forschungsbeschleunigung und verbleibende Arbeit

- [Anthropic · Coding → bessere KI (Update 18.09.2026)](https://www.anthropic.com/institute/recursive-self-improvement)
- [OpenAI · KI-Forschung (06.09.2026)](https://openai.com/index/research-acceleration-view-inside-openai/)
- [Mittelstand-Digital Zentrum Chemnitz · Industrieller Mittelstand (Praxisbeispiel)](https://digitalzentrum-chemnitz.de/wissen/mit-automatisierung-dem-fachkraeftemangel-entgegenwirken/)
- [Industrieller Mittelstand · Fraunhofer-IEM-Hintergrund](https://www.iem.fraunhofer.de/de/newsroom/presse-und-news/agentische-ki-kann-robotik-fuer-den-mittelstand-wirtschaftlicher-machen.html)
- [Destatis · Kochen und Küchenarbeit (Daten 2022 · revidiert 2025)](https://www.destatis.de/DE/Themen/Gesellschaft-Umwelt/Einkommen-Konsum-Lebensbedingungen/Zeitverwendung/Tabellen/aktivitaeten-haushaltsfuehrung-geschlecht-zve.html)
- [Bundesagentur für Arbeit · Handwerk (Daten 2025)](https://statistik.arbeitsagentur.de/DE/Statischer-Content/Statistiken/Themen-im-Fokus/Berufe/Online-KV/Arbeits-und-Ausbildungsmarkt-im-Handwerk.html?nn=20028)

### Grundlagen und klassische Steuerung

- [Hans Moravec · Primärtext, 1978](https://frc.ri.cmu.edu/~hpm/project.archive/general.articles/1978/analog.1978.html)
- [Integrated Task and Motion Planning · Garrett et al.](https://doi.org/10.1146/annurev-control-091420-084139)

### Modellarchitekturen und hierarchische Planung

- [OAT · Liu et al. · Originalarbeit](https://arxiv.org/abs/2602.04215)
- [OAT · Policy-Architektur, Anhang C.3](https://arxiv.org/html/2607.21670v1#A3.SS3)
- [RT-2 · 2023](https://arxiv.org/abs/2307.15818)
- [π₀ · 2024](https://arxiv.org/abs/2410.24164)
- [VPP · Preprint 2024](https://arxiv.org/abs/2412.14803)
- [VPP · CALVIN-Inferenz](https://github.com/roboterax/video-prediction-policy/blob/main/policy_models/VPP_policy.py)
- [VPP · Aktionskonfiguration](https://github.com/roboterax/video-prediction-policy/blob/main/policy_conf/datamodule/calvin.yaml)
- [CALVIN · Aktionsraum](https://github.com/mees/calvin/blob/main/dataset/README.md)
- [DreamZero · 2026](https://arxiv.org/abs/2602.15922)
- [Diffusion Policy · Abb. 3, Abschnitte III.A–B](https://diffusion-policy.cs.columbia.edu/diffusion_policy_2023.pdf)
- [Latent Diffusion · Abschnitt 3.3](https://arxiv.org/abs/2112.10752)
- [RT-2 · Brohan et al.](https://robotics-transformer2.github.io/)
- [π₀ · Black et al.](https://www.physicalintelligence.company/download/pi0.pdf)
- [π₀ · Aktionsräume](https://github.com/Physical-Intelligence/openpi/blob/main/docs/norm_stats.md)
- [Video Prediction Policy · Hu et al.](https://proceedings.mlr.press/v267/hu25g.html)
- [DreamZero · Ye et al.](https://dreamzero0.github.io/)
- [Gemini Robotics 1.5 · Bericht](https://arxiv.org/abs/2510.03342)
- [Diffusion Policy · Projektseite](https://diffusion-policy.cs.columbia.edu/)

### Training und Datenerfassung

- [OpenVLA · Trainingsaufwand](https://openreview.net/attachment?id=ZMnD6QZAE6&name=pdf)
- [NVIDIA · GR00T und RTX 4090](https://developer.nvidia.com/blog/accelerate-generalist-humanoid-robot-development-with-nvidia-isaac-gr00t-n1/)
- [NVIDIA · GR00T auf SO-101](https://huggingface.co/blog/nvidia/gr00t-n1-5-so101-tuning)
- [LeRobot · GPU-Richtwerte](https://huggingface.co/docs/lerobot/hardware_guide)
- [Mobile ALOHA · Teleoperation, Clean Restroom (10×)](https://mobile-aloha.github.io/)

### Evaluation und Alltagszuverlässigkeit

- [RoboArena · Paper](https://arxiv.org/abs/2506.18123)
- [RoboArena · Stand 30.05.2026](https://research.nvidia.com/labs/cosmos-lab/cosmos3/technical-report.pdf)
- [RoboLab · Kennzahlen, Abschnitt III-C und IV-B](https://arxiv.org/html/2604.09860#S3.SS3)
- [RoboLab · Erfolgsraten](https://research.nvidia.com/labs/srl/projects/robolab/leaderboard.html)
- [ACT · Videoquelle](https://tonyzhaozh.github.io/aloha/)
- [RoboArena · Videoquelle](https://robo-arena.github.io/)
- [DreamZero · Testprotokolle](https://arxiv.org/html/2602.15922v1#S4)
- [ACT · Tabelle I](https://arxiv.org/html/2304.13705v1#S4.T1)
- [RoboArena · aktuelle Rangliste](https://robo-arena.github.io/leaderboard)
- [Pick-and-Place · kontrollierter Simulationstest](https://proceedings.mlr.press/v164/mcdonald22a/mcdonald22a.pdf)
- [Realer Packing-Test · mit Wiederholungsversuchen](https://bleu-robotics.com/blog/novares-packing-1-hour-trial)
- [RoboLab · Projektseite](https://research.nvidia.com/labs/srl/projects/robolab/)

### Ausblick und selbst ausprobieren

- [π₀ · VLM und Action Expert](https://www.pi.website/download/pi0.pdf)
- [UMI · Datenerfassung](https://arxiv.org/abs/2402.10329)
- [Taktile Wahrnehmung · ForeTac-VLA](https://arxiv.org/abs/2609.20980)
- [Weight-Space Programming · Takehi et al.](https://rikiyat.github.io/blog/weight-space-programming/)
- [SO-101 · Aufbau und Kalibrierung](https://huggingface.co/docs/lerobot/so101)
- [LeRobot · Einstieg und Policies](https://huggingface.co/lerobot)

### Gezeigte Videos und Vorschaubilder

Die Forschungsprojekte sind oben verlinkt; hier folgen die konkreten Videodateien bzw. Playlists. Die lokalen Forschungsvorschaubilder sind Frames dieser Videos.

- [ACT / ALOHA · Batterie einsetzen](https://tonyzhaozh.github.io/aloha/resources/slot_battery.mp4)
- [RoboArena · Projektmontage](https://robo-arena.github.io/assets/intro-Ddh-EWVB.mp4)
- [RoboLab · Zwiebel in eine Holzschüssel (Simulation, 3×)](https://research.nvidia.com/labs/srl/projects/robolab/static/videos/Put_the_onion_in_the_wood_bowl_0_viewport_3X.mp4)
- [DreamZero · Bügeln (HLS)](https://dreamzero0.github.io/labs/gear/videos/agi_unseen/hsl/NEWUNSEEN_051.m3u8)
- [DreamZero · Hut abnehmen (HLS)](https://dreamzero0.github.io/labs/gear/videos/agi_unseen/hsl/NEWUNSEEN_016.m3u8)
- [DreamZero · Schnürsenkel lösen (HLS)](https://dreamzero0.github.io/labs/gear/videos/agi_unseen/hsl/NEWUNSEEN_006_02.m3u8)
- [DreamZero · T-Shirt falten (HLS)](https://dreamzero0.github.io/labs/gear/videos/agi_post_train/hsl/DreamZero_AgiBotPostTrain_ShirtFolding_2x.m3u8)
- [Mobile ALOHA · Clean Restroom (Teleoperation, 10×)](https://mobile-aloha.github.io/resources/teleop/teleop_restroom_10x_speed.mp4)
- [Cybernews · Tesla Optimus in Miami (YouTube)](https://www.youtube.com/watch?v=ZKHJH2QW9yQ)

Die DreamZero-Kennzahlen sind auf der Projektseite und in den oben verlinkten Testprotokollen eingeordnet; das Medienmanifest dokumentiert zusätzlich den [damals ausgelesenen Datenstand im JavaScript der Projektseite](https://dreamzero0.github.io/_next/static/chunks/dafefddb10878518.js). Der RoboArena-Screenshot zeigt die oben verlinkte Rangliste mit Stand 21. November 2026.

Weitere im Medienmanifest hinterlegte Quelle aus dem früheren Vergleichsaufbau, aktuell ohne eigene Folie: [RoboTwin · Projekt](https://robotwin-platform.github.io/), [Stack Blocks Two · Aufgabendokumentation](https://robotwin-platform.github.io/doc/tasks/stack_blocks_two.html) und [offizielles Simulationsvideo](https://robotwin-platform.github.io/doc/tasks/task_video_clean/stack_blocks_two/aloha-agilex_world.mp4).

Eigene Astra-, GR00T- und FORMOVE-Videos, bereitgestellte Bilder und Logos sowie selbst erstellte Illustrationen sind in [Medien und Herkunft](public/assets/README.md) dokumentiert. Das Haushaltsutopie-Bild ist KI-generiert und entsprechend beschriftet. Für bereitgestellte Bilder ohne dokumentierte externe Original-URL wird keine Quelle erfunden. Die exakten Video-URLs und Zuordnungen stehen zusätzlich im [Medienmanifest](public/assets/evaluation-video-sources.json).
