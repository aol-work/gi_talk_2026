import { assetUrl } from './asset-url.js';

// Hier Folientitel, Einleitung, Stichpunkte, Quellen und Vortragsnotizen bearbeiten.
// Zeilenumbrüche in Texten: \n. Keine HTML-Tags verwenden.
export const slides = [
  {
    "layout": "title",
    "section": "Titel",
    "title": "Let's get physical:\nWie KI einen Körper bekommt",
    "lead": "",
    "points": [],
    "scene": "arm",
    "label": "Titel",
    "notes": "Begrüßen: Wie bekommt KI einen Körper? Von digitalen Erfolgen zur verlässlichen Handlung in der realen Welt."
  },
  {
    layout:'about-me', section:'Vorstellung', title:'Über mich',
    lead:'',
    introItems:[
      {text:'Ehemaliger Softwareentwickler, z.B. "Linux on ChromeOS"'},
      {text:'Seit 2023 Entwicklung eines multimodalen MoCap Suits an der TUM, Pivot in die Robotik vor 2 Jahren'},
      {text:'CAIO bei FORMOVE, gegründet Februar 2026'}
    ],
    photo:{src:assetUrl('/assets/alex-formove.JPG'), alt:'Alex bei FORMOVE', caption:'Alex – Software engineer turned vibe-roboticist'},
    points:[], scene:'arm', label:'VORSTELLUNG',
    notes:"Kurz vorstellen: Softwareentwicklung → MoCap an der TUM → Robotik und FORMOVE. Eigene Perspektive auf KI und Datenerfassung nennen."
  },
  {
    layout:'agenda', section:'Überblick', title:'Fünf Fragen',
    lead:'',
    agenda:[
      {title:'Warum ist Robotik anders?',detail:'Warum ist die KI in der Robotik noch nicht so weit wie bei LLMs?',visual:'world'},
      {title:'KI in der Robotersteuerung',detail:'Wie modellieren wir den Einsatz von KI in der Steuerung von Robotern?',visual:'interface'},
      {title:'Modellvarianten',detail:'Welche groben Varianten von KI-Modellen gibt es für die Robotersteuerung?',visual:'models'},
      {title:'Leistung heute',detail:'Wie gut funktionieren diese Modelle heute?',visual:'evaluation'},
      {title:'Wie geht es weiter?',detail:'Welche Ideen könnten die KI in der Robotik weiterbringen?',visual:'future'}
    ],
    points:[], scene:'arm', label:'ÜBERBLICK',
    notes:"Fünf Leitfragen: Warum ist Robotik anders? Welche Schnittstelle und Modelle brauchen wir? Wie gut sind sie heute, und was kommt als Nächstes?"
  },

  {
    "layout": "carousel",
    "section": "Motivation",
    "title": "Erwartung und Wirklichkeit",
    "lead": "",
    "points": [],
    "scene": "arm",
    "label": "Robotersteuerung",
    "notes": "Coding und Forschung wecken hohe Erwartungen; physische Arbeit bleibt schwierig. Hard Takeoff ist eine Hypothese, die Haushaltsutopie eine KI-Illustration. Beim Optimus-Sturz ist Teleoperation nicht bestätigt. Überleitung: Warum bügelt der Roboter noch nicht zuverlässig zu Hause?"
  },

  {
    "section": "Motivation",
    "title": "Warum ist das so?",
    "lead": "Mathe ist leicht.\nBügeln ist schwer?",
    "hideLead": true,
    "points": ["Ist Mathe leicht und Bügeln schwer?", "Moravecs Paradoxon"],
    "scene": "shirt",
    "label": "Illustrative Animation · keine Physiksimulation",
    "sources": [["Hans Moravec · Primärtext, 1978", "https://frc.ri.cmu.edu/~hpm/project.archive/general.articles/1978/analog.1978.html"]],
    "notes": "Moravecs Paradoxon: Was Menschen körperlich leichtfällt, kann Maschinen schwerfallen. Bügeldemos existieren – DreamZero zeigen. Die 28,6 % messen Aufgabenfortschritt, keine Erfolgsquote; Demonstration ist noch keine Alltagszuverlässigkeit."
  },

  {
    "section": "Schon 1978 beschrieben",
    "title": "Moravecs Paradoxon.",
    "lead": "Was uns leichtfällt, kann für Maschinen schwer sein (und umgekehrt).",
    "points": [],
    "scene": "shirt-smash",
    "label": "Illustrative Animation · keine Physiksimulation",
    "notes": "Moravecs Paradoxon: Wahrnehmung und Bewegung können schwerer zu automatisieren sein als formale Aufgaben. Keine allgemeine Unmöglichkeitsaussage.",
    "sources": [
      [
        "Hans Moravec · Primärtext, 1978",
        "https://frc.ri.cmu.edu/~hpm/project.archive/general.articles/1978/analog.1978.html"
      ]
    ]
  },


  {
    "section": "Die Lücke",
    "title": "Gründe",
    "lead": "Warum ist die Welt außerhalb der Zelle für Maschinen besonders herausfordernd?",
    "points": [
      "Keine fertigen Spielzüge · Die Umgebung, Positionen, Kräfte und Bewegungen verändern sich kontinuierlich.",
      "Komplexität · Unzählige Dinge wirken gleichzeitig zusammen: Material, Kontakt, Reibung und Verformung.",
      "Informationsdichte · Sehen, Hören und Tasten liefern reichhaltige, vielschichtige Signale – was davon ist gerade relevant?",
      "Implizite Fähigkeiten · Wir können greifen, balancieren und bügeln, ohne jeden Handgriff als Regel formulieren zu können.",

    ],
    "scene": "shirt-reasons",
    "label": "KOMPLEXITÄT · SINNE · IMPLIZITES KÖNNEN · KONTINUIERLICHE WELT",
    "notes": "Kontakt, Reibung, Verformung und unvollständige Beobachtungen treffen auf implizites Können. Die Welt liefert keinen fertigen Zustands- und Aktionsraum. Animation nur illustrativ. Überleitung: Welche Anforderungen folgen daraus?"
  },

  {
    "section": "Anforderungen extrahieren",
    "title": "Anforderungen",
    "lead": "Welche Fähigkeiten muss eine verlässliche KI-basierte Robotersteuerung mitbringen?",
    "points": [
      "Reaktion auf Veränderungen · Abweichungen erkennen und den nächsten Schritt anpassen.",
      "Echtzeitfähigkeit · schnell genug reagieren, während die Welt sich weiter verändert.",
      "Vorausschauendes Handeln · Aktionen erzeugen und mögliche Folgen berücksichtigen.",
      "Integration verschiedener Modalitäten · Kamerabilder, Sprache, Gelenkzustand und Kontakt zusammenführen.",
      "Trotz Generalisierung präzise und sicher · Unmittelbarer Impact auf Menschen.",
    ],
    "scene": "shirt-requirements",
    "label": "ZEIT · RÜCKKOPPLUNG · MODALITÄTEN · VORHERSAGE",
    "notes": "Schnell reagieren, Feedback nutzen, Folgen berücksichtigen und mehrere Sinne verbinden. Generalisierung muss mit Präzision und Sicherheit zusammengehen. Zuerst klären: Was geht ins Modell hinein, was kommt heraus?"
  },

  {
    layout:'classic-stack', section:'Ein geregelter Prozess', title:'Klassische Robotersteuerung',
    lead:'Ein modularer Stack zerlegt die Aufgabe in spezialisierte Bausteine.',
    stackBlocks:['Kamera → Wahrnehmung','Aufgabenplanung','Bewegungsplanung + IK','Regler → Roboter'],
    stackFeedback:'↺ Sensorfeedback und erneute Planung',
    stackSafety:'Schutzeinrichtung → Schutzstopp bei Person im Schutzfeld',
    points: [
      'Der Arbeitsbereich wird von möglichen Störungen abgetrennt und gegen Risiken abgesichert.',
      'Spezialisierte Werkzeuge passen genau zum Ablauf.',
      'Fest Trajektorien werden (sub-)millimetergenau eingehalten und wiederholt.',
      'Getrennte Module übernehmen evtl. Wahrnehmung, Planung und Regelung.',
      'Wird einmal programmiert und läuft dann zuverlässig 24/7.',
    ],
    scene:'classic-conveyor', label:'Illustrative Animation · keine Physiksimulation',
    notes:"Wahrnehmung → Planung → inverse Kinematik → Regler, mit Sensorfeedback. Strukturierte Abläufe erlauben hohe Präzision; wechselnde Situationen erhöhen den Integrationsaufwand. Klassische Steuerung kann ebenfalls Closed Loop. Animation illustrativ; Schutzfunktionen bleiben separat nötig.",
    sources:[['Integrated Task and Motion Planning · Garrett et al.','https://doi.org/10.1146/annurev-control-091420-084139']]
  },
  {
    "section": "Unser Ansatz",
    "title": "KI-Modell",
    "layout": "interface",
    "focusGroup": null,
    "focusSection": "all",
    "showAllDetails": true,
    "lead": "Wir trainieren ein KI-Modell (Action Model), das Aktionen erzeugt auf Basis von aktuellen Zuständen und einem gewünschten Zielzustand.",
    "equation": "Eingabe → Modell → Ausgabe",
    "points": [],
    "scene": "pipeline",
    "label": "DAS I/O-MODELL",
    "notes": "Eingabe: Beobachtungen, Verlauf und Ziel. Ausgabe: einzelne Aktionen oder Action-Chunks, optional Weltvorhersage. Gelenkraum und kartesische Pose unterscheiden; Bezugssystem und Zeithorizont festlegen. Kurz handeln, neu beobachten, neu planen – der Regler setzt Sollwerte um."
  },

  {
    layout:'policy-survey', section:'Modelltypen', title:'Einfache Action Policies',
    lead:'Welche Struktur steckt zwischen Beobachtung und Aktion?',
    points:[], scene:'shirt-output', label:'ILLUSTRATION · KEINE PHYSIKSIMULATION',
    notes:"Diffusion Policy entrauscht einen Action-Chunk; ACT erzeugt einen Chunk mit einem Transformer. Aktionsraum, Kameras und Horizont hängen vom Aufbau ab. Beide arbeiten wiederholt im Regelkreis; Zahlen und Szenen sind illustrativ.",
    sources:[['Diffusion Policy · Chi et al.','https://diffusion-policy.cs.columbia.edu/'],['ACT · Zhao et al.','https://tonyzhaozh.github.io/aloha/']],
  },
  {
    layout:'vla-survey', section:'Modelltypen', title:'Vision–Language–Action',
    lead:'Sprachliche Anweisungen und vortrainierte Vision-Language-Modelle erweitern die Möglichkeiten der Robotersteuerung.',
    introPoints:['Eine sprachliche Anweisung ergänzt die Beobachtungen.','Manche VLAs nutzen zusätzlich auf Internet-Daten vortrainierte Vision-Language-Modelle als Backbone.'],
    points:[], scene:'shirt-output', label:'ILLUSTRATION · KEINE PHYSIKSIMULATION',
    notes:"RT-2 erzeugt diskrete Aktionstokens aus Bild und Sprache. π₀ ergänzt ein VLM um einen Action Expert mit Flow Matching für kontinuierliche Action-Chunks. VLA bezeichnet Modalitäten, nicht ein bestimmtes Generierungsverfahren.",
    sources:[['RT-2 · Brohan et al.','https://robotics-transformer2.github.io/'],['π₀ · Black et al.','https://www.physicalintelligence.company/download/pi0.pdf'],['π₀ · Aktionsräume','https://github.com/Physical-Intelligence/openpi/blob/main/docs/norm_stats.md']],
  },
  {
    layout:'world-survey', section:'Modelltypen', title:'World-Action Models',
    lead:'Zukünftige Weltzustände vorhersagen und für Aktionen nutzen.',
    introPoints:['Zukünftige Weltzustände vorhersagen.','Vorhersagen für die Aktionsgenerierung nutzen.','Ein verbreiteter Ansatz: visuelle Beobachtungen als Weltzustand nutzen und vortrainierte Video-Modelle einsetzen.'],
    points:[], scene:'shirt-output', label:'ILLUSTRATION · KEINE PHYSIKSIMULATION',
    notes:"VPP nutzt vorhergesagte Zukunftsrepräsentationen zur Aktionsgenerierung. DreamZero entrauscht Video und Aktionen gemeinsam. Weltvorhersage ergänzt die Policy; sie garantiert keine zuverlässige Ausführung.",
    sources:[['Video Prediction Policy · Hu et al.','https://proceedings.mlr.press/v267/hu25g.html'],['DreamZero · Ye et al.','https://dreamzero0.github.io/']],
  },

  {
    layout:'hierarchy', section:'Modelltypen', title:'Hierarchische Modelle',
    lead:'Lange Aufgaben erfordern Planung, Ausführung und Rückmeldung.',
    introPoints:['Lange Aufgaben bleiben schwierig.','Bei LLMs setzt man Agents ein (Loops mit Denkpausen und Tool Usage).','System 2 plant Teilaufgaben; System 1 setzt sie in Aktionen um.'],
    points:[], scene:'arm', label:'ILLUSTRATION · KEINE MODELLAUSGABE',
    notes:"Ein VLM zerlegt die Aufgabe in Teilziele; eine Policy führt sie aus. Beobachtungen melden Fortschritt zurück und ermöglichen Neuplanung. Gemini Robotics als Beispiel. Die abschließende Bügelszene ist eine Illustration, keine Modellausgabe.",
    sources:[['Gemini Robotics 1.5 · Bericht','https://arxiv.org/abs/2510.03342']]
  },
  {
    layout:'hierarchy-example', section:'Modelltypen', title:'Hierarchische Planung beim Bügeln',
    lead:'Ein Planer zerlegt den Auftrag in Teilaufgaben. Die ausführende Policy setzt sie nacheinander um.',
    points:['System 2: Bügeleisen greifen → Hemd bügeln','System 1: Bewegungen ausführen und Beobachtungen zurückmelden'],
    scene:'shirt-hierarchy', label:'ILLUSTRATION · KEINE MODELLAUSGABE',
    notes:"Planer: Bügeleisen greifen, dann Hemd bügeln. Policy: Teilziele in Bewegungen übersetzen. Choreografierte Illustration, keine Physiksimulation oder trainierte Modellausgabe.",
    sources:[['Gemini Robotics 1.5 · Bericht','https://arxiv.org/abs/2510.03342']]
  },
  {
    layout:'training-pyramid', section:'Training', title:'Training und Daten',
    stages:[
      {title:'1 · Pre-training',data:'Internet-Scale-Daten: Bilder, Sprache oder Videos',detail:'Meist werden bereits vortrainierte Modelle übernommen.'},
      {title:'2 · Mid-training',data:'Robotik-Datensätze mit Beobachtungen und Aktionen',detail:'Die Backbones werden für die Robotik gefinetuned und mit dem Action-Head verbunden, supervised learning auf mit Aktionen gelabelten Daten.'},
      {title:'3 · Post-training (fine-tuning)',data:'Gezielt aufgenommene Daten für Roboter und/oder Aufgabe',detail:'Teleoperationsdaten mit dem Zielroboter und Zieltask, Backbone frozen oder LoRA-Training.'}
    ],
    points:[], scene:'arm', label:'TRAINING',
    notes:"Vortrainierter Backbone → Roboterdaten → aufgabenspezifisches Fine-Tuning. Aufwand hängt von Modell, Hardware und Daten ab; Datenzeit ist keine Trainingszeit. Qualität und Realitätsnähe betonen. Mobile ALOHA zeigt Teleoperation (10×), FORMOVE Daten direkt vom Menschen.",
    sources:[['π₀ · Training und Post-Training','https://www.physicalintelligence.company/download/pi0.pdf'],['OpenVLA · Trainingsaufwand','https://openreview.net/attachment?id=ZMnD6QZAE6&name=pdf'],['NVIDIA · GR00T und RTX 4090','https://developer.nvidia.com/blog/accelerate-generalist-humanoid-robot-development-with-nvidia-isaac-gr00t-n1/'],['NVIDIA · GR00T auf SO-101','https://huggingface.co/blog/nvidia/gr00t-n1-5-so101-tuning'],['LeRobot · GPU-Richtwerte','https://huggingface.co/docs/lerobot/hardware_guide']]
  },
  {
    layout:'eval-cards', revealCards:true, section:'Evaluation', title:'Evaluation', hideLead:true,
    lead:'Eine Arena ist ein Messverfahren – nicht automatisch eine Erfolgsquote.',
    cards:[
      {title:'Originalarbeit · reale Roboter',example:'Beispiel: ACT / ALOHA',text:'Forschende evaluieren eigene Aufgaben, Roboter und Datensätze. Erfolg kann binär oder als Teilfortschritt gemessen werden.',video:{src:'https://tonyzhaozh.github.io/aloha/resources/slot_battery.mp4',poster:assetUrl('/assets/eval-act-battery.jpg'),label:'ACT: Batterie einsetzen · autonomer Versuch'}},
      {title:'Benchmark · Simulation',example:'Beispiel: RoboLab-120',text:'RoboLab zählt hier vollständig gelöste Aufgaben: Erfolg oder Misserfolg pro Episode.',table:{title:'RoboLab-120 · Vollständiger Aufgabenerfolg',columns:['Schwierigkeit','DreamZero','π₀.₅-DROID'],rows:[['Einfach','26,1 %','29,7 %'],['Mittel','30,0 %','31,5 %'],['Komplex','14,1 %','13,5 %'],['Gesamt','25,7 %','28,0 %']],note:'Anteil vollständig erfolgreich abgeschlossener Episoden (%), ohne Teilpunkte. 120 Aufgaben × 10 Episoden: DreamZero 308/1.200, π₀.₅-DROID 336/1.200.'},video:{src:'https://research.nvidia.com/labs/srl/projects/robolab/static/videos/Put_the_onion_in_the_wood_bowl_0_viewport_3X.mp4',poster:assetUrl('/assets/eval-robolab-onion.jpg'),label:'RoboLab: Zwiebel in eine Holzschüssel legen · Simulation · 3×'}},
      {title:'Arena · reale Roboter',example:'Beispiel: RoboArena',text:'Verteilte A/B-Vergleiche: Menschen bewerten zwei Policies für dieselbe Aufgabe, ohne deren Identität zu kennen.',video:{src:'https://robo-arena.github.io/assets/intro-Ddh-EWVB.mp4',poster:assetUrl('/assets/eval-roboarena.jpg'),label:'RoboArena: Projektübersicht mit realen Manipulationsaufgaben'}}
    ], points:[], scene:'shirt-output', label:'EVALUATION',
    notes:"Drei Perspektiven: Originalarbeit, Simulationsbenchmark, reale Arena. Je Beispiel: Vorschau → Video → Kennzahl. DreamZero misst Aufgabenfortschritt, ACT vollständigen Erfolg (24/25); Protokolle nicht direkt vergleichen. RoboArena ist ein relatives Rating, keine Erfolgsquote; Screenshot vom 21.11.2026.",
    sources:[['RoboArena · Paper','https://arxiv.org/abs/2506.18123'],['RoboArena · Stand 30.05.2026','https://research.nvidia.com/labs/cosmos-lab/cosmos3/technical-report.pdf'],['RoboLab · Kennzahlen, Abschnitt III-C und IV-B','https://arxiv.org/html/2604.09860#S3.SS3'],['RoboLab · Erfolgsraten','https://research.nvidia.com/labs/srl/projects/robolab/leaderboard.html'],['ACT · Videoquelle','https://tonyzhaozh.github.io/aloha/'],['RoboArena · Videoquelle','https://robo-arena.github.io/']]
  },
  {
    layout:'eval-leaderboard', hideLead:true, section:'Evaluation · reale Roboter', title:'Wer führt die RoboArena an?',
    lead:'DreamZero liegt im gezeigten Stand vorne. Der Score ist eine relative Wertung aus A/B-Vergleichen.',
    image:assetUrl('/assets/roboarena-leaderboard-2026-11-21.png'),
    imageAlt:'RoboArena-Rangliste: DreamZero auf Platz 1 mit 1735 Punkten, π₀.₅-DROID auf Platz 2 mit 1608 und π₀-FAST-DROID auf Platz 3 mit 1582.',
    imageCaption:'Screenshot: 21. November 2026, 23:17 Uhr · Rangliste und Scores ändern sich.',
    points:[], scene:'shirt-output', label:'EVALUATION',
    notes:"RoboArena zeigt relative Präferenzen aus A/B-Vergleichen, keine Erfolgsquoten. Screenshot vom 21.11.2026; Modellvarianten, Unsicherheit und Zahl der Vergleiche beachten.",
    sources:[['RoboArena · aktuelle Rangliste','https://robo-arena.github.io/leaderboard']]
  },
  {
    layout:'eval-cards', revealItems:true, section:'Ausblick', title:'Wie geht es weiter? (biased)',
    lead:'Forschungsrichtungen und spekulative Möglichkeiten für robustere Robotersteuerung',
    cards:[
      {title:'Bessere Datensätze',items:['Bessere Verwertung von Internetdaten','Einfachere Datenerfassung', 'Crowdsourcing', 'Data Factories']},
      {title:'Stärkere Backbones',items:['Vision-Language Models für Semantik und Anweisungen','Video-World-Models für zeitliche Veränderungen und Physik']},
      {title:'Multimodalität',items:['Tastsinn und anfallende Kräfte hinzufügen für Physical Grounding','Mixture of Transformers Architektur']},
      {title:'Spekulative Entwicklungen',items:['Weight-Space Programming: Modellgewichte gezielt erzeugen oder verändern', 'Allgemeine VLMs wie Astra können Roboteraufgaben zunehmend direkt lösen', 'Agentische Systeme und Hybride']}
    ], points:[], scene:'shirt-output', label:'AUSBLICK',
    notes:"Mehr und bessere Daten, taktile Sensorik und stärkere Backbones können helfen. UMI sammelt Demonstrationen ohne Roboter vor Ort. Allgemeine Agenten und Weight-Space Programming bleiben Forschungsrichtungen. Überleitung: Was gelingt im eigenen Astra-Versuch?",
    sources:[['π₀ · VLM und Action Expert','https://www.pi.website/download/pi0.pdf'],['DreamZero · Videomodell','https://arxiv.org/abs/2602.15922'],['UMI · Datenerfassung','https://arxiv.org/abs/2402.10329'],['Taktile Wahrnehmung · ForeTac-VLA','https://arxiv.org/abs/2609.20980'],['Weight-Space Programming · Takehi et al.','https://rikiyat.github.io/blog/weight-space-programming/']]
  },
  {
    "layout": "local-demo",
    "section": "Ein Gegenversuch",
    "title": "Astra, zero-shot",
    "lead": "Wie gut können VLMs von der Stange schon Roboter steuern?",
    "points": [],
    "scene": "arm",
    "label": "EIGENE VERSUCHE / VON GRUND AUF → MIT BASISCODE",
    "notes": "Versuch 1: laut Vortragendem 90 Minuten und 30 Euro; Astra schrieb Software und plante einen konkreten Pfad. Versuch 2: 5× schneller dank vorhandenem Basiscode, mit beobachteter Fehlerkorrektur. Einzelne Demos, kein Beleg für eine allgemein robuste Echtzeit-Policy.",
    "attempts": [
      {
        "label": "Versuch 1 · Von Grund auf",
        "video": {
          "src": assetUrl('/assets/astra-robot-demo-30s.mp4'),
          "poster": assetUrl('/assets/astra-robot-demo-poster.jpg'),
          "title": "Astra steuert einen Roboterarm – eigener Versuch",
          "prompt": "Du bist mit einem OpenArm über CAN und einer Orbec Gemini Kamera via USB verbunden. Greife den roten Würfel",
          "credit": "Eigener Versuch · 30 Sekunden Video"
        },
        "experiment": {
          "observation": "Das geht sogar!",
          "revealHint": "→ Und der Aufwand dahinter?",
          "caveatTitle": "ABER",
          "metrics": [
            {
              "value": "90 Minuten",
              "label": "Gesamtaufwand"
            },
            {
              "value": "30 Euro",
              "label": "Kosten"
            }
          ],
          "caveatPoints": [
            "Software geschrieben, um Abstände einzuschätzen.",
            "Einen Pfad für genau diesen Fall geplant."
          ],
          "conclusion": "Ein gelöster Einzelfall. Noch keine allgemein einsetzbare Robotersteuerung."
        }
      },
      {
        "label": "Versuch 2 · Mit Basiscode",
        "video": {
          "src": assetUrl('/assets/astra-robot-demo-v2.mp4'),
          "poster": assetUrl('/assets/astra-robot-demo-v2-poster.jpg'),
          "title": "Astra steuert einen Roboterarm – zweiter Versuch",
          "prompt": "Du bist mit einem OpenArm über CAN und einer Orbec Gemini Kamera via USB verbunden. Greife den roten Würfel. Nutze den Code vom letzten Mal.",
          "credit": "Eigener Versuch · zweiter Durchlauf · 21 Sekunden Video"
        },
        "experiment": {
          "observation": "Noch besser.",
          "revealHint": "→ Was war diesmal anders?",
          "caveatTitle": "DER UNTERSCHIED",
          "metrics": [
            {
              "value": "5× schneller end2end",
              "label": "Zweiter Versuch"
            }
          ],
          "caveatPoints": [
            "Der Basiscode war bereits vorhanden.",
            "Die Vorarbeit aus Versuch 1 konnte wiederverwendet werden."
          ],
          "conclusion": "Vorhandene Software beschleunigt den nächsten Versuch."
        }
      }
    ]
  },
  {
    "layout": "try-it",
    "leadLink": "https://huggingface.co/docs/lerobot/so101",
    "section": "Selbst ausprobieren",
    "title": "Probiert es selbst aus!",
    "lead": "Mit einem SO-101 und LeRobot könnt ihr selbst mit lernender Robotersteuerung experimentieren.",
    "points": [
      "SO-101: offener Follower- und Leaderarm mit Greifer.",
      "Demonstrationen aufnehmen, Policies trainieren und auf dem Roboter testen.",
      "Viele KI-Modelle funktionieren out of the box: z.B. ACT, Diffusion Policy, and π₀.",
      "... oder einfach eine Kamera aufstellen und Astra bitten, den Roboter zu steuern.",
      "Gerne Rückmeldung geben wie es gelaufen ist (Kontakt auf letzter Slide)."
    ],
    "scene": "arm",
    "label": "SO-101 + LEROBOT",
    "notes": "SO-101 und LeRobot als Einstieg: Demonstrationen aufnehmen, Policy trainieren, testen. Modell, Kameras und Aktionsraum müssen zusammenpassen. Das eigene GR00T-Video zeigt Fine-Tuning. Zum Experimentieren und Erfahrungsaustausch einladen.",
    "sources": [["SO-101 · Aufbau und Kalibrierung", "https://huggingface.co/docs/lerobot/so101"], ["LeRobot · Einstieg und Policies", "https://huggingface.co/lerobot"]]
  },
  {
    "section": "Abschluss",
    "title": "Zeit für Fragen!",
    "lead": "Vielen Dank für eure Aufmerksamkeit.",
    "linkedinQr": assetUrl('/assets/qr_code_alex_linkedin.png'),
    "points": [],
    "scene": "arm-wave",
    "label": "VIELEN DANK",
    "notes": "Für die Aufmerksamkeit danken. Fragen und Austausch; Kontakt per QR-Code."
  },
];

