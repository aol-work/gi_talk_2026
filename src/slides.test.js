import test from 'node:test';
import assert from 'node:assert/strict';
import { slides, indexFromHash } from './slides.js';
test('deep links select slides and handle invalid or out-of-range hashes', () => {
  assert.equal(indexFromHash('#7',12),6);
  assert.equal(indexFromHash('#999',12),11);
  for(const hash of ['', '#0', '#-2', '#foo', '#2.5', '#3garbage']) assert.equal(indexFromHash(hash,12),0);
});
test('draft slides have complete presentation content and known scenes',()=>{
  const scenes=new Set(['shirt','pipeline','arm','loop','diffusion','vla','world','cameras']);
  for(const slide of slides) {
    for(const key of ['title','section','notes','label']) assert.ok(slide[key]?.trim());
    assert.ok(Array.isArray(slide.points));
    if (!['title', 'carousel'].includes(slide.layout)) assert.ok(slide.lead?.trim()); assert.ok(scenes.has(slide.scene));
    for(const [,url] of slide.sources ?? []) assert.equal(new URL(url).protocol,'https:');
  }
});
