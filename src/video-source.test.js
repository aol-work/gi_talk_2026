import test from 'node:test';
import assert from 'node:assert/strict';
import {setVideoSource,playVideo,pauseVideo,disposeVideo} from './video-source.js';
function video(native = '') {
  return {dataset:{},isConnected:true,plays:0,pauses:0,canPlayType:()=>native,
    async play(){this.plays++;},pause(){this.pauses++;},removeAttribute(){},load(){}};
}
function hlsMock() {
  const instances=[];
  class Hls {
    static isSupported(){return true;}
    static Events={MANIFEST_PARSED:'ready',ERROR:'error'};
    constructor(){this.events={};instances.push(this);}
    on(event,callback){this.events[event]=callback;}
    loadSource(src){this.src=src;}
    attachMedia(video){this.video=video;}
    destroy(){this.destroyed=true;}
  }
  return {Hls,instances,loader:async()=>({default:Hls})};
}
test('Native HLS und MP4 benötigen keine HLS-Bibliothek',()=>{
  const loader=()=>{throw new Error('Darf nicht geladen werden');};
  const native=video('maybe'),mp4=video();
  setVideoSource(native,'https://example.org/a.m3u8',loader);
  setVideoSource(mp4,'/assets/demo.mp4',loader);
  assert.equal(native.src,'https://example.org/a.m3u8');assert.equal(mp4.src,'/assets/demo.mp4');
});
test('Wiedergabe wartet auf HLS; Pause verhindert verspäteten Start',async()=>{
  const mock=hlsMock(),element=video();setVideoSource(element,'https://example.org/a.m3u8',mock.loader);
  const pending=playVideo(element);await Promise.resolve();
  assert.equal(element.plays,0);pauseVideo(element);mock.instances[0].events.ready();await pending;
  assert.equal(element.plays,0);await playVideo(element);assert.equal(element.plays,1);
  disposeVideo(element);assert.equal(mock.instances[0].destroyed,true);
});
test('Folienwechsel während des Imports erzeugt keinen verwaisten Player',async()=>{
  const mock=hlsMock(),element=video();let resolve;
  setVideoSource(element,'https://example.org/a.m3u8',()=>new Promise(r=>{resolve=r;}));
  const pending=playVideo(element);disposeVideo(element);resolve({default:mock.Hls});await pending;await Promise.resolve();
  assert.equal(mock.instances.length,0);assert.equal(element.plays,0);
});
test('Fataler Ladefehler beendet Player und wartende Wiedergabe',async()=>{
  const mock=hlsMock(),element=video();setVideoSource(element,'https://example.org/a.m3u8',mock.loader);
  const pending=playVideo(element);await Promise.resolve();mock.instances[0].events.error(null,{fatal:true});await pending;
  assert.equal(element.plays,0);assert.equal(mock.instances[0].destroyed,true);disposeVideo(element);
});
