import { uiText } from './texts.js';
// The clip's ENDED event starts a separate fall clock: media time stops at the end.
export function fallProgress(index, elapsed, distance) {
  const delay = ((index * 37 + 13) % 101) * .002;
  const duration = Math.max(.45, Math.sqrt(2 * Math.max(0, distance) / 1400));
  return Math.max(0, Math.min(1, (elapsed - delay) / duration));
}
export function lowestPoint(points, angle) {
  const c = Math.cos(angle), s = Math.sin(angle);
  return points.reduce((best, p) => {
    const rotated = {x:p.x*c-p.y*s, y:p.x*s+p.y*c};
    return rotated.y > best.y ? rotated : best;
  }, {x:0,y:-Infinity});
}
function surfaceY(path, x) {
  const matrix = path?.getScreenCTM();
  if (!matrix) return innerHeight - 80;
  const pointAt = distance => {
    const p = path.getPointAtLength(distance);
    return new DOMPoint(p.x,p.y).matrixTransform(matrix);
  };
  let low=0, high=path.getTotalLength();
  for(let i=0;i<14;i++) {
    const middle=(low+high)/2;
    if(pointAt(middle).x<x) low=middle; else high=middle;
  }
  return pointAt((low+high)/2).y;
}
export function mountFallingTitle(heading) {
  const text=heading.textContent;
  const letters=[];
  heading.setAttribute('aria-label',text);
  heading.replaceChildren();
  for (const token of text.split(/(\s+)/)) {
    if (/^\s+$/.test(token)) {heading.append(document.createTextNode(token));continue;}
    const word=document.createElement('span');word.className='falling-word';word.setAttribute('aria-hidden','true');
    for (const char of token) {
      const span=document.createElement('span');span.textContent=char;
      span.dataset.fallWord=String(token.includes(uiText.fallingWord));
      word.append(span);letters.push(span);
    }
    heading.append(word);
  }
  let scope='word', paused=false;
  const selectedLetters=()=>scope==='all'?letters:letters.filter(letter=>letter.dataset.fallWord==='true');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const ground=document.querySelector('.divider-base');
  let layer, pieces=[], raf=0, elapsed=0, previous, active=false, ended=false, destroyed=false;
  function measure() {
    pieces.forEach(piece=>piece.node.remove()); pieces=[];
    if(!active) return;
    selectedLetters().forEach((letter,index)=>{
      const rect=letter.getBoundingClientRect(), style=getComputedStyle(letter);
      const probe=document.createElement('span');
      probe.style.cssText='display:inline-block;width:0;height:0;vertical-align:baseline';
      letter.append(probe);
      const baseline=probe.getBoundingClientRect().top-rect.top; probe.remove();
      const node=document.createElement('span'); node.textContent=letter.textContent;
      Object.assign(node.style,{position:'absolute',left:'0',top:'0',width:`${rect.width}px`,height:`${rect.height}px`,fontFamily:style.fontFamily,fontSize:style.fontSize,fontWeight:style.fontWeight,fontStyle:style.fontStyle,lineHeight:style.lineHeight,letterSpacing:style.letterSpacing,color:style.color,whiteSpace:'pre',transformOrigin:'center center'});
      layer.append(node);
      // Sample the visible glyph rather than the line box, avoiding a floating baseline gap.
      const canvas=document.createElement('canvas');
      canvas.width=Math.ceil(rect.width+8); canvas.height=Math.ceil(rect.height+8);
      const ctx=canvas.getContext('2d',{willReadFrequently:true});
      ctx.font=`${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      ctx.textBaseline='alphabetic';ctx.fillText(letter.textContent,4,baseline+4);
      const pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data, points=[];
      for(let x=0;x<canvas.width;x++) {
        let top, bottom;
        for(let y=0;y<canvas.height;y++) if(pixels[(y*canvas.width+x)*4+3]>100) {top??=y;bottom=y+1;}
        if(top!==undefined) points.push({x:x-4-rect.width/2,y:top-4-rect.height/2},{x:x-4-rect.width/2,y:bottom-4-rect.height/2});
      }
      if(!points.length) points.push({x:0,y:rect.height/2});
      const seed=(index*37+13)%101;
      const targetX=Math.max(45,Math.min(innerWidth-45,rect.left+rect.width/2+(index-(selectedLetters().length-1)/2)*8+(seed-50)*.4));
      pieces.push({node,points,width:rect.width,height:rect.height,x:rect.left+rect.width/2,y:rect.top+rect.height/2,targetX,angle:(seed-50)*2.4});
    });
    draw();
  }
  function draw() {
    pieces.forEach((piece,index)=>{
      const progress=reduced.matches?1:fallProgress(index,elapsed,surfaceY(ground,piece.targetX)-piece.y);
      const angle=piece.angle*progress, radians=angle*Math.PI/180;
      const support=lowestPoint(piece.points,radians);
      const x=piece.x+(piece.targetX-piece.x)*progress;
      const landingY=surfaceY(ground,x+support.x)-support.y;
      const y=piece.y+(landingY-piece.y)*progress*progress;
      piece.node.style.transform=`translate(${x-piece.width/2}px, ${y-piece.height/2}px) rotate(${angle}deg)`;
    });
  }
  function frame(now) {
    if(!active||destroyed) return;
    if(previous!==undefined) elapsed+=Math.min((now-previous)/1000,.05);
    previous=now; draw();
    raf=requestAnimationFrame(frame);
  }
  function restart() {
    cancelAnimationFrame(raf); previous=undefined;
    if(!active) return;
    draw();
    if(!document.hidden&&!reduced.matches&&!paused) raf=requestAnimationFrame(frame);
  }
  function reset() {
    active=false;ended=false;paused=false;elapsed=0;previous=undefined;cancelAnimationFrame(raf);
    layer?.remove();layer=undefined;pieces=[];letters.forEach(letter=>{letter.style.visibility='';});
  }
  function trigger() {
    if(active||destroyed) return;
    active=true;elapsed=0;
    layer=document.createElement('div');layer.className='falling-letter-layer';layer.setAttribute('aria-hidden','true');
    document.body.append(layer);measure();selectedLetters().forEach(letter=>{letter.style.visibility='hidden';});restart();
  }
  const observer=new ResizeObserver(()=>{if(active) measure();});observer.observe(heading);
  window.addEventListener('resize',measure);window.addEventListener('scroll',measure,{passive:true});
  document.addEventListener('visibilitychange',restart);reduced.addEventListener('change',restart);
  return {
    setScope(value) {reset();scope=value;},
    sync(time,cue,state) {
      if(state==='reset') reset();
      else if(state===0) {ended=true;paused=false;trigger();restart();}
      else if(state==='fall') trigger();
      else if(state===2) {paused=true;restart();}
      else if(state===1&&ended) reset();
      else if(state===1) {paused=false;restart();}
    },
    destroy() {
      destroyed=true;reset();observer.disconnect();
      window.removeEventListener('resize',measure);window.removeEventListener('scroll',measure);
      document.removeEventListener('visibilitychange',restart);reduced.removeEventListener('change',restart);
    },
  };
}
