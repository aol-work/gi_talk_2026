import test from 'node:test';
import assert from 'node:assert/strict';
import {mountArchitecture} from './architecture.js';

test('architecture steps show overview before zoom, restore it backwards, and respect boundaries',()=>{
  const saved={getComputedStyle:globalThis.getComputedStyle,document:globalThis.document,matchMedia:globalThis.matchMedia,cancelAnimationFrame:globalThis.cancelAnimationFrame};
  const node=()=>({removeAttribute(){},style:{setProperty(){}},classList:{contains:()=>false},setAttribute(){},matches(){return false;}});
  const intro=Array.from({length:3},(_,i)=>({...node(),dataset:{intro:i+1}}));
  const reveals=[1,2,3,4,5,6,8,9,10,20,21].map(reveal=>({...node(),dataset:{reveal}}));
  const context=new Proxy({getImageData:()=>({data:new Uint8ClampedArray(4)}),createImageData:()=>({data:new Uint8ClampedArray(4)})},{get:(target,key)=>target[key]??(()=>{})});
  const canvas={getContext:()=>context};
  const noise={style:{},getContext:()=>context};
  const matrixCell={dataset:{row:'0',col:'0'},querySelector:selector=>selector==='canvas'?noise:{textContent:''}};
  const detail={style:{},getBoundingClientRect:()=>({top:100})};
  const card={getBoundingClientRect:()=>({left:0,top:150,width:400,height:450,bottom:600})};
  card.nextElementSibling=card;card.previousElementSibling=card;
  const thumbnail={...node(),classList:{add(){}},querySelectorAll:()=>[],querySelector:()=>null};
  thumbnail.cloneNode=()=>({...thumbnail,style:{}});
  const body={querySelectorAll:()=>[],getBoundingClientRect:()=>({width:1000}),scrollHeight:500,cloneNode:()=>thumbnail};
  const slot={clientWidth:350,clientHeight:300,replaceChildren(){}};
  const overview={style:{setProperty(){}},querySelector:()=>card},tree={querySelector:selector=>selector.endsWith('-body')?body:elements[selector]??detail,querySelectorAll:()=>[]},matrix={childNodes:[],append(cell){this.childNodes.push(cell);}};
  const outputVectors={...node(),innerHTML:''},inputVectors={...node(),innerHTML:''};
  const observation=node(),sequence=node(),output=node();
  const textCondition=node(),robotCondition=node();
  const elements={'.architecture-diffusion-thumbnail':slot,'.architecture-optional-text':node(),'.architecture-projection':node(),'.architecture-conditioning-label':node(),'.architecture-denoiser-label':node(),'.architecture-diffusion-step':node(),'.architecture-matrix-surface':matrix,'.architecture-matrix-noise':noise,'.architecture-text-conditioning':textCondition,'.architecture-robot-conditioning':robotCondition,'.architecture-diffusion-kind':node(),'.architecture-ntp-thumbnail':slot,'.architecture-observation':observation,'.architecture-sequence':sequence,'.architecture-token-output':output,'.architecture-attention-lines':node(),'.architecture-overview-card':{getBoundingClientRect:()=>({left:0,top:150,width:400,height:450}),nextElementSibling:{getBoundingClientRect:()=>({bottom:600})}},'.architecture-input-vectors':inputVectors,'.architecture-output-vectors':outputVectors,'.architecture-root':node(),'.architecture-overview':overview,'.architecture-tree':tree,'.architecture-matrix':matrix,'.architecture-denoising-image > canvas':canvas,'.architecture-noise-preview canvas':canvas,'.architecture-phase':{},'.architecture-laptop-screen':{getBoundingClientRect:()=>({left:0,top:0,width:200,height:100})}};
  for(const selector of ['.architecture-task-rt2-detail','.architecture-task-pi0-detail','.architecture-world-model-title','.architecture-world-backbone','.architecture-world-action','.architecture-world-input p','.architecture-world-output p','.architecture-world-caption','.architecture-task-world-detail','.architecture-world-layer','.architecture-vlm-layer','.architecture-task-links','.architecture-task-cards','.architecture-task-stage','.architecture-task-map','.architecture-task-oat-detail','.architecture-task-dp-detail'])elements[selector]=node();
  for(const selector of ['.architecture-task-oat-preview','.architecture-task-dp-preview','.architecture-task-dp-detail .architecture-task-full-body'])elements[selector]={clientWidth:350,clientHeight:200,firstElementChild:{style:{}},replaceChildren(child){this.firstElementChild=child;}};
  const classes=new Map();
  const host={removeAttribute(){},style:{setProperty(){}},classList:{toggle:(name,on)=>classes.set(name,on)},querySelector:selector=>elements[selector],querySelectorAll:selector=>selector==='[data-intro]'?intro:selector==='[data-reveal]'?reveals:selector==='.architecture-matrix td'?[matrixCell]:[]};
  globalThis.getComputedStyle=()=>[];
  globalThis.document={createElement:()=>({...node(),dataset:{}})};
  globalThis.matchMedia=()=>({matches:true});
  globalThis.cancelAnimationFrame=()=>{};
  try{
    const presentation=mountArchitecture(host);
    assert.equal(presentation.advance(-1),false);
    assert.equal(tree.hidden,true);
    assert.equal(noise.style.opacity,'1');
    for(let step=1;step<=3;step++){
      assert.equal(presentation.advance(1),true);
      assert.equal(intro[step-1].style.visibility,'visible');
      assert.equal(overview.hidden,false);
    }
    presentation.advance(1);
    assert.equal(overview.hidden,true);
    assert.equal(tree.hidden,false);
    assert.equal(detail.style.height,'500px');
    assert.equal(reveals[0].style.visibility,'visible');
    assert.equal(reveals[1].style.visibility,'hidden');
    assert.equal(classes.get('architecture-ntp-focus'),true);
    presentation.advance(-1);
    assert.equal(overview.hidden,false);
    assert.equal(tree.hidden,true);
    for(let step=4;step<=9;step++)presentation.advance(1);
    const initialVectors=inputVectors.innerHTML;
    assert.equal(outputVectors.innerHTML,initialVectors);
    assert.equal(reveals[5].style.visibility,'visible');
    presentation.advance(1);
    const meaningVectors=inputVectors.innerHTML;
    assert.equal(outputVectors.innerHTML,meaningVectors);
    assert.match(meaningVectors,/Bedeutungsvektor/);
    presentation.advance(-1);
    assert.equal(inputVectors.innerHTML,initialVectors);
    assert.equal(outputVectors.innerHTML,initialVectors);
    presentation.advance(1);
    assert.equal(inputVectors.innerHTML,meaningVectors);
    for(let step=11;step<=14;step++)presentation.advance(1);
    assert.match(observation.innerHTML,/Greife das Bügeleisen/);
    assert.equal(reveals[2].style.visibility,'hidden');
    presentation.advance(1); // Four patches, angles, and language become tokens.
    assert.equal(reveals[2].style.visibility,'visible');
    assert.equal((sequence.innerHTML.match(/architecture-image-token/g)||[]).length,4);
    assert.equal(classes.get('architecture-image-tokenized'),true);
    presentation.advance(1); // Embeddings
    const robotEmbeddings=inputVectors.innerHTML;
    assert.equal(outputVectors.innerHTML,robotEmbeddings);
    presentation.advance(1); // Transformer and second vector row
    assert.equal(reveals[5].style.visibility,'visible');
    assert.equal(outputVectors.innerHTML,robotEmbeddings);
    presentation.advance(1); // New meaning vectors
    assert.match(inputVectors.innerHTML,/Bedeutungsvektor/);
    assert.equal(inputVectors.innerHTML,outputVectors.innerHTML);
    presentation.advance(1); // MLP
    assert.equal(reveals[7].style.visibility,'hidden');
    presentation.advance(1); // Future joint-angle tokens
    assert.equal(reveals[7].style.visibility,'visible');
    assert.match(sequence.innerHTML,/θ₀\(t\): 30°/);
    assert.match(sequence.innerHTML,/θ₁\(t\): −15°/);
    assert.match(output.innerHTML,/θ₀\(t\+1\): 34°/);
    assert.equal((output.innerHTML.match(/class="architecture-token"/g)||[]).length,1);
    presentation.advance(1); // Repeat
    presentation.advance(1); // Equal overview boxes, original Diffusion content
    assert.equal(overview.hidden,false);
    assert.equal(tree.hidden,true);
    assert.equal(classes.get('architecture-return-overview'),true);
    assert.equal(thumbnail.style.transform,'scale(0.35)');
    presentation.advance(1); // Zoom into Diffusion: title only
    assert.equal(overview.hidden,true);
    assert.equal(tree.hidden,false);
    assert.equal(classes.get('architecture-diffusion-focus'),true);
    assert.equal(elements['.architecture-phase'].textContent,'Entrauschung: Schritt 0 / 5');
    assert.equal(reveals[9].style.visibility,'visible');
    assert.equal(reveals[10].style.visibility,'hidden');
    presentation.advance(1); // Image diffusion details
    assert.equal(reveals[10].style.visibility,'visible');
    assert.equal(elements['.architecture-projection'].textContent,'Kontextvektoren');
    assert.equal(elements['.architecture-conditioning-label'].textContent,'Konditionierung');
    // Overview snapshots contain the same selectors; updates must target the live tree.
    const queryHost=host.querySelector;
    const snapshotOnly=new Set(['.architecture-optional-text','.architecture-diffusion-kind','.architecture-projection','.architecture-conditioning-label','.architecture-denoiser-label']);
    host.querySelector=selector=>snapshotOnly.has(selector)?node():queryHost(selector);
    presentation.advance(1); // Action chunks
    assert.equal(classes.get('architecture-ntp-focus'),false);
    assert.equal(canvas.hidden,true);
    assert.equal(matrix.hidden,false);
    assert.equal(textCondition.hidden,true);
    assert.equal(robotCondition.hidden,false);
    assert.equal(elements['.architecture-diffusion-kind'].textContent,'Action-Denoising');
    assert.equal(elements['.architecture-optional-text'].hidden,false);
    presentation.advance(1); // Directly to recap; no extra text-free detail step.
    assert.equal(classes.get('architecture-recap'),true);
    presentation.advance(-1);
    assert.equal(elements['.architecture-optional-text'].hidden,false);
    assert.equal(tree.hidden,false);
    assert.equal(presentation.advance(1),true);
    assert.equal(classes.get('architecture-recap'),true);
    assert.equal(overview.hidden,false);
    assert.equal(tree.hidden,true);
    assert.equal(presentation.advance(1),true);
    assert.equal(classes.get('architecture-task-overview'),true);
    assert.equal(elements['.architecture-diffusion-thumbnail'].hidden,true);
    assert.equal(elements['.architecture-ntp-thumbnail'].hidden,true);
    assert.equal(elements['.architecture-task-map'].hidden,false);
    assert.equal(elements['.architecture-task-links'].style.visibility,'hidden');
    assert.equal(elements['.architecture-task-cards'].style.visibility,'hidden');
    assert.match(host.innerHTML,/<div class="architecture-task-dp-preview"><\/div>/);
    assert.match(host.innerHTML,/<div class="architecture-task-oat-preview"><\/div>/);
    assert.equal(presentation.advance(1),true);
    assert.equal(elements['.architecture-task-links'].style.visibility,'visible');
    assert.equal(elements['.architecture-task-cards'].style.visibility,'hidden');
    assert.equal(presentation.advance(1),true);
    assert.equal(elements['.architecture-task-cards'].style.visibility,'visible');
    assert.equal(presentation.advance(1),true);
    assert.equal(elements['.architecture-task-oat-detail'].hidden,false);
    assert.equal(elements['.architecture-task-dp-detail'].hidden,true);
    assert.equal(presentation.advance(1),true);
    assert.equal(elements['.architecture-task-oat-detail'].hidden,true);
    assert.equal(elements['.architecture-task-dp-detail'].hidden,true);
    assert.equal(overview.hidden,false);
    assert.equal(elements['.architecture-task-map'].hidden,false);
    assert.equal(classes.get('architecture-task-overview'),true);
    assert.equal(presentation.advance(1),true);
    assert.equal(elements['.architecture-task-dp-detail'].hidden,false);
    assert.equal(presentation.advance(1),true);
    assert.equal(overview.hidden,false);
    assert.equal(elements['.architecture-task-dp-detail'].hidden,true);
    assert.equal(elements['.architecture-vlm-layer'].hidden,true);
    assert.equal(presentation.advance(1),true);
    assert.equal(elements['.architecture-vlm-layer'].hidden,false);
    assert.equal(presentation.advance(1),true);
    assert.equal(elements['.architecture-task-rt2-detail'].hidden,false);
    assert.equal(overview.hidden,true);
    assert.equal(presentation.advance(1),true);
    assert.equal(overview.hidden,false);
    assert.equal(presentation.advance(1),true);
    assert.equal(elements['.architecture-task-pi0-detail'].hidden,false);
    assert.equal(overview.hidden,true);
    assert.equal(presentation.advance(1),true);
    assert.equal(overview.hidden,false);
    assert.equal(elements['.architecture-world-layer'].hidden,true);
    assert.equal(presentation.advance(1),true);
    assert.equal(elements['.architecture-world-layer'].hidden,false);
    assert.equal(overview.hidden,false);
    assert.equal(presentation.advance(1),true);
    assert.equal(elements['.architecture-task-world-detail'].hidden,false);
    assert.equal(overview.hidden,true);
    assert.equal(presentation.advance(1),true);
    assert.equal(elements['.architecture-world-model-title'].textContent,'DreamZero (2026)');
    assert.equal(classes.get('architecture-univla-aside'),false);
    assert.equal(elements['.architecture-task-world-detail'].hidden,false);
    assert.equal(classes.get('architecture-dreamzero'),true);
    assert.equal(presentation.advance(1),true);
    assert.equal(overview.hidden,false);
    assert.equal(elements['.architecture-task-world-detail'].hidden,true);
    assert.equal(elements['.architecture-world-layer'].hidden,false);
    assert.equal(classes.get('architecture-univla-aside'),false);
    assert.equal(presentation.advance(1),true);
    assert.equal(classes.get('architecture-univla-aside'),true);
    assert.equal(overview.hidden,false);
    assert.equal(presentation.advance(-1),true);
    assert.equal(classes.get('architecture-univla-aside'),false);
    assert.equal(presentation.advance(1),true);
    assert.equal(presentation.advance(1),false);
    const generatedVectors=outputVectors.innerHTML;
    assert.match(generatedVectors,/illustrative Zufallswerte/);
    for(let step=45;step>0;step--){if(step===26||step===42)continue;assert.equal(presentation.advance(-1),true);}
    assert.equal(presentation.advance(-1),false);
    assert.equal(canvas.hidden,false);
    assert.equal(matrix.hidden,true);
    assert.equal(textCondition.hidden,false);
    assert.equal(robotCondition.hidden,true);
    assert.equal(outputVectors.innerHTML,initialVectors);
    presentation.destroy();
    const backwards=mountArchitecture(host,undefined,null,{startAtEnd:true});
    backwards.layout();
    assert.equal(elements['.architecture-vlm-layer'].hidden,false);
    assert.equal(elements['.architecture-task-dp-detail'].hidden,true);
    assert.equal(backwards.advance(1),false);
    assert.equal(classes.get('architecture-diffusion-focus'),true);
    assert.equal(matrix.hidden,false);
    for(let step=45;step>0;step--){
      if(step===26||step===42)continue;
      assert.equal(backwards.advance(-1),true);
      if(step-1===22){
        assert.equal(overview.hidden,false);
        assert.equal(thumbnail.style.transform,'scale(0.35)');
      }
    }
    assert.equal(backwards.advance(-1),false);
    assert.equal(overview.hidden,false);
    assert.equal(tree.hidden,true);
    backwards.destroy();
  }finally{Object.assign(globalThis,saved);}
});
