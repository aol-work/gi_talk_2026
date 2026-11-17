import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {uiText,carouselText,carouselOrder,diagramText,videoMedia} from './texts.js';
import {bindText,formatText,getText} from './text-utils.js';
import {CAROUSEL_STEPS} from './navigation.js';

test('every HTML and SVG text binding has an editable value',()=>{
  for(const [file,copy] of [['../index.html',uiText],['./title-media.js',carouselText]]) {
    const source=readFileSync(new URL(file,import.meta.url),'utf8');
    for(const [,key] of source.matchAll(/data-(?:text|alt|label|href)="([\w.]+)"/g)) assert.equal(typeof getText(copy,key),'string',`${file}: ${key}`);
  }
  for(const file of ['./assets/unit-distance.svg','./assets/singularity.svg']) {
    const source=readFileSync(new URL(file,import.meta.url),'utf8');
    for(const [,key] of source.matchAll(/\{\{([\w.]+)\}\}/g)) assert.equal(typeof getText(diagramText,key),'string');
  }
  assert.equal(CAROUSEL_STEPS,carouselOrder.length);
  for(const id of carouselOrder) assert.ok(carouselText[id].heading && carouselText[id].nav);
  for(const id of ['optimus','aidol','breakfast']) assert.ok(videoMedia[id].title && videoMedia[id].credit);
});
test('edited text stays literal, including angle brackets and line breaks',()=>{
  const node={textContent:'',getAttribute:()=> 'example'};
  const root={querySelectorAll: selector=>selector==='[data-text]'?[node]:[]};
  bindText(root,{example:'<b>kein HTML</b>\nZweite Zeile & mehr'});
  assert.equal(node.textContent,'<b>kein HTML</b>\nZweite Zeile & mehr');
  assert.equal(formatText('{title}: {seconds} Sek.',{title:'A & B',seconds:0}),'A & B: 0 Sek.');
  assert.throws(()=>getText({},'missing'),/Missing text/);
});
