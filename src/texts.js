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
  interfaceLabel: 'Eingabe mit Zustand und Ziel; Ausgabe mit Aktionen und optionalem Folgezustand',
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
  portraitUnavailable: 'Porträt benötigt Internet',
  formulas: ['‖pᵢ − pⱼ‖ = 1', 'u(n) ≥ n¹⁺δ', 'δ > 0', 'pᵢ ∈ ℝ²', '∀ N ∃ n ≥ N'],

  vibe: {
    nav: 'Vibe Coding',
    label: 'Vibe Coding',
    heading: 'Coding is solved',
    tag: 'Diese Folien? Auch vibegecodet.',
    imageAlt: 'Collage aus Symbolen für Claude Code, Codex, Cursor, Pi, Hermes und Grok Bot.',
    tools: [
      {id:'claude', name:'Claude Code'},
      {id:'codex', name:'Codex'},
      {id:'cursor', name:'Cursor'},
      {id:'pi', name:'Pi'},
      {id:'hermes', name:'Hermes'},
      {id:'grok', name:'Grok Bot'},
    ],
  },
  proof: {
    nav: 'Forschung',
    label: 'Frontier-Forschung 2026',
    heading: 'Wissenschaft, Ingenieurswesen, und "die Kreativen" kommen als nächstes',
    imageAlt: 'Artikel-Collage zu Wissenschaft, Ingenieurswesen und Animation im Jahr 2026.',
    credit: 'Forschung und Kreativbranche 2026 · Berichte auf Deutsch zusammengefasst',
    articleLabel: 'Artikel ↗',
    researchLabel: 'Forschungsquelle ↗',
    articles: [
      {
        field: 'Mathematik', outlet: 'Alpöge & Claude', date: '20.11.2026',
        headline: 'Riemann-Vermutung: Beweis mit Claude',
        detail: 'Lean- und Mathlib-Community bestätigt den formalen Beweis.',
        url: 'https://alpo.ge/remark.pdf',
        research: 'https://leanprover-community.github.io/blog/posts/riemann-hypothesis/',
      },
      {
        field: 'Animation', outlet: 'Adobe', date: '30.01.2026',
        headline: '„Wink“: Animationsfilm mit generativer KI',
        detail: 'Momo Wang verbindet klassische Filmarbeit mit KI für Bilder, Video und Stimmen.',
        url: 'https://blog.adobe.com/en/publish/2026/01/30/sundance-dispatch-expanding-creative-expression-filmmaking-generative-ai',
      },
      {
        field: 'Biologie', outlet: 'Anthropic', date: '04.11.2026',
        headline: 'Mit Claude eine neue Proteinstruktur entschlüsseln',
        detail: 'Claude unterstützt die 3D-Aufklärung einer phagenkodierten Proteinhülle.',
        url: 'https://www.anthropic.com/research/investigating-vault-particles-with-claude',
      },
      {
        field: 'Informatik', outlet: 'OpenAI', date: '26.10.2026',
        headline: 'KI rüttelt an den Grenzen effizienter Berechnung',
        detail: 'OpenAI meldet eine Widerlegung der Exponential Time Hypothesis.',
        url: 'https://openai.com/index/building-scientific-understanding-with-academic-communities/',
      },
      {
        field: 'Physik', outlet: 'Anthropic', date: '17.11.2026',
        headline: 'Claude löst zwei offene Probleme zu schwarzen Löchern',
        detail: 'Neue Resultate in theoretischen Modellen der Quantengravitation.',
        url: 'https://www.anthropic.com/research/claude-black-hole-physics',
      },
      {
        field: 'Engineering', outlet: 'OpenAI', date: '03.11.2026',
        headline: 'Vom Prompt zu Gehäuse, Platine und Software',
        detail: 'Astra entwirft ein Gerät; Codex unterstützt CAD und Simulation.',
        url: 'https://openai.com/index/accelerating-engineering-for-the-physical-world/',
      },
      {
        field: 'Elektronik', outlet: 'Anthropic', date: '09.11.2026',
        headline: 'Claude entwirft funktionierende Elektronik-Prototypen',
        detail: 'Drei Geräte aus kurzen Prompts. Menschen bauen und testen sie.',
        url: 'https://www.anthropic.com/research/claude-electronics-design',
      },
    ],
  },
  singularity: {
    nav: 'Singularität',
    label: 'Technologische Singularität',
    heading: 'Sind wir schon in der Singularität?',
    imageAlt: 'Singularitätsgraph neben Artikeln über Coding und rekursive Selbstverbesserung.',
    graphAlt: 'Schematische Beschleunigungskurve mit offener Zukunft hinter einer Prognosegrenze. Keine Messdaten oder Vorhersage.',
    credit: 'Hard Takeoff? · Beschleunigung ist sichtbar; eine Singularität bleibt eine offene Frage.',
    articleLabel: 'Artikel ↗',
    researchLabel: 'Forschungsquelle ↗',
    articles: [
      {
        field: 'Coding → bessere KI', outlet: 'Anthropic', date: 'Update 18.09.2026',
        headline: 'Wenn KI an ihrer nächsten Generation mitbaut',
        detail: 'Claude schreibt laut Anthropic bereits im Mai über 80 % des übernommenen Codes.',
        url: 'https://www.anthropic.com/institute/recursive-self-improvement',
      },
      {
        field: 'KI-Forschung', outlet: 'OpenAI', date: '06.09.2026',
        headline: 'Coding-Agenten beschleunigen die KI-Forschung',
        detail: 'OpenAI untersucht den Einsatz von Agenten im eigenen Forschungsalltag.',
        url: 'https://openai.com/index/research-acceleration-view-inside-openai/',
      },
    ],
  },
  utopia: {
    nav: 'Wahrnehmung',
    label: 'Utopie',
    heading: 'Warum sind wir dann noch nicht hier?',
    imageAlt: 'Ein freundlicher Roboter bügelt ein blaues Hemd in einem sonnigen Zuhause.',
    credit: 'Utopie · KI-generierte Illustration, keine Robotik-Demonstration',
  },
  optimus: { nav: 'Tesla', label: 'Optimus', heading: 'Realität: Tesla (Beispiel)' },
  work: {
    nav: 'Echte Arbeit',
    label: 'Manuelle Arbeit in Deutschland',
    heading: 'Und wer macht die Arbeit in der echten Welt?',
    imageAlt: 'Drei Artikel zu Küchenarbeit, Handwerk und manuellen Handgriffen im industriellen Mittelstand.',
    credit: 'Deutschland · Arbeitsaufwand und Beschäftigung, keine Quote nicht automatisierter Aufgaben',
    articleLabel: 'Quelle ↗',
    researchLabel: 'Hintergrund ↗',
    articles: [
      {
        field: 'Industrieller Mittelstand', outlet: 'Mittelstand-Digital Zentrum Chemnitz', date: 'Praxisbeispiel',
        headline: 'Pappe einlegen. Maschine bestücken. Von Hand.',
        detail: 'Bretschneider Verpackungen: Der Praxisbericht zeigt manuelle Handgriffe an Stanz- und Klebemaschinen.',
        url: 'https://digitalzentrum-chemnitz.de/wissen/mit-automatisierung-dem-fachkraeftemangel-entgegenwirken/',
        research: 'https://www.iem.fraunhofer.de/de/newsroom/presse-und-news/agentische-ki-kann-robotik-fuer-den-mittelstand-wirtschaftlicher-machen.html',
      },
      {
        field: 'Kochen und Küchenarbeit', outlet: 'Destatis', date: 'Daten 2022 · revidiert 2025',
        headline: '41 Minuten. Jeden Tag.',
        detail: 'So viel Zeit verbringen Menschen ab 10 Jahren in Deutschland durchschnittlich mit Kochen und Küchenarbeit – trotz Haushaltsgeräten.',
        url: 'https://www.destatis.de/DE/Themen/Gesellschaft-Umwelt/Einkommen-Konsum-Lebensbedingungen/Zeitverwendung/Tabellen/aktivitaeten-haushaltsfuehrung-geschlecht-zve.html',
      },
      {
        field: 'Handwerk', outlet: 'Bundesagentur für Arbeit', date: 'Daten 2025',
        headline: '3,36 Millionen Menschen im Handwerk',
        detail: 'Sozialversicherungspflichtig in Handwerksberufen beschäftigt. Gemeldete Stellen: im Mittel 242 Tage unbesetzt.',
        url: 'https://statistik.arbeitsagentur.de/DE/Statischer-Content/Statistiken/Themen-im-Fokus/Berufe/Online-KV/Arbeits-und-Ausbildungsmarkt-im-Handwerk.html?nn=20028',
      },
    ],
  },
};

