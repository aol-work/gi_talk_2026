import test from 'node:test';
import assert from 'node:assert/strict';
import { slides, indexFromHash } from './slides.js';
test('deep links select slides and handle invalid or out-of-range hashes', () => {
  assert.equal(indexFromHash('#7',12),6);
  assert.equal(indexFromHash('#999',12),11);
  for(const hash of ['', '#0', '#-2', '#foo', '#2.5', '#3garbage']) assert.equal(indexFromHash(hash,12),0);
});
test('draft slides have complete presentation content and known scenes',()=>{
  const scenes=new Set(['shirt','shirt-smash','shirt-reasons','shirt-requirements','shirt-output','shirt-hierarchy','shirt-probability','ironing-wireframe','pipeline','classic-conveyor','arm','arm-wave','loop','diffusion','vla','world','cameras']);
  for(const slide of slides) {
    for(const key of ['title','section','notes','label']) assert.ok(slide[key]?.trim());
    assert.ok(Array.isArray(slide.points));
    if (!['title', 'carousel', 'agenda', 'agenda-recap', 'about-me', 'training-pyramid'].includes(slide.layout)) assert.ok(slide.lead?.trim()); assert.ok(scenes.has(slide.scene));
    for(const [,url] of slide.sources ?? []) assert.equal(new URL(url).protocol,'https:');
  }
});

test('reasons lead to the model and its I/O breakdown; goals belong to input', async()=>{
  const {interfaceGroups,interfaceTour,inputSteps,outputSteps}=await import('./interface-tour.js');
  const reasons=slides.findIndex(slide=>slide.title==='Gründe');
  assert.equal(slides[reasons+1].title,'Anforderungen');
  assert.equal(slides[reasons+2].title,'KI-Modell');
  assert.equal(slides[reasons+3].title,'Architektur');
  assert.equal(slides[reasons+4].layout,'hierarchy');
  assert.ok(!slides.some(slide=>slide.layout==='world-survey'));
  assert.ok(slides[reasons+3].sources.some(([,url])=>url.includes('dreamzero')));
  assert.ok(!slides.some(slide=>['policy-survey','vla-survey'].includes(slide.layout)));
  assert.ok(slides[reasons+3].sources.some(([,url])=>url.includes('pi0.pdf')));
  assert.equal(interfaceTour[1].focusSection,'state');
  assert.equal(interfaceTour.at(-1).layout,'probability');
  assert.ok(interfaceGroups[2].words.includes('Nächster Weltzustand'));
  assert.ok(outputSteps.some(slide=>slide.section==='Weltzustand' && slide.word==='Video'));
  assert.deepEqual(interfaceGroups.map(group=>group.id),['input','model','output']);
  assert.deepEqual(interfaceGroups[0].sections.map(section=>section.id),['state','goal']);
  const goals=inputSteps.filter(slide=>slide.section==='goal');
  assert.equal(goals.length,4);
  assert.deepEqual(goals.map(slide=>slide.word),[null,'Sprache','Zielbild','Task Demonstrationen']);
});

test('evaluation examples use external videos and local posters',async()=>{
  const {existsSync}=await import('node:fs');
  const slide=slides.find(slide=>slide.revealCards);
  assert.deepEqual(slide.cards.map(card=>card.example),['Beispiel: ACT / ALOHA','Beispiel: RoboLab-120','Beispiel: RoboArena']);
  for(const card of slide.cards){
    assert.ok(!card.detail);
    assert.equal(new URL(card.video.src).protocol,'https:');
    for(const asset of [card.video.poster]){
      assert.ok(asset.startsWith('/assets/'));
      assert.ok(existsSync(new URL('../public'+asset,import.meta.url)));
    }
  }
});

test('arena ranking is integrated into the evaluation overview',()=>{
  const index=slides.findIndex(slide=>slide.revealCards);
  assert.ok(slides[index].cards[2].screenshot.src.includes('roboarena'));
  assert.ok(!slides.some(slide=>slide.layout==='eval-leaderboard'));
});
