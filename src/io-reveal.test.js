import test from 'node:test';
import assert from 'node:assert/strict';
import {ioRevealStages,ioRevealState} from './io-reveal.js';

test('Eingabe und Ausgabe wechseln Text und Grafik gemeinsam und kehren vor dem Fortfahren zurück',()=>{
  for(const [start,group,nextStep] of [[1,'input',2],[6,'output',5]]){
    assert.equal(ioRevealState(start).textPose,undefined);
    assert.equal(ioRevealState(start+1).textPose,group);
    assert.equal(ioRevealState(start+1).scenePose,group);
    assert.equal(ioRevealState(start+2).step,ioRevealState(start).step);
    assert.equal(ioRevealState(start+2).textPose,undefined);
    assert.equal(ioRevealState(start+2).scenePose,undefined);
    assert.equal(ioRevealState(start+3).step,nextStep);
    assert.equal(ioRevealState(start+3).textPose,undefined);
    assert.equal(ioRevealState(start+3).scenePose,undefined);
  }
});
test('Vorwärts und rückwärts bleiben alle bisherigen Phasen erhalten',()=>{
  const original=ioRevealStages.filter(stage=>!stage.textPose).map(stage=>stage.step);
  assert.deepEqual([...new Set(original)],Array.from({length:12},(_,i)=>i));
  const backwards=Array.from({length:ioRevealStages.length},(_,i)=>ioRevealState(ioRevealStages.length-1-i));
  assert.equal(backwards[0].step,11);
  assert.equal(backwards.at(-1).step,0);
  assert.equal(ioRevealState(-1).step,0);
  assert.equal(ioRevealState(999).sceneStep,8);
});