// Moravecs Paradoxon wird auf der Einstiegsfolie erläutert.
slides.splice(slides.findIndex(slide => slide.title === 'Moravecs Paradoxon.'), 1);
const classicIndex = slides.findIndex(slide => slide.layout === 'classic-stack');
const [classicSlide] = slides.splice(classicIndex, 1);
slides.splice(slides.findIndex(slide => slide.scene === 'shirt') + 1, 0, classicSlide);

// Rückblick verwendet dieselben Fragen wie der Überblick.
slides.splice(slides.findIndex(slide => slide.layout === 'try-it') + 1, 0, {
  layout:'agenda-recap', section:'Rückblick', title:'Fünf Fragen', lead:'', points:[], scene:'arm', label:'RÜCKBLICK',
  agenda:slides[2].agenda,
  answers:[
    'Roboter müssen unter einer Flut von Sinneseindrücken flexibel, schnell und physikalisch plausibel reagieren und dabei präzise bleiben. Für eine umfassende Lösung fehlen noch die Modelle und Daten.',
    'Ein Modell erhält Beobachtungen und Ziele und erzeugt Aktionen für einen Regelkreis. Weitere Layer können für lange Tasks hinzugezogen werden.',
    'Einfache NTP und Diffusion Systeme für spezielle einfache Aufgaben, VLAs und World Models für Generalisierung. Hierarchische und agentische Systeme werden ausprobiert.',
    'Man erreicht unter guten Bedinungen Erfolgsraten von über 90%. Für den echten Einsatz in Industrie und Haushalt sind die Modelle heute noch nicht gut genug.',
    'Mehr Daten, Multimodalität, bessere Backbones und agentische Systeme werden die KI-basierte Steuerung von Robotern schnell voran bringen.'
  ],
  notes:"Die fünf Fragen nacheinander beantworten. Kernpunkt: Gute Einzelergebnisse sind möglich, verlässliche Generalisierung im Alltag bleibt die Herausforderung."
});

