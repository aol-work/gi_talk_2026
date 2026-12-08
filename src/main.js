import { assetUrl } from './asset-url.js';
import { setVideoSource, playVideo, pauseVideo, disposeVideo } from './video-source.js';
import { externalMediaLink } from './external-media.js';
import { originalExampleState, buildOriginalExample } from './evaluation-examples.js';
import { evaluationStepCount, evaluationCardRange } from './evaluation-reveal.js';
import { ioRevealStages, ioRevealState } from './io-reveal.js';
import { createSlidePreview } from './slide-preview.js';
import { mountArchitecture } from './architecture.js';
import { syncPresentationMode } from './presentation-mode.js';
import { mountLocalDemo } from './local-demo.js';
import { uiText, diagramText } from './texts.js';
import { bindText, formatText } from './text-utils.js';
import './style.css';
import { mountFallingTitle } from './falling-title.js';
import { slides, indexFromHash } from './slides.js';
import { createScene } from './scene.js';
import { createTitleMedia } from './title-media.js';
import { advancePresentation } from './navigation.js';
import { interfaceGroups, cameraViews, inputSteps, outputSteps, outputSections } from './interface-tour.js';
import { mountTitleRobots } from './title-robots.js';

bindText(document, uiText);
const $ = id => document.getElementById(id);
let architecture;
let architectureStartAtEnd=false;
let current = indexFromHash(location.hash, slides.length);
let scene;
let titleStep = 0;
let ioRevealStep = 0;
let reasonsStep = -1;
const reasonsPointIndex=(slide,step)=>slide.title==='Gründe'&&step>=1?step-1:step;
let inputStep = 0;
let outputStep = 0;
let probabilityStep = 0;
let variantsStep = 0;
let policySurveyStep = 0;
let vlaSurveyStep = 0;
let vlaIntroPointsVisible = 0;
let worldSurveyStep = 0;
let hierarchyStep = 0;
let aboutMeStep = -1;
let tryItStep = -1;
let trainingStep = -1;
const trainingSpecificPoints = ['Die Qualität muss hier hoch sein und die Ausführung nah an der Realität.','Oft werden diese Daten durch Teleoperation gewonnen.'];
const trainingVideoStep = 8 + trainingSpecificPoints.length;
const trainingLastStep = trainingVideoStep + 1;
let agendaStep = 0;
let recapStep = 0;
let classicStackStep = -1;
let evaluationCardStep = -1;
let leaderboardRevealed = false;
let worldIntroPointsVisible = 0;
let ironingIntroStep = 0;
let ironingVideoStep = 0;
let transitioningToModel = false;
let titleCarousel;
let localDemo;
let disposeTitleRobots;
let fallingTitle;
try { scene = createScene($('scene')); }
catch (error) { console.warn('WebGL unavailable:', error); $('scene').hidden = true; $('fallback').hidden = false; }
const fullscreenDisplay = window.matchMedia('(display-mode: fullscreen)');
function updatePresentationMode() {
  syncPresentationMode(document, !!document.fullscreenElement || fullscreenDisplay.matches);

}
document.addEventListener('fullscreenchange', updatePresentationMode);
fullscreenDisplay.addEventListener('change', updatePresentationMode);
const picker = $('overview');
function element(tag, text, className) {
  const node = document.createElement(tag); node.textContent = text;
  if(className) node.className = className;
  return node;
}
function render() {
  const previousExample=document.querySelector('.original-example');
  const previousExampleBounds=previousExample?.getBoundingClientRect();
  const previousExamplePhase=previousExample?.dataset.phase;
  const previousExampleVideo=previousExample?.querySelector('video');
  const previousExampleSrc=previousExampleVideo?.dataset.mediaSource;
  const previousExampleTime=previousExampleVideo?.currentTime??0;
  architecture?.destroy();architecture=undefined;
  localDemo?.destroy();
  localDemo = undefined;
  titleCarousel?.destroy();
  fallingTitle?.destroy();
  fallingTitle = undefined;
  disposeTitleRobots?.();
  disposeTitleRobots = undefined;
  const slide = slides[current];
  if(slide.originalExamples && evaluationCardStep<0)evaluationCardStep=0;
  $('presentation').classList.toggle('architecture-slide',slide.layout==='architecture');
  const isTitle = slide.layout === 'title';
  const isCarousel = slide.layout === 'carousel';
  $('presentation').classList.toggle('title-slide', isTitle);
  $('presentation').classList.toggle('local-demo-slide', slide.layout === 'local-demo');
  $('presentation').classList.toggle('carousel-slide', isCarousel);
  $('presentation').classList.toggle('interface-slide', slide.layout === 'interface');
  $('presentation').classList.toggle('output-detail-slide', slide.layout === 'interface' && slide.focusGroup === 'output');
  $('presentation').classList.toggle('input-detail-slide', slide.layout === 'interface' && slide.focusGroup === 'input');
  $('presentation').classList.toggle('interface-expanded', slide.layout === 'interface' && !!slide.focusSection);
  $('presentation').classList.toggle('probability-slide', slide.layout === 'probability');
  $('presentation').classList.toggle('model-variants-slide', slide.layout === 'model-variants');
  $('presentation').classList.toggle('policy-survey-slide', ['policy-survey','vla-survey','world-survey'].includes(slide.layout));
  $('presentation').classList.toggle('eval-cards-slide', ['eval-cards','eval-leaderboard','eval-comparison'].includes(slide.layout));
  $('presentation').classList.toggle('evaluation-intro-slide', !!slide.revealCards);
  $('presentation').classList.toggle('takeaway-slide', !!slide.takeawayCards);
  $('presentation').classList.toggle('outlook-slide', slide.layout==='eval-cards'&&!!slide.revealItems);
  $('presentation').classList.toggle('hierarchy-slide', slide.layout==='hierarchy');
  $('presentation').classList.toggle('hierarchy-example-slide', slide.layout==='hierarchy-example'||(slide.layout==='hierarchy'&&hierarchyStep===slide.introPoints.length+3));
  $('presentation').classList.toggle('try-it-slide', slide.layout==='try-it');
  $('presentation').classList.toggle('closing-slide', !!slide.linkedinQr);
  $('presentation').classList.toggle('about-me-slide', slide.layout==='about-me');
  $('presentation').classList.toggle('agenda-slide', ['agenda','agenda-recap'].includes(slide.layout));
  $('presentation').classList.toggle('training-slide', slide.layout==='training-pyramid');
  $('presentation').classList.toggle('center-main-content',['Wie evaluieren wir die Modelle?','Erfolg hängt vom Test ab','Wer führt die RoboArena an?','Dieselben Modelle, gleicher Test','Wie geht es weiter?'].includes(slide.title)||slide.revealCards||slide.revealItems||slide.layout==='local-demo');
  $('presentation').classList.toggle('classic-stack-slide', slide.layout==='classic-stack');
  $('presentation').classList.toggle('model-slide', slide.title === 'KI-Modell');
  $('presentation').classList.toggle('camera-slide', slide.scene === 'cameras');
  $('presentation').classList.toggle('ironing-intro-slide', slide.scene === 'shirt');
  $('visual').querySelector('.camera-labels')?.remove();
  $('visual').querySelector('.human-camera-reference')?.remove();
  $('visual').querySelector('.input-visual-overlay')?.remove();
  $('visual').querySelector('.output-visual-overlay')?.remove();
  $('visual').querySelector('.model-goal-overlay')?.remove();
  $('visual').querySelector('.model-goal-arrow')?.remove();
  $('visual').querySelector('.latent-matrix')?.remove();
  $('visual').querySelector('.hierarchy-thought')?.remove();
  $('visual').querySelector('.hierarchy-execution')?.remove();
  $('visual').querySelector('.conveyor-log')?.remove();
  const tryItVideo=$('visual').querySelector('.try-it-video');if(tryItVideo){tryItVideo.pause();tryItVideo.remove();}
  $('visual').querySelector('.about-gallery')?.remove();
  const heading = element('h1', slide.layout==='probability' ? 'Modell' : slide.scene === 'ironing-wireframe' ? 'Eingabe' : slide.focusGroup === 'output' ? 'Ausgabe' : slide.title);
  if(slide.layout==='agenda-recap' && recapStep>0) heading.replaceChildren(document.createTextNode('Fünf '),element('span','Fragen','recap-struck'),document.createTextNode(' Antworten'));
  if (isTitle) {
    const [headline, subtitle] = slide.title.split('\n');
    heading.replaceChildren(element('span', headline, 'title-headline'), document.createTextNode(' '), element('span', subtitle, 'title-subtitle'));
  }
  const content = [heading];
  let probabilityPanel;
  if (slide.layout === 'policy-survey' && policySurveyStep < 2) content.push(element('p', policySurveyStep === 0 ? 'Wir vereinfachen die Eingaben auf ein Minimum.' : slide.lead, 'lead'));
  else if (slide.lead && !slide.hideLead && !['policy-survey','vla-survey','world-survey','hierarchy','training-pyramid'].includes(slide.layout)) content.push(element('p', slide.lead, 'lead'));
  if(slide.leadLink){
    const paragraph=element('p','','slide-lead-link');
    const link=element('a',slide.leadLink);link.href=slide.leadLink;link.target='_blank';link.rel='noopener noreferrer';
    paragraph.append(link);content.push(paragraph);
  }
  if(slide.layout==='eval-leaderboard'&&!leaderboardRevealed){
    const lead=content.find(node=>node.classList.contains('lead'));
    if(lead){lead.style.visibility='hidden';lead.setAttribute('aria-hidden','true');}
  }
  if (slide.linkedinQr) {
    const figure = element('figure', '', 'linkedin-qr');
    const image = document.createElement('img');
    image.src = slide.linkedinQr;
    image.alt = 'QR-Code zu Alex’ LinkedIn-Profil';
    const email = element('a', 'alex@formove.ai', 'linkedin-email');
    email.href = 'mailto:alex@formove.ai';
    figure.append(image, email);
    content.push(figure);
  }
  if ((slide.layout === 'vla-survey' && vlaSurveyStep === 0)||(slide.layout === 'world-survey' && worldSurveyStep === 0)) {
    const list=element('ul','','vla-intro-points');
    const visible=slide.layout==='vla-survey'?vlaIntroPointsVisible:worldIntroPointsVisible;
    slide.introPoints.forEach((point,index)=>{const item=element('li',point);if(index>=visible){item.style.visibility='hidden';item.setAttribute('aria-hidden','true');}list.append(item);});
    content.push(list);
  }
  if (slide.focusWord || (slide.focusSection && !['state','all'].includes(slide.focusSection))) {
    const palette = slide.focusGroup === 'output' ? 'output' : slide.focusGroup === 'goal' ? 'goal' : 'input';
    const anchor = element('div', slide.focusWord || (slide.focusSection === 'goal' ? 'Ziel' : 'Zustand'), `interface-focus-anchor focus-${palette}`);
    anchor.setAttribute('aria-label', slide.focusWord || slide.focusSection);
    content.push(anchor);
  }
  titleCarousel = undefined;
  if (isCarousel) {
    fallingTitle = mountFallingTitle(heading);
    titleCarousel = createTitleMedia({ initialStep: titleStep, onVideoTime: (time, cue, state) => fallingTitle?.sync(time, cue, state), onChange: (step, scope) => {
      fallingTitle?.setScope(scope);
      titleStep = step;
      $('previous').disabled = current === 0;
    }});
    content.push(titleCarousel.element);
  }
  if (['policy-survey','vla-survey','world-survey'].includes(slide.layout)) {
    const isVla=slide.layout==='vla-survey';
    const isWorld=slide.layout==='world-survey';
    const step=isWorld?worldSurveyStep:isVla?vlaSurveyStep:policySurveyStep;
    if (!isWorld && !isVla && step>=2) content.push(element('p',step===2?'Transformer':'Diffusion','policy-subtitle'));
    if (isVla && step>0) content.push(element('p',step===1?'Transformer':'Diffusion (via Flow Matching for speed)','policy-subtitle'));
    if (isWorld && step>0) content.push(element('p',step===1?'Inverse Dynamics':'Unified','policy-subtitle'));
    const diagram=element('div','','policy-survey-diagram');
    const input=element('section','','survey-column survey-input');input.append(element('h2','Eingabe'));
    const symbols=(container,items)=>{
      const grid=element('div','','survey-symbols');
      items.forEach(([icon,label])=>{const symbol=element('span',icon,'survey-symbol');if(container===input&&((isVla&&step===1&&label==='Sprache')||(!isVla&&!isWorld&&step>=2&&(label.includes('Handgelenk')||label==='Handgelenkkamera'))))symbol.classList.add('survey-symbol-highlight');if(container===input&&((!isVla&&!isWorld&&step===3&&(label==='Externe Kamera'||label==='Handgelenkkamera')))){symbol.classList.add('survey-camera-stack');symbol.dataset.count='2×';symbol.setAttribute('aria-label',`${label}, zwei Zeitpunkte`);}else symbol.setAttribute('aria-label',label);symbol.title=label;symbol.setAttribute('role','img');grid.append(symbol);});
      container.append(grid);
    };
    symbols(input,isWorld ? [['📷','Bilder'],['∠','Gelenkpositionen'],['◬','Sprache']] : isVla ? (step===1 ? [['📷','Kopfkamera'],['◬','Sprache']] : step===2 ? [['📷','Kamerabild 1'],['📷','Kamerabild 2'],['📷','Optionales Kamerabild 3'],['∠','Roboterzustand'],['◬','Sprache']] : [['📷','Bilder'],['∠','Gelenkpositionen'],['◬','Sprache']]) : step===0
      ? [['📷','Bilder'],['∠','Gelenkpositionen'],['⬡','3D-Eingabe'],['↗','Endeffektorposition'],['⌁','Werkzeug-Zustand'],['⊕','Kraft und Drehmoment'],['✋','Tastsinn'],['◷','Verlauf'],['◬','Sprache'],['▧','Zielbild'],['▶','Task Demonstrationen']]
      : step===2 ? [['📷','Kamera oben'],['📷','Kamera vorne'],['📷','Kamera linkes Handgelenk'],['📷','Kamera rechtes Handgelenk'],['∠','Gelenkpositionen']] : step===3 ? [['📷','Externe Kamera'],['📷','Handgelenkkamera'],['∠','Roboterzustand']] : [['📷','Kamera'],['∠','Gelenkpositionen']]);
    if ((isVla && step>0)||(!isVla&&!isWorld&&(step===2||step===3))) input.append(element('p',isVla?(step===1?'Kopfkamera · aktuelles Bild':'2–3 Kamerabilder · aktueller Zeitpunkt'):step===2?'4 Kameras':'2 Kameras × 2 Zeitpunkte','survey-history-caption'));
    if(isWorld&&step===2)input.append(element('p','Bilder und Verlauf · Roboterzustand · Sprache','survey-history-caption'));
    const model=element('section','','survey-model');
    const architectures=isWorld ? [null,{name:'Video Prediction Policy',blocks:[]},{name:'DreamZero',blocks:[]}] : isVla ? [null,{name:'RT-2',blocks:['Kamerabild + Sprachanweisung','Vortrainiertes VLM · z. B. PaLI-X','Transformer erzeugt Aktionstokens','Dekodierung → Aktion']},{name:'π₀',blocks:['Vortrainiertes Vision-Language Model','Action Expert · Flow Matching','Kontinuierlicher Action-Chunk']}] : [null,null,{name:'ACT',blocks:['Bild-Encoder (CNN) + Gelenkpositionen','Transformer Encoder–Decoder','Action-Chunk']},{name:'Diffusion Policy',blocks:['Bild-Encoder + Beobachtungsverlauf','Rauschen → 1D CNN · Entrauschen ↻','Action-Chunk']}];
    const architecture=architectures[step];
    if(architecture){
      model.append(element('h2',architecture.name));
      const blocks=element('div','','architecture-blocks');
      if (isWorld && step===1) {
        blocks.append(element('div','Videomodell','architecture-block'),element('span','↓','architecture-arrow'),element('div','Zukünftige visuelle Repräsentation','world-feature'),element('span','↓','architecture-arrow'),element('div','Inverse Dynamics → Action-Chunk','architecture-block'),element('div','Zukunftsmerkmale leiten die Aktionsvorhersage','world-caption'));
      } else if (isWorld && step===2) {
        const branches=element('div','','world-branches');branches.append(element('div','↓','world-branch-arrow'),element('div','↓','world-branch-arrow'),element('div','Zukünftiges Video','world-feature'),element('div','Action-Chunk','world-action'));
        blocks.append(element('div','Vortrainiertes Videomodell · Wan 2.1','architecture-block'),element('span','↓','architecture-arrow'),element('div','Video + Aktionen gemeinsam entrauschen ↻','architecture-block'),branches,element('div','Gemeinsame Vorhersage · schematisch','world-caption'));
      } else if (!isWorld && !isVla && step===2) {
        const tokenRow=(label,kind,items)=>{const row=element('div','','act-token-row');row.append(element('span',label,'act-token-label'));const tokens=element('div','','act-tokens');items.forEach(item=>tokens.append(element('span',item,`act-token act-token-${kind}`)));row.append(tokens);return row;};
        blocks.append(element('div','4 Kameras: oben, vorne, 2 × Handgelenk','act-camera-caption'),
          element('div','Bild-Encoder (CNN) → Bild-Tokens','architecture-block'),
          tokenRow('Bild','image',['▧','▧','…','▧']),
          tokenRow('Gelenkpositionen → Projektion','joint',['q']),
          tokenRow('Stilvariable → Projektion','style',['z']),
          element('span','↓','architecture-arrow'),
          element('div','Transformer Encoder → Decoder','architecture-block'),
          element('span','↓','architecture-arrow'),
          tokenRow('k Bewegungsschritte','output',['a₁','a₂','…','aₖ']),
          element('div','Projektion → k × 14 Gelenk-Sollwerte','act-output-caption'));
      } else if (!isWorld && !isVla && step===3) {
        const matrix=(title,values)=>{const wrap=element('div','','action-matrix-wrap');wrap.append(element('div',title,'matrix-title'));const table=element('table','','action-matrix');const head=element('tr','');['Zeit','x','y','Greifer'].forEach(value=>head.append(element('th',value)));table.append(head);values.forEach((row,i)=>{const tr=element('tr','');tr.append(element('th',`t${i?`+${i}`:''}`));row.forEach(value=>tr.append(element('td',value)));table.append(tr);});wrap.append(table);return wrap;};
        const conditioning=element('div','','diffusion-conditioning-flow');
        const observations=element('div','','diffusion-conditioning');observations.append(element('div','Bildverlauf → Bild-Encoder (CNN)'),element('div','+ Roboterzustand + Diffusionsschritt'),element('strong','FiLM'));
        conditioning.append(observations,element('span','→','diffusion-side-arrow'),element('div','1D-CNN sagt Rauschen voraus ↻','architecture-block'));
        blocks.append(element('div','Externe Kamera + Handgelenkkamera','act-camera-caption'),
          matrix('Rauschen · Matrixausschnitt',[['−0,8','1,2','0,4'],['0,6','−1,1','0,9'],['1,4','0,2','−0,7']]),
          element('span','↓','architecture-arrow'),
          conditioning,
          element('div','Wiederholt entrauschen','diffusion-arrow'),
          element('span','↓','architecture-arrow'),
          matrix('Action-Chunk · Matrixausschnitt',[['0,2','0,4','0,0'],['0,3','0,4','0,0'],['0,4','0,5','1,0']]),
          element('div','Zeilen: Zeit · Spalten: Aktionsgrößen · Beispiel','world-caption'));
      } else architecture.blocks.forEach((label,index)=>{if(index)blocks.append(element('span','↓','architecture-arrow'));const block=element('div',label,'architecture-block');if(isWorld&&step===1&&index===0)block.classList.add('world-arrival');blocks.append(block);});
      model.append(blocks);
    }else model.append(element('h2','Modell'),element('div','?','survey-question'));
    const output=element('section','','survey-column survey-output');output.append(element('h2','Ausgabe'));
    symbols(output,isWorld&&(step===0||step===2)?[['⇢','Action-Chunk'],['▣','Zukünftiges Video']]:!isWorld&&!isVla&&step===0?[['→','Einzelne Aktion'],['⇢','Action-Chunk'],['▣','Zukünftiger Weltzustand']]:isVla&&step===1?[['→','Einzelne Aktion']]:[['⇢','Action-Chunk']]);
    const count=isWorld?(step===1?'k Schritte · variabel':step===2?'48 Aktionsschritte · Beispiel':null):isVla?(step===1?'1 Schritt':step===2?'50 Schritte':null):step===2?'k Schritte · z. B. 100':step===3?'16 Schritte · Beispiel':null;
    if(count){const action=output.querySelector('.survey-symbol');if(action&&!(isVla&&step===1))action.classList.add('survey-output-stack');output.append(element('p',count,'survey-output-caption'));}
    const modality=isWorld?null:isVla?(step===1?'Cartesian Space + Tool State; Beenden':step===2?'Joint Space + Tool State; ggf. Basis':null):step===2?'Joint Space + Tool State':step===3?'Cartesian Space + Tool State · je nach Aufgabe':null;
    if(modality)output.append(element('p',modality,'survey-output-modality'));
    diagram.append(input,element('span','→','survey-arrow'),model,element('span','→','survey-arrow'),output);
    content.push(diagram);
  }
  if(slide.layout==='architecture'){const host=element('div','','architecture-host');architecture=mountArchitecture(host,slide,scene?.getExternalCameraImage(),{startAtEnd:architectureStartAtEnd});content.push(host);}
  if (slide.layout === 'local-demo') {
    localDemo = mountLocalDemo(slide);
    content.push(localDemo.element);
  }
  if (slide.layout === 'classic-stack') {
    const layout=element('div','','classic-stack-layout');
    const explanation=element('div','','classic-explanation');const list=element('ul','','classic-points');
    slide.points.forEach((textValue,index)=>{const item=element('li',textValue);item.hidden=index>classicStackStep;item.classList.toggle('classic-point-active',index===classicStackStep);list.append(item);});explanation.append(list);
    layout.append(explanation);content.push(layout);
  }
  if (slide.layout === 'eval-cards') {
    const cards=element('div','',`eval-cards${slide.compactCards?' eval-cards-compact':''}`);
    let revealOffset=0;
    slide.cards.forEach((data,index)=>{
      if(slide.originalExamples&&index===0){cards.append(buildOriginalExample(slide,evaluationCardStep));return;}
      const start=slide.revealItems?revealOffset:slide.takeawayCards?index*2:slide.originalExamples?evaluationCardRange(slide,index).start:index;
      const end=slide.revealItems?start+(data.items?.length??0):slide.originalExamples?evaluationCardRange(slide,index).end:start;
      if(slide.revealItems)revealOffset=end+1;
      const card=element('section','','eval-card');if((slide.revealCards||slide.revealItems||slide.takeawayCards||['Wie evaluieren wir die Modelle?','Erfolg hängt vom Test ab','Wie geht es weiter?'].includes(slide.title))){card.classList.add('eval-card-selectable');card.classList.toggle('eval-card-active',evaluationCardStep>=start&&evaluationCardStep<=end);card.classList.toggle('eval-card-pending',start>evaluationCardStep);}card.append(element('h2',data.title));
      if(data.table){
        const expanded=evaluationCardStep===start+1;
        card.classList.add('benchmark-table-card');card.classList.toggle('benchmark-table-expanded',expanded);
        if(expanded)cards.classList.add('benchmark-table-zoom');
        const wrapper=element('div','','benchmark-table-content');wrapper.hidden=!expanded;
        const table=element('table','','benchmark-results-table');
        table.append(element('caption',data.table.title));
        const head=element('thead');const headings=element('tr');
        data.table.columns.forEach(title=>{const cell=element('th',title);cell.scope='col';headings.append(cell);});head.append(headings);table.append(head);
        const body=element('tbody');data.table.rows.forEach(row=>{const tr=element('tr');row.forEach((value,i)=>{const cell=element(i?'td':'th',value);if(!i)cell.scope='row';tr.append(cell);});body.append(tr);});table.append(body);
        wrapper.append(table,element('p',data.table.note,'benchmark-table-note'));card.append(wrapper);
      }
      if(data.screenshot){
        const expanded=evaluationCardStep===start+1;
        card.classList.toggle('arena-screenshot-expanded',expanded);
        if(expanded)cards.classList.add('arena-screenshot-zoom');
        const figure=element('figure','','arena-card-screenshot');figure.hidden=!expanded;
        const image=document.createElement('img');image.src=data.screenshot.src;image.alt=data.screenshot.alt;
        figure.append(image,element('figcaption',data.screenshot.caption));card.append(figure);
      }
      if(data.example)card.append(element('p',data.example,'eval-example'));
      if(data.items){const list=element('ul','','eval-subpoints');data.items.forEach((item,itemIndex)=>{const point=element('li',item);if(slide.revealItems){const pending=evaluationCardStep<start+itemIndex+1;point.classList.toggle('eval-subpoint-pending',pending);point.setAttribute('aria-hidden',String(pending));}list.append(point);});card.append(list);}
      if(data.big)card.append(element('p',data.big,'eval-big'));
      if(data.text)card.append(element('p',data.text,'eval-text'));
      if(data.video){
        const video=document.createElement('video');video.className='eval-card-video';
        video.src=data.video.src;video.poster=data.video.poster;video.setAttribute('aria-label',data.video.label);
        video.muted=true;video.loop=true;video.playsInline=true;video.controls=true;video.preload='metadata';
        video.dataset.evalActive=String(data.table?evaluationCardStep>=start&&evaluationCardStep<=end:evaluationCardStep===start);
        card.append(video,externalMediaLink(data.video.src));
      }

      if(data.bars){const chart=element('div','','eval-bars');data.bars.forEach(([label,value])=>{const row=element('div','','eval-bar-row');const caption=element('div','','eval-bar-label');caption.append(element('span',label),element('strong',`${value} %`));const track=element('div','','eval-bar-track');const fill=element('div','','eval-bar-fill');fill.style.width=`${value}%`;track.append(fill);row.append(caption,track);chart.append(row);});card.append(chart);}
      if(data.mediaSpace&&!slide.takeawayCards&&!data.video&&!data.bars){const space=element('div','','eval-media-space');space.setAttribute('aria-hidden','true');card.append(space);}
      if(data.detail)card.append(element('p',data.detail,'eval-detail'));
      if(slide.takeawayCards){
        const column=element('div','','takeaway-column');
        const evidence=element('section','','eval-card takeaway-evidence');
        evidence.setAttribute('aria-label',`Evidenz zu ${data.title}`);
        card.setAttribute('aria-hidden',String(evaluationCardStep<start));
        evidence.classList.add('eval-card-selectable');
        evidence.classList.toggle('eval-card-active',evaluationCardStep===start+1);
        evidence.classList.toggle('eval-card-pending',evaluationCardStep<start+1);
        evidence.setAttribute('aria-hidden',String(evaluationCardStep<start+1));
        if(data.evidence){
          if(data.evidence.text)evidence.append(element('p',data.evidence.text,'eval-text'));
          if(data.evidence.assumption)evidence.append(element('p',data.evidence.assumption,'eval-text'));
          if(data.evidence.formula)evidence.append(element('p',data.evidence.formula,'takeaway-formula'));
          if(data.evidence.result)evidence.append(element('p',data.evidence.result,'eval-text'));
        }
        column.append(card,evidence);cards.append(column);
      } else cards.append(card);
    });
    if(slide.originalExamples)cards.classList.toggle('original-example-zoom',originalExampleState(slide,evaluationCardStep).phase==='playing');
    content.push(cards);
  }
  if (slide.layout === 'hierarchy') {
    const diagramStep=slide.introPoints.length+1,exampleStep=diagramStep+1;
    const list=element('ul','','vla-intro-points');slide.introPoints.forEach((point,index)=>{const item=element('li',point);if(hierarchyStep===0||index>=hierarchyStep){item.style.visibility='hidden';item.setAttribute('aria-hidden','true');}list.append(item);});content.push(list);
    const diagram=element('div','','policy-survey-diagram hierarchy-flow');
    const input=element('section','','survey-column survey-input');input.append(element('h2','Eingabe'),element('p','Beobachtung','hierarchy-io'),element('p','◬ Auftrag','hierarchy-io'));
    const model=element('section','','survey-model');
    if(hierarchyStep>=diagramStep){
      if(hierarchyStep>=exampleStep)model.append(element('h2','Gemini Robotics 1.5 (2025)'));
      const blocks=element('div','','architecture-blocks');
      const planner=element('div','','architecture-block hierarchy-planner');planner.append(element('strong','System 2 · VLM-Planer'),element('div',hierarchyStep>=exampleStep?'Gemini Robotics-ER 1.5':'Ziel verstehen · Teilaufgaben planen','hierarchy-block-detail'));
      const bridge=element('div','','hierarchy-bridge');bridge.append(element('span','↓ Teilziel'),element('span','↑ Beobachtung und Ergebnis'));
      const executor=element('div','','architecture-block hierarchy-executor');executor.append(element('strong','System 1 · ausführende Policy'),element('div',hierarchyStep>=exampleStep?'Gemini Robotics 1.5 · VLA':'VLA oder World-Action Model','hierarchy-block-detail'));
      blocks.append(planner,bridge,executor);model.append(blocks);
    }
    const output=element('section','','survey-column survey-output');output.append(element('h2','Ausgabe'),element('p','⇢ Aktionen','hierarchy-io'));
    diagram.append(input,element('span','→','survey-arrow hierarchy-input-arrow'),model,element('span','→','survey-arrow hierarchy-output-arrow'),output);
    diagram.hidden=hierarchyStep<diagramStep;
    content.push(diagram);
  }
  if(slide.layout==='about-me') {
    const list=element('ul','','about-points');
    slide.introItems.forEach((item,index)=>{
      const point=element('li','');point.hidden=index>aboutMeStep;
      const button=element('button',item.text,'about-point');button.type='button';button.setAttribute('aria-pressed',String(index===aboutMeStep));
      button.addEventListener('click',()=>{aboutMeStep=index;render();});point.append(button);list.append(point);
    });
    content.push(list);
  }
  if(['agenda','agenda-recap'].includes(slide.layout)) {
    const list=element('ul','','agenda-points');
    slide.agenda.forEach((item,index)=>{
      const point=element('li','','agenda-point');const answered=slide.layout==='agenda-recap' && recapStep>index+1;const text=element('span',answered?slide.answers[index]:item.detail);const number=element('span',String(index+1).padStart(2,'0'),'agenda-number');if(slide.layout==='agenda-recap'&&recapStep>0)number.classList.add(answered?'recap-answered':'recap-unanswered');point.append(number,text);point.hidden=slide.layout==='agenda' && index>agendaStep;list.append(point);
    });
    content.push(list);
  }
  if(slide.layout==='training-pyramid'){
    const layout=element('div','','training-layout');const descriptions=element('div','','training-stages');const pyramidWrap=element('div','','training-pyramid-wrap');const pyramid=element('div','','training-pyramid');pyramid.setAttribute('aria-label','Datenpyramide: von allgemeinen zu spezialisierten Daten');
    if(slide.lead)descriptions.append(element('p',slide.lead,'training-intro'));
    const pyramidSvg=document.createElementNS('http://www.w3.org/2000/svg','svg');pyramidSvg.setAttribute('viewBox','0 0 420 380');pyramidSvg.setAttribute('preserveAspectRatio','xMidYMid meet');pyramidSvg.setAttribute('aria-hidden','true');
    const apex=[200,15],left=[15,290],middle=[230,360],right=[405,285];
    const interpolate=(end,fraction)=>apex.map((value,i)=>value+(end[i]-value)*fraction);
    const facePoints=(a,b,top,bottom)=>[interpolate(a,top),interpolate(b,top),interpolate(b,bottom),interpolate(a,bottom)].map(point=>point.join(',')).join(' ');
    const levels=[{top:.68,bottom:1,front:'#275b49',side:'#193d32',label:'Internet-Scale',x:126,y:265},{top:.37,bottom:.68,front:'#514270',side:'#352b4b',label:'Large labelled datasets',x:158,y:172},{top:0,bottom:.37,front:'#8e5b41',side:'#603c30',label:'Specific datasets',x:188,y:84}];
    slide.stages.forEach((stage,index)=>{
      const card=element('section','','training-stage');card.dataset.trainingIndex=String(index);card.append(element('h2',stage.title),element('p',stage.data,'training-data'),element('p',stage.detail,'training-detail'));descriptions.append(card);
      const data=levels[index],tier=document.createElementNS(pyramidSvg.namespaceURI,'g');tier.setAttribute('class','training-pyramid-tier');tier.dataset.trainingIndex=String(index);
      for(const [a,b,color] of [[middle,right,data.side],[left,middle,data.front]]){const face=document.createElementNS(pyramidSvg.namespaceURI,'polygon');face.setAttribute('points',facePoints(a,b,data.top,data.bottom));face.setAttribute('fill',color);face.setAttribute('stroke','#cde5d6');face.setAttribute('stroke-opacity','.35');tier.append(face);}
      const label=document.createElementNS(pyramidSvg.namespaceURI,'text');label.setAttribute('x',data.x);label.setAttribute('y',data.y);label.setAttribute('text-anchor','middle');label.textContent=data.label;tier.append(label);pyramidSvg.append(tier);
    });
    const specificCopy=element('section','','training-specific-copy');specificCopy.hidden=true;
    specificCopy.append(element('h2','Specific Datasets'));
    const specificPoints=element('ul');
    trainingSpecificPoints.forEach(text=>specificPoints.append(element('li',text)));
    specificCopy.append(specificPoints);descriptions.append(specificCopy);
    const media=document.createElementNS(pyramidSvg.namespaceURI,'foreignObject');media.setAttribute('x','2');media.setAttribute('y','2');media.setAttribute('width','416');media.setAttribute('height','232.25');media.classList.add('training-specific-media');
    for(const [kind,src,label] of [['teleop','https://mobile-aloha.github.io/resources/teleop/teleop_restroom_10x_speed.mp4','Teleoperation · Video mit zehnfacher Geschwindigkeit'],['formove',assetUrl('/assets/20260416_FORMOVE_ZDF_neu_geschnitten.mp4'),'Formove · Datenerfassung direkt vom Menschen']]){
      const video=document.createElement('video');video.dataset.trainingVideo=kind;video.src=src;video.muted=true;video.loop=true;video.playsInline=true;video.controls=true;video.preload='metadata';video.setAttribute('aria-label',label);media.append(video);if(src.startsWith('https:')){const link=externalMediaLink(src);link.dataset.trainingLink=kind;media.append(link);}
    }
    pyramidSvg.append(media);pyramidSvg.removeAttribute('aria-hidden');pyramid.append(pyramidSvg);
    const mediaCaption=element('p','','training-specific-caption');mediaCaption.hidden=true;pyramid.append(mediaCaption);

    const overlay=element('div','','training-cost-overlay');overlay.hidden=true;
    const warning=element('section','','training-cost-warning');warning.append(element('span','⚠','training-cost-symbol'),element('div','','training-cost-copy'));
    warning.lastChild.append(element('h2','Auch mit vortrainiertem Backbone kann das Mid-Training sehr aufwendig sein.'),element('p','π₀: über 10.000 Stunden Roboterdaten; GPU-Stunden im Paper nicht angegeben.'),element('p','OpenVLA: ca. 21.500 A100-Stunden für das Mid-Training.'));
    const check=element('section','','training-cost-check');check.hidden=true;check.append(element('span','✓','training-cost-symbol'),element('div','','training-cost-copy'));
    check.lastChild.append(element('h2','Post-Training der Frontier-Modelle ist teilweise auch auf Prosumer-Hardware möglich.'),element('p','Beispiel NVIDIA GR00T N1: mit angepasster Konfiguration auf einer RTX 4090; z. B. 30 Minuten eigene Demonstrationen als Ausgangspunkt.'));
    const simple=element('section','','training-cost-simple');simple.hidden=true;simple.append(element('span','✓','training-cost-symbol'),element('div','','training-cost-copy'));
    simple.lastChild.append(element('h2','Eine einfache Diffusion Policy lässt sich auf Consumer-Hardware trainieren.'),element('p','LeRobot-Richtwert: RTX 4090 / 3090 · etwa 2–4 Stunden für 5 Epochen mit ca. 50 Episoden.'));
    const quality=element('div','','training-axis training-axis-quality');quality.append(element('span','↑','training-axis-arrow'),element('span','Mehr Gewicht auf Qualität'));
    const quantity=element('div','','training-axis training-axis-quantity');quantity.append(element('span','Mehr Gewicht auf Menge'),element('span','↓','training-axis-arrow'));
    pyramidWrap.append(quality,pyramid,quantity);overlay.append(warning,check,simple);layout.append(descriptions,pyramidWrap,overlay);content.push(layout);
  }
  if (slide.layout === 'eval-leaderboard') {
    const figure=element('figure','','eval-leaderboard');
    figure.style.visibility=leaderboardRevealed?'visible':'hidden';
    figure.setAttribute('aria-hidden',String(!leaderboardRevealed));
    const screenshot=document.createElement('img');screenshot.src=slide.image;screenshot.alt=slide.imageAlt;
    figure.append(screenshot);content.push(figure);
  }
  if (slide.layout === 'eval-comparison') {
    const wrapper=element('div','','comparison-scroll');const table=element('table','','comparison-table');
    const head=document.createElement('thead');const headings=document.createElement('tr');slide.columns.forEach(label=>headings.append(element('th',label)));head.append(headings);table.append(head);
    const body=document.createElement('tbody');slide.rows.forEach(row=>{const tr=document.createElement('tr');row.forEach((value,index)=>tr.append(element(index===0?'th':'td',value)));body.append(tr);});table.append(body);wrapper.append(table);
    const layout=element('div','','comparison-layout');const results=element('div','','comparison-results');results.append(wrapper,element('p',slide.comparisonNote,'comparison-note'));
    const example=element('figure','','comparison-example');
    const video=document.createElement('video');video.src='https://robotwin-platform.github.io/doc/tasks/task_video_clean/stack_blocks_two/aloha-agilex_world.mp4';video.muted=true;video.loop=true;video.playsInline=true;video.controls=true;video.preload='auto';video.autoplay=!window.matchMedia('(prefers-reduced-motion: reduce)').matches;video.setAttribute('aria-label','RoboTwin-Beispielvideo: Zwei Blöcke stapeln');
    example.append(video,externalMediaLink(video.src));
    layout.append(results,example);content.push(layout);
  }
  if (slide.equation && slide.title === 'KI-Modell') {
    const flow = element('div', '', 'equation io-equation');
    [[diagramText.middleware,'input-middleware-heading'],['Eingabe','input'],['Programm','model'],['Ausgabe','output'],[diagramText.middleware,'middleware']].forEach(([label,kind]) => flow.append(element('span',label,kind)));
    const layout=element('div','','io-layout');layout.append(flow);
    const viewport=element('div','','io-viewport');viewport.append(layout);content.push(viewport);
  } else if (slide.layout === 'model-variants') {
    const panel=element('section','','variants-panel');
    const formula=element('div','','equation probability-equation variants-base');
    slide.equationParts.forEach(part=>{
      const term=element('span',part.text,`formula-${part.color}`);
      if(part.sub) term.append(element('sub',part.sub));
      formula.append(term);
    });
    panel.append(formula);
    slide.variants.slice(0,variantsStep).forEach(variant=>{
      const row=element('section','','variant-row');
      row.append(element('h2',variant.title));
      const equation=element('div','','equation probability-equation');
      variant.parts.forEach(([value,color,sub])=>{
        const term=element('span',value,`formula-${color}`);
        if(sub) term.append(element('sub',sub));
        equation.append(term);
      });
      row.append(equation);
      if(variant.marginal){
        const detail=element('div','','variant-detail');
        const marginal=element('div','','equation probability-equation marginal-equation');
        [['P','model'],['(','plain'],['a','output','t+1:t+k'],[' | ','plain'],['o','input','t'],[', ','plain'],['a','input','t'],[', l','input'],[') = ∫ ','plain'],['P','model'],['(','plain'],['w','output','t+1:t+k'],[', ','plain'],['a','output','t+1:t+k'],[' | ','plain'],['o','input','t'],[', ','plain'],['a','input','t'],[', l','input'],[') d','plain'],['w','output','t+1:t+k']].forEach(([value,color,sub])=>{
          const term=element('span',value,`formula-${color}`);if(sub)term.append(element('sub',sub));marginal.append(term);
        });
        detail.append(marginal,element('p','Die Weltzustände werden herausintegriert; ausgegeben werden können nur Aktionen. w kann zukünftige Beobachtungen oder latente Zustände bezeichnen.'));
        row.append(detail);
      }
      panel.append(row);
    });
    content.push(panel);
  } else if (slide.equationParts) {
    probabilityPanel=element('section','','probability-panel');
    probabilityPanel.append(element('h2',slide.panelTitle));
    const formula=element('div', '', 'equation probability-equation');
    slide.equationParts.forEach(part=>{
      const term=element('span',part.goal && probabilityStep===2 ? 'l' : part.text,`formula-${part.color}`);
      if (part.sub) term.append(element('sub',part.sub));
      if (part.history) term.hidden=probabilityStep>=1;
      formula.append(term);
    });
    probabilityPanel.append(formula);content.push(probabilityPanel);
  } else if (slide.equation) content.push(element('div', slide.equation, 'equation'));
  if (slide.layout === 'interface') {
    const tour = element('div', '', 'interface-panels');
    tour.setAttribute('aria-label', uiText.interfaceLabel);
    interfaceGroups.forEach(group => {
      if(['input','output'].includes(slide.focusGroup) && group.id!==slide.focusGroup)return;
      const panel = element('section', '', 'interface-panel');
      panel.classList.toggle('focused', slide.focusGroup === group.id);
      panel.classList.toggle('muted', !!slide.focusGroup && slide.focusGroup !== group.id);
      if (slide.title === 'KI-Modell') panel.dataset.ioGroup = group.id;
      if (group.color) panel.classList.add(`interface-${group.color}`);
      if(slide.title!=='KI-Modell' && slide.scene!=='ironing-wireframe' && slide.focusGroup!=='output') panel.append(element('h2', group.title));
      else panel.setAttribute('aria-label',group.title);
      const addWords = (container, words, focused) => {
        const list = element('div', '', 'interface-words');
        words.forEach(word => {
          const item = element('span', word);
          item.classList.toggle('focused-word', focused && slide.focusWord === word);
          list.append(item);
        });
        container.append(list);
        if(slide.scene==='ironing-wireframe' && container.classList.contains('interface-subsection') && words.includes('Bilder')) {
          const cameras=element('div','','input-camera-words');cameraViews.forEach((view,index)=>{const item=element('span',view.name);item.dataset.cameraIndex=index;cameras.append(item);});container.append(cameras);
          const representations=element('div','','input-3d-words');['Punktwolke','NeRF / Gaussian Splats','3D-Mesh','Strukturierte Szene'].forEach(name=>representations.append(element('span',name)));container.append(representations);
        }
      };
      if(group.id==='output' && slide.focusGroup==='output'){
        outputSections.forEach(section=>{
          const part=element('section','','interface-subsection');part.dataset.outputSection=section.title;
          part.append(element('h3',section.title));addWords(part,section.words,false);
          if(section.title==='Aktion'){
            const modalities=element('div','','output-modality-words');
            ['Joint Space','Cartesian Space + Tool State'].forEach(name=>modalities.append(element('span',name)));
            part.append(modalities);
          }
          panel.append(part);
        });
      } else if (group.sections && (slide.focusSection || slide.showAllDetails)) {
        group.sections.forEach(section => {
          const part = element('section', '', 'interface-subsection');
          const focused = slide.focusGroup === group.id && slide.focusSection === section.id;
          if (slide.title === 'KI-Modell') part.dataset.ioDetail = section.id;
          part.classList.toggle('focused', focused);
          part.classList.toggle('muted', !!slide.focusSection && slide.focusSection !== 'all' && !focused);
          part.append(element('h3', section.title));
          addWords(part, slide.showAllDetails ? [section.example] : section.words, focused);
          panel.append(part);
        });
      } else if (slide.title==='KI-Modell' && group.id==='output') {
        const part=element('section','','interface-subsection');
        part.append(element('h3','Nächste Zustände'));
        addWords(part,[group.example.replace(/^Nächste Zustände · /,'')],false);
        panel.append(part);
      } else if (group.words?.length && (slide.focusGroup || slide.focusSection)) addWords(panel, slide.showAllDetails && group.example ? [group.example] : group.words, slide.focusGroup === group.id);
      if (group.id === 'model') {
        const figure=element('figure','','mlp-illustration');
        figure.setAttribute('aria-label','Vollständig verbundenes neuronales Netz mit drei Schichten.');
        const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
        svg.setAttribute('viewBox','0 0 240 132'); svg.setAttribute('role','img'); svg.setAttribute('aria-hidden','true');
        const layers=[[35,34,66,98],[120,25,52,79,106],[205,34,66,98]];
        layers.slice(0,-1).forEach((layer,index)=>layer.slice(1).forEach(y=>layers[index+1].slice(1).forEach(nextY=>{
          const edge=document.createElementNS(svg.namespaceURI,'line');
          edge.setAttribute('x1',layer[0]);edge.setAttribute('y1',y);edge.setAttribute('x2',layers[index+1][0]);edge.setAttribute('y2',nextY);edge.setAttribute('class','mlp-edge');svg.append(edge);
        })));
        layers.forEach((layer,index)=>layer.slice(1).forEach(y=>{
          const node=document.createElementNS(svg.namespaceURI,'circle');
          node.setAttribute('cx',layer[0]);node.setAttribute('cy',y);node.setAttribute('r','7');
          node.setAttribute('class',index===1?'mlp-node-hidden':'mlp-node-visible');svg.append(node);
        }));
        figure.append(svg);
        panel.append(figure);
        if(slide.title==='KI-Modell')panel.append(element('div','?','io-question'));
      }
      tour.append(panel);
    });
    if(slide.title==='KI-Modell') {
      const inputMiddleware=element('section','','interface-panel input-middleware');inputMiddleware.dataset.ioGroup='input-middleware';
      inputMiddleware.setAttribute('aria-label',diagramText.inputMiddleware);
      inputMiddleware.append(element('p',diagramText.inputMiddlewareDetail));tour.append(inputMiddleware);
      const controller=element('section','','interface-panel interface-controller');controller.dataset.ioGroup='controller';
      controller.setAttribute('aria-label',diagramText.controller);
      controller.append(element('p',diagramText.controllerDetail));
      const safety=element('div',diagramText.safety,'controller-safety');safety.dataset.ioSafety='';
      safety.title=diagramText.safetyDetail;controller.append(safety);tour.append(controller);
    }
    if(slide.title==='KI-Modell') content.find(node=>node.classList.contains('io-viewport')).querySelector('.io-layout').append(tour);
    else content.push(tour);
  }
  if (slide.layout === 'cameras') {
    const nav = element('nav', '', 'camera-stations');
    nav.setAttribute('aria-label', uiText.cameraPicker);
    cameraViews.forEach((view, index) => {
      const button = element('button', `${index + 1} / ${view.name}`);
      button.setAttribute('aria-current', String(index === slide.cameraFocus));
      button.onclick = () => go(slides.findIndex(s => s.layout === 'cameras' && s.cameraFocus === index));
      nav.append(button);
    });
    content.push(nav);
  }
  if (slide.points.length && !['interface','classic-stack'].includes(slide.layout)) {
    const list=element('ul','');
    slide.points.forEach((p,index)=>{
      let pointText=p;
      if(probabilityPanel && probabilityStep>=1) pointText=pointText.replace('Rechts: bisheriger Verlauf und Ziel.', 'Rechts: Startzustand und Ziel.');
      if(probabilityPanel && probabilityStep===2) pointText=pointText.replace('g: Ziel', 'l: sprachlich beschriebener Zielzustand');
      const point=element('li',pointText);
      if(slide.scene==='shirt') {point.dataset.introPoint=String(index);const hidden=index>0&&ironingIntroStep<3;point.style.visibility=hidden?'hidden':'visible';point.setAttribute('aria-hidden',String(hidden));}
      if(['Gründe','Anforderungen'].includes(slide.title)) {
        const separator=pointText.indexOf(' · ');
        if(separator>0) point.replaceChildren(element('strong',pointText.slice(0,separator)),document.createTextNode(pointText.slice(separator)));
      }
      if(slide.layout==='try-it') {point.classList.add('try-it-point');point.classList.toggle('is-current',index===tryItStep);point.style.visibility=index<=tryItStep?'visible':'hidden';point.setAttribute('aria-hidden',String(index>tryItStep));}
      if(['Gründe','Anforderungen'].includes(slide.title)) {
        const pointIndex=reasonsPointIndex(slide,reasonsStep);
        point.classList.add('reason-point');
        point.classList.toggle('is-current',index===pointIndex);
        point.style.visibility=index<=pointIndex?'visible':'hidden';
        point.setAttribute('aria-hidden',String(index>pointIndex));
        point.setAttribute('aria-current',String(index===pointIndex));
      }
      list.append(point);
    });
    if(['Gründe','Anforderungen'].includes(slide.title)) list.classList.add('reasons-points');
    if(probabilityPanel)probabilityPanel.append(list);else content.push(list);
  }
  if(slide.sources) {
    const sources=element('div','','sources');
    slide.sources.forEach(([title,url])=>{const a=element('a',title+' ↗');a.href=url;a.target='_blank';a.rel='noreferrer';sources.append(a);});
    content.push(sources);
  }
  $('copy').querySelectorAll('video').forEach(disposeVideo);
  $('copy').replaceChildren(...content);
  const nextExample=$('copy').querySelector('.original-example');
  const nextExampleVideo=nextExample?.querySelector('video');
  if(nextExampleVideo&&previousExampleSrc===nextExampleVideo.dataset.mediaSource){
    nextExampleVideo.addEventListener('loadedmetadata',()=>{nextExampleVideo.currentTime=Math.min(previousExampleTime,nextExampleVideo.duration||previousExampleTime);},{once:true});
  }
  if(nextExample&&previousExampleBounds&&previousExamplePhase!==nextExample.dataset.phase&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    const bounds=nextExample.getBoundingClientRect();
    if(bounds.width&&bounds.height)nextExample.animate([
      {transformOrigin:'top left',transform:`translate(${previousExampleBounds.left-bounds.left}px,${previousExampleBounds.top-bounds.top}px) scale(${previousExampleBounds.width/bounds.width},${previousExampleBounds.height/bounds.height})`},
      {transformOrigin:'top left',transform:'none'}
    ],{duration:420,easing:'cubic-bezier(.2,.75,.25,1)'});
  }

  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    $('copy').querySelectorAll('.eval-card-video[data-eval-active="true"]').forEach(playVideo);
  }

  architecture?.layout();
  if(slide.layout==='agenda') setAgendaStep(agendaStep);
  if(slide.layout==='training-pyramid') updateTrainingStep();
  if (slide.title === 'KI-Modell') applyIoReveal();
  if(slide.scene==='ironing-wireframe') updateInputStep();
  if (isTitle) disposeTitleRobots = mountTitleRobots($('presentation'), heading.querySelector('.title-headline'));
  $('position').textContent=`${String(current+1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')}`;
  $('progress').style.width=`${(current+1)/slides.length*100}%`;
  $('previous').disabled=current===0 && !(slide.layout==='about-me'&&aboutMeStep>0); $('next').disabled=current===slides.length-1;
  $('notes').textContent=slide.notes;
  document.title=formatText(uiText.documentTitle, {number:current+1,title:slide.title.replace('\n',' ')});
  [...$('slide-grid').children].forEach((button,i)=>button.setAttribute('aria-current',String(i===current)));
  if(['Gründe','Anforderungen'].includes(slide.title)) scene?.prepareLaptopPreview(slides.find(s=>s.title==='KI-Modell').scene);
  if(slide.title==='KI-Modell') scene?.prepareLaptopPreview('architecture',0,slides[current+1]);
  scene?.setHierarchyPlayback(slide.layout==='hierarchy'&&hierarchyStep===slide.introPoints.length+3);
  scene?.setSlide(slide.scene==='shirt'?`shirt-intro-${ironingIntroStep}`:slide.scene);
  if(slide.scene==='classic-conveyor') {
    const log=element('section','','conveyor-log');
    log.setAttribute('aria-label','Illustratives Prozessprotokoll');
    log.append(element('strong','PROZESSPROTOKOLL · SCHEMATISCH'),element('div','','conveyor-log-lines'));
    $('visual').append(log);
  }
  if(slide.layout==='about-me') {
    const gallery=element('div','','about-gallery');
    const card=element('div','','about-photo');const img=document.createElement('img');img.src=slide.photo.src;img.alt=slide.photo.alt;card.append(img);gallery.append(card,element('p',slide.photo.caption,'about-photo-caption'));
    $('visual').append(gallery);
  }
  if(slide.layout==='try-it') {
    const video=document.createElement('video');video.className='try-it-video';video.src=assetUrl('/assets/finetune_gr00t.mp4');video.controls=true;video.muted=true;video.loop=true;video.playsInline=true;video.preload='auto';video.autoplay=!window.matchMedia('(prefers-reduced-motion: reduce)').matches;video.setAttribute('aria-label','Video zum Fine-Tuning von GR00T');
    $('visual').append(video);
  }
  if(slide.layout==='hierarchy-example'||(slide.layout==='hierarchy'&&hierarchyStep===slide.introPoints.length+3)) {
    const thought=element('div','','hierarchy-thought');
    thought.append(element('strong','System 2 · Plan am Computer'),element('div','1  Bügeleisen greifen'),element('div','2  Hemd bügeln'));
    const execution=element('div','System 1 · VLA führt Schritt 1 aus','hierarchy-execution');
    $('visual').append(thought,execution);
  }
  if(['policy-survey','vla-survey','world-survey'].includes(slide.layout)){
    const isVla=slide.layout==='vla-survey';
    const active=isVla||slide.layout==='world-survey'||policySurveyStep>0;
    const rt1=isVla&&vlaSurveyStep===1;
    scene?.setOutputMode(active?(rt1?'vla-rt1':'survey'):null);
    scene?.setActCameras(rt1?'rt1':slide.layout==='policy-survey' ? policySurveyStep===2?'act':policySurveyStep===3?'diffusion':null : null);
    if(active){const overlay=element('div',rt1?'Kamera + Sprache → Aktion':isVla||slide.layout==='world-survey'?'Kamera + Gelenkwinkel + Sprache → Action-Chunk':policySurveyStep===2?'4 Kameras + Gelenkwinkel → Action-Chunk':policySurveyStep===3?'Externe Kamera + Handgelenkkamera → Action-Chunk':'Kamera + Gelenkwinkel → Action-Chunk','output-visual-overlay');$('visual').append(overlay);}
  }
  if(slide.scene==='ironing-wireframe'){
    const overlay=element('div','','input-visual-overlay');overlay.hidden=true;overlay.setAttribute('aria-live','polite');$('visual').append(overlay);
    const reference=element('div','','human-camera-reference');reference.hidden=true;
    reference.innerHTML='<svg viewBox="0 0 140 180" aria-hidden="true"><g fill="none" stroke="#57b88f" stroke-width="2"><circle cx="70" cy="25" r="15"/><path d="M70 40 L70 105 M70 53 L40 78 L26 104 M70 53 L100 78 L114 104 M70 105 L48 151 M70 105 L92 151 M47 58 L93 58 L87 103 L53 103 Z"/></g><g fill="#ffb36c"><circle data-location="0" cx="18" cy="35" r="6"/><circle data-location="1" cx="114" cy="104" r="6"/><circle data-location="2" cx="70" cy="14" r="6"/><circle data-location="3" cx="70" cy="70" r="6"/><circle data-location="4" cx="18" cy="35" r="8"/></g></svg>';
    const label=element('span','','human-camera-label');const preview=document.createElement('canvas');preview.className='camera-view-preview';preview.width=240;preview.height=150;preview.setAttribute('aria-label','Schematische Ansicht der ausgewählten Kamera');
    reference.append(label,preview);$('visual').append(reference);
  }
  if(slide.focusGroup==='output'){
    const matrix=element('div','','latent-matrix');matrix.hidden=true;matrix.setAttribute('aria-label','Schematische Darstellung einer latenten Repräsentation');
    const stream='01αβλ∂Σμξψ∇φθ';
    for(let column=0;column<15;column++){
      const line=element('span','','latent-column');line.setAttribute('aria-hidden','true');
      line.textContent=Array.from({length:18},(_,row)=>stream[(column*7+row*11+row*column)%stream.length]).join(' ');
      line.style.setProperty('--column',column);matrix.append(line);
    }
    $('visual').append(matrix);
    const overlay=element('div','','output-visual-overlay');overlay.setAttribute('aria-live','polite');$('visual').append(overlay);updateOutputStep();
  }
  if(slide.title==='Anforderungen') {scene?.setRequirementSmoke((reasonsStep+1)/slide.points.length);scene?.nodForRequirement();}
  if(slide.title==='Gründe') scene?.setReasonsPoint(document.querySelector('.reason-point.is-current'),reasonsStep);
  if(slide.title==='KI-Modell') applyIoReveal();
  if(slide.scene==='ironing-wireframe') {updateInputStep();scene?.setInputCamera(inputSteps[inputStep].camera ?? -1);scene?.setInputKinematics(inputKinematicMode(inputSteps[inputStep].word));}
  if (slide.scene === 'cameras') {
    const labels = element('div', '', 'camera-labels');
    labels.setAttribute('aria-hidden', 'true');
    cameraViews.slice(0,4).forEach((view, index) => {
      const label = element('span', `${index + 1} · ${index === 0 && slide.cameraFocus === 4 ? uiText.depthCamera : view.name}`);
      label.classList.toggle('active', index === (slide.cameraFocus === 4 ? 0 : slide.cameraFocus));
      label.classList.toggle('infrared', slide.cameraFocus === 4 && index === 0);
      labels.append(label);
    });
    $('visual').append(labels);
    scene?.setCameraFocus(slide.cameraFocus, [...labels.children], !!slide.showProjection);
    if (slide.showProjection) {
      const inset = element('div', '', 'projection-inset');
      inset.append(element('span', uiText.projection));
      inset.setAttribute('aria-label', uiText.projectionLabel);
      labels.append(inset);
    }
  }
  updatePresentationMode();
}
function setAgendaStep(step){
  agendaStep=step;
  document.querySelectorAll('.agenda-point').forEach((point,index)=>{point.hidden=index>step;});
}
function morphTrainingShape(specific){
  const faces=[...document.querySelectorAll('.training-pyramid-tier[data-training-index="2"] polygon')];
  const videoFaces=[[[210,0],[420,0],[420,236.25],[210,236.25]],[[0,0],[210,0],[210,236.25],[0,236.25]]];
  faces.forEach((face,index)=>{
    face.dataset.originalPoints??=face.getAttribute('points');
    if(face.dataset.square===String(specific))return;
    face.dataset.square=String(specific);
    cancelAnimationFrame(face.morphFrame);
    const parse=value=>value.trim().split(/\s+/).map(pair=>pair.split(',').map(Number));
    const from=parse(face.getAttribute('points')),to=specific?videoFaces[index]:parse(face.dataset.originalPoints);
    const svg=face.ownerSVGElement;
    const viewFrom=svg.getAttribute('viewBox').split(/\s+/).map(Number);
    const viewTo=specific?[0,0,420,236.25]:[0,0,420,380];
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start=performance.now();
    const animate=now=>{
      if(!face.isConnected)return;
      const progress=reduced?1:Math.max(0,Math.min(1,(now-start)/1600));
      const eased=progress*progress*(3-2*progress);
      if(index===0)svg.setAttribute('viewBox',viewFrom.map((value,i)=>value+(viewTo[i]-value)*eased).join(' '));
      face.setAttribute('points',from.map((point,i)=>point.map((value,j)=>value+(to[i][j]-value)*eased).join(',')).join(' '));
      if(progress<1)face.morphFrame=requestAnimationFrame(animate);
    };
    animate(performance.now());
  });
}
function updateTrainingStep(){
  // Backbone → Mid-Training → VLA-Aufwand → Mid-Training → Post-Training → Fine-Tuning-Aufwand → DP-Aufwand → Post-Training → einzelne Punkte → Videos.
  const stage=trainingStep<0?-1:trainingStep===0?0:trainingStep<=3?1:2;
  const specific=trainingStep===trainingVideoStep||trainingStep===trainingLastStep;
  const showPoints=trainingStep>=8;
  morphTrainingShape(specific);
  document.querySelector('.training-layout')?.classList.toggle('training-specific',specific);
  document.querySelectorAll('.training-axis').forEach(axis=>{axis.style.visibility=trainingStep>=0&&!specific?'visible':'hidden';axis.setAttribute('aria-hidden',String(trainingStep<0||specific));});
  document.querySelectorAll('[data-training-index]').forEach(node=>{const index=Number(node.dataset.trainingIndex);node.classList.toggle('training-pending',index>stage);node.classList.toggle('training-active',index===stage);node.classList.toggle('training-dimmed',index<stage&&trainingStep<8);node.setAttribute('aria-hidden',String(index>stage));});
  document.querySelectorAll('.training-stages>.training-stage,.training-stages>.training-intro').forEach(node=>node.hidden=showPoints);
  const copy=document.querySelector('.training-specific-copy');if(copy)copy.hidden=!showPoints;
  copy?.querySelectorAll('li').forEach((point,index)=>{
    const visible=trainingStep>=8+index;
    point.classList.toggle('training-pending',!visible);
    point.setAttribute('aria-hidden',String(!visible));
  });
  const caption=document.querySelector('.training-specific-caption');if(caption){caption.hidden=!specific;caption.textContent=trainingStep===trainingLastStep?'Formove · Daten direkt vom Menschen':'Teleoperation · 10× Geschwindigkeit';}
  document.querySelectorAll('[data-training-video]').forEach(video=>{
    const active=specific&&video.dataset.trainingVideo===(trainingStep===trainingLastStep?'formove':'teleop');
    const link=video.parentElement.querySelector(`[data-training-link="${video.dataset.trainingVideo}"]`);if(link)link.hidden=!active;
    video.hidden=!active;
    if(active){if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)video.play().catch(()=>{});}
    else {video.pause();video.currentTime=0;}
  });
  const overlay=document.querySelector('.training-cost-overlay');if(overlay){overlay.hidden=![2,5,6].includes(trainingStep);overlay.querySelector('.training-cost-warning').hidden=trainingStep!==2;overlay.querySelector('.training-cost-check').hidden=trainingStep!==5;overlay.querySelector('.training-cost-simple').hidden=trainingStep!==6;}
}

