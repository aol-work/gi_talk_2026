// Texte bearbeiten: normale Strings, KEIN HTML. \n erzeugt einen Zeilenumbruch.
// Platzhalter wie {title} oder {seconds} bitte beibehalten.
// Folien + Notizen: slides.js. Modalitäten + Kameratexte: interface-tour.js.

// ── Kopfzeile und Bedienelemente ─────────────────────────────────────────────
export const uiText = {
  pageTitle: "Let's get physical: Wie KI einen Körper bekommt",
  author: 'Alex Oldemeier',
  brandSuffix: "/ Let's get physical",
  logoAlt: 'Formove',
  overview: 'Folien',
  overviewTitle: 'Der Weg zur Robotersteuerung',
  closeOverview: 'Folienübersicht schließen',
  notes: 'Notizen',
  fullscreen: 'Vollbild',
  previous: 'Vorherige Folie',
  next: 'Nächste Folie',
  sceneLabel: 'Schematische 3D-Darstellung zur Robotersteuerung',
  webglFallback: 'Die 3D-Darstellung ist nicht verfügbar. Folientexte und Navigation stehen weiterhin zur Verfügung.',
  documentTitle: '{number}. {title} — Robotersteuerung',
  interfaceLabel: 'Eingabe, Ziel und Ausgabe',
  cameraPicker: 'Kameraposition auswählen',
  depthCamera: 'Tiefe / IR',
  projection: '2D · Bildfläche (u, v)',
  projectionLabel: 'Projizierte Ansicht der externen Kamera',
  fallingWord: 'Robotern', // Bei Änderung der Überschrift ggf. mit anpassen.
};

// ── Karussell: Überschriften, Bildunterschriften und Alternativtexte ──────────
export const carouselText = {
  label: 'Von Beweisen zum Körper',
  role: 'Karussell',
  picker: 'Station auswählen',
  cardLabel: '{number} von {total}: {title}',
  zoomStatus: ' · Zoom {depth}/{total} · → hinein / ← zurück',
  portraitUnavailable: 'Porträt benötigt Internet',
  formulas: ['‖pᵢ − pⱼ‖ = 1', 'u(n) ≥ n¹⁺δ', 'δ > 0', 'pᵢ ∈ ℝ²', '∀ N ∃ n ≥ N'],

  vibe: {
    nav: 'Vibe Coding',
    label: 'Vibe Coding',
    heading: 'Coding is solved',
    tag: 'Diese Folien? Auch vibegecodet.',
    prompt: '„Vibecode eine Folie darüber,\ndass diese Folien vibegecodet sind.“',
    hint: 'Du schaust gerade auf das Ergebnis.',
    caption: 'Eine Folie über eine Folie über eine Folie …',
    imageAlt: 'Miniatur dieser Präsentationsfolie, die dieselbe Miniatur vier weitere Male in sich enthält.',
  },
  proof: {
    nav: 'Beweis',
    label: 'Mathematischer Beweis',
    heading: '80 Jahre Vermutung. Ein Gegenbeweis.',
    imageAlt: 'Illustration: 16 Gitterpunkte mit 24 gleich langen Verbindungen. Gezählt werden Punktpaare mit Abstand eins.',
    question: 'Wie viele Punktpaare haben Abstand 1?',
    caption: 'OpenAI · Einheitsabstandsproblem · Mai 2026',
    sourceLabel: 'Erdős-Vermutung widerlegt · laut OpenAI extern geprüft ↗',
    sourceUrl: 'https://openai.com/index/model-disproves-discrete-geometry-conjecture/',
    credit: 'Illustration der Fragestellung, nicht der neuen Konstruktion.',
  },
  singularity: {
    nav: 'Singularität',
    label: 'Technologische Singularität',
    heading: 'Und dann: Singularität?',
    imageAlt: 'Schematische Kurve: technologischer Fortschritt beschleunigt sich bis zu einer markierten Prognosegrenze. Danach ein Fragezeichen. Keine Messdaten und kein vorhergesagtes Datum.',
    portraitAlt: 'John von Neumann, historisches Porträt aus Los Alamos',
    name: 'John von Neumann',
    caption: 'Frühe Begriffsverwendung\nüberliefert von Ulam, 1958',
    caveat: 'Gedankenmodell, keine Prognose · ',
    sourceLabel: 'KI-bezogene Singularität: Vernor Vinge, 1993 ↗',
    sourceUrl: 'https://frc.ri.cmu.edu/~hpm/book98/com.ch1/vinge.singularity.html',
    credit: 'Foto: Los Alamos National Laboratory · ',
    licenseLabel: 'Bildquelle und Nutzungshinweis ↗',
  },
  utopia: {
    nav: 'Wahrnehmung',
    label: 'Utopie',
    heading: 'Wahrnehmung',
    imageAlt: 'Ein freundlicher Roboter bügelt ein blaues Hemd in einem sonnigen Zuhause.',
    credit: 'Utopie · KI-generierte Illustration, keine Robotik-Demonstration',
  },
  optimus: { nav: 'Tesla', label: 'Optimus', heading: 'Realität' },
  aidol: { nav: 'AIDOL', label: 'AIDOL', heading: 'Realität: AIDOL' },
  breakfast: { nav: 'Roboterarm', label: 'Frühstück mit Roboterarm', heading: 'Realität: Roboterarm' },
};

