import test from 'node:test';
import assert from 'node:assert/strict';
import { advancePresentation, CAROUSEL_STEPS } from './navigation.js';
import { slides } from './slides.js';

test('title is separate; carousel on slide two traverses seven stations before slide three', () => {
  assert.equal(slides[0].layout, 'title');
  assert.equal(slides[1].layout, 'carousel');
  let position = {slide: 0, step: 0};
  const path = [{slide:1,step:0},{slide:1,step:1},{slide:1,step:2},{slide:1,step:3},{slide:1,step:4},{slide:1,step:5},{slide:1,step:6},{slide:2,step:0}];
  for (const expected of path) {
    position = advancePresentation(position.slide, position.step, 1, slides.length);
    assert.deepEqual(position, expected);
  }
  for (const expected of [...path.slice(0,-1).reverse(),{slide:0,step:0}]) {
    position = advancePresentation(position.slide, position.step, -1, slides.length);
    assert.deepEqual(position, expected);
  }
});
test('navigation stays within the presentation boundaries', () => {
  assert.deepEqual(advancePresentation(0,0,-1,slides.length), {slide:0,step:0});
  assert.deepEqual(advancePresentation(slides.length-1,0,1,slides.length), {slide:slides.length-1,step:0});
});
test('the expanded modality tour remains traversable forward and backward', () => {
  const forward = [{slide:0,step:0}];
  while (forward.at(-1).slide < slides.length-1) {
    const last=forward.at(-1);
    forward.push(advancePresentation(last.slide,last.step,1,slides.length));
    assert.ok(forward.length <= slides.length + CAROUSEL_STEPS - 1);
  }
  const visited=forward.map(p=>slides[p.slide]);
  assert.deepEqual(visited.filter(s=>s.layout==='cameras').map(s=>s.cameraFocus),[0,1,2,3,4]);
  let current=forward.at(-1);
  for (const expected of forward.slice(0,-1).reverse()) {
    current=advancePresentation(current.slide,current.step,-1,slides.length);
    assert.deepEqual(current,expected);
  }
});

test('recursive image zooms before advancing and reverses without skipping levels', async () => {
  const {advanceCarousel, VIBE_ZOOM_LEVELS, CAROUSEL_STEPS} = await import('./navigation.js');
  let state={step:0,depth:0};
  const visited=[state];
  for(let i=0;i<VIBE_ZOOM_LEVELS + CAROUSEL_STEPS-1;i++) {
    state=advanceCarousel(state.step,state.depth,1); visited.push(state);
  }
  assert.deepEqual(visited.slice(0,5),Array.from({length:5},(_,depth)=>({step:0,depth})));
  assert.deepEqual(state,{step:CAROUSEL_STEPS-1,depth:0});
  assert.equal(advanceCarousel(state.step,state.depth,1),null);
  for(const expected of visited.slice(0,-1).reverse()) {
    state=advanceCarousel(state.step,state.depth,-1); assert.deepEqual(state,expected);
  }
  assert.equal(advanceCarousel(state.step,state.depth,-1),null);
});
