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
let current = indexFromHash(location.hash, slides.length);
let scene;
let titleStep = 0;
let ioRevealStep = 0;
let reasonsStep = 0;
let inputStep = 0;
let outputStep = 0;
let probabilityStep = 0;
let variantsStep = 0;
let policySurveyStep = 0;
let vlaSurveyStep = 0;
let worldSurveyStep = 0;
let ironingIntroStep = 0;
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
  localDemo?.destroy();
  localDemo = undefined;
  titleCarousel?.destroy();
  fallingTitle?.destroy();
  fallingTitle = undefined;
  disposeTitleRobots?.();
  disposeTitleRobots = undefined;
  const slide = slides[current];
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
  $('presentation').classList.toggle('model-slide', slide.title === 'Modell');
  $('presentation').classList.toggle('camera-slide', slide.scene === 'cameras');
  $('visual').querySelector('.camera-labels')?.remove();
  $('visual').querySelector('.human-camera-reference')?.remove();
  $('visual').querySelector('.input-visual-overlay')?.remove();
  $('visual').querySelector('.output-visual-overlay')?.remove();
  $('visual').querySelector('.latent-matrix')?.remove();
  const heading = element('h1', slide.layout==='probability' ? 'Modell' : slide.scene === 'ironing-wireframe' ? 'Eingabe' : slide.focusGroup === 'output' ? 'Ausgabe' : slide.title);
  if (isTitle) {
    const [headline, subtitle] = slide.title.split('\n');
    heading.replaceChildren(element('span', headline, 'title-headline'), document.createTextNode(' '), element('span', subtitle, 'title-subtitle'));
  }
  const content = isTitle ? [heading] : [element('p', slide.section, 'eyebrow'), heading];
  let probabilityPanel;
  if (slide.lead) content.push(element('p', slide.lead, 'lead'));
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
    const diagram=element('div','','policy-survey-diagram');
    const input=element('section','','survey-column survey-input');input.append(element('h2','Eingabe'));
    const symbols=(container,items)=>{
      const grid=element('div','','survey-symbols');
      items.forEach(([icon,label])=>{const symbol=element('span',icon,'survey-symbol');symbol.title=label;symbol.setAttribute('aria-label',label);symbol.setAttribute('role','img');grid.append(symbol);});
      container.append(grid);
    };
    symbols(input,isWorld ? [['📷','Bilder'],['∠','Gelenkpositionen'],['◬','Sprache']] : isVla ? (step===1 ? [['📷','Bilder'],['◬','Sprache']] : [['📷','Bilder'],['∠','Gelenkpositionen'],['◬','Sprache']]) : step===0
      ? [['📷','Bilder'],['∠','Gelenkpositionen'],['⬡','3D-Eingabe'],['↗','Endeffektorposition'],['⌁','Werkzeug-Zustand'],['⊕','Kraft und Drehmoment'],['✋','Tastsinn'],['◷','Verlauf'],['◬','Sprache'],['▧','Zielbild'],['▶','Task Demonstrationen']]
      : [['📷','Kamera'],['∠','Gelenkpositionen']]);
    const model=element('section','','survey-model');
    const architectures=isWorld ? [null,{name:'World-Action Model',blocks:['▣  Vorhergesagter Weltzustand','Intern für Aktionen genutzt']},{name:'Video Prediction Policy · Beispiel',blocks:['Videomodell: zukünftige Repräsentation ▣','Aktuelle Beobachtung + Zukunft','Inverse Dynamics → Aktionssequenz']}] : isVla ? [null,{name:'RT-1',blocks:['Sprachkonditionierter Bild-Encoder','TokenLearner','Transformer','Diskrete Aktionstokens']},{name:'π₀',blocks:['Vortrainiertes Vision-Language Model','Action Expert · Flow Matching','Kontinuierliche Aktionssequenz']}] : [null,null,{name:'ACT',blocks:['Bild-Encoder (CNN) + Gelenkpositionen','Transformer Encoder–Decoder','Aktionschunk']},{name:'CNN-basierte Diffusion Policy',blocks:['Bild-Encoder + Beobachtungsverlauf','Rauschen → 1D CNN · Entrauschen ↻','Aktionssequenz']}];
    const architecture=architectures[step];
    if(architecture){
      model.append(element('h2',architecture.name));
      const blocks=element('div','','architecture-blocks');
      architecture.blocks.forEach((label,index)=>{if(index)blocks.append(element('span','↓','architecture-arrow'));const block=element('div',label,'architecture-block');if(isWorld&&step===1&&index===0)block.classList.add('world-arrival');blocks.append(block);});
      model.append(blocks);
    }else model.append(element('h2','Modell'),element('div','?','survey-question'));
    const output=element('section','','survey-column survey-output');output.append(element('h2','Ausgabe'));
    symbols(output,isWorld&&step===0?[['⇢','Aktionssequenz'],['▣','Zukünftiger Weltzustand']]:!isWorld&&!isVla&&step===0?[['→','Einzelne Aktion'],['⇢','Aktionssequenz'],['▣','Zukünftiger Weltzustand']]:isVla&&step===1?[['→','Einzelne Aktion']]:[['⇢','Aktionssequenz']]);
    diagram.append(input,element('span','→','survey-arrow'),model,element('span','→','survey-arrow'),output);
    content.push(diagram);
  }
  if (slide.layout === 'local-demo') {
    localDemo = mountLocalDemo(slide);
    content.push(localDemo.element);
  }
  if (slide.equation && slide.title === 'Modell') {
    const flow = element('div', '', 'equation io-equation');
    [[diagramText.middleware,'input-middleware-heading'],['Eingabe','input'],['Programm','model'],['Ausgabe','output'],[diagramText.middleware,'middleware']].forEach(([label,kind]) => flow.append(element('span',label,kind)));
    const layout=element('div','','io-layout');layout.append(flow);content.push(layout);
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
      if (slide.title === 'Modell') panel.dataset.ioGroup = group.id;
      if (group.color) panel.classList.add(`interface-${group.color}`);
      if(slide.scene!=='ironing-wireframe' && slide.focusGroup!=='output') panel.append(element('h2', group.title));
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
          if (slide.title === 'Modell') part.dataset.ioDetail = section.id;
          part.classList.toggle('focused', focused);
          part.classList.toggle('muted', !!slide.focusSection && slide.focusSection !== 'all' && !focused);
          part.append(element('h3', section.title));
          addWords(part, slide.showAllDetails ? [section.example] : section.words, focused);
          panel.append(part);
        });
      } else if (group.words?.length && (slide.focusGroup || slide.focusSection)) addWords(panel, slide.showAllDetails && group.example ? [group.example] : group.words, slide.focusGroup === group.id);
      if (group.id === 'model') {
        const figure=element('figure','','mlp-illustration');
        figure.setAttribute('aria-label','Schematische Illustration eines vollständig verbundenen neuronalen Netzes mit drei Schichten.');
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
        figure.append(svg,element('figcaption','Schematisches MLP · drei Schichten'));
        panel.append(figure);
        if(slide.title==='Modell')panel.append(element('div','?','io-question'));
      }
      tour.append(panel);
    });
    if(slide.title==='Modell') {
      const inputMiddleware=element('section','','interface-panel input-middleware');inputMiddleware.dataset.ioGroup='input-middleware';
      inputMiddleware.append(element('h2',diagramText.inputMiddleware),element('p',diagramText.inputMiddlewareDetail));tour.append(inputMiddleware);
      const controller=element('section','','interface-panel interface-controller');controller.dataset.ioGroup='controller';
      controller.append(element('h2',diagramText.controller),element('p',diagramText.controllerDetail));
      const safety=element('div',diagramText.safety,'controller-safety');safety.dataset.ioSafety='';
      safety.title=diagramText.safetyDetail;controller.append(safety);tour.append(controller);
    }
    if(slide.title==='Modell') content.find(node=>node.classList.contains('io-layout')).append(tour);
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
  if (slide.points.length && slide.layout !== 'interface') {
    const list=element('ul','');
    slide.points.forEach((p,index)=>{
      let pointText=p;
      if(probabilityPanel && probabilityStep>=1) pointText=pointText.replace('Rechts: bisheriger Verlauf und Ziel.', 'Rechts: Startzustand und Ziel.');
      if(probabilityPanel && probabilityStep===2) pointText=pointText.replace('g: Ziel', 'l: sprachlich beschriebener Zielzustand');
      const point=element('li',pointText);
      if(['Gründe','Anforderungen'].includes(slide.title)) {
        point.classList.add('reason-point');
        point.classList.toggle('is-current',index===reasonsStep);
        point.setAttribute('aria-current',String(index===reasonsStep));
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
  $('copy').replaceChildren(...content);
  if (slide.title === 'Modell') applyIoReveal();
  if(slide.scene==='ironing-wireframe') updateInputStep();
  if (isTitle) disposeTitleRobots = mountTitleRobots($('presentation'), heading.querySelector('.title-headline')); 
  $('visual-label').textContent=slide.label;
  $('position').textContent=`${String(current+1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')}`;
  $('progress').style.width=`${(current+1)/slides.length*100}%`;
  $('previous').disabled=current===0; $('next').disabled=current===slides.length-1;
  $('notes').textContent=slide.notes;
  document.title=formatText(uiText.documentTitle, {number:current+1,title:slide.title.replace('\n',' ')});
  [...$('slide-grid').children].forEach((button,i)=>button.setAttribute('aria-current',String(i===current)));
  if(slide.title==='Anforderungen' && slides[current+1]?.scene) scene?.prepareLaptopPreview(slides[current+1].scene);
  scene?.setSlide(slide.section==='Die Ausgangsfrage'?`shirt-intro-${ironingIntroStep}`:slide.scene);
  if(['policy-survey','vla-survey','world-survey'].includes(slide.layout)){
    const isVla=slide.layout==='vla-survey';
    const active=isVla||slide.layout==='world-survey'||policySurveyStep>0;
    const rt1=isVla&&vlaSurveyStep===1;
    scene?.setOutputMode(active?(rt1?'vla-rt1':'survey'):null);
    if(active){const overlay=element('div',rt1?'Kamera + Sprache → Aktion · schematische Illustration':isVla||slide.layout==='world-survey'?'Kamera + Gelenkwinkel + Sprache → Aktionssequenz · schematische Illustration':'Kamera + Gelenkwinkel → Aktionssequenz · schematische Illustration','output-visual-overlay');$('visual').append(overlay);}
  }
  if(slide.scene==='ironing-wireframe'){
    const overlay=element('div','','input-visual-overlay');overlay.hidden=true;overlay.setAttribute('aria-live','polite');$('visual').append(overlay);
    const reference=element('div','','human-camera-reference');reference.hidden=true;
    reference.innerHTML='<svg viewBox="0 0 140 180" aria-hidden="true"><g fill="none" stroke="#57b88f" stroke-width="2"><circle cx="70" cy="25" r="15"/><path d="M70 40 L70 105 M70 53 L40 78 L26 104 M70 53 L100 78 L114 104 M70 105 L48 151 M70 105 L92 151 M47 58 L93 58 L87 103 L53 103 Z"/></g><g fill="#ffb36c"><circle data-location="0" cx="18" cy="35" r="6"/><circle data-location="1" cx="114" cy="104" r="6"/><circle data-location="2" cx="70" cy="14" r="6"/><circle data-location="3" cx="70" cy="70" r="6"/><circle data-location="4" cx="18" cy="35" r="8"/></g></svg>';
    const label=element('span','','human-camera-label');reference.append(label);$('visual').append(reference);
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
  if(slide.title==='Anforderungen') scene?.nodForRequirement();
  if(slide.title==='Gründe') scene?.setReasonsPoint(document.querySelector('.reason-point.is-current'));
  if(slide.title==='Modell') scene?.setIOFocus(ioRevealStep<=4?ioRevealStep:ioRevealStep<=6?4:ioRevealStep-2,ioRevealStep>=6,ioRevealStep===5||ioRevealStep===6);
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
function advance(direction) {
  if(transitioningToModel) return;
  if(slides[current].layout==='policy-survey'){
    const next=policySurveyStep+direction;
    if(next>=0&&next<=3){policySurveyStep=next;render();return;}
  }
  if(slides[current].layout==='vla-survey'){
    const next=vlaSurveyStep+direction;
    if(next>=0&&next<=2){vlaSurveyStep=next;render();return;}
  }
  if(slides[current].layout==='world-survey'){
    const next=worldSurveyStep+direction;
    if(next>=0&&next<=2){worldSurveyStep=next;render();return;}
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
  if(slides[current].section==='Die Ausgangsfrage'){
    if(direction>0&&ironingIntroStep<3){ironingIntroStep++;scene?.setSlide(`shirt-intro-${ironingIntroStep}`);return;}
    if(direction<0&&ironingIntroStep>0){ironingIntroStep--;scene?.setSlide(`shirt-intro-${ironingIntroStep}`);return;}
  }
  if (['Gründe','Anforderungen'].includes(slides[current].title)) {
    const maxStep=slides[current].points.length-1;
    if(direction>0&&reasonsStep<maxStep){reasonsStep++;updateReasonsHighlight(direction);return;}
    if(direction<0&&reasonsStep>0){reasonsStep--;updateReasonsHighlight(direction);return;}
  }
  if (slides[current].title === 'Modell') {
    const maxStep = 10;
    if (direction > 0 && ioRevealStep < maxStep) { ioRevealStep++; applyIoReveal(); return; }
    if (direction < 0 && ioRevealStep > 0) { ioRevealStep--; applyIoReveal(); return; }
  }
  if (localDemo?.advance(direction)) return;
  if (titleCarousel?.advance(direction)) return;
  if(direction>0 && slides[current].title==='Anforderungen' && slides[current+1]?.title==='Modell' && scene){
    transitioningToModel=true;
    scene.putDownIron(()=>scene.zoomIntoLaptop(()=>{transitioningToModel=false;go(current+1);}));
    return;
  }
  const next = advancePresentation(current, titleStep, direction, slides.length);
  titleStep = next.step;
  if (next.slide === current && titleCarousel) titleCarousel.setStep(titleStep);
  else go(next.slide, titleStep);
}
function go(index, step = 0, start = false) {
  if (index !== current) {
    const backwards=index<current && !start;
    const destination=slides[Math.max(0,Math.min(slides.length-1,index))];
    probabilityStep=backwards&&destination.layout==='probability'?2:0;
    variantsStep=backwards&&destination.layout==='model-variants'?destination.variants.length:0;
    policySurveyStep=backwards&&destination.layout==='policy-survey'?3:0;
    vlaSurveyStep=backwards&&destination.layout==='vla-survey'?2:0;
    worldSurveyStep=backwards&&destination.layout==='world-survey'?2:0;
    outputStep=backwards&&destination.focusGroup==='output'?outputSteps.length-1:0;
    inputStep=backwards&&destination.scene==='ironing-wireframe'?inputSteps.length-1:0;
    ironingIntroStep=backwards&&destination.section==='Die Ausgangsfrage'?3:0;
    ioRevealStep=backwards&&destination.title==='Modell'?10:0;
    reasonsStep=backwards&&['Gründe','Anforderungen'].includes(destination.title)?destination.points.length-1:0;
  }
  titleStep = step;
  current=Math.max(0,Math.min(slides.length-1,index));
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
  const overlay=document.querySelector('.input-visual-overlay');if(overlay){overlay.hidden=!(stage.word==='Sprache'||stage.word==='Zielbild'||stage.word==='Task Demonstrationen'||stage.representation);overlay.textContent=stage.word==='Sprache'?'„Greife das Bügeleisen.“':stage.word==='Zielbild'?'Zielbild · schematisch':stage.word==='Task Demonstrationen'?'Erfolgreiches Greifen · illustrative Demonstration':stage.representation==='Strukturierte Szene'?'Objekte: Tisch · Hemd · Bügeleisen · Roboter':stage.representation?`${stage.representation} · schematische Illustration`:'';}
  scene?.setInputRepresentation(stage.representation ?? null,stage.word==='Zielbild'?'image':stage.word==='Task Demonstrationen'?'demonstration':null);
  const figure=document.querySelector('.human-camera-reference');if(figure){figure.hidden=stage.camera==null;figure.querySelector('.human-camera-label').textContent=stage.camera==null?'':cameraViews[stage.camera].name;figure.querySelectorAll('[data-location]').forEach(node=>node.classList.toggle('active',stage.camera===4||node.dataset.location===String(stage.camera)));}
  scene?.setInputCamera(stage.camera ?? -1);
  scene?.setInputKinematics(inputKinematicMode(stage.word));
}
function updateReasonsHighlight(direction=1) {
  document.querySelectorAll('.reason-point').forEach((point,index)=>{
    const active=index===reasonsStep;
    point.classList.toggle('is-current',active);
    point.setAttribute('aria-current',String(active));
  });
  scene?.setReasonsPoint(document.querySelector('.reason-point.is-current'));
  if(slides[current].title==='Anforderungen') scene?.nodForRequirement(direction);
}

function applyIoReveal() {
  const modelName=ioRevealStep>=6?'Learned Policy':ioRevealStep>=5?'Policy':'Programm';
  const sceneStep=ioRevealStep<=4?ioRevealStep:ioRevealStep<=6?4:ioRevealStep-2;
  const modelHeading=document.querySelector('.model-slide .io-equation > .model');if(modelHeading)modelHeading.textContent=modelName;
  const modelPanel=document.querySelector('[data-io-group="model"]');
  if(modelPanel){
    const title=modelPanel.querySelector('h2');if(title)title.textContent=modelName;
    const figure=modelPanel.querySelector('.mlp-illustration');if(figure)figure.hidden=ioRevealStep<6;
    const question=modelPanel.querySelector('.io-question');if(question)question.hidden=ioRevealStep>=6;
  }
  const groups = document.querySelectorAll('[data-io-group]');
  groups.forEach(panel => {
    const id = panel.dataset.ioGroup;
    const visible = id === 'input' || id === 'model' && ioRevealStep >= 3 || id === 'output' && ioRevealStep >= 4 || id==='controller' && ioRevealStep>=7 || id==='input-middleware' && ioRevealStep>=9;
    panel.hidden = false;
    panel.classList.toggle('io-placeholder',!visible);
    panel.setAttribute('aria-hidden',String(!visible));
    panel.classList.toggle('io-open', visible);
    const currentGroup = ioRevealStep < 3 ? 'input' : ioRevealStep === 3 || ioRevealStep===5 || ioRevealStep===6 ? 'model' : ioRevealStep===4?'output':ioRevealStep<9?'controller':ioRevealStep===9?'input-middleware':'';
    panel.classList.toggle('io-current', ioRevealStep > 0 && id === currentGroup);
    panel.classList.toggle('io-dimmed', ioRevealStep > 0 && visible && id !== currentGroup);
  });
  const safety=document.querySelector('[data-io-safety]');if(safety)safety.hidden=ioRevealStep<8;
  document.querySelectorAll('[data-io-detail]').forEach(part => {
    const visible = part.dataset.ioDetail === 'state' ? ioRevealStep >= 1 : ioRevealStep >= 2;
    part.hidden = !visible;
    part.classList.toggle('io-open', visible);
  });
  $('presentation').classList.toggle('io-unfolding', slides[current]?.title === 'Modell' && ioRevealStep > 0);
  $('presentation').classList.toggle('io-middleware', slides[current]?.title === 'Modell' && ioRevealStep >= 7);
  $('presentation').classList.toggle('io-input-middleware', slides[current]?.title === 'Modell' && ioRevealStep >= 9);
  requestAnimationFrame(alignInputMiddleware);
  if(slides[current]?.title==='Modell') scene?.setIOFocus(sceneStep,ioRevealStep>=6,ioRevealStep===5||ioRevealStep===6);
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
  const button=element('button',''); button.append(element('span',String(i+1).padStart(2,'0')),element('strong',slide.title.replace('\n',' ')),element('small',slide.section));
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
window.addEventListener('hashchange',()=>{current=indexFromHash(location.hash,slides.length);render();});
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
  const actions={ArrowRight:()=>advance(1),PageDown:()=>{if(current<slides.length-1)go(current+1,0,true);},' ':()=>advance(1),ArrowLeft:()=>advance(-1),PageUp:()=>{if(current>0)go(current-1,0,true);},Home:()=>go(0),End:()=>go(slides.length-1),g:toggleOverview,n:toggleNotes,f:fullscreen};
  const action=actions[event.key]; if(action){event.preventDefault();action();}
});
render();
