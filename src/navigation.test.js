import test from 'node:test';
import assert from 'node:assert/strict';
import { advancePresentation, CAROUSEL_STEPS } from './navigation.js';
import { slides } from './slides.js';
import { inputSteps } from './interface-tour.js';

test('title and introduction precede the six carousel stations', () => {
  assert.equal(slides[0].layout, 'title');
  assert.equal(slides[1].layout, 'about-me');
  assert.equal(slides[2].layout, 'agenda');
  assert.equal(slides[3].layout, 'carousel');
  let position = {slide: 2, step: 0};
  const path = [{slide:3,step:0},{slide:3,step:1},{slide:3,step:2},{slide:3,step:3},{slide:3,step:4},{slide:3,step:5},{slide:4,step:0}];
  for (const expected of path) {
    position = advancePresentation(position.slide, position.step, 1, slides.length);
    assert.deepEqual(position, expected);
  }
  for (const expected of [...path.slice(0,-1).reverse(),{slide:2,step:0}]) {
    position = advancePresentation(position.slide, position.step, -1, slides.length);
    assert.deepEqual(position, expected);
  }
});
test('navigation stays within the presentation boundaries', () => {
  assert.deepEqual(advancePresentation(0,0,-1,slides.length), {slide:0,step:0});
  assert.deepEqual(advancePresentation(slides.length-1,0,1,slides.length), {slide:slides.length-1,step:0});
});
test('the presentation remains traversable forward and backward without the detailed input slide', () => {
  const forward = [{slide:0,step:0}];
  while (forward.at(-1).slide < slides.length-1) {
    const last=forward.at(-1);
    forward.push(advancePresentation(last.slide,last.step,1,slides.length));
    assert.ok(forward.length <= slides.length + CAROUSEL_STEPS - 1);
  }
  const visited=forward.map(p=>slides[p.slide]);
  assert.deepEqual(inputSteps.filter(s=>s.camera!==undefined).map(s=>s.camera),[0,1,2,3,4]);
  assert.equal(visited.filter(s=>s.scene==='ironing-wireframe').length,0);
  let current=forward.at(-1);
  for (const expected of forward.slice(0,-1).reverse()) {
    current=advancePresentation(current.slide,current.step,-1,slides.length);
    assert.deepEqual(current,expected);
  }
});

test('collage advances immediately to mathematics and all stations reverse', async () => {
  const {advanceCarousel} = await import('./navigation.js');
  for (let step=0; step<CAROUSEL_STEPS-1; step++) {
    assert.deepEqual(advanceCarousel(step,1),{step:step+1});
    assert.deepEqual(advanceCarousel(step+1,-1),{step});
  }
  assert.equal(advanceCarousel(0,-1),null);
  assert.equal(advanceCarousel(CAROUSEL_STEPS-1,1),null);
});