export function indexFromHash(hash, count) {
  const value = /^#([1-9]\d*)$/.exec(hash);
  return value ? Math.min(Number(value[1]) - 1, count - 1) : 0;
}

// Architektur folgt unmittelbar auf die gemeinsame I/O-Erklärung.
slides.splice(slides.findIndex(slide=>slide.title==='KI-Modell')+1,0,{
  title:'Architektur',section:'Aktionsgenerierung',layout:'architecture',policyLabel:'Learned Policy',
  lead:'Zwei grundlegende Ansätze – inspiriert durch generative KI in anderen Bereichen.',
  points:[],scene:'pipeline',label:'ILLUSTRATIVE DARSTELLUNG',
  notes:"Autoregression erzeugt Tokens nacheinander; Diffusion verfeinert ganze Aktionsfolgen. OAT und Diffusion Policy → RT-2 und π₀ → VPP und DreamZero. VLA beschreibt Modalitäten, World-Action Modeling ergänzt Weltvorhersage: überlappende Achsen. Alle Tokens, Matrizen und Animationen sind illustrativ.",
  sources:[['OAT · Liu et al. · Originalarbeit','https://arxiv.org/abs/2602.04215'],['OAT · Policy-Architektur, Anhang C.3','https://arxiv.org/html/2607.21670v1#A3.SS3'],['RT-2 · 2023','https://arxiv.org/abs/2307.15818'],['π₀ · 2024','https://arxiv.org/abs/2410.24164'],['VPP · Preprint 2024','https://arxiv.org/abs/2412.14803'],['VPP · CALVIN-Inferenz','https://github.com/roboterax/video-prediction-policy/blob/main/policy_models/VPP_policy.py'],['VPP · Aktionskonfiguration','https://github.com/roboterax/video-prediction-policy/blob/main/policy_conf/datamodule/calvin.yaml'],['CALVIN · Aktionsraum','https://github.com/mees/calvin/blob/main/dataset/README.md'],['DreamZero · 2026','https://arxiv.org/abs/2602.15922'],['Diffusion Policy · Abb. 3, Abschnitte III.A–B','https://diffusion-policy.cs.columbia.edu/diffusion_policy_2023.pdf'],['Latent Diffusion · Abschnitt 3.3','https://arxiv.org/abs/2112.10752']]
});