// Reihenfolge der Karussellstationen; Layout-IDs bitte nicht umbenennen.
export const carouselOrder = ['vibe', 'proof', 'singularity', 'utopia', 'optimus', 'aidol', 'breakfast'];

// ── Videos: Texte, Quellen und Zeitmarken ────────────────────────────────────
export const videoMedia = {
  optimus: {
    id: 'ZKHJH2QW9yQ',
    title: 'Tesla Optimus – kurzer Demo-Clip aus Miami',
    credit: 'Cybernews / Publikumsaufnahme · Miami 2025 · Teleoperation nicht bestätigt',
    prompt: 'Teleoperation?',
    end: 20,
  },
  aidol: {
    id: 'WVKxw72vlmo',
    title: 'AIDOL – russischer Humanoid stolpert beim Bühnendebüt',
    credit: 'Euronews · AIDOL, Moskau · November 2025',
    prompt: 'AIDOL: Auftritt mit Stolpern',
    end: 24,
    fallAt: 18, // Sekunden im Originalvideo.
    fallScope: 'all',
  },
  breakfast: {
    id: 'E2evC2xTNWg',
    title: 'The Breakfast Machine – Simone Giertz',
    credit: 'Simone Giertz · uArm-Frühstücksmaschine · 2015 · humorvolles DIY-Projekt',
    prompt: 'Frühstück mit Roboterarm',
    end: 30,
    fallScope: 'none',
  },
};

// ── Videosteuerung und Meldungen ─────────────────────────────────────────────
export const videoText = {
  timeout: 'YouTube lädt nicht. Internetverbindung prüfen.',
  unavailable: 'YouTube nicht erreichbar.',
  stop: 'Stopp · S',
  mute: 'Ton aus · M',
  unmute: 'Ton an · M',
  replay: 'Erneut abspielen · Leertaste / K',
  pause: 'Pause · Leertaste / K',
  play: 'Abspielen · Leertaste / K',
  playLabel: '{title} abspielen',
  previewHint: '▶ Leertaste zum Starten · max. {seconds} Sek. · Internet',
  loading: 'Video lädt …',
  error: 'Video nicht verfügbar. Originalquelle unten öffnen.',
  autoplayBlocked: 'Zum Starten erneut Leertaste drücken.',
};

// ── Beschriftungen in den lokalen SVG-Grafiken ───────────────────────────────
export const diagramText = {
  unitDistance: {unit:'1',points:'16 Punkte',pairs:'24 Paare',same:'Immer derselbe',distance:'Abstand.'},
  singularity: {
    title:'Technologische Singularität als Gedankenmodell',
    description:'Eine immer steiler werdende Kurve nähert sich einer Prognosegrenze. Die Zukunft dahinter bleibt offen. Schematisch, ohne Daten oder Datum.',
    time:'Zeit →',progress:'Technologischer Fortschritt',acceleration:'Beschleunigung',unknown:'?',after:'Danach?',limit:'Prognosegrenze',caveat:'Qualitative Skizze · keine Messdaten · kein Datum',
  },
};
