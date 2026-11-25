import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluationStepCount} from './evaluation-reveal.js';
import {slides} from './slides.js';

test('Folie 15 behält einen eigenen Schritt für jedes Kästchen, auch ohne Inhalt',()=>{
  const slide=slides.find(slide=>slide.takeawayCards);
  assert.equal(evaluationStepCount(slide),8);
  assert.equal(slide.cards.filter(card=>!card.evidence).length,3);
  const path=Array.from({length:evaluationStepCount(slide)},(_,step)=>[Math.floor(step/2),step%2?'Beleg':'Aussage']);
  assert.deepEqual(path.slice(0,4),[[0,'Aussage'],[0,'Beleg'],[1,'Aussage'],[1,'Beleg']]);
  assert.deepEqual(path.at(-1),[3,'Beleg']);
});
test('Bestehende Karten und Unterpunkte behalten ihre Schrittzahlen',()=>{
  assert.equal(evaluationStepCount({cards:[{},{}]}),2);
  assert.equal(evaluationStepCount({revealItems:true,cards:[{items:['a','b']},{}]}),4);
});
