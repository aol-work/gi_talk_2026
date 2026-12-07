import { setVideoSource } from './video-source.js';
import { externalMediaLink } from './external-media.js';
import {evaluationCardRange,evaluationStepCount} from './evaluation-reveal.js';
export function originalExampleState(slide, step){
  const count=slide.originalExamples.length;
  const bounded=Math.max(0,Math.min(step,evaluationStepCount(slide)-1));
  return {
    exampleIndex:Math.min(count-1,Math.floor(bounded/3)),
    phase:bounded<count*3?['preview','playing','score'][bounded%3]:'score',
    cardIndex:slide.cards.findIndex((_,index)=>{const {start,end}=evaluationCardRange(slide,index);return bounded>=start&&bounded<=end;}),
  };
}

export function buildOriginalExample(slide,step){
  const state=originalExampleState(slide,step),data=slide.originalExamples[state.exampleIndex];
  const el=(tag,text='',className='')=>{const node=document.createElement(tag);node.textContent=text;node.className=className;return node;};
  const card=el('section','','eval-card original-example eval-card-selectable');
  card.classList.toggle('eval-card-active',state.cardIndex===0);
  card.classList.toggle('original-example-expanded',state.phase==='playing');
  card.dataset.phase=state.phase;
  card.append(el('h2',slide.cards[0].title),el('p',data.title,'eval-example'),el('p',data.training,'eval-text'),el('p',data.challenge,'eval-text'));
  const media=el('div','','original-example-media');
  const video=el('video','','eval-card-video');setVideoSource(video,data.src);video.poster=data.poster;
  video.muted=true;video.loop=true;video.playsInline=true;video.preload='metadata';video.controls=state.phase==='playing';
  video.setAttribute('aria-label',data.title);video.dataset.exampleVideo='';
  video.dataset.evalActive=String(state.phase==='playing');
  media.append(video);
  if(state.phase==='score'){
    const score=el('div','','original-example-score');score.setAttribute('role','status');
    score.append(el('strong',data.score),el('span',data.metric));media.append(score);
  }
  card.append(media,externalMediaLink(data.src),el('p',state.phase==='score'?data.protocol:data.caption,'original-example-caption'));
  return card;
}