function removeIroningVideo(){
  const overlay=document.querySelector('.ironing-demo-overlay');
  const video=overlay?.querySelector('video');if(video)disposeVideo(video);overlay?.remove();
}
function updateIroningVideo(){
  if(ironingVideoStep===0||ironingVideoStep===3){removeIroningVideo();return;}
  let overlay=document.querySelector('.ironing-demo-overlay');
  if(!overlay){
    const example=slides.find(slide=>slide.originalExamples)?.originalExamples[0];
    overlay=element('section','','ironing-demo-overlay');overlay.setAttribute('aria-label','DreamZero: reale Bügeldemonstration');
    const panel=element('div','','ironing-demo-panel');
    panel.append(element('h2','DreamZero (2026) · Autonomes Bügeln'));
    const media=element('div','','ironing-demo-media');
    const video=document.createElement('video');setVideoSource(video,example.src);video.poster=example.poster;
    video.muted=true;video.playsInline=true;video.controls=true;video.loop=true;
    video.setAttribute('aria-label','DreamZero bügelt · autonome Ausführung · 4×');
    const score=element('div','','original-example-score');score.setAttribute('role','status');
    score.append(element('strong',example.score),element('span',example.metric));
    media.append(video,score);panel.append(media,element('p','Reale Ausführung · 4× · 8 Testversuche · Aufgabenfortschritt einschließlich Teilerfolgen'));
    panel.append(externalMediaLink(example.src));overlay.append(panel);$('presentation').append(overlay);
  }
  const score=overlay.querySelector('.original-example-score');const video=overlay.querySelector('video');
  score.hidden=ironingVideoStep!==2;
  if(ironingVideoStep===1){playVideo(video);}else pauseVideo(video);
}

