import { uiText } from './texts.js';
import { bindText, formatText } from './text-utils.js';
import './style.css';
import { mountFallingTitle } from './falling-title.js';
import { slides, indexFromHash } from './slides.js';
import { createScene } from './scene.js';
import { createTitleMedia } from './title-media.js';
import { advancePresentation } from './navigation.js';
import { interfaceGroups, cameraViews } from './interface-tour.js';
import { mountTitleRobots } from './title-robots.js';

bindText(document, uiText);
const $ = id => document.getElementById(id);
let current = indexFromHash(location.hash, slides.length);
let scene;
let titleStep = 0;
let titleCarousel;
let disposeTitleRobots;
let fallingTitle;
try { scene = createScene($('scene')); }
catch (error) { console.warn('WebGL unavailable:', error); $('scene').hidden = true; $('fallback').hidden = false; }
const picker = $('overview');
function element(tag, text, className) {
  const node = document.createElement(tag); node.textContent = text;
  if(className) node.className = className;
  return node;
}
function render() {
  titleCarousel?.destroy();
  fallingTitle?.destroy();
  fallingTitle = undefined;
  disposeTitleRobots?.();
  disposeTitleRobots = undefined;
  const slide = slides[current];
  const isTitle = slide.layout === 'title';
  const isCarousel = slide.layout === 'carousel';
  $('presentation').classList.toggle('title-slide', isTitle);
  $('presentation').classList.toggle('carousel-slide', isCarousel);
  $('presentation').classList.toggle('interface-slide', slide.layout === 'interface');
  $('presentation').classList.toggle('camera-slide', slide.scene === 'cameras');
  $('visual').querySelector('.camera-labels')?.remove();
  const heading = element('h1', slide.title);
  if (isTitle) {
    const [headline, subtitle] = slide.title.split('\n');
    heading.replaceChildren(element('span', headline, 'title-headline'), document.createTextNode(' '), element('span', subtitle, 'title-subtitle'));
  }
  const content = isTitle ? [heading] : [element('p', slide.section, 'eyebrow'), heading];
  if (slide.lead) content.push(element('p', slide.lead, 'lead'));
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
  if (slide.equation) content.push(element('div', slide.equation, 'equation'));
  if (slide.layout === 'interface') {
    const tour = element('div', '', 'interface-panels');
    tour.setAttribute('aria-label', uiText.interfaceLabel);
    interfaceGroups.forEach(group => {
      const panel = element('section', '', 'interface-panel');
      panel.classList.toggle('focused', slide.focusGroup === group.id);
      panel.classList.toggle('muted', !!slide.focusGroup && slide.focusGroup !== group.id);
      panel.append(element('h2', group.title));
      const words = element('div', '', 'interface-words');
      group.words.forEach(word => {
        const item = element('span', word);
        item.classList.toggle('focused-word', slide.focusGroup === group.id && slide.focusWord === word);
        words.append(item);
      });
      panel.append(words); tour.append(panel);
    });
    content.push(tour);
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
    const list=element('ul',''); slide.points.forEach(p=>list.append(element('li',p))); content.push(list);
  }
  if(slide.sources) {
    const sources=element('div','','sources');
    slide.sources.forEach(([title,url])=>{const a=element('a',title+' ↗');a.href=url;a.target='_blank';a.rel='noreferrer';sources.append(a);});
    content.push(sources);
  }
  $('copy').replaceChildren(...content);
  if (isTitle) disposeTitleRobots = mountTitleRobots($('presentation'), heading.querySelector('.title-headline')); 
  $('visual-label').textContent=slide.label;
  $('position').textContent=`${String(current+1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')}`;
  $('progress').style.width=`${(current+1)/slides.length*100}%`;
  $('previous').disabled=current===0; $('next').disabled=current===slides.length-1;
  $('notes').textContent=slide.notes;
  document.title=formatText(uiText.documentTitle, {number:current+1,title:slide.title.replace('\n',' ')});
  [...$('slide-grid').children].forEach((button,i)=>button.setAttribute('aria-current',String(i===current)));
  scene?.setSlide(slide.scene);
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

}
function advance(direction) {
  if (titleCarousel?.advance(direction)) return;
  const next = advancePresentation(current, titleStep, direction, slides.length);
  titleStep = next.step;
  if (next.slide === current && titleCarousel) titleCarousel.setStep(titleStep);
  else go(next.slide, titleStep);
}
function go(index, step = 0) {
  titleStep = step;
  current=Math.max(0,Math.min(slides.length-1,index));
  if(location.hash!==`#${current+1}`) location.hash=String(current+1);
  else render();
}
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
    if (titleCarousel?.controlVideo && !event.repeat) {
      const activeVideo = titleCarousel.element.querySelector('.is-active [data-video]');
      if (activeVideo) { event.preventDefault(); titleCarousel.controlVideo(action); return; }
    }
    if (event.repeat) { event.preventDefault(); return; }
  }
  if(event.target.closest('button,a') && [' ','Enter'].includes(event.key)) return;
  const actions={ArrowRight:()=>advance(1),PageDown:()=>advance(1),' ':()=>advance(1),ArrowLeft:()=>advance(-1),PageUp:()=>advance(-1),Home:()=>go(0),End:()=>go(slides.length-1),g:toggleOverview,n:toggleNotes,f:fullscreen};
  const action=actions[event.key]; if(action){event.preventDefault();action();}
});
render();
