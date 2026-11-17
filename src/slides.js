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
    "notes": "Einstieg mit Vibe Coding: eine Idee in Alltagssprache beschreiben, den generierten Code ausprobieren und per Feedback ändern. Die Folienminiatur zeigt dasselbe Layout rekursiv. Vier Vorwärtsschritte zoomen in die Miniatur; rückwärts werden sie rückgängig gemacht. Danach berichtet OpenAI am 20. Mai 2026 über einen Gegenbeweis zur Erdős-Vermutung zum Einheitsabstandsproblem. Für unendlich viele n gibt es Konfigurationen mit mindestens n^(1+δ) Einheitsabständen für ein festes δ > 0. Die Grafik illustriert nur die Fragestellung anhand eines kleinen Gitters, nicht die neue Konstruktion. Laut OpenAI haben externe Mathematiker den Beweis geprüft. Das Karussell durchläuft sieben Stationen: Vibe Coding mit rekursiver Folienminiatur, Mathematik, eine qualitative Singularitätsgrafik mit John von Neumann, eine KI-illustrierte Haushaltsutopie, der kurze Optimus-Demo-Clip aus Miami (Dezember 2025, Cybernews-Short) AIDOL beim Bühnendebüt in Moskau (Euronews, November 2025) und zum Abschluss Simone Giertz mit ihrer Frühstücksmaschine (2015). Die Frühstücksmaschine nutzt einen uArm und dient als humorvolle Überleitung von Humanoiden zu Roboterarmen. Bewusstes DIY-Unterhaltungsprojekt, kein Benchmark moderner Robotersteuerung. Auch Arme müssen Wahrnehmung, Greifen, Dosieren und Kontakt koordinieren. Bei AIDOL fällt die gesamte Überschrift. Der vorläufige Auslöser liegt bei Sekunde 18 und muss vor dem Vortrag im Video geprüft werden. Die Aufnahme zeigt einen einzelnen Fehlversuch und erlaubt keine generelle Aussage über die Fähigkeiten des Systems oder die Ursache des Sturzes. Zur Singularität: Die frühe Begriffsverwendung bei John von Neumann ist durch Ulams Nachruf von 1958 überliefert; Vinge formuliert 1993 die KI-bezogene Variante und verweist auf von Neumann. Keinen alleinigen Erfinder behaupten. Die Kurve ist ein Gedankenmodell ohne Messwerte oder Datum, keine Vorhersage und kein Ergebnis des mathematischen Beweises. Vorwärts/zurück wechselt zunächst die Station, erst danach die Folie. Videos starten per Klick oder Leertaste/K; dieselbe Taste pausiert. S stoppt, M schaltet den Ton. Der Optimus-Clip zeigt eine kopfnahe Handbewegung und einen Sturz. Die Deutung als Abnehmen eines VR-Headsets durch einen Teleoperator ist eine Hypothese, keine bestätigte Ursache; der Operator ist nicht im Bild. Wiedergabe auf höchstens 20 Sekunden begrenzt. Video benötigt Internet; beim Folienwechsel wird es beendet. Anschließend zur Frage nach mathematischen Beweisen und dem Bügeln überleiten."
  },

  {
    "section": "Die Ausgangsfrage",
    "title": "Beweise sind schwer.\nBügeln noch schwerer?",
    "lead": "Warum kann KI neue mathematische Sätze beweisen, aber noch kein Roboter bei uns zu Hause die Hemden bügeln?",
    "points": [],
    "scene": "shirt",
    "label": "01 / Eine überraschend schwierige Alltagsaufgabe",
    "notes": "Den Einstieg als Provokation verwenden, nicht als wörtliche Behauptung, es gebe keine bügelnden Roboter. Forschungsdemonstrationen von zuverlässiger, bezahlbarer Autonomie im Haushalt unterscheiden. Das vorherige Einheitsabstandsbeispiel verwenden; den präzisen widerlegten asymptotischen Zusammenhang nicht mit einer vollständigen Bestimmung des Maximums verwechseln."
  },

  {
    "section": "Warum Alltag so schwer ist",
    "title": "Moravecs Paradoxon.",
    "lead": "Was uns mühelos erscheint, kann für Maschinen besonders schwer sein.",
    "points": [
      "Rechnen und formale Regeln lassen sich oft leichter automatisieren, als unsere Intuition vermuten lässt.",
      "Sehen, Greifen und Gleichgewicht wirken selbstverständlich – dahinter steckt komplexes sensomotorisches Können."
    ],
    "scene": "shirt",
    "label": "SEHEN · GREIFEN · HANDELN / FÜR UNS SELBSTVERSTÄNDLICH",
    "notes": "Direkt an die Frage nach Beweisen und Bügeln anschließen: Menschlich empfundene Schwierigkeit ist kein verlässlicher Maßstab für den Aufwand der Automatisierung. Moravec beschreibt schon 1978 den Kontrast zwischen Erfolgen in formalen Aufgaben und Schwierigkeiten mit scheinbar natürlichen Fähigkeiten. Die Abbildung überträgt diese historische Beobachtung auf das Hemd; sie ist keine empirische Rangliste heutiger Modelle. Das Paradoxon ist eine Beobachtung, kein Unmöglichkeitssatz: Es besagt weder, dass alle Mathematik leicht ist, noch dass Roboter Wahrnehmung und Geschicklichkeit niemals beherrschen. Als Erklärung wird häufig die lange evolutionäre Entwicklung sensomotorischer Fähigkeiten angeführt. Anschließend konkretisieren: Unsicherheit, Kontakt, Verformung und Rückkopplung.",
    "sources": [
      [
        "Hans Moravec · Primärtext, 1978",
        "https://frc.ri.cmu.edu/~hpm/project.archive/general.articles/1978/analog.1978.html"
      ]
    ]
  },

  {
    "section": "Die Lücke",
    "title": "Die Welt ist kein\nComputerspiel.",
    "lead": "Die physische Welt passt nicht in eine überschaubare Liste von Zuständen und Regeln.",
    "points": [
      "Komplexität · Unzählige Dinge wirken gleichzeitig zusammen: Material, Kontakt, Reibung und Verformung.",
      "Informationsdichte · Sehen, Hören und Tasten liefern reichhaltige, vielschichtige Signale – was davon ist gerade relevant?",
      "Implizite Fähigkeiten · Wir können greifen, balancieren und bügeln, ohne jeden Handgriff als Regel formulieren zu können.",
      "Keine fertigen Spielzüge · Positionen, Kräfte und Bewegungen verändern sich kontinuierlich; eine Diskretisierung müssen wir selbst wählen."
    ],
    "scene": "shirt",
    "label": "KOMPLEXITÄT · SINNE · IMPLIZITES KÖNNEN · KONTINUIERLICHE WELT",
    "notes": "Computerspiel als anschaulichen Vergleich verwenden, nicht als Behauptung, Spiele seien grundsätzlich einfach oder hätten nur diskrete Zustände. Auch Spiele können komplexe kontinuierliche Simulationen enthalten. Der entscheidende Unterschied: Für unsere reale Aufgabe erhalten wir kein vollständiges Zustandsmodell und keinen fertig definierten Aktionsraum. Die Aussage zur Kontinuität betrifft die für Robotersteuerung relevante makroskopische Beschreibung, nicht eine metaphysische Behauptung über die fundamentale Natur der Welt. Kameras und Controller tasten diskret ab; Auflösung, Koordinaten, Zeitraster und Aktionsdarstellung sind Modellierungsentscheidungen. Implizites Können heißt, dass erfolgreiche Handlung nicht automatisch eine vollständige verbale Regelbeschreibung voraussetzt. Die Informationsdichte nicht mit erfundenen Bitraten quantifizieren. Überleitung zur Schnittstelle: Welche Beobachtungen und Ziele wählen wir aus, und wie stellen wir Aktionen dar?"
  },

  ...interfaceTour,

  {
    "section": "Die Schnittstelle",
    "title": "Was heißt konkret:\n„Bügle das Hemd“?",
    "lead": "Die Modellausgabe muss zu einer ausführbaren Steuerungsschnittstelle passen.",
    "points": [
      "Gelenk-Sollwerte · gewünschte Positionen oder Geschwindigkeiten",
      "Endeffektor-Sollwerte · Position, Orientierung und Greiferbefehl",
      "Drehmomentbefehle · ebenfalls möglich, aber mit anderer Regelungsaufgabe"
    ],
    "scene": "arm",
    "label": "AUFGABE → BEWEGUNGSZIELE → UNTERLAGERTER REGLER",
    "notes": "Für die folgenden Beispiele eine konkrete Aktionskonvention wählen: kartesische Poseänderungen plus Greiferbefehl. Einheiten, Bezugskoordinatensystem, Steuerungsfrequenz und Grenzen angeben. Gelernte Policies arbeiten häufig oberhalb schnellerer, unterlagerter Regler."
  },

  {
    "section": "Der Regelkreis",
    "title": "Vorausplanen. Handeln.\nNeu hinschauen.",
    "lead": "Lange Pläne treffen auf eine veränderliche Welt. Rückkopplung hält die Policy auf Kurs.",
    "points": [
      "Die aktuelle Szene und den Roboterzustand beobachten.",
      "Eine Sequenz zukünftiger Aktionen vorhersagen.",
      "Den ersten Teil ausführen, dann erneut beobachten und planen."
    ],
    "scene": "loop",
    "label": "GLEITENDER HORIZONT / vorhergesagt ≠ vollständig ausgeführt",
    "notes": "Vorhersagehorizont und Ausführungshorizont sind getrennte Entscheidungen. Mehr Aktionen am Stück auszuführen verteilt den Inferenzaufwand auf mehr Schritte, verzögert aber die Rückkopplung. Das Diagramm ist schematisch; der Arm wird nicht durch eine gelernte Policy gesteuert.",
    "sources": [
      [
        "Diffusion Policy",
        "https://diffusion-policy.cs.columbia.edu/"
      ]
    ]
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
    "lead": "Eine Aktionssequenz entsteht durch schrittweises Entrauschen, bedingt auf die Beobachtungen.",
    "points": [
      "Mit einer verrauschten Aktionssequenz beginnen.",
      "Daraus schrittweise eine zusammenhängende Bewegung formen.",
      "Den ersten Teil ausführen und mit neuen Beobachtungen erneut planen."
    ],
    "scene": "diffusion",
    "label": "VERRAUSCHTE AKTIONEN → ENTRAUSCHEN → BEWEGUNGSVERLAUF",
    "notes": "Die Animation ist eine schematische Interpolation, kein trainiertes Diffusionsmodell. Eine Verteilung kann mehrere gültige Verhaltensweisen abbilden. Die iterative Generierung bringt einen Zielkonflikt mit der benötigten Rechenzeit mit sich.",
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