// Die Einzelübersichten sind jetzt in die zoombare Architektur integriert.
const architectureSlide=slides.find(slide=>slide.layout==='architecture');
const vlaSlide=slides.find(slide=>slide.layout==='vla-survey');
for(const source of vlaSlide.sources)if(!architectureSlide.sources.some(([,url])=>url===source[1]))architectureSlide.sources.push(source);
for(let i=slides.length-1;i>=0;i--)if(['policy-survey','vla-survey'].includes(slides[i].layout))slides.splice(i,1);

const worldSlide=slides.find(slide=>slide.layout==='world-survey');
for(const source of worldSlide.sources)if(!architectureSlide.sources.some(([,url])=>url===source[1]))architectureSlide.sources.push(source);

slides.splice(slides.indexOf(worldSlide),1);

const hierarchySlide=slides.find(slide=>slide.layout==='hierarchy');
const hierarchyExample=slides.find(slide=>slide.layout==='hierarchy-example');
hierarchySlide.scene='shirt-hierarchy';
slides.splice(slides.indexOf(hierarchyExample),1);


// Nach der Übersicht zuerst die Arena-Rangliste diskutieren.
const arenaIndex=slides.findIndex(slide=>slide.layout==='eval-leaderboard');
const [arenaSlide]=slides.splice(arenaIndex,1);
slides.splice(slides.findIndex(slide=>slide.revealCards)+1,0,arenaSlide);

