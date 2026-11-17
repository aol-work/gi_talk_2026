// Zusammenhängender Durchgang; jede Station ist auch direkt als Folie erreichbar.
export const interfaceGroups = [
  {id:'input', title:'Eingabe', words:['Bilder', 'Gelenkzustand', 'Kraft', 'Tastsinn', 'Verlauf']},
  {id:'goal', title:'Ziel', words:['Sprache', 'Zielbild', 'Aufgabe']},
  {id:'output', title:'Ausgabe', words:['Aktion', 'Aktionssequenz', 'Koordinatensystem', 'Horizont']},
];
export const cameraViews = [
  {name:'Externe Kamera', position:[-2.7,2.7,2.2], eye:[6,4.4,7.4], target:[0,.3,0], detail:'Überblick über Tisch, Objekt und Roboter. Der Blick bleibt fest, während der Roboter sich bewegt.'},
  {name:'Wrist-Kamera', position:[.7,.85,.6], eye:[4.4,2.7,5.1], target:[.2,.5,.3], detail:'Direkt am Handgelenk: nah am Kontakt, mitbewegter Blick. Der Greifer kann Teile des Bildes verdecken.'},
  {name:'Kopfkamera', position:[0,2.75,-1.5], eye:[4.8,3.5,5.7], target:[0,1,-.5], detail:'Am Kopf: ein Blick aus der Perspektive des Roboters. Kopfbewegungen ändern den Bildausschnitt.'},
  {name:'Torsokamera', position:[0,1.65,-1.25], eye:[4.8,2.6,5.8], target:[0,.9,-.4], detail:'Am Oberkörper: beobachtet den Arbeitsraum vor dem Roboter. Arme und Hände können die Sicht verdecken.'},
  {name:'Tiefenkamera', position:[-2.7,2.7,2.2], eye:[6,4.4,7.4], target:[0,.3,0], detail:'Zusätzlich zur Farbe: Entfernung pro Pixel. Hier als aktive Infrarot-Tiefenkamera an der externen Position gezeigt.'},
];
const base = {section:'Die Schnittstelle',scene:'pipeline',layout:'interface',label:'BEOBACHTUNG + ZIEL → AKTION',points:['Schematische Darstellung der Modellschnittstelle.']};
function step(group, word, title, lead, notes = '') {
  return {...base,focusGroup:group,focusWord:word,title,lead,notes:notes || lead};
}
export const interfaceTour = [
  step(null,null,'Was geht rein?\nWas kommt raus?','Eine Policy verbindet Beobachtungen und ein Ziel mit den nächsten Aktionen.'),
  step('input',null,'Was nimmt der Roboter wahr?','Beobachtungen beschreiben die aktuelle Situation – unvollständig und aus unterschiedlichen Sensoren.'),
  {...step('input','Bilder','Bilder: aus welcher Perspektive?','Ein Bild zeigt immer nur einen Ausschnitt. Die Position der Kamera bestimmt, was sichtbar ist.'), scene:'cameras', cameraFocus:0},
  {...step('input','Bilder','Aus 3D wird ein 2D-Bild.','Die markierte Kamera projiziert die räumliche Szene auf ihre Bildfläche. Rechts unten siehst du dieselbe Szene aus ihrem Blickwinkel.'), scene:'cameras', cameraFocus:0, showProjection:true, notes:'Die kleine Ansicht wird mit einer zweiten Perspektivkamera aus derselben Three.js-Szene gerendert. Sie zeigt eine schematische Projektion auf die Bildfläche, kein echtes Sensorbild. Tiefe ist aus einem einzelnen RGB-Bild nicht direkt ablesbar.'},
  ...cameraViews.map((view,i)=>({section:'Eingabe / Bilder',layout:'cameras',scene:'cameras',cameraFocus:i,sources:i===4?[['RealSense · Aktives IR-Stereo','https://www.realsenseai.com/stereo-depth-cameras/']]:undefined,title:view.name,lead:view.detail,points:[i===4?'Rot macht das unsichtbare Infrarot anschaulich. Nicht jede Tiefenkamera arbeitet mit aktiver Beleuchtung.':'Gleicher Tisch, gleicher Roboter – eine andere Kameraposition.'],label:'ILLUSTRATION / Kamerapositionen und Sichtfelder',notes:`${view.detail} Die grüne Drahtgitterdarstellung ist eine Illustration, keine physikalische Simulation und kein Kamerabild. Die Positionen sind schematische Beispiele; ein konkreter Roboter muss nicht alle Kameras zugleich besitzen. ${i===4?'Infrarot ist für Menschen unsichtbar. Das rote Licht ist eine didaktische Falschfarbendarstellung. Tiefe ist eine Messmodalität, keine eigene Montageposition; aktive Stereo-, strukturiertes-Licht- und Laufzeitverfahren sind mögliche Varianten.':''}`})),
  step('input','Gelenkzustand','Wo steht der eigene Körper?','Gelenkwinkel und Geschwindigkeiten beschreiben die aktuelle Konfiguration des Roboters.'),
  step('input','Kraft','Was drückt gegen den Roboter?','Kraft- und Drehmomentsensoren messen Belastungen – etwa beim Kontakt mit dem Bügeleisen.'),
  step('input','Tastsinn','Wo berührt die Hand den Stoff?','Taktile Sensoren erfassen lokale Kontakte, Druckverteilungen oder Hinweise auf Rutschen.'),
  step('input','Verlauf','Was ist gerade passiert?','Mehrere Beobachtungen helfen, Bewegung und Veränderungen zu erkennen. Wie viel Verlauf eingeht, hängt vom Modell ab.'),
  step('goal',null,'Was soll erreicht werden?','Das Ziel ergänzt die Beobachtung: dieselbe Szene kann unterschiedliche Handlungen erfordern.'),
  step('goal','Sprache','„Bügle dieses Hemd.“','Eine sprachliche Anweisung beschreibt die Aufgabe und gegebenenfalls ihre Bedingungen.'),
  step('goal','Zielbild','So soll es am Ende aussehen.','Ein Zielbild zeigt einen gewünschten sichtbaren Zustand – etwa das glatt ausgebreitete Hemd.'),
  step('goal','Aufgabe','Ein vorgegebenes Arbeitsziel.','Auch eine Aufgabenkennung oder strukturierte Zielvorgabe kann die Policy konditionieren.'),
  step('output',null,'Was kann der Roboter ausführen?','Die Ausgabe muss zur Steuerungsschnittstelle des Roboters passen.'),
  step('output','Aktion','Der nächste Steuerbefehl.','Zum Beispiel eine Poseänderung des Greifers plus Greiferbefehl – oder Sollwerte für die Gelenke.'),
  step('output','Aktionssequenz','Mehrere Schritte voraus.','Eine Policy kann einen zusammenhängenden Abschnitt der Bewegung auf einmal vorhersagen.'),
  step('output','Koordinatensystem','Relativ wozu?','„Zehn Zentimeter nach rechts“ braucht einen Bezug: Welt, Roboterbasis oder aktueller Greifer.'),
  step('output','Horizont','Wie weit voraus?','Vorhersagehorizont und tatsächlich ausgeführter Abschnitt sind getrennte Größen. Danach kann der Roboter erneut beobachten.'),
];
