// Zusammenhängender Durchgang; jede Station ist auch direkt als Folie erreichbar.
export const interfaceGroups = [
  {id:'input', title:'Eingabe', sections:[
    {id:'state', title:'Ist-Zustand', example:'z. B. aktuelles Kamerabild und Gelenkwinkel θ₀, θ₁, …', words:['Bilder', '3D-Eingabe', 'Gelenkzustand', 'Endeffektorposition', 'Werkzeug-Zustand', 'Kraft/Drehmoment', 'Tastsinn', 'Verlauf']},
    {id:'goal', title:'Zielzustand', example:'z.B. Sprachliche Beschreibung des Ziels: „Greife das Bügeleisen.“', words:['Sprache', 'Zielbild', 'Task Demonstrationen']},
  ]},
  {id:'model', title:'Modell', color:'model', words:[]},
  {id:'output', title:'Ausgabe', color:'output', example:'Nächste Zustände · z. B. nächste Gelenkwinkel θ₀, θ₁, …', words:['Aktion', 'Action-Chunk', 'Nächster Weltzustand']},
];
export const cameraViews = [
  {name:'Externe Kamera', position:[-2.7,2.7,2.2], eye:[6,4.4,7.4], target:[0,.3,0], detail:'Überblick über Tisch, Objekt und Roboter. Der Blick bleibt fest, während der Roboter sich bewegt.'},
  {name:'Wrist-Kamera', position:[.7,.85,.6], eye:[4.4,2.7,5.1], target:[.2,.5,.3], detail:'Direkt am Handgelenk: nah am Kontakt, mitbewegter Blick. Der Greifer kann Teile des Bildes verdecken.'},
  {name:'Kopfkamera', position:[0,2.75,-1.5], eye:[4.8,3.5,5.7], target:[0,1,-.5], detail:'Am Kopf: ein Blick aus der Perspektive des Roboters. Kopfbewegungen ändern den Bildausschnitt.'},
  {name:'Torsokamera', position:[0,1.65,-1.25], eye:[4.8,2.6,5.8], target:[0,.9,-.4], detail:'Am Oberkörper: beobachtet den Arbeitsraum vor dem Roboter. Arme und Hände können die Sicht verdecken.'},
  {name:'Tiefenkamera', position:[-2.7,2.7,2.2], eye:[6,4.4,7.4], target:[0,.3,0], detail:'Zusätzlich zur Farbe: Entfernung pro Pixel. Hier als aktive Infrarot-Tiefenkamera an der externen Position gezeigt.'},
];
const base = {section:'Die Schnittstelle',scene:'pipeline',layout:'interface',label:'EINGABE: ZUSTAND + ZIEL → MODELL → AUSGABE: AKTION / NÄCHSTER WELTZUSTAND',points:['Schematische Darstellung der Modellschnittstelle.']};
function step(group, word, title, lead, notes = '') {
  return {...base,focusGroup:group === 'state' || group === 'goal' ? 'input' : group,focusSection:['state','goal'].includes(group) ? group : null,focusWord:word,title,lead,notes:notes || lead};
}
export const inputSteps = [
  {section:'state',word:null},
  {section:'state',word:'Bilder'},
  ...cameraViews.map((camera,index)=>({section:'state',word:'Bilder',camera:index,detail:camera.detail})),
  {section:'state',word:'3D-Eingabe'},
  ...['Punktwolke','NeRF / Gaussian Splats','3D-Mesh','Strukturierte Szene'].map(representation=>({section:'state',word:'3D-Eingabe',representation})),
  ...['Gelenkzustand','Endeffektorposition','Werkzeug-Zustand','Kraft/Drehmoment','Tastsinn','Verlauf'].map(word=>({section:'state',word})),
  {section:'goal',word:null},
  ...['Sprache','Zielbild','Task Demonstrationen'].map(word=>({section:'goal',word})),
];
export const outputSteps = [
  {word:null, detail:'Aktionen steuern den Roboter; ein Modell kann zusätzlich den nächsten Weltzustand vorhersagen.'},
  {section:'Aktion',word:'Einzelne Aktion', mode:'Aktion', detail:'Ein einzelner Steuerbefehl: zum Beispiel eine Poseänderung des Greifers.'},
  {section:'Aktion',word:'Reihe von Aktionen (Action-Chunk)', mode:'open-loop', detail:'Open Loop · Mehrere Aktionen ausführen, ohne zwischendurch neu zu beobachten.'},
  {section:'Aktion',word:'Reihe von Aktionen (Action-Chunk)', mode:'closed-loop', detail:'Closed Loop · Kurz handeln, neu beobachten und die nächsten Aktionen anpassen.'},
  {section:'Aktion',word:'Joint Space', mode:'joint-space', detail:'Aktionen beschreiben Gelenkpositionen, Geschwindigkeiten oder Drehmomente.'},
  {section:'Aktion',word:'Cartesian Space + Tool State', mode:'cartesian-space', detail:'Aktionen beschreiben zum Beispiel Position und Orientierung des Greifers und die Öffnung des Grippers.'},
  {section:'Weltzustand',word:'Video', mode:'Nächster Weltzustand', detail:'Ein Modell kann zukünftige Bilder oder Videoframes vorhersagen.'},
  {section:'Weltzustand',word:'Latent Space', mode:'latent', detail:'Alternativ kann es zukünftige Zustände in einer gelernten latenten Repräsentation vorhersagen.'},
];
export const outputSections=[
  {title:'Aktion',words:['Einzelne Aktion','Reihe von Aktionen (Action-Chunk)','Joint Space','Cartesian Space + Tool State']},
  {title:'Weltzustand',words:['Video','Latent Space']},
];
export const interfaceTour = [
  step(null,null,'Was geht rein?\nWas kommt raus?','Eingabe: Zustand und Ziel. Ausgabe: Aktionen und gegebenenfalls der nächste Weltzustand.'),
  {...step('state',null,'Eingabe: Zustand','Beobachtungen beschreiben die aktuelle Situation – unvollständig und aus unterschiedlichen Sensoren.'),scene:'ironing-wireframe',label:'ILLUSTRATION · BÜGELSZENE UND KAMERAPOSITIONEN'},
  {...step('output',null,'Ausgabe','Aktionen und mögliche Vorhersagen des nächsten Weltzustands.'),scene:'shirt-output',label:'ILLUSTRATION · AUSGABEN DES MODELLS'},
  {
    section:'Das probabilistische Modell',
    title:'Modell als Wahrscheinlichkeitsverteilung',
    panelTitle:'Wahrscheinlichkeitsverteilung',
    layout:'probability',
    lead:'Welche zukünftigen Aktionen und Weltzustände sind unter diesen Bedingungen wahrscheinlich?',
    equation:'P(w_(t+1), …, w_(t+k), a_(t+1), …, a_(t+k) | w_(t-l), …, w_t, a_(t-l), …, a_t, g), k ≥ 0, l ≥ 0',
    equationParts:[
      {text:'P',color:'model'}, {text:'(',color:'plain'},
      {text:'w',sub:'t+1',color:'output'}, {text:', …, ',color:'plain'},
      {text:'w',sub:'t+k',color:'output'}, {text:', ',color:'plain'},
      {text:'a',sub:'t+1',color:'output'}, {text:', …, ',color:'plain'},
      {text:'a',sub:'t+k',color:'output'}, {text:' | ',color:'plain'},
      {text:'w',sub:'t−l',color:'input',history:true}, {text:', …, ',color:'plain',history:true},
      {text:'w',sub:'t',color:'input'}, {text:', ',color:'plain'},
      {text:'a',sub:'t−l',color:'input',history:true}, {text:', …, ',color:'plain',history:true},
      {text:'a',sub:'t',color:'input'}, {text:', ',color:'plain'},
      {text:'g',color:'input',goal:true}, {text:'),  k ≥ 0',color:'plain'}, {text:', l ≥ 0',color:'plain',history:true},
    ],
    points:[
      'w: Weltzustand bzw. seine Repräsentation · a: Aktion · g: Ziel',
      'Links: mögliche Zustands- und Aktionsfolgen bis t+k. Rechts: bisheriger Verlauf und Ziel.',
      'Eine Policy liefert Aktionen; ein gemeinsames Modell kann auch zukünftige Weltzustände vorhersagen.',
    ],
    scene:'shirt-probability',
    label:'GRÜN: AKTUELLER ZUSTAND · ORANGE: MÖGLICHER FOLGEZUSTAND · SCHEMATISCH',
    notes:'Schematische gemeinsame bedingte Verteilung, keine Festlegung auf eine Architektur. Der Verlauf der Weltzustände und Aktionen reicht von t−l bis t; das Modell beschreibt mögliche Zustands- und Aktionsfolgen von t+1 bis t+k. Die genaue zeitliche Zuordnung von Aktion und Zustandsänderung hängt von der gewählten Konvention ab. w ist eine verfügbare Zustandsrepräsentation oder Schätzung, nicht notwendigerweise der vollständige Weltzustand. Bei partieller Beobachtbarkeit kann ein Beobachtungsverlauf oder ein Belief-Zustand nötig sein. Eine reine Policy modelliert nur die Aktionsverteilung; die Weltvorhersage ist optional. Bei kontinuierlichen Größen ist P als Verteilung beziehungsweise Dichte zu verstehen.',
  },
];