// Einordnung nach der RoboArena-Rangliste.
slides.splice(slides.indexOf(arenaSlide)+1,0,{
  layout:'eval-cards',section:'Einordnung',
  title:'Alex, was heißt denn das jetzt?',
  lead:'Was können diese Modelle denn jetzt, und was nicht?',
  points:[],takeawayCards:true,cards:[
    {title:'1 · Spezielles Training',text:'Mit Training für einen bestimmten Roboter und Task sind über 90 % Erfolgsquote möglich.',evidence:{text:'Die Modellarchitekturen scheinen generell für autonome Ausführung geeignet.'}},
    {title:'2 · Ungewohnte Situationen',text:'Die Modelle sind immer noch sehr anfällig gegenüber wechselnden Umgebungen und Situationen, die sie im Training nicht gesehen haben.',evidence:{text:'Generelles Weltverständnis dieser Modelle reicht noch nicht aus.'}},
    {title:'3 · Dexterous Manipulation',text:'Besonders herausfordernd ist die Manipulation mit Händen und Fingern sowie verformbare Materialien.',evidence:{text:'Taktile Daten fehlen, Vision-Only liefert nicht genug Information.'}},
    {title:'4 · Zuverlässigkeit im Alltag',text:'Auch 90 % Erfolgsquote reichen oft nicht für einen Einsatz in der echten Welt.',evidence:{assumption:'10 unabhängige Schritte mit je 90 % Erfolg',formula:'0,9¹⁰ ≈ 35 %',result:'Gesamterfolgsquote'}}
  ],scene:'arm',label:'EINORDNUNG',
  notes:"Gute Ergebnisse bei gezieltem Training; Schwächen bei unbekannten Situationen und feiner Manipulation. 90 % pro Schritt ergeben bei zehn unabhängigen Schritten nur rund 35 % Gesamterfolg. Wiederholungen und Fehlerkorrektur ändern die Rechnung; erforderliche Zuverlässigkeit hängt vom Einsatz ab.",
  sources:[['Pick-and-Place · kontrollierter Simulationstest','https://proceedings.mlr.press/v164/mcdonald22a/mcdonald22a.pdf'],['Realer Packing-Test · mit Wiederholungsversuchen','https://bleu-robotics.com/blog/novares-packing-1-hour-trial']]
});

