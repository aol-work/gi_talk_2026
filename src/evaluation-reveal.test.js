import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluationStepCount} from './evaluation-reveal.js';
import {slides} from './slides.js';

test('Die Einordnungsfolie behält einen eigenen Schritt für jedes Kästchen, auch ohne Inhalt',()=>{
  const slide=slides.find(slide=>slide.takeawayCards);
  assert.equal(evaluationStepCount(slide),8);
  assert.equal(slide.cards.filter(card=>!card.evidence).length,0);
  const path=Array.from({length:evaluationStepCount(slide)},(_,step)=>[Math.floor(step/2),step%2?'Beleg':'Aussage']);
  assert.deepEqual(path.slice(0,4),[[0,'Aussage'],[0,'Beleg'],[1,'Aussage'],[1,'Beleg']]);
  assert.deepEqual(path.at(-1),[3,'Beleg']);
});
test('Bestehende Karten und Unterpunkte behalten ihre Schrittzahlen',()=>{
  assert.equal(evaluationStepCount({cards:[{},{}]}),2);
  assert.equal(evaluationStepCount({revealItems:true,cards:[{items:['a','b']},{}]}),4);
});

test('Originalarbeit zeigt fünf Beispiele mit Vorschau, Wiedergabe und Kennzahl, danach Benchmark und Arena',async()=>{
  const {originalExampleState}=await import('./evaluation-examples.js');
  const {existsSync}=await import('node:fs');
  const slide=slides.find(slide=>slide.originalExamples);
  assert.equal(evaluationStepCount(slide),21);
  assert.deepEqual(slide.originalExamples.map(example=>example.score),['28,6 %','85,7 %','28,1 %','89 %','96 %']);
  for(let exampleIndex=0;exampleIndex<5;exampleIndex++){
    for(const [offset,phase] of ['preview','playing','score'].entries()){
      assert.deepEqual(originalExampleState(slide,exampleIndex*3+offset),{exampleIndex,phase,cardIndex:0});
    }
    const example=slide.originalExamples[exampleIndex];
    assert.equal(new URL(example.src).protocol,'https:');
    assert.ok(existsSync(`public${example.poster}`));
    assert.equal(example.metric,exampleIndex===4?'Vollständiger Aufgabenerfolg':'Aufgabenfortschritt');
  }
  assert.deepEqual(originalExampleState(slide,15),{exampleIndex:4,phase:'score',cardIndex:1});
  assert.deepEqual(originalExampleState(slide,16),{exampleIndex:4,phase:'score',cardIndex:1});
  assert.deepEqual(originalExampleState(slide,17),{exampleIndex:4,phase:'score',cardIndex:1});
  assert.deepEqual(originalExampleState(slide,18),{exampleIndex:4,phase:'score',cardIndex:2});
  for(let step=20;step>=0;step--)assert.ok(['preview','playing','score'].includes(originalExampleState(slide,step).phase));
  assert.equal(slides.some(slide=>slide.layout==='eval-video'),false);
  assert.equal(slides[slides.indexOf(slide)-1].layout,'training-pyramid');
});