function advance(direction) {
  if(transitioningToModel) return;
  if(architecture?.advance(direction))return;
  if(slides[current].layout==='eval-leaderboard'&&((direction>0&&!leaderboardRevealed)||(direction<0&&leaderboardRevealed))){
    leaderboardRevealed=direction>0;render();return;
  }

  if(direction>0&&slides[current].layout==='architecture'&&slides[current+1]?.layout==='hierarchy'&&scene){
    const preview=createSlidePreview($('copy'));
    scene.prepareLaptopPreview('architecture-overview',0,{surface:preview});
    transitioningToModel=true;
    go(current+1,0,false,true);
    const visual=$('visual'),bounds=visual.getBoundingClientRect();
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animation=!reduced?visual.animate([
      {transformOrigin:'top left',transform:`translate(${-bounds.left}px,${-bounds.top}px) scale(${innerWidth/bounds.width},${innerHeight/bounds.height})`,zIndex:20},
      {transformOrigin:'top left',transform:'translate(0,0) scale(1,1)',zIndex:20}
    ],{duration:950,easing:'ease-in-out',fill:'both'}):null;
    scene.zoomOutOfLaptop(()=>{animation?.cancel();transitioningToModel=false;},{duration:950,fitScreen:true});
    return;
  }

  if(direction<0&&slides[current].layout==='hierarchy'&&hierarchyStep===0&&slides[current-1]?.layout==='architecture'&&scene){
    transitioningToModel=true;
    const visual=$('visual'),bounds=visual.getBoundingClientRect();
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animation=!reduced?visual.animate([
      {transformOrigin:'top left',transform:'translate(0,0) scale(1,1)',zIndex:20},
      {transformOrigin:'top left',transform:`translate(${-bounds.left}px,${-bounds.top}px) scale(${innerWidth/bounds.width},${innerHeight/bounds.height})`,zIndex:20}
    ],{duration:950,easing:'ease-in-out',fill:'both'}):null;
    scene.zoomIntoLaptop(()=>{animation?.cancel();transitioningToModel=false;go(current-1,0,false,true);},{duration:950,fitScreen:true});
    return;
  }

  if(slides[current].layout==='agenda-recap'){
    const next=recapStep+direction;
    if(next>=0&&next<=slides[current].agenda.length+1){recapStep=next;render();return;}
  }
  if(transitioningToModel) return;
  if(slides[current].layout==='training-pyramid'){
    const next=trainingStep+direction;
    if(next>=-1&&next<=trainingLastStep){trainingStep=next;updateTrainingStep();return;}
  }
  if(slides[current].layout==='try-it'){
    const next=tryItStep+direction;
    if(next>=-1&&next<slides[current].points.length){tryItStep=next;document.querySelectorAll('.try-it-point').forEach((point,index)=>{point.style.visibility=index<=next?'visible':'hidden';point.setAttribute('aria-hidden',String(index>next));point.classList.toggle('is-current',index===next);});return;}
  }
  if(slides[current].layout==='agenda'){
    const next=agendaStep+direction;
    if(next>=0&&next<slides[current].agenda.length){setAgendaStep(next);return;}
  }
  if(slides[current].layout==='about-me'){
    const next=aboutMeStep+direction;
    if(next>=-1&&next<slides[current].introItems.length){aboutMeStep=next;render();return;}
  }
  if(slides[current].layout==='policy-survey'){
    const next=policySurveyStep+direction;
    if(next>=0&&next<=3){policySurveyStep=next;render();return;}
  }
  if(slides[current].layout==='vla-survey'){
    if(vlaSurveyStep===0&&direction>0&&vlaIntroPointsVisible<slides[current].introPoints.length){vlaIntroPointsVisible++;render();return;}
    if(vlaSurveyStep===0&&direction<0&&vlaIntroPointsVisible>0){vlaIntroPointsVisible--;render();return;}
    const next=vlaSurveyStep+direction;
    if(next>=0&&next<=2){vlaSurveyStep=next;render();return;}
  }
  if(slides[current].layout==='world-survey'){
    if(worldSurveyStep===0&&direction>0&&worldIntroPointsVisible<slides[current].introPoints.length){worldIntroPointsVisible++;render();return;}
    if(worldSurveyStep===0&&direction<0&&worldIntroPointsVisible>0){worldIntroPointsVisible--;render();return;}
    const next=worldSurveyStep+direction;
    if(next>=0&&next<=2){worldSurveyStep=next;render();return;}
  }
  if(slides[current].layout==='hierarchy'){
    const next=hierarchyStep+direction;
    if(next>=0&&next<=slides[current].introPoints.length+3){hierarchyStep=next;render();return;}
  }
  if(slides[current].layout==='classic-stack'){
    const next=classicStackStep+direction;
    if(next>=-1&&next<slides[current].points.length){classicStackStep=next;render();return;}
  }
  if((slides[current].revealCards||slides[current].revealItems||slides[current].takeawayCards||['Wie evaluieren wir die Modelle?','Erfolg hängt vom Test ab','Wie geht es weiter?'].includes(slides[current].title))){
    const next=evaluationCardStep+direction;
    const total=evaluationStepCount(slides[current]);
    if(next>=(slides[current].originalExamples?0:-1)&&next<total){evaluationCardStep=next;render();return;}
  }
  if(slides[current].layout==='model-variants'){
    const next=variantsStep+direction;
    if(next>=0&&next<=slides[current].variants.length){variantsStep=next;render();return;}
  }
  if(slides[current].layout==='probability'){
    const next=probabilityStep+direction;
    if(next>=0&&next<=2){probabilityStep=next;render();return;}
  }
  if(slides[current].focusGroup==='output'){const next=outputStep+direction;if(next>=0&&next<outputSteps.length){outputStep=next;updateOutputStep();return;}}
  if(slides[current].scene==='ironing-wireframe'){
    const next=inputStep+direction;
    if(next>=0&&next<inputSteps.length){inputStep=next;updateInputStep();return;}
  }
  if(slides[current].scene==='shirt'){
    if(ironingIntroStep===3&&((direction>0&&ironingVideoStep<3)||(direction<0&&ironingVideoStep>0))){
      ironingVideoStep+=direction;updateIroningVideo();return;
    }
    if((direction>0&&ironingIntroStep<3)||(direction<0&&ironingIntroStep>0)){
      ironingIntroStep+=direction;
      document.querySelectorAll('[data-intro-point]').forEach(point=>{const hidden=Number(point.dataset.introPoint)>0&&ironingIntroStep<3;point.style.visibility=hidden?'hidden':'visible';point.setAttribute('aria-hidden',String(hidden));});
      scene?.setSlide(`shirt-intro-${ironingIntroStep}`);return;
    }
  }
  if (['Gründe','Anforderungen'].includes(slides[current].title)) {
    const maxStep=slides[current].points.length-1+(slides[current].title==='Gründe'?1:0);
    if(direction>0&&reasonsStep<maxStep){reasonsStep++;updateReasonsHighlight(direction);return;}
    if(direction<0&&reasonsStep>(slides[current].title==='Gründe'?-1:0)){reasonsStep--;updateReasonsHighlight(direction);return;}
  }
  if (slides[current].title === 'KI-Modell') {
    const maxStep = ioRevealStages.length-1;
    if (direction > 0 && ioRevealStep < maxStep) { ioRevealStep++; applyIoReveal(); return; }
    if (direction < 0 && ioRevealStep > 0) { ioRevealStep--; applyIoReveal(); return; }
  }
  if(direction>0 && slides[current].title==='KI-Modell' && slides[current+1]?.layout==='architecture' && scene){
    transitioningToModel=true;
    scene.zoomIntoLaptop(()=>{transitioningToModel=false;go(current+1);});
    return;
  }
  if (localDemo?.advance(direction)) return;
  if (titleCarousel?.advance(direction)) return;
  if(direction>0 && slides[current].title==='Anforderungen' && slides[current+1]?.title==='KI-Modell' && scene){
    transitioningToModel=true;
    scene.zoomIntoLaptop(()=>{transitioningToModel=false;go(current+1);});
    return;
  }
  if(direction<0 && slides[current].title==='KI-Modell' && slides[current-1]?.title==='Anforderungen' && scene){
    transitioningToModel=true;
    $('presentation').classList.add('transition-bridge');
    scene.prepareLaptopPreview(slides[current].scene);
    scene.setSlide('shirt-requirements');
    scene.setRequirementSmoke(1);
    scene.zoomOutOfLaptop(()=>{$('presentation').classList.remove('transition-bridge');transitioningToModel=false;go(current-1);});
    return;
  }
  if(direction>0 && slides[current].title==='Anforderungen' && slides[current+1]?.layout==='classic-stack' && scene){
    transitioningToModel=true;
    scene.putDownIron(()=>scene.zoomIntoLaptop(()=>{transitioningToModel=false;go(current+1);}));
    return;
  }
  if(direction>0 && slides[current].layout==='classic-stack' && slides[current+1]?.title==='KI-Modell' && scene){
    transitioningToModel=true;
    $('presentation').classList.add('transition-bridge');
    scene.prepareLaptopPreview('classic-stack',0,slides[current]);
    scene.setSlide('shirt-requirements');scene.putIronDownImmediately();
    scene.zoomOutOfLaptop(()=>{
      scene.prepareLaptopPreview('pipeline');scene.setSlide('shirt-requirements');scene.putIronDownImmediately();
      scene.zoomIntoLaptop(()=>{$('presentation').classList.remove('transition-bridge');transitioningToModel=false;go(current+1);});
    });
    return;
  }
  if(direction<0 && slides[current].title==='KI-Modell' && slides[current-1]?.layout==='classic-stack' && scene){
    transitioningToModel=true;
    $('presentation').classList.add('transition-bridge');
    const finish=()=>{$('presentation').classList.remove('transition-bridge');transitioningToModel=false;go(current-1);};
    try {
      scene.prepareLaptopPreview('pipeline');scene.setSlide('shirt-requirements');scene.putIronDownImmediately();
      scene.zoomOutOfLaptop(()=>{
        try {scene.prepareLaptopPreview('classic-stack',0,slides[current-1]);scene.setSlide('shirt-requirements');scene.putIronDownImmediately();scene.zoomIntoLaptop(finish);}
        catch(error){console.warn('Rückwärtsübergang nicht verfügbar:',error);finish();}
      });
    } catch(error){console.warn('Rückwärtsübergang nicht verfügbar:',error);finish();}
    return;
  }
  if(direction<0 && slides[current].layout==='classic-stack' && slides[current-1]?.title==='Anforderungen' && scene){
    transitioningToModel=true;
    $('presentation').classList.add('transition-bridge');
    scene.prepareLaptopPreview('classic-stack',0,slides[current]);scene.setSlide('shirt-requirements');scene.putIronDownImmediately();
    scene.zoomOutOfLaptop(()=>scene.liftIron(()=>{$('presentation').classList.remove('transition-bridge');transitioningToModel=false;go(current-1);}));
    return;
  }
  const next = advancePresentation(current, titleStep, direction, slides.length);
  titleStep = next.step;
  if (next.slide === current && titleCarousel) titleCarousel.setStep(titleStep);
  else go(next.slide, titleStep);
}
function go(index, step = 0, start = false, immediate = false) {
  const target=Math.max(0,Math.min(slides.length-1,index));
  const fromLayout=slides[current].layout,toLayout=slides[target].layout;
  const reverseTransition=target<current;
  const evaluationSlideTransition=Math.abs(target-current)===1&&(
    (slides[current].revealCards&&slides[target].takeawayCards)||
    (slides[current].takeawayCards&&slides[target].revealCards)||
    (slides[current].takeawayCards&&slides[target].revealItems)||
    (slides[current].revealItems&&slides[target].takeawayCards)
  );
  const slideBetweenIntroAndCarousel=!start && (evaluationSlideTransition||((slides[current].revealCards&&toLayout==='eval-leaderboard')||(fromLayout==='eval-leaderboard'&&slides[target].revealCards)||(fromLayout==='eval-leaderboard'&&slides[target].takeawayCards)||(slides[current].takeawayCards&&toLayout==='eval-leaderboard'))||(Math.abs(target-current)===1&&Math.min(current,target)>=slides.findIndex(slide=>slide.revealItems)&&Math.max(current,target)<slides.length)||(fromLayout==='about-me'&&toLayout==='agenda')||(fromLayout==='agenda'&&toLayout==='about-me')||(fromLayout==='agenda'&&toLayout==='carousel')||(fromLayout==='carousel'&&toLayout==='agenda')||(current===3&&target===4)||(current===4&&target===3)||(fromLayout==='hierarchy'&&toLayout==='training-pyramid')||(fromLayout==='training-pyramid'&&toLayout==='hierarchy')||(fromLayout==='training-pyramid'&&toLayout==='eval-cards'&&target===current+1)||(fromLayout==='eval-cards'&&toLayout==='training-pyramid'&&target===current-1));
  const animateIntro=slideBetweenIntroAndCarousel && typeof document.startViewTransition==='function' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (index !== current) {
    const backwards=index<current && !start;
    leaderboardRevealed=backwards&&toLayout==='eval-leaderboard';
    architectureStartAtEnd=backwards&&slides[target].layout==='architecture';
    const destination=slides[Math.max(0,Math.min(slides.length-1,index))];
    trainingStep=backwards&&destination.layout==='training-pyramid'?trainingLastStep:-1;
    tryItStep=backwards&&destination.layout==='try-it'?destination.points.length-1:-1;
    agendaStep=backwards&&destination.layout==='agenda'?destination.agenda.length-1:0;
    recapStep=backwards&&destination.layout==='agenda-recap'?destination.agenda.length+1:0;
    aboutMeStep=backwards&&destination.layout==='about-me'?destination.introItems.length-1:-1;
    probabilityStep=backwards&&destination.layout==='probability'?2:0;
    variantsStep=backwards&&destination.layout==='model-variants'?destination.variants.length:0;
    policySurveyStep=backwards&&destination.layout==='policy-survey'?3:0;
    vlaSurveyStep=backwards&&destination.layout==='vla-survey'?2:0;
    vlaIntroPointsVisible=backwards&&destination.layout==='vla-survey'?destination.introPoints.length:0;
    worldSurveyStep=backwards&&destination.layout==='world-survey'?2:0;
    hierarchyStep=backwards&&destination.layout==='hierarchy'?destination.introPoints.length+3:0;
    classicStackStep=backwards&&destination.layout==='classic-stack'?destination.points.length-1:-1;
    evaluationCardStep=backwards&&(destination.revealCards||destination.revealItems||destination.takeawayCards||['Wie evaluieren wir die Modelle?','Erfolg hängt vom Test ab','Wie geht es weiter?'].includes(destination.title))?evaluationStepCount(destination)-1:-1;
    worldIntroPointsVisible=backwards&&destination.layout==='world-survey'?destination.introPoints.length:0;
    outputStep=backwards&&destination.focusGroup==='output'?outputSteps.length-1:0;
    inputStep=backwards&&destination.scene==='ironing-wireframe'?inputSteps.length-1:0;
    ironingIntroStep=backwards&&destination.scene==='shirt'?3:0;
    ironingVideoStep=backwards&&destination.scene==='shirt'?3:0;
    removeIroningVideo();
    ioRevealStep=backwards&&destination.title==='KI-Modell'?ioRevealStages.length-1:0;
    reasonsStep=backwards&&['Gründe','Anforderungen'].includes(destination.title)?destination.points.length-1+(destination.title==='Gründe'?1:0):destination.title==='Gründe'?-1:0;
  }
  titleStep = step;
  current=target;
  if(animateIntro){
    const root=document.documentElement;root.classList.add('intro-slide-transition');root.classList.toggle('intro-slide-reverse',reverseTransition);
    const transition=document.startViewTransition(()=>{history.pushState(null,'',`#${current+1}`);render();});
    transition.finished.finally(()=>root.classList.remove('intro-slide-transition','intro-slide-reverse'));
    return;
  }
  if(immediate){history.pushState(null,'',`#${current+1}`);render();return;}
  if(location.hash!==`#${current+1}`) location.hash=String(current+1);
  else render();
}