// Aufgabenbeispiele innerhalb der Originalarbeit-Karte, jeweils Vorschau → Video → Kennzahl.
const evaluationSlide=slides.find(slide=>slide.revealCards);
evaluationSlide.originalExamples=[
  {title:'DreamZero · Bügeln',training:'Unbekannte Aufgabe · ohne Task-Fine-Tuning',challenge:'Werkzeugkontakt auf verformbarem Stoff',src:'https://dreamzero0.github.io/labs/gear/videos/agi_unseen/hsl/NEWUNSEEN_051.m3u8',poster:assetUrl('/assets/dreamzero-ironing.jpg'),caption:'Autonome Ausführung · 4×',score:'28,6 %',metric:'Aufgabenfortschritt',protocol:'8 Versuche · 4 Roboter · unbekannte Umgebungen'},
  {title:'DreamZero · Hut abnehmen',training:'Unbekannte Aufgabe · ohne Task-Fine-Tuning',challenge:'Greifen und Abheben',src:'https://dreamzero0.github.io/labs/gear/videos/agi_unseen/hsl/NEWUNSEEN_016.m3u8',poster:assetUrl('/assets/dreamzero-remove-hat.jpg'),caption:'Autonome Ausführung · 8×',score:'85,7 %',metric:'Aufgabenfortschritt',protocol:'Kategorie Hut abnehmen/aufsetzen · 8 Versuche · 4 Roboter'},
  {title:'DreamZero · Schnürsenkel lösen',training:'Unbekannte Aufgabe · ohne Task-Fine-Tuning',challenge:'Feinmanipulation · zwei Greifer koordinieren',src:'https://dreamzero0.github.io/labs/gear/videos/agi_unseen/hsl/NEWUNSEEN_006_02.m3u8',poster:assetUrl('/assets/dreamzero-untie-shoelaces.jpg'),caption:'Autonome Ausführung · 8×',score:'28,1 %',metric:'Aufgabenfortschritt',protocol:'Kategorie Schnürsenkel/Knoten lösen · 8 Versuche · 4 Roboter'},
  {title:'DreamZero · T-Shirt falten',training:'Mit Task-Fine-Tuning · 33 Stunden Faltdaten',challenge:'Mehrstufige Stoffmanipulation',src:'https://dreamzero0.github.io/labs/gear/videos/agi_post_train/hsl/DreamZero_AgiBotPostTrain_ShirtFolding_2x.m3u8',poster:assetUrl('/assets/dreamzero-shirt-folding.jpg'),caption:'Post-Training · autonome Ausführung · 2×',score:'89 %',metric:'Aufgabenfortschritt',protocol:'10 Testversuche · Fortschritt über 5 Faltstufen'},
  {title:'ACT / ALOHA · Batterie einsetzen',training:'Task-spezifisch trainiert · 50 Demonstrationen',challenge:'Präzise, kontaktreiche Manipulation mit zwei Greifern',src:'https://tonyzhaozh.github.io/aloha/resources/slot_battery.mp4',poster:assetUrl('/assets/eval-act-battery.jpg'),caption:'Autonome Ausführung · ACT (2023)',score:'96 %',metric:'Vollständiger Aufgabenerfolg',protocol:'24 von 25 Testversuchen · 1 Trainingslauf'}
];
evaluationSlide.sources.push(['DreamZero · Videos und Aufgabenfortschritt','https://dreamzero0.github.io/'],['DreamZero · Testprotokolle','https://arxiv.org/html/2602.15922v1#S4'],['ACT · Tabelle I','https://arxiv.org/html/2304.13705v1#S4.T1']);

// Die Rangliste wird direkt aus der Arena-Karte heraus eingeblendet.
evaluationSlide.cards[2].screenshot={src:arenaSlide.image,alt:arenaSlide.imageAlt,caption:arenaSlide.imageCaption};
for(const source of arenaSlide.sources)if(!evaluationSlide.sources.some(([,url])=>url===source[1]))evaluationSlide.sources.push(source);
slides.splice(slides.indexOf(arenaSlide),1);

slides.find(slide=>slide.layout==='training-pyramid').sources.push(['Mobile ALOHA · Teleoperation, Clean Restroom (10×)','https://mobile-aloha.github.io/']);
