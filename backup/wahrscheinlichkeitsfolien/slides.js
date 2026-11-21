import { interfaceTour } from './interface-tour.js';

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
    "notes": "Titelfolie mit drei kleinen stilisierten Figuren: Ein Roboterhund läuft unten entlang, ein Humanoid springt mit kurzen Gliedmaßen von Buchstabe zu Buchstabe, und eine Drohne schwebt über dem Titel. Dekorative Animation, keine Robotersimulation. Anschließend beginnt das Karussell auf Folie 2."
  },

  {
    "layout": "carousel",
    "section": "Erwartung und Wirklichkeit",
    "title": "Von Beweisen zu Robotern.",
    "lead": "",
    "points": [],
    "scene": "arm",
    "label": "Robotersteuerung",
    "notes": "Einstieg mit Vibe Coding: eine Idee in Alltagssprache beschreiben, den generierten Code ausprobieren und per Feedback ändern. Die Collage zeigt stilisierte Symbole von Claude Code, Codex, Cursor, Pi, Hermes und Grok Bot. Danach zeigt die Artikel-Collage sechs Forschungsberichte zu Wissenschaft und Ingenieurswesen von OpenAI und Anthropic aus Oktober/November 2026 (Stand: 19. November 2026). Das Zeitungslayout ist gestaltet; die deutschen Schlagzeilen sind Zusammenfassungen der verlinkten Primärquellen, keine Zitate aus unabhängiger Presse. OpenAI veröffentlichte am 6. Oktober neue Mathematikresultate eines internen Frontier-Modells mit vielen Lean-Formalisierungen. Die Veröffentlichung ist nicht mit einer abgeschlossenen unabhängigen Begutachtung aller Resultate gleichzusetzen. Am 26. Oktober meldete OpenAI eine Widerlegung der Exponential Time Hypothesis, mit Lean-Formalisierung und einer externen Gruppe zur Prüfung und Einordnung. Das ist keine Lösung von P versus NP und bedeutet nicht automatisch praktisch schnelle Algorithmen. Anthropic berichtete am 4. November über die erste 3D-Struktur eines in prokaryotischen Zellen vorkommenden Vault-Partikels: Die detailliert untersuchte Hülle ist phagenkodiert. Claude unterstützte Datenbanksuche, Versuchsplanung und Kryo-EM-Auswertung; Menschen führten die Laborarbeit aus und korrigierten Fehler. Die biologische Funktion ist weiter unklar. Am 17. November berichtete Anthropic über zwei mit Claude gelöste Probleme zum Hawking-Page-Übergang und zum modularen Bootstrap. Es geht um idealisierte theoretische Modelle, nicht um eine vollständige Theorie der Quantengravitation oder direkte Beobachtungen unseres Universums. Das Karussell durchläuft sechs Stationen: Vibe Coding mit einer Tool-Collage, Forschungsschlagzeilen, eine Artikel-Collage zur Frage nach Hard Takeoff in Coding und Engineering, eine KI-illustrierte Haushaltsutopie, der kurze Optimus-Demo-Clip aus Miami (Dezember 2025, Cybernews-Short) und zum Abschluss eine Artikel-Collage über verbleibende Arbeit in Deutschland. Destatis: 41 Minuten täglich für Mahlzeitenzubereitung und Küchenarbeit im Durchschnitt aller Personen ab 10 Jahren, einschließlich Personen ohne diese Tätigkeit am Erhebungstag. Erhebungsjahr 2022, revidiert Juni 2025. Das misst menschlichen Zeitaufwand trotz vorhandener Hilfsmittel, keine Automatisierungsquote. Bundesagentur für Arbeit: 3,36 Millionen sozialversicherungspflichtig Beschäftigte in Handwerksberufen im Juni 2025, nicht alle Beschäftigten in Handwerksunternehmen. Die 242 Tage beziehen sich auf die durchschnittliche Vakanzzeit gemeldeter Arbeitsstellen im Jahresdurchschnitt 2025. Beschäftigtenzahlen sind kein Maß für rein manuelle oder technisch nicht automatisierbare Tätigkeiten. Das Mittelstand-Digital Zentrum Chemnitz dokumentiert bei Bretschneider Verpackungen manuelles Einlegen und Entnehmen von Pappbögen an Stanzen, Bestücken von Klebemaschinen und das einzelne Einlegen jeder Schachtelecke in eine Heftmaschine. Das ist ein konkretes industrielles Praxisbeispiel, keine repräsentative Statistik und keine Aussage über den heutigen Umsetzungsstand des Betriebs; der Bericht nennt kein Veröffentlichungsdatum. Als Hintergrund ist ein Fraunhofer-IEM-Interview vom 27. August 2026 verlinkt: Bei kleinen Losgrößen und wechselnden Produkten können Anpassung, Programmierung und Tests den wirtschaftlichen Nutzen der Automatisierung aufzehren. Einfache Handgriffe bedeuten deshalb nicht automatisch einfache oder wirtschaftliche Automatisierung. Diese Beispiele begründen den Bedarf an zuverlässiger Robotik, ohne zu behaupten, dass bestehende Automatisierung fehlt. Zur Singularität: Der schematische Graph bleibt neben zwei Berichten aus 2026 über Coding und Forschungsbeschleunigung sichtbar. Die Kurve ist ein Gedankenmodell ohne Messdaten oder vorhergesagtes Datum. Die beiden Berichte zu Hardware-Entwurf stehen in der vorherigen Wissenschafts- und Engineering-Collage. Hard Takeoff bezeichnet hier die Hypothese einer sehr schnellen, sich selbst verstärkenden Fähigkeitssteigerung: bessere KI schreibt bessere Werkzeuge und unterstützt die Entwicklung noch besserer KI. Die Artikel dokumentieren Teilprozesse, keinen Nachweis eines abgeschlossenen Hard Takeoff. Anthropics Bericht (mit Update vom 18. September) nennt über 80 Prozent Claude-Anteil am übernommenen Code im Mai; Codeumfang ist kein direktes Maß für Produktivität oder Qualität. OpenAIs Bericht vom 6. September untersucht Agentennutzung im eigenen Forschungsalltag; Nutzung und Selbstauskünfte sind keine isolierte kausale Messung des gesamten Forschungsfortschritts. Im November zeigen beide Anbieter Fortschritte bei CAD, Platinen und Firmware. Bei Anthropic bauten und testeten Diode-Ingenieure die drei Prototypen; Claude war nicht an Fertigungsmaschinen oder Messgeräte angeschlossen. Geräteentwurf und zuverlässige physische Ausführung im Haushalt bleiben unterschiedliche Anforderungen. Vorwärts/zurück wechselt zunächst die Station, erst danach die Folie. Videos starten per Klick oder Leertaste/K; dieselbe Taste pausiert. S stoppt, M schaltet den Ton. Der Optimus-Clip zeigt eine kopfnahe Handbewegung und einen Sturz. Die Deutung als Abnehmen eines VR-Headsets durch einen Teleoperator ist eine Hypothese, keine bestätigte Ursache; der Operator ist nicht im Bild. Wiedergabe auf höchstens 20 Sekunden begrenzt. Video benötigt Internet; beim Folienwechsel wird es beendet. Anschließend zur Frage nach mathematischen Beweisen und dem Bügeln überleiten."
  },

  {
    "section": "Die Ausgangsfrage",
    "title": "Mathe ist leicht.\nBügeln ist schwer?",
    "lead": "Warum kann KI neue mathematische Sätze beweisen, aber noch kein Roboter bei uns zu Hause die Hemden bügeln? Und warum werden auch in Deutschland noch so viele Maschinen von Hand bestückt?",
    "points": [],
    "scene": "shirt",
    "label": "Illustrative Animation · keine Physiksimulation",
    "notes": "Die Folie beginnt mit Tisch und Hemd. Beim ersten Weiter erscheint ein Humanoider; beim zweiten wird er durch einen einfacheren Roboterarm ersetzt. Erst dann startet die kurze, choreografierte Bügelanimation: ungeschicktes Anheben, hartes Aufsetzen, hektische Bügelbewegungen und schließlich ein vom Brett geschobenes Hemd. Die schiefe Bügelbewegung dauert weniger als eine Sekunde; die gesamte Sequenz wiederholt sich automatisch alle 5,5 Sekunden. Bei reduzierter Bewegung ist sie statisch. Keine trainierte Policy oder Physiksimulation. Den Einstieg als Provokation verwenden, nicht als wörtliche Behauptung, es gebe keine bügelnden Roboter. Forschungsdemonstrationen von zuverlässiger, bezahlbarer Autonomie im Haushalt unterscheiden. An die Forschungsschlagzeilen anknüpfen: klar definierte wissenschaftliche Teilprobleme gegenüber zuverlässigem Handeln in einer offenen Alltagsumgebung."
  },

  {
    "section": "Schon 1978 beschrieben",
    "title": "Moravecs Paradoxon.",
    "lead": "Was uns leichtfällt, kann für Maschinen schwer sein.",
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
    "lead": "Die physische Welt passt nicht in eine überschaubare Liste von Zuständen und Regeln.",
    "points": [
      "Komplexität · Unzählige Dinge wirken gleichzeitig zusammen: Material, Kontakt, Reibung und Verformung.",
      "Informationsdichte · Sehen, Hören und Tasten liefern reichhaltige, vielschichtige Signale – was davon ist gerade relevant?",
      "Implizite Fähigkeiten · Wir können greifen, balancieren und bügeln, ohne jeden Handgriff als Regel formulieren zu können.",
      "Fehlende Daten · Es gibt kein Internet des Handelns",
      "Keine fertigen Spielzüge · Positionen, Kräfte und Bewegungen verändern sich kontinuierlich; eine Diskretisierung müssen wir selbst wählen."
    ],
    "scene": "shirt-reasons",
    "label": "KOMPLEXITÄT · SINNE · IMPLIZITES KÖNNEN · KONTINUIERLICHE WELT",
    "notes": "Computerspiel als anschaulichen Vergleich verwenden, nicht als Behauptung, Spiele seien grundsätzlich einfach oder hätten nur diskrete Zustände. Auch Spiele können komplexe kontinuierliche Simulationen enthalten. Der entscheidende Unterschied: Für unsere reale Aufgabe erhalten wir kein vollständiges Zustandsmodell und keinen fertig definierten Aktionsraum. Die Aussage zur Kontinuität betrifft die für Robotersteuerung relevante makroskopische Beschreibung, nicht eine metaphysische Behauptung über die fundamentale Natur der Welt. Kameras und Controller tasten diskret ab; Auflösung, Koordinaten, Zeitraster und Aktionsdarstellung sind Modellierungsentscheidungen. Implizites Können heißt, dass erfolgreiche Handlung nicht automatisch eine vollständige verbale Regelbeschreibung voraussetzt. Die Informationsdichte nicht mit erfundenen Bitraten quantifizieren. Überleitung zur Schnittstelle: Welche Beobachtungen und Ziele wählen wir aus, und wie stellen wir Aktionen dar?"
  },

  {
    "section": "Von der Lücke zum Modell",
    "title": "Anforderungen",
    "lead": "Welche Fähigkeiten muss ein Modell für verlässliche Robotersteuerung verbinden?",
    "points": [
      "Echtzeitfähigkeit · schnell genug reagieren, während die Welt sich weiter verändert.",
      "Reaktion auf Veränderungen · Abweichungen erkennen und den nächsten Schritt anpassen.",
      "Integration verschiedener Modalitäten · Kamerabilder, Sprache, Gelenkzustand und Kontakt zusammenführen.",
      "Vorausschauendes Handeln · Aktionen erzeugen und mögliche Folgen berücksichtigen.",
      "Ziele über mehrere Schritte verfolgen · Fortschritt prüfen und nach Fehlern weiterarbeiten."
    ],
    "scene": "shirt-requirements",
    "label": "ZEIT · RÜCKKOPPLUNG · MODALITÄTEN · VORHERSAGE",
    "notes": "Diese Anforderungen motivieren die folgenden Modellstrukturen. VLAs verbinden visuelle, sprachliche und Aktionsrepräsentationen; World-Action-Ansätze beziehen Vorhersagen über zukünftige Weltzustände ein. Die Anforderungen sind keine Garantie, dass eine Modellfamilie sie automatisch erfüllt. Diffusion beschreibt eine Möglichkeit, Aktionen zu erzeugen; VLA beschreibt Modalitäten; World-Action hebt Weltvorhersage hervor. Diese Ansätze können kombiniert werden. Danach zur I/O-Modellierung überleiten: Welche Eingaben liegen vor und welche Ausgaben erwarten wir?"
  },

  {
    "section": "Unser Ansatz",
    "title": "Modell",
    "layout": "interface",
    "focusGroup": null,
    "focusSection": "all",
    "showAllDetails": true,
    "lead": "Wir bauen ein Modell (Action Model), das Aktionen erzeugt auf Basis von aktuellen Zuständen und einem gewünschten Zielzustand",
    "equation": "Eingabe → Modell → Ausgabe",
    "points": [],
    "scene": "pipeline",
    "label": "DAS I/O-MODELL",
    "notes": "Von den Gründen zur Lösung: Wir beschreiben die Robotersteuerung zunächst als I/O-Modell. Welche Informationen braucht das Modell, und was muss es ausgeben? Die nächste Folie schlüsselt die Eingabe in Zustand und Ziel auf. Zustand meint hier die verfügbaren Beobachtungen beziehungsweise eine daraus abgeleitete Schätzung, keinen vollständig bekannten Weltzustand. Die interne Modellstruktur betrachten wir erst danach."
  },

  ...interfaceTour.slice(1),

  {
    layout: 'model-variants', section: 'Drei Varianten', title: 'Vom Modell zu den Varianten',
    lead: 'Drei beispielhafte Schnittstellen für die folgenden Modelle.',
    points: [], scene: 'pipeline', label: 'MODELLVARIANTEN',
    equationParts: interfaceTour.at(-1).equationParts.filter(part => !part.history).map(part => part.goal ? {...part, text:'l'} : part),
    variants: [
      {title:'Action Policy · z. B. Diffusion Policy', parts:[['P','model'],['(','plain'],['a','output','t+1'],[', …, ','plain'],['a','output','t+k'],[' | ','plain'],['o','input','t−h+1'],[', …, ','plain'],['o','input','t'],[')','plain']]},
      {title:'VLAs', parts:[['P','model'],['(','plain'],['a','output','t+1'],[', …, ','plain'],['a','output','t+k'],[' | ','plain'],['o','input','t'],[', l','input'],[')','plain']]},
      {title:'World-Action Models', parts:[['P','model'],['(','plain'],['w','output','t+1'],[', …, ','plain'],['w','output','t+k'],[', ','plain'],['a','output','t+1'],[', …, ','plain'],['a','output','t+k'],[' | ','plain'],['o','input','t'],[', ','plain'],['a','input','t'],[', l','input'],[')','plain']], marginal:true},
    ],
    notes:'Die Formeln sind vereinfachte Beispiele für Schnittstellen, keine ausschließenden Modellklassen. Die Diffusion Policy nutzt hier einen Verlauf von h Beobachtungen und erzeugt eine Aktionssequenz. o bezeichnet eine Beobachtung, w eine Zustandsrepräsentation und l eine sprachliche Zielbeschreibung. Zukünftige w können Beobachtungen, etwa Bilder, oder latente Zustände darstellen. Durch Marginalisierung über die gesamte zukünftige Zustandsfolge erhält man die Aktionsverteilung; die Zustände müssen nicht explizit ausgegeben werden. Das Integral beschreibt die kontinuierliche Variante, bei diskreten Zuständen steht eine Summe. VLAs können einzelne Aktionen oder Sequenzen erzeugen; World-Action Models können ebenfalls Sprache und VLA-Bausteine nutzen. Bei k = 0 ist die zukünftige Folge leer.',
    sources:[['Diffusion Policy · Chi et al.','https://diffusion-policy.cs.columbia.edu/'],['RT-2 · VLA','https://arxiv.org/abs/2307.15818'],['DreamZero · World Action Models','https://arxiv.org/abs/2602.15922']],
  },

  {
    "section": "Struktur 01 / Direkte Policy",
    "title": "Die Szene codieren.\nDie Aktion vorhersagen.",
    "lead": "Der einfachste Aufbau: ein Encoder für Beobachtungen und ein Ausgabemodul für Aktionen.",
    "points": [
      "Ein Bild-Encoder verdichtet visuelle Beobachtungen.",
      "Roboterzustand und Ziel fließen in die Aktionsvorhersage ein.",
      "Ein einzelner Regressionswert kann bei mehreren gültigen Lösungen problematisch sein."
    ],
    "scene": "pipeline",
    "label": "ENCODER → ZUSAMMENFÜHRUNG → AKTIONSAUSGABE",
    "notes": "Dies ist ein konzeptioneller Ausgangspunkt, keine Behauptung, alle direkten Policies seien einfache Regressionsmodelle. Wenn links und rechts gültige Wege um ein Hindernis sind, kann ihr Mittelwert mitten durch das Hindernis führen."
  },

  {
    "section": "Struktur 02 / Diffusion Policy",
    "title": "Aus Rauschen\nwird Bewegung.",
    "lead": "Eine Aktionssequenz entsteht durch schrittweises Entrauschen, bedingt auf mehrere aufeinanderfolgende Beobachtungen.",
    "points": [
      "Einen Verlauf mehrerer Beobachtungen als Eingabe nutzen und mit einer verrauschten Aktionssequenz beginnen.",
      "Daraus schrittweise eine zusammenhängende Bewegung formen.",
      "Den ersten Teil ausführen und mit neuen Beobachtungen erneut planen."
    ],
    "scene": "diffusion",
    "label": "VERRAUSCHTE AKTIONEN → ENTRAUSCHEN → BEWEGUNGSVERLAUF",
    "notes": "Die Animation ist eine schematische Interpolation, kein trainiertes Diffusionsmodell. Die beschriebene Diffusion Policy verwendet einen Beobachtungsverlauf als Bedingung für die generierte Aktionssequenz. Eine Verteilung kann mehrere gültige Verhaltensweisen abbilden. Die iterative Generierung bringt einen Zielkonflikt mit der benötigten Rechenzeit mit sich.",
    "sources": [
      [
        "Diffusion Policy · Chi et al.",
        "https://diffusion-policy.cs.columbia.edu/"
      ]
    ]
  },

  {
    "section": "Struktur 03 / Vision–Language–Action",
    "title": "Bedeutung verstehen.\nBewegung erzeugen.",
    "lead": "Ein VLA-Modell erzeugt Roboteraktionen auf Grundlage visueller Beobachtungen und sprachlicher Anweisungen.",
    "points": [
      "Vision · Was befindet sich vor dem Roboter?",
      "Language · Was bedeutet die Anweisung in dieser Situation?",
      "Action · Was soll dieser Roboter mit seinem Körper als Nächstes tun?"
    ],
    "scene": "vla",
    "label": "BILD + SPRACHE (+ ZUSTAND) → AKTIONEN",
    "notes": "RT-2 stellt Roboteraktionen als Tokens dar und wird gemeinsam auf Roboterdaten und Bild-Sprach-Daten feinabgestimmt. VLA beschreibt Modalitäten und Lernansatz, nicht einen bestimmten Aktionsdecoder. Ein VLA kann ein Diffusions- oder Flow-basiertes Ausgabemodul verwenden.",
    "sources": [
      [
        "RT-2 · Zitkovich et al.",
        "https://arxiv.org/abs/2307.15818"
      ]
    ]
  },

  {
    "section": "Struktur 04 / World-Action Model",
    "title": "Bewegung vorhersagen.\nUnd ihre Folgen.",
    "lead": "Zukünftige Beobachtungen und Aktionen gemeinsam modellieren: Wie verändert unser Handeln die Welt?",
    "points": [
      "Die aktuelle Szene und die Aufgabe als Ausgangspunkt nutzen.",
      "Gekoppelte zukünftige Video- und Aktionssequenzen erzeugen.",
      "Die vorhergesagten Aktionen in einem Regelkreis ausführen."
    ],
    "scene": "world",
    "label": "AKTUELLE WELT → ZUKÜNFTIGE BEOBACHTUNGEN + AKTIONEN",
    "notes": "DreamZero ist ein konkretes Beispiel auf Basis eines vortrainierten Video-Diffusionsmodells. Gemeinsame Vorhersage bedeutet nicht automatisch explizite Suche oder modellprädiktive Planung. Ein plausibles Video garantiert keine physikalische Korrektheit.",
    "sources": [
      [
        "DreamZero · World Action Models are Zero-shot Policies",
        "https://arxiv.org/abs/2602.15922"
      ]
    ]
  },

  {
    "section": "Die Strukturen einordnen",
    "title": "Mehrere Achsen.\nKeine festen Schubladen.",
    "lead": "Drei Fragen helfen dabei, ein neues Robotermodell einzuordnen.",
    "points": [
      "Konditionierung · Bilder, Sprache, Zustand, Verlauf?",
      "Aktionserzeugung · Regression, Tokens, Diffusion, Flow?",
      "Vorhersageziel · nur Aktionen oder auch zukünftige Beobachtungen?"
    ],
    "scene": "vla",
    "label": "MODALITÄTEN × ERZEUGUNGSVERFAHREN × VORHERSAGEZIEL",
    "notes": "Diffusion Policies, VLAs und World-Action Models nicht als gegenseitig ausschließende Kategorien darstellen. Ein sprachgesteuertes World-Action Model kann Diffusion verwenden. Die Architektur allein bestimmt nicht die Leistungsfähigkeit."
  },

  {
    "section": "Zurück zum Hemd",
    "title": "Ein besseres Modell\nist ein Teil der Antwort.",
    "lead": "Zuverlässige Roboter im Haushalt brauchen ein funktionierendes Gesamtsystem.",
    "points": [
      "Daten zu verschiedenen Stoffen, Falten, Fehlern und deren Behebung.",
      "Hardware und Sensorik für Kontakt und Verformung.",
      "Bewertung vollständiger Aufgaben statt nur überzeugender Videoclips."
    ],
    "scene": "shirt",
    "label": "GENERALISIERUNG + RÜCKKOPPLUNG + FEHLERBEHEBUNG",
    "notes": "Zur Ausgangsfrage zurückkehren: Sprachverständnis und Schlussfolgern helfen. Kontakt, unvollständige Beobachtungen und das Beheben von Fehlern bleiben entscheidend. Keine unbelegten Behauptungen darüber aufstellen, welche Modellfamilie die Haushaltsrobotik lösen wird."
  },

  {
    "layout": "local-demo",
    "section": "Ein Gegenversuch",
    "title": "Stimmt das überhaupt?",
    "lead": "Was passiert, wenn wir ein Modell wie Astra einfach bitten, den Roboter zu steuern?",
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
          "observation": "Das scheint sogar zu gehen!",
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
          "observation": "5-mal schneller.",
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
    "section": "Diskussion",
    "title": "Von „Was ist wahr?“\nzu „Was passiert dann?“",
    "lead": "Die gemeinsame Schnittstelle: Beobachtungen rein, Aktionen raus. Die Modellstruktur bestimmt die Verbindung dazwischen.",
    "points": [
      "Was müsste ein Roboter können, damit ihr ihm euer Lieblingshemd anvertraut?"
    ],
    "scene": "arm",
    "label": "ROBOTERSTEUERUNG / FRAGEN",
    "notes": "Fragen zu Repräsentationen, Rückkopplung, Daten und Bewertung einladen. Alle 3D-Szenen dieser Präsentation dienen der Veranschaulichung; sie sind weder physikalische Simulationen noch Modellergebnisse."
  },
];

export function indexFromHash(hash, count) {
  const value = /^#([1-9]\d*)$/.exec(hash);
  return value ? Math.min(Number(value[1]) - 1, count - 1) : 0;
}