function updateOutputStep(){
  const stage=outputSteps[outputStep];
  document.querySelectorAll('.output-detail-slide .interface-words span').forEach(word=>word.classList.toggle('focused-word',word.textContent===stage.word));
  const modalities=document.querySelector('.output-modality-words');if(modalities){modalities.hidden=stage.word!=='Aktionsmodalitäten';modalities.querySelectorAll('span').forEach(item=>item.classList.toggle('active',item.textContent===stage.subword));}
  document.querySelectorAll('.output-detail-slide [data-output-section]').forEach(part=>{
    part.classList.toggle('focused',!!stage.section&&part.dataset.outputSection===stage.section);
    part.classList.toggle('muted',!!stage.section&&part.dataset.outputSection!==stage.section);
  });
  const overlay=document.querySelector('.output-visual-overlay');if(overlay)overlay.textContent=stage.detail;
  const matrix=document.querySelector('.latent-matrix');if(matrix)matrix.hidden=stage.mode!=='latent';
  scene?.setOutputMode(stage.mode ?? stage.word);
}
function inputKinematicMode(word){return word==='Gelenkzustand'?'chain':word==='Kraft/Drehmoment'?'joints':word==='Endeffektorposition'?'endeffector':word==='Werkzeug-Zustand'?'tool':word==='Tastsinn'?'tactile':word==='Verlauf'?'history':null;}
function updateInputStep(){
  const stage=inputSteps[inputStep];
  document.querySelectorAll('.input-detail-slide .interface-subsection').forEach(part=>{
    const isGoal=part.querySelector('h3')?.textContent===interfaceGroups[0].sections[1].title;
    part.classList.toggle('focused',isGoal===(stage.section==='goal'));
    part.classList.toggle('muted',isGoal!==(stage.section==='goal'));
    part.querySelectorAll('.interface-words span').forEach(word=>word.classList.toggle('focused-word',word.textContent===stage.word));
  });
  const cameras=document.querySelector('.input-camera-words');
  if(cameras){cameras.hidden=stage.word!=='Bilder';cameras.querySelectorAll('span').forEach((node,index)=>node.classList.toggle('active',index===stage.camera));}
  const representations=document.querySelector('.input-3d-words');if(representations){representations.hidden=stage.word!=='3D-Eingabe';representations.querySelectorAll('span').forEach(node=>node.classList.toggle('active',node.textContent===stage.representation));}
  const overlay=document.querySelector('.input-visual-overlay');if(overlay){overlay.hidden=!(stage.word==='Sprache'||stage.word==='Zielbild'||stage.word==='Task Demonstrationen'||stage.representation);overlay.textContent=stage.word==='Sprache'?'„Greife das Bügeleisen.“':stage.word==='Zielbild'?'Zielbild · schematisch':stage.word==='Task Demonstrationen'?'Erfolgreiches Greifen · illustrative Demonstration':stage.representation==='Strukturierte Szene'?'Objekte: Tisch · Hemd · Bügeleisen · Roboter':stage.representation?`${stage.representation}`:'';}
  scene?.setInputRepresentation(stage.representation ?? null,stage.word==='Zielbild'?'image':stage.word==='Task Demonstrationen'?'demonstration':null);
  const figure=document.querySelector('.human-camera-reference');if(figure){figure.hidden=stage.camera==null;figure.querySelector('.human-camera-label').textContent=stage.camera==null?'':cameraViews[stage.camera].name;figure.querySelectorAll('[data-location]').forEach(node=>node.classList.toggle('active',node.dataset.location===String(stage.camera)));}
  scene?.setInputCamera(stage.camera ?? -1);
  scene?.setInputKinematics(inputKinematicMode(stage.word));
}
function updateReasonsHighlight(direction=1) {
  const pointIndex=reasonsPointIndex(slides[current],reasonsStep);
  document.querySelectorAll('.reason-point').forEach((point,index)=>{
    const active=index===pointIndex;
    point.style.visibility=index<=pointIndex?'visible':'hidden';
    point.setAttribute('aria-hidden',String(index>pointIndex));
    point.classList.toggle('is-current',active);
    point.setAttribute('aria-current',String(active));
  });
  scene?.setReasonsPoint(document.querySelector('.reason-point.is-current'),reasonsStep);
  if(slides[current].title==='Anforderungen') {scene?.setRequirementSmoke((reasonsStep+1)/slides[current].points.length);scene?.nodForRequirement(direction);}
}

