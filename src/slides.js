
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
    "notes": "Titelfolie mit drei kleinen stilisierten Figuren: Ein Roboterhund läuft unten entlang, ein Humanoid springt mit kurzen Gliedmaßen von Buchstabe zu Buchstabe, und eine Drohne schwebt über dem Titel. Dekorative Animation, keine Robotersimulation. Anschließend folgen die persönliche Vorstellung und der Überblick."
  },
  {
    layout:'about-me', section:'Vorstellung', title:'Über mich',
    lead:'',
    introItems:[
      {text:'Ehemaliger Softwareentwickler, z.B. "Linux on ChromeOS"'},
      {text:'Seit 2023 Entwicklung eines multimodalen MoCap Suits an der TUM, Pivot in die Robotik vor 2 Jahren'},
      {text:'CAIO bei FORMOVE, gegründet Februar 2026'}
    ],
    photo:{src:'/assets/alex-formove.JPG', alt:'Alex bei FORMOVE', caption:'Alex – Software engineer turned vibe-roboticist'},
    points:[], scene:'arm', label:'VORSTELLUNG',
    notes:'Die Texte lassen sich in den introItems dieser Folie in src/slides.js bearbeiten. Das Foto bleibt bei allen Vorstellungspunkten sichtbar. Die Pfeiltasten wechseln durch die Punkte; danach folgt der Überblick.'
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
    notes:'Die Agenda führt durch fünf Fragen: den Unterschied zwischen symbolischer KI und physischer Interaktion, die Eingabe-Ausgabe-Schnittstelle und Regelung, Modellvarianten, Evaluation und Ausblick. Die verbundenen Miniaturen stellen Folien der jeweiligen Abschnitte vereinfacht dar. Mit den Pfeilen oder den nummerierten Knöpfen durch die Themen wechseln.'
  },

  {
    "layout": "carousel",
    "section": "Motivation",
    "title": "Erwartung und Wirklichkeit",
    "lead": "",
    "points": [],
    "scene": "arm",
    "label": "Robotersteuerung",
    "notes": "Einstieg mit Vibe Coding: eine Idee in Alltagssprache beschreiben, den generierten Code ausprobieren und per Feedback ändern. Die Collage zeigt stilisierte Symbole von Claude Code, Codex, Cursor, Pi, Hermes und Grok Bot. Danach zeigt die Artikel-Collage sieben Berichte zu Wissenschaft, Ingenieurswesen und Animation aus dem Jahr 2026 (Stand: 22. November 2026). Das Zeitungslayout ist gestaltet; die deutschen Schlagzeilen sind Zusammenfassungen der verlinkten Primärquellen, keine Zitate aus unabhängiger Presse. Am 20. November veröffentlichte Levent Alpöge einen mit Claude erarbeiteten Lean-Beweis der Riemann-Vermutung. Am 21. November bestätigten die Lean- und Mathlib-Community die Korrektheit des formalisierten Beweises und der Aussage. Das Clay Mathematics Institute führt die Vermutung weiterhin als ungelöst; seine formelle Anerkennung und die mathematische Einordnung sind getrennte Fragen. Adobe berichtete am 30. Januar 2026 über den Animationskurzfilm „Wink“ von Momo Wang, der im Adobe House während Sundance gezeigt wurde. Die Produktion verband klassische Filmarbeit mit generativer KI für Bilder, Video und Stimmen. Der verlinkte Beitrag ist ein Anbieterbericht über einen von Adobe beauftragten Film; er beschreibt ein konkretes Produktionsbeispiel, keine branchenweite Automatisierung. Am 26. Oktober meldete OpenAI eine Widerlegung der Exponential Time Hypothesis, mit Lean-Formalisierung und einer externen Gruppe zur Prüfung und Einordnung. Das ist keine Lösung von P versus NP und bedeutet nicht automatisch praktisch schnelle Algorithmen. Anthropic berichtete am 4. November über die erste 3D-Struktur eines in prokaryotischen Zellen vorkommenden Vault-Partikels: Die detailliert untersuchte Hülle ist phagenkodiert. Claude unterstützte Datenbanksuche, Versuchsplanung und Kryo-EM-Auswertung; Menschen führten die Laborarbeit aus und korrigierten Fehler. Die biologische Funktion ist weiter unklar. Am 17. November berichtete Anthropic über zwei mit Claude gelöste Probleme zum Hawking-Page-Übergang und zum modularen Bootstrap. Es geht um idealisierte theoretische Modelle, nicht um eine vollständige Theorie der Quantengravitation oder direkte Beobachtungen unseres Universums. Das Karussell durchläuft sechs Stationen: Vibe Coding mit einer Tool-Collage, Forschungsschlagzeilen, eine Artikel-Collage zur Frage nach Hard Takeoff in Coding und Engineering, eine KI-illustrierte Haushaltsutopie, der kurze Optimus-Demo-Clip aus Miami (Dezember 2025, Cybernews-Short) und zum Abschluss eine Artikel-Collage über verbleibende Arbeit in Deutschland. Destatis: 41 Minuten täglich für Mahlzeitenzubereitung und Küchenarbeit im Durchschnitt aller Personen ab 10 Jahren, einschließlich Personen ohne diese Tätigkeit am Erhebungstag. Erhebungsjahr 2022, revidiert Juni 2025. Das misst menschlichen Zeitaufwand trotz vorhandener Hilfsmittel, keine Automatisierungsquote. Bundesagentur für Arbeit: 3,36 Millionen sozialversicherungspflichtig Beschäftigte in Handwerksberufen im Juni 2025, nicht alle Beschäftigten in Handwerksunternehmen. Die 242 Tage beziehen sich auf die durchschnittliche Vakanzzeit gemeldeter Arbeitsstellen im Jahresdurchschnitt 2025. Beschäftigtenzahlen sind kein Maß für rein manuelle oder technisch nicht automatisierbare Tätigkeiten. Das Mittelstand-Digital Zentrum Chemnitz dokumentiert bei Bretschneider Verpackungen manuelles Einlegen und Entnehmen von Pappbögen an Stanzen, Bestücken von Klebemaschinen und das einzelne Einlegen jeder Schachtelecke in eine Heftmaschine. Das ist ein konkretes industrielles Praxisbeispiel, keine repräsentative Statistik und keine Aussage über den heutigen Umsetzungsstand des Betriebs; der Bericht nennt kein Veröffentlichungsdatum. Als Hintergrund ist ein Fraunhofer-IEM-Interview vom 27. August 2026 verlinkt: Bei kleinen Losgrößen und wechselnden Produkten können Anpassung, Programmierung und Tests den wirtschaftlichen Nutzen der Automatisierung aufzehren. Einfache Handgriffe bedeuten deshalb nicht automatisch einfache oder wirtschaftliche Automatisierung. Diese Beispiele begründen den Bedarf an zuverlässiger Robotik, ohne zu behaupten, dass bestehende Automatisierung fehlt. Zur Singularität: Der schematische Graph bleibt neben zwei Berichten aus 2026 über Coding und Forschungsbeschleunigung sichtbar. Die Kurve ist ein Gedankenmodell ohne Messdaten oder vorhergesagtes Datum. Die beiden Berichte zu Hardware-Entwurf stehen in der vorherigen Wissenschafts- und Engineering-Collage. Hard Takeoff bezeichnet hier die Hypothese einer sehr schnellen, sich selbst verstärkenden Fähigkeitssteigerung: bessere KI schreibt bessere Werkzeuge und unterstützt die Entwicklung noch besserer KI. Die Artikel dokumentieren Teilprozesse, keinen Nachweis eines abgeschlossenen Hard Takeoff. Anthropics Bericht (mit Update vom 18. September) nennt über 80 Prozent Claude-Anteil am übernommenen Code im Mai; Codeumfang ist kein direktes Maß für Produktivität oder Qualität. OpenAIs Bericht vom 6. September untersucht Agentennutzung im eigenen Forschungsalltag; Nutzung und Selbstauskünfte sind keine isolierte kausale Messung des gesamten Forschungsfortschritts. Im November zeigen beide Anbieter Fortschritte bei CAD, Platinen und Firmware. Bei Anthropic bauten und testeten Diode-Ingenieure die drei Prototypen; Claude war nicht an Fertigungsmaschinen oder Messgeräte angeschlossen. Geräteentwurf und zuverlässige physische Ausführung im Haushalt bleiben unterschiedliche Anforderungen. Vorwärts/zurück wechselt zunächst die Station, erst danach die Folie. Videos starten per Klick oder Leertaste/K; dieselbe Taste pausiert. S stoppt, M schaltet den Ton. Der Optimus-Clip zeigt eine kopfnahe Handbewegung und einen Sturz. Die Deutung als Abnehmen eines VR-Headsets durch einen Teleoperator ist eine Hypothese, keine bestätigte Ursache; der Operator ist nicht im Bild. Wiedergabe auf höchstens 20 Sekunden begrenzt. Video benötigt Internet; beim Folienwechsel wird es beendet. Anschließend zur Frage nach mathematischen Beweisen und dem Bügeln überleiten."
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
    "notes": "Die Folie beginnt mit Tisch und Hemd. Nach dem ersten Punkt erscheint ein Humanoider, anschließend ein Roboterarm. Mit dem zweiten Punkt „Moravecs Paradoxon“ erscheint ein fröhlich bügelnder Mensch, während der Roboter das Hemd herunterwirft. Erst dann startet die kurze, choreografierte Bügelanimation: ungeschicktes Anheben, hartes Aufsetzen, hektische Bügelbewegungen und schließlich ein vom Brett geschobenes Hemd. Die Sequenz endet mit dem Hemd am Boden. Bei reduzierter Bewegung ist sie statisch. Keine trainierte Policy oder Physiksimulation. Den Einstieg als Provokation verwenden, nicht als wörtliche Behauptung, es gebe keine bügelnden Roboter. Forschungsdemonstrationen von zuverlässiger, bezahlbarer Autonomie im Haushalt unterscheiden. An die Forschungsschlagzeilen anknüpfen: klar definierte wissenschaftliche Teilprobleme gegenüber zuverlässigem Handeln in einer offenen Alltagsumgebung."
  },

  {
    "section": "Schon 1978 beschrieben",
    "title": "Moravecs Paradoxon.",
    "lead": "Was uns leichtfällt, kann für Maschinen schwer sein (und umgekehrt).",
    "points": [],
    "scene": "shirt-smash",
    "label": "Illustrative Animation · keine Physiksimulation",
    "notes": "Nur kurz einordnen: Das ist keine neue Beobachtung. Hans Moravec beschrieb den Gegensatz bereits 1978: formale Aufgaben gelingen Computern, während alltägliche Wahrnehmung und Geschicklichkeit schwerfallen. Kein Unmöglichkeitssatz. Danach die Lücke zwischen formalen Aufgaben und physischer Welt erläutern. Die illustrative Bügelpanne geht weiter: Das Hemd liegt bereits am Boden, das Bügeleisen zerlegt den Tisch. Keine Physiksimulation.",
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
    "notes": "Computerspiel als anschaulichen Vergleich verwenden, nicht als Behauptung, Spiele seien grundsätzlich einfach oder hätten nur diskrete Zustände. Auch Spiele können komplexe kontinuierliche Simulationen enthalten. Der entscheidende Unterschied: Für unsere reale Aufgabe erhalten wir kein vollständiges Zustandsmodell und keinen fertig definierten Aktionsraum. Die Aussage zur Kontinuität betrifft die für Robotersteuerung relevante makroskopische Beschreibung, nicht eine metaphysische Behauptung über die fundamentale Natur der Welt. Kameras und Controller tasten diskret ab; Auflösung, Koordinaten, Zeitraster und Aktionsdarstellung sind Modellierungsentscheidungen. Implizites Können heißt, dass erfolgreiche Handlung nicht automatisch eine vollständige verbale Regelbeschreibung voraussetzt. Die Informationsdichte nicht mit erfundenen Bitraten quantifizieren. Auf dem Laptop ist eine Vorschau der Modellgrafik zu sehen. Überleitung zur Schnittstelle: Welche Beobachtungen und Ziele wählen wir aus, und wie stellen wir Aktionen dar?"
  },

  {
    "section": "Anforderungen extrahieren",
    "title": "Anforderungen",
    "lead": "Welche Fähigkeiten muss ein KI-Modell für verlässliche Robotersteuerung verbinden?",
    "points": [
      "Reaktion auf Veränderungen · Abweichungen erkennen und den nächsten Schritt anpassen.",
      "Echtzeitfähigkeit · schnell genug reagieren, während die Welt sich weiter verändert.",
      "Vorausschauendes Handeln · Aktionen erzeugen und mögliche Folgen berücksichtigen.",
      "Integration verschiedener Modalitäten · Kamerabilder, Sprache, Gelenkzustand und Kontakt zusammenführen.",
      "Trotz Generalisierung präzise und sicher · Unmittelbarer Impact auf Menschen.",
    ],
    "scene": "shirt-requirements",
    "label": "ZEIT · RÜCKKOPPLUNG · MODALITÄTEN · VORHERSAGE",
    "notes": "Diese Anforderungen motivieren die folgenden Modellstrukturen. Beim letzten Punkt sinkt der Roboter in einer illustrativen Animation erschöpft auf den Tisch und bleibt dort liegen. VLAs verbinden visuelle, sprachliche und Aktionsrepräsentationen; World-Action-Ansätze beziehen Vorhersagen über zukünftige Weltzustände ein. Die Anforderungen sind keine Garantie, dass eine Modellfamilie sie automatisch erfüllt. Diffusion beschreibt eine Möglichkeit, Aktionen zu erzeugen; VLA beschreibt Modalitäten; World-Action hebt Weltvorhersage hervor. Diese Ansätze können kombiniert werden. Danach zur I/O-Modellierung überleiten: Welche Eingaben liegen vor und welche Ausgaben erwarten wir?"
  },

  {
    layout:'classic-stack', section:'Ein geregelter Prozess', title:'Klassische Robotersteuerung',
    lead:'Ein modularer Stack zerlegt die Aufgabe in spezialisierte Bausteine.',
    stackBlocks:['Kamera → Wahrnehmung','Aufgabenplanung','Bewegungsplanung + IK','Regler → Roboter'],
    stackFeedback:'↺ Sensorfeedback und erneute Planung',
    stackSafety:'Schutzeinrichtung → Schutzstopp bei Person im Schutzfeld',
    points: [
      'Fest Trajektorien werden (sub-)millimetergenau eingehalten und wiederholt.',
      'Getrennte Module übernehmen evtl. Wahrnehmung, Planung und Regelung.',
      'Spezialisierte Werkzeuge passen genau zum Ablauf.',
      'Der Arbeitsbereich wird von möglichen Störungen abgetrennt und gegen Risiken abgesichert.',
      'Wird einmal programmiert und läuft dann zuverlässig 24/7.',
    ],
    scene:'classic-conveyor', label:'Illustrative Animation · keine Physiksimulation',
    notes:'Der Ablauf ist ein illustratives Beispiel, keine universelle Architektur. Kameras und Zustandschätzung speisen die Aufgabenplanung; Bewegungsplanung und inverse Kinematik berechnen erreichbare, kollisionsarme Trajektorien; ein Regler setzt Sollwerte um und nutzt Sensorfeedback. Eine separate Schutzeinrichtung kann eine Schutzfunktion auslösen, etwa einen Schutzstopp bei erkannter Person. Eine normale Kamera oder ein beliebiges Personenerkennungsmodell ist nicht automatisch eine sicherheitsgerichtete Schutzeinrichtung; ein Not-Halt ist normalerweise eine bewusst betätigte Funktion, keine pauschale Bezeichnung für automatische Personenerkennung. Klassische Verfahren können Closed Loop, replanning und adaptive Regelung beinhalten; die Schwierigkeit ist der Entwicklungs- und Integrationsaufwand für wechselnde Situationen, nicht eine grundsätzliche Unfähigkeit. Gelernte Modelle ersetzen weder immer die Module noch notwendige Schutzfunktionen; hybride Systeme sind häufig.',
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
    "notes": "Bei Eingabe und Ausgabe wechseln Text und Grafik gemeinsam zur alternativen kartesischen Darstellung: links Endeffektorpose (Position und Orientierung) plus Greiferzustand, rechts ein illustratives Achsenkreuz am Greifer mit dem beispielhaften Greiferwert g = 0.9. Dabei stehen x, y, z für die Position, α, β, γ für die Orientierung (Eulerwinkel in festgelegter Konvention) und g für den Greiferzustand. Der folgende Schritt stellt zunächst die Gelenkwinkeldarstellung wieder her, bevor der bisherige Ablauf weitergeht. Die Achsen sind eine schematische Projektion, keine zusätzlichen Gelenke. Von den Gründen zur Lösung: Wir beschreiben die Robotersteuerung zunächst als I/O-Modell. Welche Informationen braucht das Modell, und was muss es ausgeben? Zustand meint hier die verfügbaren Beobachtungen beziehungsweise eine daraus abgeleitete Schätzung, keinen vollständig bekannten Weltzustand. Im letzten Schritt zeigen schematische Pfeile die Beobachtung zum Computer und die Aktion zum Roboter; die nächste Beobachtung schließt den Regelkreis. Danach betrachten wir Modellstrukturen."
  },

  {
    layout:'policy-survey', section:'Modelltypen', title:'Einfache Action Policies',
    lead:'Welche Struktur steckt zwischen Beobachtung und Aktion?',
    points:[], scene:'shirt-output', label:'ILLUSTRATION · KEINE PHYSIKSIMULATION',
    notes:'Die Vereinfachung beschreibt beispielhafte Policies für gelernte Aufgaben, keine allgemeine Einschränkung von Action Policies. Die Matrizen zeigen frei gewählte illustrative Werte eines Ausschnitts: Zeilen sind Zeitpunkte, Spalten kartesische Aktionsgrößen und beispielhaft der Greifer. Der gesamte Aktionschunk wird gemeinsam entrauscht; welche Größen und Einheiten die Spalten darstellen, hängt von der Aufgabe ab. Die CNN-basierte Diffusion Policy kodiert einen Beobachtungsverlauf und nutzt dessen Merkmale zusammen mit dem Diffusionsschritt zur FiLM-Konditionierung des 1D-CNN. Aus zufälligem Rauschen entsteht durch wiederholte Rauschvorhersage und Entrauschen ein Action-Chunk. Die Ausgabe ist im gezeigten Realroboter-Beispiel eine kartesische Endeffektor-Sollpose; ob ein Tool State ausgegeben wird, hängt von der Aufgabe ab. Die Kameraanordnung hängt von der Aufgabe ab; die Illustration zeigt eine externe Kamera und eine Handgelenkkamera. In den gezeigten Realrobotik-Beispielen werden 16 Aktionsschritte vorhergesagt; davon werden je nach Aufgabe sechs oder acht vor der Neuplanung ausgeführt. ACT verwendet eine wählbare Chunklänge k; das Paper untersucht beispielsweise k = 100. ACT verarbeitet mehrere Kameraperspektiven: Im ALOHA-Beispiel sind es vier Kameras, oben und vorne sowie je eine an beiden Handgelenken. ACT kodiert deren Bilder als Bild-Tokens und projiziert die aktuellen Gelenkpositionen sowie die Stilvariable z zu weiteren Tokens. Der Transformer-Encoder verarbeitet diese gemeinsam; der Decoder erzeugt k Merkmalsvektoren, die auf k × 14 Gelenk-Sollwerte projiziert werden (ALOHA-Beispiel). Die Stilvariable wird beim Training aus Demonstrationen gewonnen und bei der Ausführung auf null gesetzt. Beide können im Regelkreis wiederholt ausgeführt werden. Die Modelle verwenden unterschiedliche Architektur- und Aktionsgenerierungsverfahren.',
    sources:[['Diffusion Policy · Chi et al.','https://diffusion-policy.cs.columbia.edu/'],['ACT · Zhao et al.','https://tonyzhaozh.github.io/aloha/']],
  },
  {
    layout:'vla-survey', section:'Modelltypen', title:'Vision–Language–Action',
    lead:'Sprachliche Anweisungen und vortrainierte Vision-Language-Modelle erweitern die Möglichkeiten der Robotersteuerung.',
    introPoints:['Eine sprachliche Anweisung ergänzt die Beobachtungen.','Manche VLAs nutzen zusätzlich auf Internet-Daten vortrainierte Vision-Language-Modelle als Backbone.'],
    points:[], scene:'shirt-output', label:'ILLUSTRATION · KEINE PHYSIKSIMULATION',
    notes:'RT-2 baut auf einem auf Internet-Daten vortrainierten Vision-Language Model wie PaLI-X auf. Es wird gemeinsam mit Roboterdaten und Vision-Language-Daten weitertrainiert. Aus einem aktuellen Kamerabild und einer Sprachanweisung erzeugt es diskrete Aktionstokens, die in eine kartesische Endeffektorbewegung, Greiferbefehl und Beenden dekodiert werden. RT-2 sagt einen Aktionsschritt voraus. π₀ erhält zwei oder drei aktuelle Kamerabilder, Sprache und den propriozeptiven Roboterzustand und sagt im Paper 50 Aktionsschritte voraus. Die Aktionsdarstellung hängt bei π₀ vom Roboter und Datensatz ab: Die pi0_base-Konfiguration nutzt beispielsweise Gelenk-Sollwerte und Greiferposition, bei mobilen Robotern zusätzlich Basisaktionen; DROID verwendet Gelenkgeschwindigkeiten. π₀ baut auf dem vortrainierten Vision-Language Model PaliGemma (3B) auf; ein Transformer-basierter Action Expert erzeugt mit Flow Matching kontinuierliche Action-Chunks, unter Einbezug des Roboterzustands. Die Pfeile sind schematisch; der Action Expert interagiert über Attention mit dem VLM. Die Roboterszene ist eine Illustration, keine Ausgabe eines trainierten Modells.',
    sources:[['RT-2 · Brohan et al.','https://robotics-transformer2.github.io/'],['π₀ · Black et al.','https://www.physicalintelligence.company/download/pi0.pdf'],['π₀ · Aktionsräume','https://github.com/Physical-Intelligence/openpi/blob/main/docs/norm_stats.md']],
  },
  {
    layout:'world-survey', section:'Modelltypen', title:'World-Action Models',
    lead:'Zukünftige Weltzustände vorhersagen und für Aktionen nutzen.',
    introPoints:['Zukünftige Weltzustände vorhersagen.','Vorhersagen für die Aktionsgenerierung nutzen.','Ein verbreiteter Ansatz: visuelle Beobachtungen als Weltzustand nutzen und vortrainierte Video-Modelle einsetzen.'],
    points:[], scene:'shirt-output', label:'ILLUSTRATION · KEINE PHYSIKSIMULATION',
    notes:'Zwei überlappende Entwurfsmuster, keine abschließende Taxonomie: Video Prediction Policy (VPP) nutzt Zukunftsrepräsentationen eines vortrainierten Videodiffusionsmodells, um eine implizite inverse Dynamik für Aktionen zu lernen. Es muss zur Ausführung kein fertiges Video dekodieren. DreamZero baut auf dem vortrainierten Videomodell Wan 2.1 auf und entrauscht zukünftige Video- und Aktionsrepräsentationen gemeinsam. Es nutzt Bildverlauf, Roboterzustand und Sprachanweisung. Ein im Paper beschriebenes Beispiel verwendet 48 Aktionsschritte bei 30 Hz; Vorhersage und Ausführung werden asynchron überlappt. DreamZero-Flash nutzt abweichende Rauschpläne. Die Diagramme sind vereinfachende Illustrationen, keine Ausgaben trainierter Modelle.',
    sources:[['Video Prediction Policy · Hu et al.','https://proceedings.mlr.press/v267/hu25g.html'],['DreamZero · Ye et al.','https://dreamzero0.github.io/']],
  },

  {
    layout:'hierarchy', section:'Modelltypen', title:'Hierarchische Modelle',
    lead:'Lange Aufgaben erfordern Planung, Ausführung und Rückmeldung.',
    introPoints:['Lange Aufgaben bleiben schwierig.','Bei LLMs setzt man Agents ein (Loops mit Denkpausen und Tool Usage).','System 2 plant Teilaufgaben; System 1 setzt sie in Aktionen um.'],
    points:[], scene:'arm', label:'ILLUSTRATION · KEINE MODELLAUSGABE',
    notes:'Lange Aufgaben können durch Fehlerakkumulation und fehlende Fortschrittsüberwachung schwierig sein. Das Diagramm ist ein vereinfachtes Entwurfsmuster: Ein VLM plant semantische Teilaufgaben und prüft Beobachtungen; eine ausführende Policy setzt ein Teilziel in Aktionen um. System 1 und System 2 sind anschauliche Rollenbezeichnungen, keine festen Architekturklassen oder Garantien für Zuverlässigkeit. Gemini Robotics-ER 1.5 orchestriert das Gemini Robotics 1.5 VLA über Teilaufgaben und Feedback. Ein World-Action Model kann prinzipiell ebenfalls als Ausführungspolicy eingesetzt werden; dies ist keine Behauptung über Gemini Robotics 1.5. Die Hemd-Teilaufgaben sind illustrativ.',
    sources:[['Gemini Robotics 1.5 · Bericht','https://arxiv.org/abs/2510.03342']]
  },
  {
    layout:'hierarchy-example', section:'Modelltypen', title:'Hierarchische Planung beim Bügeln',
    lead:'Ein Planer zerlegt den Auftrag in Teilaufgaben. Die ausführende Policy setzt sie nacheinander um.',
    points:['System 2: Bügeleisen greifen → Hemd bügeln','System 1: Bewegungen ausführen und Beobachtungen zurückmelden'],
    scene:'shirt-hierarchy', label:'ILLUSTRATION · KEINE MODELLAUSGABE',
    notes:'Das Beispiel ist eine choreografierte Illustration, keine Ausgabe von Gemini Robotics und keine Physiksimulation. Der Planer gibt zunächst das Teilziel, das Bügeleisen zu greifen, und anschließend das Teilziel, das Hemd zu bügeln. Die ausführende Policy setzt die Teilziele in Bewegungen um; Beobachtungen können zur Prüfung und Neuplanung zurückgegeben werden. Die Animation zeigt einen idealisierten Ablauf und keine Aussage über die Zuverlässigkeit eines konkreten Modells.',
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
    notes:'Die Pyramide ist ein vereinfachtes Beispiel für ein häufiges Vorgehen, kein Pflichtrezept und keine quantitative Darstellung der Datensatzgrößen. Erstens wird ein VLM- oder Video-Backbone häufig aus bereits auf Internet-Daten vortrainierten Gewichten übernommen, statt ihn selbst erneut vorzutrainieren. Zweitens wird mit Robotik-Demonstrationen eine Policy gelernt, etwa ein Action Expert; je nach Methode werden dabei auch Backbone-Gewichte angepasst. Drittens kann das Modell mit gezielt gesammelten Demonstrationen für eine bestimmte Aufgabe und Roboterplattform feinabgestimmt werden. Daten können vom Zielroboter oder einer passenden Plattform stammen; Fine-Tuning ist nicht bei jedem Ansatz zwingend. π₀ verbindet einen vortrainierten PaliGemma-Backbone mit Robotik-Pretraining und aufgabenspezifischem Post-Training. Das π₀-Paper nennt über 10.000 Stunden Roboterdaten, aber keine GPU-Stunden für das Training. Als dokumentierte Größenordnung nutzt das Overlay daher OpenVLA: 21.500 A100-Stunden für das Robotik-Training des gesamten Modells ausgehend von einem vortrainierten VLM, nicht isoliert für einen Action Head und nicht für π₀. Das Paper nennt 64 A100 für 14 Tage; die Projektseite nennt 15 Tage. NVIDIA nennt eine RTX 4090 als minimale Hardware für Post-Training von GR00T N1 und dokumentiert GR00T N1.5 auf dem SO-101. Bei anderen Versionen kann eine speichersparende Konfiguration nötig sein; das aktuelle Repository empfiehlt für N1.7 mindestens 40 GB VRAM. Eine halbe Stunde eigener Demonstrationen ist ein möglicher Ausgangspunkt nach Angabe des Vortragenden, keine allgemein belegte Mindestmenge oder Erfolgsgarantie. Datenmenge, Qualität, Aufgabe und Modellversion bestimmen den Aufwand; Datendauer ist nicht Trainingsdauer. Der LeRobot-Hardwareleitfaden nennt für Diffusion Policy auf einer RTX 4090 oder 3090 als groben Richtwert 2–4 Stunden für fünf Epochen mit etwa 50 Episoden; die Laufzeit hängt stark von Daten, Modell und Konfiguration ab und garantiert keine bestimmte Erfolgsrate.',
    sources:[['π₀ · Training und Post-Training','https://www.physicalintelligence.company/download/pi0.pdf'],['OpenVLA · Trainingsaufwand','https://openreview.net/attachment?id=ZMnD6QZAE6&name=pdf'],['NVIDIA · GR00T und RTX 4090','https://developer.nvidia.com/blog/accelerate-generalist-humanoid-robot-development-with-nvidia-isaac-gr00t-n1/'],['NVIDIA · GR00T auf SO-101','https://huggingface.co/blog/nvidia/gr00t-n1-5-so101-tuning'],['LeRobot · GPU-Richtwerte','https://huggingface.co/docs/lerobot/hardware_guide']]
  },
  {
    layout:'eval-cards', revealCards:true, section:'Evaluation', title:'Evaluation', hideLead:true,
    lead:'Eine Arena ist ein Messverfahren – nicht automatisch eine Erfolgsquote.',
    cards:[
      {title:'Originalarbeit · reale Roboter',example:'Beispiel: ACT / ALOHA',text:'Forschende evaluieren eigene Aufgaben, Roboter und Datensätze. Erfolg kann binär oder als Teilfortschritt gemessen werden.',video:{src:'/assets/eval-act-battery.mp4',poster:'/assets/eval-act-battery.jpg',label:'ACT: Batterie einsetzen · autonomer Versuch'}},
      {title:'Benchmark · Simulation',example:'Beispiel: RoboLab-120',text:'Aufgaben mit standardisierten simulierten Szenen und unterschiedlichen Anweisungen. Erfolg kann binär oder als Teilfortschritt gemessen werden.',video:{src:'/assets/eval-robolab-onion.mp4',poster:'/assets/eval-robolab-onion.jpg',label:'RoboLab: Zwiebel in eine Holzschüssel legen · Simulation · 3×'}},
      {title:'Arena · reale Roboter',example:'Beispiel: RoboArena',text:'Verteilte A/B-Vergleiche: Menschen bewerten zwei Policies für dieselbe Aufgabe, ohne deren Identität zu kennen.',video:{src:'/assets/eval-roboarena.mp4',poster:'/assets/eval-roboarena.jpg',label:'RoboArena: Projektübersicht mit realen Manipulationsaufgaben'}}
    ], points:[], scene:'shirt-output', label:'EVALUATION',
    notes:'RoboArena verwendet verteilte, paarweise und doppelt verblindete Bewertungen auf realen Robotern. Evaluierende wählen Aufgaben und Umgebungen; das Ranking ist relativ, keine Erfolgsquote. Der Cosmos-3-Bericht dokumentiert den Stand vom 30. Mai 2026: DreamZero 1732 und π₀.₅-DROID 1555. π₀.₅ ist eine spätere Modellversion und nicht das zuvor vorgestellte π₀. Die Arena-Ratings ändern sich laufend und hängen von der Teilnehmermenge ab. RoboLab-120 ist eine Simulation mit 120 Aufgaben und unterschiedlichen Formulierungen; eine Simulationsquote ist kein Realweltergebnis. Benchmarks, Protokolle und Trainingsdaten müssen vor einem Vergleich geprüft werden. Die Präsentation arbeitet offline; die Quellenlinks führen bei Internetverbindung zu den Projekten.',
    sources:[['RoboArena · Paper','https://arxiv.org/abs/2506.18123'],['RoboArena · Stand 30.05.2026','https://research.nvidia.com/labs/cosmos-lab/cosmos3/technical-report.pdf'],['RoboLab-120 · Benchmark','https://research.nvidia.com/labs/srl/projects/robolab/'],['ACT · Videoquelle','https://tonyzhaozh.github.io/aloha/'],['RoboArena · Videoquelle','https://robo-arena.github.io/']]
  },
  {
    layout:'eval-cards', section:'Evaluation · reale Roboter', title:'Erfolg hängt vom Test ab', compactCards:true,
    lead:'Gleicher Test, verschiedene Policies · verschiedene Aufgaben, verschiedene Ergebnisse',
    cards:[
      {title:'VPP-Test · bekannte Aufgaben',bars:[['Diffusion Policy',42],['VPP',85]],detail:'Aufgabenkategorien im Training vertreten'},
      {title:'VPP-Test · neue Objekte / Umgebung',bars:[['Diffusion Policy',25],['VPP',73]],detail:'Neues Objekt oder neuer Hintergrund · z. B. Tennisball'},
      {title:'ACT · ALOHA',big:'92 % / 20 %',text:'Schuh anziehen / Klettband einfädeln',detail:'Aufgabenspezifische Policies · unterschiedliche Aufgaben'},
      {title:'RT-2 · PaLI-X 55B',big:'91 % / 35 %',text:'Bekannte Aufgaben / neuer Büroschreibtisch',detail:'Schwere neue Umgebung mit Monitor und Bürozubehör'},
      {title:'DreamZero · Franka',big:'22,5 %',text:'Vollständiger Erfolg bei unbekannten Aufgaben',detail:'Zero-shot · nicht mit ACT oder RT-2 vergleichbar'},
      {title:'π₀ · Originalpaper',big:'Teilfortschritt',text:'Auch Teilaufgaben zählen im Bewertungsmaß.',detail:'Keine allgemeine Erfolgsquote daraus ableiten'}
    ], points:[], scene:'shirt-output', label:'EVALUATION',
    notes:'Quelle: VPP-Paper, Tabelle 5 und Anhang Tabelle 6. Dies ist ein Vergleich im selben Paper und auf derselben Franka-Panda-Plattform, kein universelles Modellranking. Mittelwerte über Aufgabenkategorien: gerundet 42 % und 85 % für bekannte sowie 25 % und 73 % für neue Objekte oder Hintergründe. Das Paper berichtet über 200 Rollouts für die Panda-Aufgaben; Anhang Tabelle 6 nennt die Anzahl pro Kategorie und erläutert die Aggregation. Neue Aufgaben sind dort durch ein neues Objekt oder eine neue Hintergrundszene definiert; ein Beispiel ist das Greifen eines Tennisballs, der im gesammelten Datensatz nicht vorkam. Das Paper ordnet sie nicht pauschal nur einer Änderung der Objektposition zu. Trainingsdaten und Modellkapazität unterscheiden sich; Werte nicht als isolierten Architektureffekt interpretieren. Diese Zahlen illustrieren Spannweiten, sind aber keine Rangliste. ACT: 92 % Put On Shoe und 20 % Thread Velcro aus dem ALOHA-Paper, verschiedene aufgabenspezifisch trainierte Policies. RT-2-PaLI-X-55B: 91 % bekannte Aufgaben und 35 % schwierige unbekannte Umgebung, Tabelle 6. Letztere ist ein Büroschreibtisch mit Monitor und Zubehör statt des gewohnten Umfelds; Aufgaben und Gegenstände variieren ebenfalls. Das ist nicht derselbe Benchmark wie VPP. DreamZero: 22,5 % vollständiger Erfolg auf unbekannten Aufgaben im DROID-Franka-Setup; Task Progress von 49 % ist eine andere Metrik. π₀-Paper verwendet eine normierte Aufgabenbewertung, die je nach Aufgabe Teilerfolg enthält; 10 Episoden pro Aufgabe und Methode. Shirt folding wird binär beurteilt. Kein π₀-Wert wird als vergleichbare Erfolgsquote ausgegeben. Kleine Stichproben und Setting-Auswahl schränken die Übertragbarkeit ein.',
    sources:[['VPP · Tabelle 5 und 6','https://arxiv.org/html/2412.14803'],['ACT · Paper','https://arxiv.org/html/2304.13705'],['RT-2 · Tabelle 6','https://arxiv.org/html/2307.15818'],['DreamZero · Paper','https://arxiv.org/html/2602.15922'],['π₀ · Evaluation','https://www.pi.website/download/pi0.pdf']]
  },
  {
    layout:'eval-leaderboard', hideLead:true, section:'Evaluation · reale Roboter', title:'Wer führt die RoboArena an?',
    lead:'DreamZero liegt im gezeigten Stand vorne. Der Score ist eine relative Wertung aus A/B-Vergleichen.',
    image:'/assets/roboarena-leaderboard-2026-11-21.png',
    imageAlt:'RoboArena-Rangliste: DreamZero auf Platz 1 mit 1735 Punkten, π₀.₅-DROID auf Platz 2 mit 1608 und π₀-FAST-DROID auf Platz 3 mit 1582.',
    imageCaption:'Screenshot: 21. November 2026, 23:17 Uhr · Rangliste und Scores ändern sich.',
    points:[], scene:'shirt-output', label:'EVALUATION',
    notes:'Vom Nutzer bereitgestellter Screenshot der offiziellen RoboArena-Rangliste mit Zeitstempel 21. November 2026, 23:17:49 Uhr, Zeitzone im Screenshot nicht angegeben. DreamZero 1735 mit SD 42,6 und 190 A/B-Vergleichen; pi05_droid 1608 mit SD 30,7 und 745 Vergleichen; pi0_fast_droid 1582 mit SD 29,6 und 941 Vergleichen. Der offizielle Filter verlangt mindestens 100 A/B-Vergleiche. Scores sind relative Bewertungen, keine Erfolgsquoten; π₀.₅ und π₀-FAST sind Varianten und nicht das zuvor besprochene π₀. Die Werte sind eine Momentaufnahme und können sich ändern.',
    sources:[['RoboArena · aktuelle Rangliste','https://robo-arena.github.io/leaderboard']]
  },
  {
    layout:'eval-comparison', section:'Evaluation · Simulation', title:'Dieselben Modelle, gleicher Test',
    lead:'RoboTwin 2.0 · Erfolgsquote über 50 simulierte Aufgaben',
    columns:['Modell','Standardszenen','Variierte Szenen','Mittel'],
    rows:[['π₀.₅','54,9 %','27,7 %','41,3 %'],['DreamZero','33,6 %','17,6 %','25,6 %'],['AW-0 · vorgeschlagen','80,8 %','20,6 %','50,7 %']],
    comparisonNote:'Alle drei für RoboTwin feinjustiert: 50 Demonstrationen pro Aufgabe · gleiches Testprotokoll. Vortraining und Architektur unterscheiden sich.',
    points:[], scene:'shirt-output', label:'EVALUATION',
    notes:'Agentic World Action Models, Tabelle 1 und Anhang C: Alle drei gezeigten Modelle wurden nach dem Vortraining für RoboTwin 2.0 weitertrainiert: 50 Demonstrationen pro Aufgabe, insgesamt 2.500 aus 50 simulierten Aufgaben. Für π₀.₅ und DreamZero wird je eine Multi-Task-Policy trainiert. π₀.₅ startet von einem vortrainierten Checkpoint; alle Modellparameter werden feinjustiert und Aktionsprojektionen angepasst. DreamZero startet vom AgiBot-Checkpoint; Diffusion-Transformer sowie Zustands- und Aktionsmodule werden feinjustiert, Text- und Bild-Encoder sowie Video-VAE bleiben eingefroren. AW-0 wird nach dem Vortraining gemeinsam auf Code-, Video- und Aktionszielen weitertrainiert; gezeigt ist die Standardausführung, nicht die gesonderte Hybridvariante. Die Autoren berichten dasselbe Testprotokoll mit 50 Rollouts pro Aufgabe und Bedingung. Standardszenen entsprechen den Trainingsbedingungen; in variierten Szenen ändern sich unter anderem Erscheinungsbild und Störobjekte. Erfolg ist vollständiger Aufgabenerfolg, und der Mittelwert gewichtet beide Bedingungen gleich. Vortraining, Modellaufbau und Trainingsdetails unterscheiden sich; der Abstand belegt keine generelle Überlegenheit einer Architektur. Das lokal gespeicherte Beispielvideo zeigt die simulierte RoboTwin-Aufgabe Stack Blocks Two; es ist keine ausgewiesene Ausführung der verglichenen Modelle. Das Video startet stumm und wiederholt sich; bei reduzierter Bewegung kann es manuell abgespielt werden. RoboArena verwendet reale Roboter, andere Modellversionen und eine relative Paarwertung; das Ranking ist nicht direkt mit dieser Simulation vergleichbar.',
    sources:[['Agentic World Action Models · Tabelle 1','https://arxiv.org/html/2610.30136'],['RoboTwin 2.0 · Beispielvideo','https://robotwin-platform.github.io/doc/tasks/task_video_clean/stack_blocks_two/aloha-agilex_world.mp4']]
  },
  {
    layout:'eval-cards', section:'Evaluation · Einordnung', title:'Was zeigen die Ergebnisse?',
    lead:'Fortschritt ist sichtbar – eine allgemeine Gewinnerarchitektur noch nicht.',
    cards:[
      {title:'Messbarer Fortschritt',big:'76,5 % → 97,1 %',text:'OpenVLA → OpenVLA-OFT auf LIBERO; optimiertes Fine-Tuning und zusätzliche Eingaben.',detail:'Simulation · vier Aufgabengruppen · RSS 2025'},
      {title:'VLA oder WAM?',big:'Noch offen',text:'Bei variierten Szenen erreicht π₀.₅ 27,7 %, AW-0 20,6 %. Andere Tests zeigen andere Stärken.',detail:'Architekturen überlappen; Daten und Testbedingungen zählen'},
      {title:'Zuverlässigkeit',big:'90er % → 99,9 %',text:'In günstigen Tests erreichen manche Modelle Werte in den 90ern. Industrieprozesse können deutlich höhere Zuverlässigkeit verlangen.',detail:'99,9 %: ein Fehler pro 1.000 Vorgänge · Beispielwert'}
    ], points:[], scene:'shirt-output', label:'EVALUATION',
    notes:'Die Einordnung ist eine Synthese, kein experimenteller Nachweis einer generellen Rangfolge oder monotoner Verbesserung. Das RSS-2025-Paper OpenVLA-OFT berichtet auf vier simulierten LIBERO-Suiten 76,5 % für OpenVLA und 97,1 % für OpenVLA-OFT. Der optimierte Ansatz verändert Fine-Tuning, Aktionsdarstellung und Eingaben, darunter zusätzliche Kamerabilder und Roboterzustand; dies belegt einen Fortschritt im konkreten Benchmark, keinen isolierten Architektureffekt oder allgemeinen Zeittrend. AW-0 und DreamZero sind unterschiedliche Systeme mit unterschiedlicher Vortrainingshistorie; der gemeinsame RoboTwin-Test vergleicht ihre auf dieselben Aufgaben angepassten Ausprägungen und ist keine isolierte Zeitreihe. AW-0 50,7 % vs. DreamZero 25,6 % im Mittel; bei Randomisierung π₀.₅ 27,7 % und AW-0 20,6 %, jeweils Standardausführung. Eine weitere Robustheitsstudie findet unterschiedliche Gewinner je nach Benchmark: LingBot-VA 74,2 % vs. π₀.₅ 58,6 % auf RoboTwin 2.0-Plus, π₀.₅ 85,7 % vs. Cosmos-Policy 82,2 % auf LIBERO-Plus; dies ist ein Preprint mit unterschiedlichen Checkpoints und nicht mit dem vorherigen AW-0-Experiment identisch. Es gibt keine belegte 90-Prozent-Obergrenze: π₀.₅ erreicht 96,85 % auf Standard-LIBERO, und die CVPR-2026-Arbeit LIBERO-Plus untersucht nachlassende Robustheit unter systematischen Veränderungen. 99,9 % (drei Neunen) ist ein Beispiel für ein anspruchsvolles industrielles Zuverlässigkeitsziel, keine allgemeingültige Norm. CMES berichtet für eine konkrete automatisierte Kommissionierung 99,9 % Pick-Erfolg; dies ist eine Herstellerangabe und nicht direkt mit Erfolgsquoten für andere Benchmark-Aufgaben vergleichbar. Definition, Wiederholungen, Erholung und Betriebskosten müssen jeweils mitbetrachtet werden. Einzelne Benchmarkergebnisse sind kein Beleg für Zuverlässigkeit im Haushalt.',
    sources:[['OpenVLA-OFT · RSS 2025','https://roboticsproceedings.org/rss21/p017.html'],['AW-0 · RoboTwin-Ergebnisse','https://arxiv.org/html/2610.30136'],['WAM/VLA · Robustheitsstudie','https://arxiv.org/abs/2603.22078'],['LIBERO-Plus · Paper','https://arxiv.org/abs/2510.13626'],['Industrie · Beispiel Pick-Erfolg','https://cmesrobotics.ai/en/resources/story_view?board_id=2&sl=Total']]
  },
  {
    layout:'eval-cards', section:'Evaluation · Zuverlässigkeit', title:'Was bedeuten 90 % im Alltag?',
    lead:'Gedankenexperiment: zehn Schritte müssen alle gelingen.',
    cards:[
      {title:'Ein Schritt',big:'90 %',text:'Erfolgswahrscheinlichkeit pro Schritt',detail:'Annahme, keine gemessene Modellleistung'},
      {title:'Zehn Schritte',big:'≈ 35 %',text:'Wahrscheinlichkeit für zehn Erfolge in Folge',detail:'0,9¹⁰ ≈ 0,35 · bei unabhängigen Schritten'},
      {title:'Für den Haushalt zählt',text:'Robustheit bei neuen Objekten, Erkennen von Fehlern und zuverlässige Wiederholung.',detail:'Erholung und Abhängigkeiten verändern die Rechnung'},
      {title:'Für die Industrie zählt',text:'Zuverlässige Prozesse, geringe Ausschuss- und Stillstandszeiten sowie planbare Wartung.',detail:'Die erforderliche Zuverlässigkeit hängt vom Prozess und seinen Folgen ab'}
    ], points:[], scene:'shirt-output', label:'EVALUATION',
    notes:'Rechenbeispiel, keine Behauptung, dass Roboteraktionen unabhängig sind oder eine universelle Erfolgsrate von 90 % haben. Bei zehn unabhängigen notwendigen Schritten mit je 90 % Erfolgswahrscheinlichkeit ist die Wahrscheinlichkeit, dass alle gelingen, 0,9 hoch 10, also etwa 34,9 %. Mit Fehlererkennung, Wiederholungen oder korrelierten Fehlern ändert sich der Wert; auch eine Erfolgsquote für eine gesamte Aufgabe darf nicht als Erfolgsquote für jeden Teilakt verwendet werden. Zur Ausgangsfrage zurück: Haushaltsreife verlangt zuverlässige Ausführung und Erholung über Zeit, Aufgaben und Umgebungen.',
    sources:[]
  },

  {
    layout:'eval-cards', revealItems:true, section:'Ausblick', title:'Wie geht es weiter? (biased)',
    lead:'Forschungsrichtungen und spekulative Möglichkeiten für robustere Robotersteuerung',
    cards:[
      {title:'Bessere Datensätze',items:['Bessere Verwertung von Internetdaten','Einfachere Datenerfassung', 'Crowdsourcing', 'Data Factories']},
      {title:'Stärkere Backbones',items:['Vision-Language Models für Semantik und Anweisungen','Video-World-Models für zeitliche Veränderungen und Physik']},
      {title:'Multimodalität',items:['Tastsinn und anfallende Kräfte hinzufügen für Physical Grounding','Mixture of Transformers Architektur']},
      {title:'Spekulative Entwicklungen',items:['Weight-Space Programming: Modellgewichte gezielt erzeugen oder verändern', 'Allgemeine VLMs wie Astra können Roboteraufgaben zunehmend direkt lösen']}
    ], points:[], scene:'shirt-output', label:'AUSBLICK',
    notes:'Forschungsrichtungen, keine garantierten Lösungen. Taktile und Kraftsensoren ergänzen Bilddaten insbesondere bei Kontakt, verdeckten Oberflächen und Schlupf; die Synchronisierung und die Verfügbarkeit geeigneter Daten bleiben Herausforderungen. Mixture of Transformers bezeichnet eine mögliche Architektur mit spezialisierten Transformer-Komponenten, nicht eine zusätzliche Sensormodalität; solche Komponenten können verschiedene Informationsarten und Aktionsgenerierung verarbeiten. π₀ verbindet einen vortrainierten VLM-Backbone mit einem Action Expert. DreamZero nutzt ein vortrainiertes Videomodell; Video allein liefert jedoch nicht automatisch Roboteraktionen. Große Internet-Videodaten und spezialisierte menschliche oder robotische Manipulationsdaten können unterschiedliche Vorinformationen liefern. UMI sammelt Demonstrationen mit tragbaren Greifern ohne einen Roboter am Aufnahmeort. Spekulativ: Künftige allgemeine Modelle könnten Roboteraufgaben ohne spezialisierte VLA zunehmend direkt bearbeiten. Weight-Space Programming beschreibt das direkte Lesen, Erzeugen oder Verändern von Gewichten durch ein Modell; erste Experimente umfassen kleine simulierte Steuerungsaufgaben, nicht den Nachweis einer allgemein zuverlässigen Robotersteuerung. Übergang zum eigenen Astra-Versuch: Er illustriert die Nutzung eines allgemeinen Modells für eine Roboteraufgabe, wobei Astra Software und einen konkreten Pfad erstellt; er zeigt weder native Echtzeitsteuerung noch Weight-Space Programming.',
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
    "notes": "Die Ausgangsfrage bewusst hinterfragen. Ausgangspunkt des eigenen Versuchs: Astra kann räumliche Informationen nutzen – lässt sich damit ein Roboter steuern? Der lokale 30-Sekunden-Clip illustriert den Versuch. Beobachtung des Vortragenden: Das scheint sogar zu gehen. Nach Ende des Clips oder mit Pfeil rechts das ABER zeigen: Nach Angaben des Vortragenden dauerte das gesamte Vorgehen 90 Minuten und kostete 30 Euro. Diese Angaben betreffen diesen einzelnen Versuch, nicht die Laufzeit des gezeigten Videos und keine allgemeine Preis- oder Leistungsangabe des Modells. Es wurde Software zum Einschätzen von Abständen geschrieben und ein Pfad für diesen konkreten Fall geplant. Nicht behaupten, dass das Modell hier bereits eine allgemeine gelernte Policy oder einen schnellen geschlossenen Regelkreis bereitstellt. Rückwärts blendet zunächst das ABER aus; danach geht es zum Fazit zurück. Anschließend folgt die Diskussion. Im Karussell folgt ein zweiter Versuch: Laut Vortragendem ging dieser 5-mal schneller, weil der Basiscode bereits vorhanden war. Das ist eine Angabe zum Gesamtvorgehen, nicht zur Wiedergabegeschwindigkeit oder zur physischen Bewegung des Roboters. Aus dem Faktor keine nicht genannten Kosten ableiten. Der zweite Clip dauert 21 Sekunden. Astra zeigt im zweiten Versuch sogar Korrekturverhalten: Der Würfel fällt einmal herunter, und Astra reagiert darauf (Beobachtung des Vortragenden). Das gilt für diesen einen Durchlauf und ist kein Beleg für allgemeine Robustheit. Pfeile führen durch Einordnung und Versuche; die beschrifteten Knöpfe wählen direkt.",
    "attempts": [
      {
        "label": "Versuch 1 · Von Grund auf",
        "video": {
          "src": "/assets/astra-robot-demo-30s.mp4",
          "poster": "/assets/astra-robot-demo-poster.jpg",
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
          "src": "/assets/astra-robot-demo-v2.mp4",
          "poster": "/assets/astra-robot-demo-v2-poster.jpg",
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
              "value": "5× schneller",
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
    "notes": "Der SO-101 ist ein offener, teilweise 3D-gedruckter Roboterarm mit Greifer. Mit einem Leader-Arm lassen sich Demonstrationen für einen Follower-Arm aufzeichnen. LeRobot unterstützt Datenerfassung, Training und Ausführung verschiedener Policies, darunter ACT, Diffusion Policy und SmolVLA. Ein Modell muss zum Roboter, zu den Kameras, zum Aktionsraum und zur Aufgabe passen und gegebenenfalls angepasst oder feintrainiert werden. Rechts läuft das vom Vortragenden bereitgestellte Video zum Fine-Tuning von GR00T. Es startet stumm; der Ton kann über die Videobedienung eingeschaltet werden.",
    "sources": [["SO-101 · Aufbau und Kalibrierung", "https://huggingface.co/docs/lerobot/so101"], ["LeRobot · Einstieg und Policies", "https://huggingface.co/lerobot"]]
  },
  {
    "section": "Abschluss",
    "title": "Zeit für Fragen!",
    "lead": "Vielen Dank für eure Aufmerksamkeit.",
    "linkedinQr": "/assets/qr_code_alex_linkedin.png",
    "points": [],
    "scene": "arm-wave",
    "label": "VIELEN DANK",
    "notes": "Vielen Dank für die Aufmerksamkeit. Fragen und Austausch willkommen. Der winkende Roboter ist eine Animation."
  },
];

// Moravecs Paradoxon wird auf der Einstiegsfolie erläutert.
slides.splice(slides.findIndex(slide => slide.title === 'Moravecs Paradoxon.'), 1);
const classicIndex = slides.findIndex(slide => slide.layout === 'classic-stack');
const [classicSlide] = slides.splice(classicIndex, 1);
slides.splice(slides.findIndex(slide => slide.scene === 'shirt') + 1, 0, classicSlide);
classicSlide.notes += ' Das Fließband, die Lasermessung, das Prozessprotokoll und der Bügelvorgang sind eine illustrative Animation, keine Physiksimulation, echten Messwerte oder Ausgabe eines trainierten Modells. Die Hemden sind an markierten Positionen fixiert; das Band hält für einen Bügelstrich an. Schaltschrank mit Industrie-PC und SPS sowie Schutzzaun und Person veranschaulichen die industrielle Umgebung; die Darstellung ist kein Sicherheitskonzept.';

// Rückblick verwendet dieselben Fragen wie der Überblick.
slides.splice(slides.findIndex(slide => slide.layout === 'try-it') + 1, 0, {
  layout:'agenda-recap', section:'Rückblick', title:'Fünf Fragen', lead:'', points:[], scene:'arm', label:'RÜCKBLICK',
  agenda:slides[2].agenda,
  answers:[
    'Roboter müssen unter einer Flut von Sinneseindrücken flexibel, schnell und physikalisch plausibel reagieren und dabei präzise bleiben. Für eine umfassende Lösung fehlen noch die Modelle und Daten.',
    'Ein Modell erhält Beobachtungen und Ziele und erzeugt Aktionen für einen Regelkreis. Weitere Layer können für lange Tasks hinzugezogen werden.',
    'NTP, Diffusion, und World Models beschreiben sich überlappende Ansätze.',
    'Die Leistung hängt stark von Aufgabe und Testart ab. Für den echten Einsatz in Industrie und Haushalt sind die Modelle heute noch nicht gut genug.',
    'Bessere Daten, Multimodalität und bessere LLM/VLM Backbones werden die KI-basierte Steuerung von Robotern schnell voran bringen.'
  ],
  notes:'Rückblick auf die fünf Fragen. Beim ersten Schritt wird „Fragen“ in der Überschrift durchgestrichen und „Antworten“ ergänzt; alle Kreise werden rot. Danach ersetzt jeder Schritt eine Frage durch ihre Antwort und färbt den zugehörigen Kreis grün. Die Antworten sind eine kurze Synthese des Vortrags.'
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
  notes:'DreamZero: Verlauf bezeichnet den visuellen Kontext aus früheren Kamerabildern. Bei der Ausführung ersetzen echte Beobachtungen die vorhergesagten Frames im KV-Cache. Der aktuelle propriozeptive Zustand enthält roboterabhängige Zustandsgrößen, exemplarisch Gelenkwinkel. Die Standard-Aktionsdarstellung im Paper sind relative Gelenkpositionen; Δθ bezeichnet hier Gelenkpositionsänderungen, keine kartesischen Deltas. AgiBot verwendet 48 Aktionsschritte pro Chunk bei 30 Hz, DROID 24 bei 15 Hz; beide entsprechen 1,6 Sekunden. Weitere Aktionskomponenten sind roboterabhängig; die Winkelreihe ist exemplarisch. Die VPP-Ausgabe ist anhand der veröffentlichten CALVIN-Konfiguration konkretisiert: zehn Schritte mit relativer kartesischer Endeffektorbewegung (Translation und Rotation) plus Greifer. Andere Roboteraufbauten können andere Aktionsräume verwenden. In der CALVIN-Inferenz verarbeitet eval_forward aktuelle Bilder der statischen und der Greiferkamera sowie die Sprachanweisung; Gelenkwinkel und vergangene Aktionen werden dort nicht als Konditionierung eingelesen. obs_seq_len ist 1. Die im Dataset vorhandenen robot_obs-Felder allein sind kein Beleg für ihre Nutzung durch das Modell. Die Jahreszahlen in den Modellüberschriften bezeichnen die Erstveröffentlichung: OAT 2026, Diffusion Policy 2023, RT-2 2023, π₀ 2024, VPP 2024 (Preprint; ICML 2025), DreamZero 2026. Schrittweise: Die violette AI-Policy-Box teilt sich in zwei Kästchen, die links zu Next Token Prediction und rechts zu Diffusion (Entrauscher) wachsen. Beide Detailansichten behalten diese Modellfarbe. Bei reduzierter Bewegung erscheinen beide Boxen ohne Animation. Dann stilisierte Symbole für Claude und ChatGPT sowie Midjourney und LTX. Anschließend erscheinen ein Laptop mit Vorschau der NTP-Erklärung und eine illustrative halb entrauschte Katze. Die Symbole stehen für bekannte Anwendungen, nicht für eine vollständige Beschreibung ihrer Modellarchitekturen. Beim nächsten Schritt wächst der linke NTP-Kasten aus der geteilten Ansicht zur großen Detailansicht. Symbole und Laptop verblassen, die Überschrift bleibt sichtbar; bei reduzierter Bewegung erfolgt der Wechsel ohne Animation. Danach Sprachbeispiel, Subword-Tokenreihe, farblich abgesetzte Spaltenvektoren als Token-Embeddings, Transformer mit Wiederholungspfeil, zweite Vektorreihe mit vollständigen Verbindungen zwischen den Vektorkästchen, symbolischer MLP-Layer, nächstes Token und autoregressive Fortsetzung. Der MLP verarbeitet schematisch den letzten Kontextvektor. Die Darstellung verkürzt mehrere Verarbeitungsschritte: Im tatsächlichen LLM folgen Ausgabeprojektion auf Vokabular-Logits und Tokenauswahl; der MLP allein erzeugt kein Wort. Danach wird dieselbe Darstellung schrittweise zur Roboter-Policy umgebaut: Der Satz weicht dem zuvor gerenderten Bild der externen Kamera, zwei Gelenkwinkeln und dem Ziel „Greife das Bügeleisen“. Das Bild wird horizontal und vertikal in vier Patches geteilt, die als sichtbare Ausschnitte in der Tokenreihe erhalten bleiben; daneben Gelenkwinkel- und Sprachtokens. Danach Embeddings, Transformer, neue Bedeutungsvektoren, MLP und genau ein nächstes Aktionstoken (34° als illustrativer diskretisierter Gelenkwinkel). Weitere Aktionstokens würden wie im Textbeispiel autoregressiv folgen. Alle Winkel und Tokenisierungen sind illustrative Beispiele. Danach zurück zur Übersicht: Beide Kästen haben wieder die ursprüngliche gleiche Größe. Links bleibt die letzte NTP-Darstellung verkleinert sichtbar, rechts bleiben die ursprünglichen Symbole und das halb entrauschte Bild. Erst beim nächsten Schritt wächst der rechte Diffusion-Kasten nach links zur Detailansicht. Zunächst bleibt nur seine Überschrift sichtbar, danach folgt Diffusion für Bilder. Im nächsten Schritt werden Ein- und Ausgabe im selben Kasten ersetzt: Statt des Bildes wird eine Aktionsmatrix entrauscht, deren Zeilen t+1 bis t+4 und deren Spalten die Gelenke θ₀, θ₁, θ₂, θ₃, … bezeichnen. Die erste Roboteransicht hält Action-Diffusion allgemein: Kamerabilder und ein optionales Sprachziel werden in parallelen Bild- und Text-Encodern verarbeitet und liefern Konditionierungsmerkmale. Der Textzweig setzt ein entsprechend trainiertes sprachkonditioniertes Modell voraus. Im nächsten Schritt verschwindet der Textzweig und die Ansicht zeigt die CNN-Variante der ursprünglichen Diffusion Policy (Chi et al., 2023): Ein ResNet-18-Bild-Encoder extrahiert Beobachtungsmerkmale. Bildmerkmale und Roboterzustand über den Beobachtungshorizont konditionieren ein zeitliches 1D-U-Net mittels FiLM. Zusätzlich erhält der Entrauscher den Diffusionsschritt k. Die Beobachtungsmerkmale werden einmal je Planung berechnet und bei allen Entrauschungsschritten wiederverwendet. Es gibt hier keine verpflichtenden Bildpatch-Tokens und keine Sprachkonditionierung. Die Aktionsmatrix mit Gelenkwinkeln ist eine illustrative Wahl der Aktionsrepräsentation, nicht die Behauptung, sämtliche Experimente des Papers verwendeten Gelenkwinkel. Die vorherige Bildansicht illustriert Text-Bild-Latent-Diffusion: Tokenisierung, Text-Encoder, Kontextvektoren, Cross-Attention im U-Net. Dessen Attention-Schichten projizieren die Kontextvektoren auf Keys und Values. Der Decoder vom Bild-Latent zum Pixelbild ist zur Übersicht ausgelassen; die sichtbare Katze illustriert das Ergebnis, nicht den tatsächlichen Latent-Raum. Der Pfeil beschreibt in beiden Fällen Konditionierung bei jedem Entrauschungsschritt; FiLM und Cross-Attention sind unterschiedliche Mechanismen. Die Winkelwerte sind illustrative, zufällig verrauschte Beispiele und keine Policy-Ausgaben. Die obere Vektorreihe zeigt illustrative Zufallszahlen als Embeddings. Die untere Vektorreihe zeigt zunächst dieselben Werte wie die obere. Erst im folgenden Schritt werden beide Reihen gemeinsam durch dieselben neuen Bedeutungsvektoren ersetzt. Diese Zufallswerte werden einmal erzeugt und gespeichert; Zurückgehen stellt die ursprünglichen Werte wieder her, erneutes Weitergehen zeigt dieselben Bedeutungsvektoren. Das illustriert die Transformation der Repräsentationen; es ist keine berechnete Attention und zeigt keine trainierten Modellwerte. Die Verbindungen illustrieren Self-Attention; die kausale Maskierung eines autoregressiven LLM ist zur Übersicht nicht dargestellt. Cross-Attention würde zwei unterschiedliche Sequenzen verbinden. Die Tokenisierung, die Katze und die Zahlenmatrix sind illustrative Animationen, keine Ergebnisse trainierter Modelle. Autoregression erzeugt Tokens nacheinander; eine Pose kann mehrere Tokens umfassen. Diffusion verfeinert eine ganze Aktionsfolge iterativ. Dies sind Ansätze zur Ausgabegenerierung, keine vollständige oder exklusive Taxonomie der Robotikmodelle. Nach dem Recap werden zuerst nur die oberen Kästen animiert eingeklappt. Im folgenden Schritt erscheinen die beiden Pfeile, Task-spezifische Policies und die zwei Stichpunkte. Erst im nächsten Schritt erscheinen darunter die Kästen OAT und Diffusion Policy mit ihren Überschriften; ihre Inhalte werden erst beim jeweiligen Reinzoomen sichtbar. Die OAT-Ansicht zeigt die kleine autoregressive Policy mit Beobachtungs-Encodern, nicht die VLM-Variante. From scratch bezieht sich auf das Lernen der aufgabenspezifischen Policy und ist keine Aussage über die Vorinitialisierung jedes Encoders. OAT (Ordered Action Tokenization) bezeichnet die gelernte Aktionstokenisierung; die gezeigte Policy erzeugt diese Tokens per Next Token Prediction. Wie im NTP-Beispiel werden bisherige Tokens eingebettet, durch einen kausalen Transformer verarbeitet und aus dem letzten Kontextvektor über Ausgabeprojektion und Tokenauswahl um ein Token ergänzt. Der wesentliche Architekturunterschied ist sichtbar: Bild- und Roboterzustandsmerkmale werden separat kodiert und über Cross-Attention eingebracht. Die kausale Self-Attention verbindet die Aktionstokens; das MLP verarbeitet jede Position einzeln. Dies ist keine reine Decoder-only-Architektur mit allen Eingaben in einer gemeinsamen Tokenfolge. Anschließend übersetzt der separat gelernte OAT-Decoder die erzeugte Tokenfolge in einen kontinuierlichen Action-Chunk. Die Ausgabe ist hier am Realroboter-Beispiel ARX-5 aus Abschnitt V.A.2 der Originalarbeit konkretisiert: sieben Aktionsdimensionen für Endeffektorposition, Orientierung und Greifersteuerung, keine Gelenkwinkel. OAT selbst legt den Aktionsraum nicht fest; dieser hängt vom Datensatz und Roboter ab. Ein OAT-Token steht nicht für einen einzelnen Gelenkwinkel oder Zeitschritt: Frühe Tokens erfassen die grobe Struktur des gesamten Chunks, weitere Tokens verfeinern sie. Auch ein Präfix lässt sich dekodieren. Die Grafik zeigt die Ausführung, nicht das Tokenizer-Training; dort werden Demonstrations-Chunks in geordnete diskrete Codes überführt. Auch der Detokenizer nutzt Cross-Attention: Aktionspositions-Abfragen greifen auf die Tokenrepräsentationen zu. Die Grafik abstrahiert diesen Teil als OAT-Decoder, um den NTP-Pfad deutlich zu halten. Alle Tokens und Pfeile sind illustrativ, keine trainierten Modellausgaben. Zwei weitere Schritte vergrößern OAT und danach Diffusion Policy.',
  sources:[['OAT · Liu et al. · Originalarbeit','https://arxiv.org/abs/2602.04215'],['OAT · Policy-Architektur, Anhang C.3','https://arxiv.org/html/2607.21670v1#A3.SS3'],['RT-2 · 2023','https://arxiv.org/abs/2307.15818'],['π₀ · 2024','https://arxiv.org/abs/2410.24164'],['VPP · Preprint 2024','https://arxiv.org/abs/2412.14803'],['VPP · CALVIN-Inferenz','https://github.com/roboterax/video-prediction-policy/blob/main/policy_models/VPP_policy.py'],['VPP · Aktionskonfiguration','https://github.com/roboterax/video-prediction-policy/blob/main/policy_conf/datamodule/calvin.yaml'],['CALVIN · Aktionsraum','https://github.com/mees/calvin/blob/main/dataset/README.md'],['DreamZero · 2026','https://arxiv.org/abs/2602.15922'],['Diffusion Policy · Abb. 3, Abschnitte III.A–B','https://diffusion-policy.cs.columbia.edu/diffusion_policy_2023.pdf'],['Latent Diffusion · Abschnitt 3.3','https://arxiv.org/abs/2112.10752']]
});

// Die Einzelübersichten sind jetzt in die zoombare Architektur integriert.
const architectureSlide=slides.find(slide=>slide.layout==='architecture');
const vlaSlide=slides.find(slide=>slide.layout==='vla-survey');
architectureSlide.notes+=' Nach Diffusion Policy zurück zur Übersicht, dann die VLA-Ebene. RT-2 und π₀ öffnen sich jeweils aus ihren Boxen; dazwischen und danach folgt die Gesamtübersicht. '+vlaSlide.notes;
for(const source of vlaSlide.sources)if(!architectureSlide.sources.some(([,url])=>url===source[1]))architectureSlide.sources.push(source);
for(let i=slides.length-1;i>=0;i--)if(['policy-survey','vla-survey'].includes(slides[i].layout))slides.splice(i,1);

const worldSlide=slides.find(slide=>slide.layout==='world-survey');
architectureSlide.notes+=' Nach der World-Action-Models-Ebene wächst die rechte Box; darin erscheint das Diagramm zu Video Prediction Policy. '+worldSlide.notes;
for(const source of worldSlide.sources)if(!architectureSlide.sources.some(([,url])=>url===source[1]))architectureSlide.sources.push(source);

slides.splice(slides.indexOf(worldSlide),1);

const hierarchySlide=slides.find(slide=>slide.layout==='hierarchy');
const hierarchyExample=slides.find(slide=>slide.layout==='hierarchy-example');
hierarchySlide.scene='shirt-hierarchy';
hierarchySlide.notes+=' Die Roboterszene bleibt zunächst in der Startpose. Erst der letzte Schritt startet das animierte Beispiel. '+hierarchyExample.notes;
slides.splice(slides.indexOf(hierarchyExample),1);

slides.find(slide=>slide.layout==='training-pyramid').notes+=' Nach dem Pyramidenaufbau Zoom auf Specific Datasets: Qualität und Realitätsnähe, Teleoperation und Formoves Mission der Datenerfassung direkt vom Menschen. Zuerst das lokale Teleoperationsvideo (10-fache Geschwindigkeit), danach das lokale Formove-Video. Die Trainingsaufwands-Hinweise erscheinen bereits davor: der rote VLA-Hinweis und anschließend die grüne Diffusion-Policy-Aufwandsschätzung beim Mid-Training. Danach erscheint zunächst wieder die Mid-Training-Ansicht. Der gelbe Fine-Tuning-Hinweis erscheint beim Post-Training; danach erscheint zunächst wieder die vorherige Post-Training-Ansicht. Danach zurück zur vollständigen Pyramide: Die Punkte zu Specific Datasets erscheinen einzeln pro Weiter-Schritt. Anschließend erfolgt der Zoom auf die Spitze.';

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
    {title:'1 · Spezielles Training',text:'Mit Training für einen bestimmten Roboter und Task sind bei einfachen Pick-and-Place-Aufgaben bis zu 99 % Erfolgsquote möglich.',mediaSpace:true},
    {title:'2 · Ungewohnte Situationen',text:'Die Modelle sind immer noch sehr anfällig gegenüber wechselnden Umgebungen und Situationen, die sie im Training nicht gesehen haben.',mediaSpace:true},
    {title:'3 · Dexterous Manipulation',text:'Besonders herausfordernd ist die geschickte Manipulation mit Händen und Fingern.',mediaSpace:true},
    {title:'4 · Zuverlässigkeit im Alltag',text:'Auch 99 % Erfolgsquote reichen oft nicht für einen Einsatz in der echten Welt.',mediaSpace:true}
  ],scene:'arm',label:'EINORDNUNG',
  notes:'Übergang von der RoboArena-Rangliste zur Einordnung. Unter jeder Aussage bleibt Platz für eine Statistik oder ein Video. Die 99 % sind kein allgemeines Leistungsniveau: Guided Imitation of Task and Motion Planning berichtet 99 % für ein Objekt im simulierten 2D-Pick-Place-Test. Ein realer Packing-Test von Bleu Robotics berichtet 206 von 207 Teilen (99,5 %) mit Wiederholungsversuchen; der Erfolg pro Greifversuch war 97,2 %. Testbedingungen, Wiederholungen und Stichprobengröße müssen bei später eingeblendeten Statistiken genannt werden. Die benötigte Zuverlässigkeit hängt vom Einsatz und den Folgen eines Fehlers ab.',
  sources:[['Pick-and-Place · kontrollierter Simulationstest','https://proceedings.mlr.press/v164/mcdonald22a/mcdonald22a.pdf'],['Realer Packing-Test · mit Wiederholungsversuchen','https://bleu-robotics.com/blog/novares-packing-1-hour-trial']]
});
