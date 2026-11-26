import test from 'node:test';
import assert from 'node:assert/strict';
import { mountLocalDemo, createDemoCard } from './local-demo.js';
import { slides } from './slides.js';
import { existsSync } from 'node:fs';

class Node {
  children=[]; events={}; paused=true; ended=false; currentTime=0;
  constructor(tag) {this.tagName=tag;this.classList={toggle(){}};this.style={setProperty(){}};}
  contains(node){return this===node||this.children.some(child=>child.contains(node));}
  append(...nodes){this.children.push(...nodes);}
  setAttribute(){}
  removeAttribute(name){delete this[name];}
  addEventListener(name,fn){(this.events[name]??=[]).push(fn);}
  emit(name){this.events[name]?.forEach(fn=>fn());}
  pause(){this.paused=true;this.emit('pause');}
  async play(){this.paused=false;this.emit('play');}
  load(){this.loaded=true;}
  focus(){}
}
const find=(node,predicate)=>predicate(node)?node:node.children.map(child=>find(child,predicate)).find(Boolean);

test('Moravec and the gap follow the question; Astra precedes the closing slides',()=>{
  const question=slides.findIndex(slide=>slide.scene==='shirt');
  const demo=slides.find(slide=>slide.layout==='local-demo');
  assert.equal(slides[question+1].title,'Klassische Robotersteuerung');
  assert.equal(slides[question+2].section,'Die Lücke');
  assert.equal(slides.at(-1).section,'Abschluss');
  assert.equal(slides.at(-3).title,'Probiert es selbst aus!');
  assert.equal(slides.at(-3).layout,'try-it');
  assert.equal(slides.at(-2).layout,'agenda-recap');
  assert.equal(slides[slides.indexOf(demo)+1].layout,'try-it');
  assert.equal(demo.layout,'local-demo');
  assert.ok(slides[question].points.includes('Moravecs Paradoxon'));
  assert.equal(demo.attempts.length,2);
  for(const attempt of demo.attempts) {
    assert.ok(existsSync(new URL(`../public${attempt.video.src}`,import.meta.url)));
    assert.ok(existsSync(new URL(`../public${attempt.video.poster}`,import.meta.url)));
  }
});
test('demo reveals observation and caveat together, reverses, replays and disposes',async()=>{
  const original=globalThis.document;
  globalThis.document={createElement:tag=>new Node(tag),activeElement:null};
  try {
    const demo=createDemoCard(slides.find(slide=>slide.layout==='local-demo').attempts[0]);
    const video=find(demo.element,node=>node.tagName==='video');
    const caveat=find(demo.element,node=>node.className==='demo-caveat');
    const prompt=find(demo.element,node=>node.className==='demo-prompt-overlay');
    assert.equal(prompt.hidden,false);
    await prompt.onclick();assert.equal(prompt.hidden,true);
    video.pause();assert.equal(prompt.hidden,true);
    demo.controlVideo('stop');assert.equal(prompt.hidden,false);
    assert.equal(caveat.hidden,true);
    assert.equal(demo.advance(1),true);assert.equal(video.paused,false);assert.equal(prompt.hidden,true);assert.equal(caveat.hidden,true);
    assert.equal(demo.advance(1),true);assert.equal(caveat.hidden,false);
    assert.equal(demo.advance(1),false);
    assert.equal(demo.advance(-1),true);assert.equal(caveat.hidden,true);
    assert.equal(demo.advance(-1),false);
    video.currentTime=30;video.ended=true;video.emit('ended');
    assert.equal(caveat.hidden,false);assert.equal(video.currentTime,30);
    assert.equal(demo.advance(1),true);assert.equal(video.currentTime,0);assert.equal(video.paused,false);
    video.ended=true;video.emit('ended');assert.equal(demo.advance(1),false);
    demo.controlVideo('togglePlayback');
    assert.equal(video.currentTime,0);assert.equal(caveat.hidden,true);
    demo.controlVideo('stop');assert.equal(video.paused,true);
    demo.destroy();assert.equal(video.src,undefined);assert.equal(video.loaded,true);
  } finally {globalThis.document=original;}
});

test('attempt carousel preserves caveats, pauses inactive video and supports reverse navigation',()=>{
  const original=globalThis.document;
  globalThis.document={createElement:tag=>new Node(tag),activeElement:null};
  try {
    const carousel=mountLocalDemo(slides.find(slide=>slide.layout==='local-demo'));
    const viewport=find(carousel.element,node=>node.className==='experiment-viewport');
    const [first,second]=viewport.children;
    const firstVideo=find(first,node=>node.tagName==='video');
    const secondVideo=find(second,node=>node.tagName==='video');
    assert.equal(first.inert,false);assert.equal(second.inert,true);
    assert.equal(carousel.advance(1),true);assert.equal(firstVideo.paused,false);
    assert.equal(carousel.advance(1),true); // first caveat
    assert.equal(carousel.advance(1),true); // second attempt
    assert.equal(firstVideo.paused,true);assert.equal(first.inert,true);assert.equal(second.inert,false);
    assert.equal(carousel.advance(1),true);assert.equal(secondVideo.paused,false);
    assert.equal(carousel.advance(-1),true); // back to first, with caveat retained
    assert.equal(secondVideo.paused,true);assert.equal(first.inert,false);
    assert.equal(carousel.advance(-1),true); // hide first caveat
    assert.equal(carousel.advance(-1),false); // leave slide
    carousel.advance(1);carousel.advance(1);carousel.advance(1);
    assert.equal(carousel.advance(1),false); // leave after second caveat
    carousel.destroy();assert.equal(firstVideo.src,undefined);assert.equal(secondVideo.src,undefined);
  } finally {globalThis.document=original;}
});
