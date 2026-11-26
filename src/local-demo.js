import { localDemoText } from './texts.js';

export function createDemoCard(slide) {
  const element = document.createElement('section'); element.className = 'local-demo';
  const make = (tag, text = '', className = '') => {
    const node = document.createElement(tag); node.textContent = text; node.className = className; return node;
  };
  const stage = make('div', '', 'demo-stage');
  const figure = make('figure', '', 'demo-video');
  const video = document.createElement('video');
  video.src = slide.video.src; video.poster = slide.video.poster;
  video.preload = 'metadata'; video.playsInline = true; video.controls = true;
  video.setAttribute('aria-label', slide.video.title);
  const mediaFrame = make('div', '', 'demo-media-frame');
  const promptOverlay = make('button', '', 'demo-prompt-overlay');
  promptOverlay.hidden = !slide.video.prompt;
  promptOverlay.append(
    make('span', localDemoText.promptLabel, 'demo-prompt-label'),
    make('span', slide.video.prompt ?? '', 'demo-prompt-text'),
    make('span', localDemoText.play, 'demo-prompt-play'),
  );
  mediaFrame.append(video, promptOverlay);
  const buttons = make('div', '', 'video-controls');
  const toggle = make('button', localDemoText.play), stop = make('button', localDemoText.stop);
  const status = make('span'); status.setAttribute('role','status');
  buttons.append(toggle,stop,status); figure.append(mediaFrame,buttons);
  const explanation = make('div', '', 'demo-explanation');
  const observation = make('h2', slide.experiment.observation, 'demo-observation');
  const reveal = make('button', slide.experiment.revealHint, 'demo-reveal');
  const caveat = make('div', '', 'demo-caveat'); caveat.hidden=true;
  const caveatTitle = make('h3',slide.experiment.caveatTitle);
  const metrics = make('dl', '', 'demo-metrics');
  slide.experiment.metrics.forEach(metric => {
    const group=make('div'); group.append(make('dt',metric.label),make('dd',metric.value));metrics.append(group);
  });
  const points=make('ul');slide.experiment.caveatPoints.forEach(point=>points.append(make('li',point)));
  caveat.append(caveatTitle,metrics,points,make('p',slide.experiment.conclusion,'demo-conclusion'));
  const replayHint=make('p',localDemoText.arrowReplayHint,'demo-replay-hint');replayHint.hidden=true;
  explanation.append(observation,reveal,caveat,replayHint);stage.append(figure,explanation);element.append(stage);
  let disposed=false;
  let arrowReplayUsed=false;
  let playbackStarted=false;
  function showObservation(visible){
    explanation.style.visibility=visible?'visible':'hidden';
    explanation.setAttribute('aria-hidden',String(!visible));
    element.classList.toggle('has-observation',visible);
  }
  showObservation(false);
  function showCaveat(visible) {
    caveat.hidden=!visible;reveal.hidden=visible;
    element.classList.toggle('has-caveat',visible);
    if(visible)showObservation(true);
    if(visible&&document.activeElement===reveal) toggle.focus({preventScroll:true});
  }
  function updateLabel() {toggle.textContent=video.ended?localDemoText.replay:video.paused?localDemoText.play:localDemoText.pause;}
  async function togglePlayback() {
    if(!video.paused&&!video.ended) {video.pause();return;}
    if(video.ended) {video.currentTime=0;showCaveat(false);showObservation(false);replayHint.hidden=true;}
    status.textContent='';
    try {await video.play();} catch {if(!disposed) status.textContent=localDemoText.playError;}
  }
  function stopPlayback() {playbackStarted=false;video.pause();video.currentTime=0;showCaveat(false);showObservation(false);arrowReplayUsed=false;replayHint.hidden=true;promptOverlay.hidden=!slide.video.prompt;updateLabel();}
  video.addEventListener('play',()=>{
    playbackStarted=true;
    if(document.activeElement===promptOverlay) toggle.focus({preventScroll:true});
    promptOverlay.hidden=true;updateLabel();
  });video.addEventListener('pause',updateLabel);
  video.addEventListener('ended',()=>{showCaveat(true);replayHint.hidden=arrowReplayUsed;updateLabel();});
  video.addEventListener('error',()=>{if(!disposed)status.textContent=localDemoText.error;});
  promptOverlay.onclick=togglePlayback;
  toggle.onclick=togglePlayback;stop.onclick=stopPlayback;
  reveal.onclick=()=>{video.pause();showCaveat(true);};
  return {
    element,
    advance(direction) {
      if(direction>0&&!playbackStarted){togglePlayback();return true;}
      if(direction>0&&caveat.hidden){video.pause();showCaveat(true);return true;}
      if(direction>0&&video.ended&&!arrowReplayUsed){arrowReplayUsed=true;replayHint.hidden=true;video.currentTime=0;video.play().catch(()=>{if(!disposed)status.textContent=localDemoText.playError;});return true;}
      if(direction<0&&!caveat.hidden) {showCaveat(false);showObservation(false);return true;}
      return false;
    },
    controlVideo(action) {
      if(action==='togglePlayback') togglePlayback();
      else if(action==='stop') stopPlayback();
      else if(action==='toggleMute') video.muted=!video.muted;
    },
    pause() {video.pause();},
    destroy() {disposed=true;video.pause();video.removeAttribute('src');video.load();},
  };
}


export function mountLocalDemo(slide) {
  const element=document.createElement('section'); element.className='experiment-carousel';
  element.setAttribute('aria-label',localDemoText.carouselLabel);
  element.setAttribute('aria-roledescription',localDemoText.carouselRole);
  const viewport=document.createElement('div');viewport.className='experiment-viewport';
  const nav=document.createElement('nav');nav.className='carousel-nav';nav.setAttribute('aria-label',localDemoText.attemptPicker);
  const cards=slide.attempts.map(attempt=>createDemoCard(attempt));
  const buttons=slide.attempts.map((attempt,i)=>{
    const button=document.createElement('button');button.className='carousel-progress-step';button.setAttribute('aria-label',attempt.label);
    button.onclick=()=>select(i);nav.append(button);return button;
  });
  cards.forEach(card=>viewport.append(card.element));element.append(viewport,nav);
  let current=0;
  function select(index) {
    const next=Math.max(0,Math.min(cards.length-1,index));
    if(next!==current) {
      cards[current].pause();
      if(cards[current].element.contains(document.activeElement)) buttons[next].focus({preventScroll:true});
    }
    current=next;
    cards.forEach((card,i)=>{
      const active=i===current;
      card.element.inert=!active;
      card.element.setAttribute('aria-hidden',String(!active));
      card.element.classList.toggle('is-active',active);
      card.element.style.setProperty('--offset',i-current);
      buttons[i].setAttribute('aria-current',String(active));
    });
  }
  select(0);
  return {
    element,
    advance(direction) {
      if(cards[current].advance(direction)) return true;
      const next=current+direction;
      if(next<0||next>=cards.length) return false;
      select(next);return true;
    },
    controlVideo(action) {cards[current].controlVideo(action);},
    destroy() {cards.forEach(card=>card.destroy());},
  };
}