function applyIoReveal() {
  const {step,sceneStep,textPose,scenePose}=ioRevealState(ioRevealStep);
  const modelName=step>=6?'Learned Policy':step>=5?'KI-Modell':'Programm';
  const modelHeading=document.querySelector('.model-slide .io-equation > .model');if(modelHeading)modelHeading.textContent=modelName;
  const modelPanel=document.querySelector('[data-io-group="model"]');
  if(modelPanel){
    const title=modelPanel.querySelector('h2');if(title)title.textContent=modelName;
    const figure=modelPanel.querySelector('.mlp-illustration');if(figure)figure.hidden=step<5;
    const question=modelPanel.querySelector('.io-question');if(question)question.hidden=step>=5;
  }
  const groups = document.querySelectorAll('[data-io-group]');
  groups.forEach(panel => {
    const id = panel.dataset.ioGroup;
    const visible = id === 'input' || id === 'model' && step >= 3 || id === 'output' && step >= 4 || id==='controller' && step>=7 || id==='input-middleware' && step>=9;
    panel.hidden = false;
    panel.classList.toggle('io-placeholder',!visible);
    panel.setAttribute('aria-hidden',String(!visible));
    panel.classList.toggle('io-open', visible);
    const currentGroup = step < 3 ? 'input' : step === 3 || step===5 || step===6 ? 'model' : step===4?'output':step<9?'controller':step===9?'input-middleware':'';
    panel.classList.toggle('io-current', step > 0 && id === currentGroup);
    panel.classList.toggle('io-dimmed', step > 0 && visible && id !== currentGroup);
  });
  const safety=document.querySelector('[data-io-safety]');if(safety)safety.hidden=step<8;
  document.querySelectorAll('[data-io-detail]').forEach(part => {
    const visible = part.dataset.ioDetail === 'state' ? step >= 1 : step >= 2;
    part.hidden = !visible;
    part.classList.toggle('io-open', visible);
  });
  $('presentation').classList.toggle('io-unfolding', slides[current]?.title === 'KI-Modell' && step > 0);
  $('presentation').classList.toggle('io-middleware', slides[current]?.title === 'KI-Modell' && step >= 7);
  $('presentation').classList.toggle('io-input-middleware', slides[current]?.title === 'KI-Modell' && step >= 9);
  $('presentation').classList.toggle('io-overview', slides[current]?.title === 'KI-Modell' && step >= 10);
  let goalOverlay=$('visual').querySelector('.model-goal-overlay');
  if(step>=10){
    if(!goalOverlay){
      goalOverlay=element('div','','model-goal-overlay');$('visual').append(goalOverlay);
      const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('class','model-goal-arrow');svg.setAttribute('aria-hidden','true');
      const shaft=document.createElementNS(svg.namespaceURI,'line');shaft.setAttribute('class','model-goal-arrow-line');
      const head=document.createElementNS(svg.namespaceURI,'polygon');head.setAttribute('class','model-goal-arrow-head');svg.append(shaft,head);$('visual').append(svg);
    }
    goalOverlay.textContent='Greife das Bügeleisen';
  } else {goalOverlay?.remove();$('visual').querySelector('.model-goal-arrow')?.remove();}
  const stateText=document.querySelector('[data-io-detail="state"] .interface-words span');
  const outputText=document.querySelector('[data-io-group="output"] .interface-words span');
  if(stateText)stateText.textContent=textPose==='input'
    ? 'z. B. aktuelles Kamerabild und Endeffektorpose (x, y, z; α, β, γ) + g'
    : interfaceGroups[0].sections.find(section=>section.id==='state').example;
  if(outputText)outputText.textContent=textPose==='output'
    ? 'Nächste Endeffektorpose (x, y, z; α, β, γ) + g'
    : interfaceGroups.find(group=>group.id==='output').example.replace(/^Nächste Zustände · /,'');
  requestAnimationFrame(alignInputMiddleware);
  if(slides[current]?.title==='KI-Modell') scene?.setIOFocus(sceneStep,step>=5,step===5||step===6,step>=11,scenePose);
}
function alignInputMiddleware(){
  const middleware=document.querySelector('.input-middleware:not(.io-placeholder)');
  const state=document.querySelector('[data-io-detail="state"]');
  const panel=document.querySelector('[data-io-group="input"]');
  if(!middleware||!state||!panel||state.hidden)return;
  middleware.style.marginTop=`${Math.max(0,state.offsetTop-panel.offsetTop)}px`;
  middleware.style.minHeight=`${state.offsetHeight}px`;
}
window.addEventListener('resize',alignInputMiddleware);
slides.forEach((slide,i)=>{
  const button=element('button',''); button.append(element('span',String(i+1).padStart(2,'0')),element('strong',slide.title.replace('\n',' ')));
  button.addEventListener('click',()=>{go(i);picker.close();}); $('slide-grid').append(button);
});
function toggleOverview() { if(picker.open) picker.close(); else {picker.showModal();$('slide-grid').children[current].focus();} }
function toggleNotes() { $('notes').hidden=!$('notes').hidden; $('notes-button').setAttribute('aria-expanded',String(!$('notes').hidden)); }
async function fullscreen() {
  try { if(document.fullscreenElement) await document.exitFullscreen(); else await document.documentElement.requestFullscreen(); }
  catch(error) { console.warn('Fullscreen unavailable:',error); }
}
$('overview-button').onclick=toggleOverview; $('close-overview').onclick=()=>picker.close();
$('previous').onclick=()=>advance(-1); $('next').onclick=()=>advance(1);
$('notes-button').onclick=toggleNotes; $('fullscreen-button').onclick=fullscreen;
window.addEventListener('hashchange',()=>{const target=indexFromHash(location.hash,slides.length);if(target!==current)architectureStartAtEnd=target<current&&slides[target].layout==='architecture';current=target;render();});
window.addEventListener('keydown',event=>{
  if(event.altKey||event.ctrlKey||event.metaKey||event.target.closest('input,textarea,select,[contenteditable]')) return;
  if(picker.open) return;
  if ([' ', 'k', 'K', 's', 'S', 'm', 'M', 'r', 'R'].includes(event.key)) {
    const action = event.key.toLowerCase() === 'r' ? 'cueFall' : event.key.toLowerCase() === 's' ? 'stop' : event.key.toLowerCase() === 'm' ? 'toggleMute' : 'togglePlayback';
    if (localDemo && action !== 'cueFall' && !event.repeat) {
      event.preventDefault(); localDemo.controlVideo(action); return;
    }
    if (titleCarousel?.controlVideo && !event.repeat) {
      const activeVideo = titleCarousel.element.querySelector('.is-active [data-video]');
      if (activeVideo) { event.preventDefault(); titleCarousel.controlVideo(action); return; }
    }
    if (event.repeat) { event.preventDefault(); return; }
  }
  if(event.target.closest('button,a') && [' ','Enter'].includes(event.key)) return;
  const actions={ArrowRight:()=>advance(1),ArrowDown:()=>advance(1),PageDown:()=>{if(current<slides.length-1)go(current+1,0,true);},' ':()=>advance(1),ArrowLeft:()=>advance(-1),ArrowUp:()=>advance(-1),PageUp:()=>{if(current>0)go(current-1,0,true);},Home:()=>go(0),End:()=>go(slides.length-1),g:toggleOverview,n:toggleNotes,f:fullscreen};
  const action=actions[event.key]; if(action){event.preventDefault();action();}
});
render();
