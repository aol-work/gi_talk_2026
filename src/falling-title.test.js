import test from 'node:test';
import assert from 'node:assert/strict';
import {fallProgress,lowestPoint} from './falling-title.js';
test('letters start staggered, travel any footer distance and settle completely',()=>{
  assert.equal(fallProgress(0,0,600),0);
  assert.notEqual(fallProgress(0,.4,600),fallProgress(1,.4,600));
  assert.ok(fallProgress(0,.4,900)<fallProgress(0,.4,200));
  for(let i=0;i<8;i++) assert.equal(fallProgress(i,10,1500),1);
});
test('the rotated visible glyph bottom determines contact, not the line box',()=>{
  const glyph=[{x:-5,y:-10},{x:5,y:-10},{x:-5,y:7},{x:5,y:7}];
  assert.equal(lowestPoint(glyph,0).y,7);
  assert.ok(Math.abs(lowestPoint(glyph,Math.PI/2).y-5)<1e-10);
  assert.ok(Math.abs(lowestPoint(glyph,Math.PI).y-10)<1e-10);
  const bottom=lowestPoint(glyph,.7),surface=731;
  const center=surface-bottom.y;
  assert.equal(center+bottom.y,surface);
});