// Reihenfolge der Karussellstationen; Layout-IDs bitte nicht umbenennen.
export const carouselOrder = ['vibe', 'proof', 'singularity', 'utopia', 'optimus', 'work'];

// ── Videos: Texte, Quellen und Zeitmarken ────────────────────────────────────
export const videoMedia = {
  optimus: {
    id: 'ZKHJH2QW9yQ',
    src: '/assets/tesla-optimus-miami.mp4',
    poster: '/assets/tesla-optimus-miami.jpg',
    title: 'Tesla Optimus – kurzer Demo-Clip aus Miami',
    credit: 'Cybernews / Publikumsaufnahme · Miami 2025 · Teleoperation nicht bestätigt',
    prompt: 'Teleoperation?',
    end: 20,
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
  error: 'Das lokale Video konnte nicht geladen werden.',
  autoplayBlocked: 'Zum Starten erneut Leertaste drücken.',
};

// ── Beschriftungen in den lokalen SVG-Grafiken ───────────────────────────────
export const diagramText = {
  middleware:'Middleware',
  inputMiddleware:'Eingabe-Middleware',
  inputMiddlewareDetail:'Bereitet Kamerabilder und Roboterzustand für das Modell auf.',
  controller:'Middleware',
  controllerDetail:'Übersetzt die Modellausgabe in Befehle für den roboterinternen Controller oder Motorbus.',
  rosLabel:'ROS 2',
  safety:'Sicherheitslayer',
  safetyDetail:'Prüft und begrenzt Befehle vor der Ausführung.',
  unitDistance: {unit:'1',points:'16 Punkte',pairs:'24 Paare',same:'Immer derselbe',distance:'Abstand.'},
  singularity: {
    title:'Technologische Singularität als Gedankenmodell',
    description:'Eine immer steiler werdende Kurve nähert sich einer Prognosegrenze. Die Zukunft dahinter bleibt offen. Schematisch, ohne Daten oder Datum.',
    time:'Zeit →',progress:'Technologischer Fortschritt',acceleration:'Beschleunigung',unknown:'?',after:'Danach?',limit:'Prognosegrenze',caveat:'Qualitative Skizze · keine Messdaten · kein Datum',
  },
};

// ── Lokale Videodemo ────────────────────────────────────────────────────────
export const localDemoText = {
  carouselLabel: 'Astra steuert den Roboter: zwei Versuche',
  carouselRole: 'Karussell',
  attemptPicker: 'Versuch auswählen',
  attemptStatus: '{number} / {total} · {label}',
  arrowReplayHint: '→ Video wiederholen · danach weiter',
  promptLabel: 'Prompt',
  play: 'Abspielen · Leertaste / K',
  pause: 'Pause · Leertaste / K',
  replay: 'Erneut abspielen · Leertaste / K',
  stop: 'Stopp · S',
  error: 'Das Video konnte nicht geladen werden.',
  openVideo: 'Videodatei öffnen ↗',
  playError: 'Wiedergabe nicht möglich. Bitte erneut starten oder die Videodatei öffnen.',
};
