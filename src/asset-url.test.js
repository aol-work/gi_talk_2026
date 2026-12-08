import test from 'node:test';
import assert from 'node:assert/strict';
import {assetUrl} from './asset-url.js';

test('Lokale Medien funktionieren am Wurzelpfad und unter GitHub Pages',()=>{
  assert.equal(assetUrl('/assets/demo.mp4'),'/assets/demo.mp4');
  assert.equal(assetUrl('/assets/demo.mp4','/gi_talk_2026/'),'/gi_talk_2026/assets/demo.mp4');
});
test('Externe Streams und eingebettete Illustrationen bleiben unverändert',()=>{
  for(const src of ['https://dreamzero0.github.io/video.m3u8','https://example.org/assets/video.mp4','data:image/svg+xml,test']) {
    assert.equal(assetUrl(src,'/gi_talk_2026/'),src);
  }
});
