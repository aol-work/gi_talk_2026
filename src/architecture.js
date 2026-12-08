import { assetUrl } from './asset-url.js';
export function mountArchitecture(host, slide={policyLabel:'Learned Policy'}, cameraImage=null, {startAtEnd=false}={}) {
  let step=startAtEnd?45:0,frame,thumbnail,thumbnailSize,diffusionThumbnail,diffusionThumbnailSize,hasZoomed=false,actionDiffusion=false;
  let splitAnimations=[],splitGhosts=[],collapseContents=[];
  let taskPanelsReady=false;
  const taskViews={31:'oat',33:'dp',36:'rt2',38:'pi0',41:'world',43:'world'};
  const vlaDiagram=(pi)=>`<div class="architecture-vla-diagram" style="--vla-rows:5;--vla-last:5">
    <section class="architecture-vla-input"><h3>Eingabe</h3><p>${pi?'2–3 aktuelle Kamerabilder<br>Gelenkwinkel (θ₀, θ₁, …)<br>Sprachanweisung':'Aktuelles Kamerabild<br>Sprachanweisung'}</p></section>
    <span class="architecture-vla-input-arrow" aria-hidden="true"></span><div class="architecture-vla-blocks">${(pi?['VLM · PaliGemma (3B)','Action Expert · Denoiser','Kontinuierlicher Action-Chunk']:['VLM · PaLM‑E‑12B','Transformer erzeugt Aktionstokens','Dekodierung → Aktion']).map((label,i)=>(i?'<span class="architecture-vla-down-arrow" aria-hidden="true"></span>':'')+`<div class="architecture-act-block">${label}</div>`).join('')}</div>
    <span class="architecture-vla-output-arrow" aria-hidden="true"></span><section class="architecture-vla-output"><h3>Ausgabe</h3><p>${pi?'Action-Chunk<br>50 Schritte':'Einzelne Aktion<br>1 Schritt'}</p><p>${pi?'Gelenk-Sollwerte (θ₀, θ₁, …)<br>+ Greifer, ggf. Basis':'Endeffektor-Poseänderung<br>Δx, Δy, Δz<br>Δrot<sub>x</sub>, Δrot<sub>y</sub>, Δrot<sub>z</sub><br>Greifer · Beenden'}</p></section>
  </div>`;
  const oatDiagram=`<div class="architecture-oat-diagram">
    <div class="architecture-oat-flow">
      <div class="architecture-oat-prefix"><span class="architecture-oat-token">Start</span> <span class="architecture-oat-token">T₁</span> <span class="architecture-oat-token">…</span> <span class="architecture-oat-token">Tᵢ₋₁</span><small>Bisherige Aktionstokens → Embeddings</small></div>
      <span class="architecture-oat-down" aria-hidden="true">↓</span>
      <div class="architecture-oat-observations">Kamerabilder + Endeffektorpose<br><span aria-hidden="true">↓</span><br><b>Beobachtungs-Encoder</b></div>
      <div class="architecture-oat-cross" aria-hidden="true">→</div>
      <div class="architecture-oat-transformer"><b>Transformer</b><strong>Cross-Attention</strong></div>
      <div class="architecture-oat-readout"><span aria-hidden="true">↓</span><br>Ausgabeprojektion + Tokenauswahl<br><span aria-hidden="true">↓</span> <span class="architecture-oat-token">Tᵢ</span><small>↶ Token anhängen und wiederholen · wie bei NTP</small></div>
    </div>
    <div class="architecture-oat-decode">Tokenfolge T₁ … Tₖ <span aria-hidden="true">→</span> <b>OAT-Decoder</b> <span aria-hidden="true">→</span> kontinuierlicher Action-Chunk · 32 Schritte<small>Endeffektorpose + Greifer</small></div>
  </div>`;
  const ntpHeading='<h2>Next Token Prediction</h2>';
  const tokens=['Hier','sit','zt','eine','Katze','.','Sie','ist'];
  const robotTokens=['Bild oben links','Bild oben rechts','Bild unten links','Bild unten rechts','θ₀(t): 30°','θ₁(t): −15°','Greife','das','Bügeleisen'];
  let renderedRobotMode;
  const tokenRow=tokens.map(token=>`<span>${token}</span>`).join('');
  const randomVectors=(labels=tokens)=>labels.map(()=>Array.from({length:3},()=>((Math.floor(Math.random()*19)-9)/10).toFixed(1).replace('.',',')));
  const inputVectors=randomVectors();
  let outputVectors,robotMeaningVectors;
  const robotInputVectors=randomVectors(robotTokens);
  const vectorRow=(values,kind,labels=tokens)=>labels.map((token,index)=>`<div class="architecture-vector" role="img" aria-label="${kind} für Token ${index+1}: ${token}; illustrative Zufallswerte ${values[index].join('; ')}"><div class="architecture-column-vector" aria-hidden="true"><i>${values[index][0]}</i><i>${values[index][1]}</i><i>⋮</i><i>${values[index][2]}</i></div></div>`).join('');
  const connections=labels=>labels.flatMap((_,from)=>labels.map((_,to)=>`<line x1="${(from+.5)*100/labels.length}" y1="0" x2="${(to+.5)*100/labels.length}" y2="100"/>`)).join('');
  const mlpLayers=[[20, [18,42]],[80,[10,30,50]],[140,[18,42]]];
  const mlpLines=mlpLayers.slice(0,-1).flatMap(([x,ys],layer)=>ys.flatMap(y=>mlpLayers[layer+1][1].map(y2=>`<line x1="${x}" y1="${y}" x2="${mlpLayers[layer+1][0]}" y2="${y2}"/>`))).join('');
  const mlpNodes=mlpLayers.flatMap(([x,ys])=>ys.map(y=>`<circle cx="${x}" cy="${y}" r="5"/>`)).join('');
  const chatSymbol=`<svg viewBox="0 0 100 100" aria-hidden="true">${Array.from({length:6},(_,i)=>`<rect x="36" y="13" width="28" height="49" rx="14" transform="rotate(${i*60} 50 50)"/>`).join('')}</svg>`;
  const boatSymbol='<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M49 12v57M44 19 17 62h27Zm11 8v35h28ZM14 72h73L74 86H28Z"/></svg>';
  host.innerHTML=`<div class="architecture-root">Learned Policy</div><div class="architecture-overview">
  <section data-intro="1" class="architecture-overview-card">${ntpHeading}
    <div data-intro="2" class="architecture-brands"><div><img src="${assetUrl('/assets/coding-claude.svg')}" alt=""/><span>Claude</span></div><div>${chatSymbol}<span>ChatGPT</span></div></div>
    <div data-intro="3" class="architecture-laptop" role="img" aria-label="Laptop mit Vorschau der folgenden NTP-Erklärung">
      <div class="architecture-laptop-screen">${ntpHeading}</div><div class="architecture-laptop-base"></div>
    </div><div class="architecture-ntp-thumbnail"></div>
  </section>
  <section data-intro="1" class="architecture-overview-card"><h2>Denoising</h2>
    <div data-intro="2" class="architecture-brands"><div>${boatSymbol}<span>Midjourney</span></div><div><span class="architecture-ltx-symbol" aria-hidden="true">LTX</span><span>LTX</span></div></div>
    <figure data-intro="3" class="architecture-noise-preview"><canvas width="180" height="110" aria-label="Illustration einer halb entrauschten Katze"></canvas></figure><div class="architecture-diffusion-thumbnail"></div>
  </section>
  </div><div class="architecture-tree">
  <section data-reveal="1"><article class="architecture-ntp-detail">${ntpHeading}<div class="architecture-ntp-body">
  <div data-reveal="2" class="architecture-observation">Hier sitzt eine Katze. Sie ist …</div>
  <div class="architecture-attention">
    <div data-reveal="3" class="architecture-tokens architecture-token-row architecture-sequence" aria-label="Eingabe: illustrative Subword-Tokens">${tokenRow}</div>
    <div data-reveal="4" class="architecture-vector-row architecture-input-vectors" aria-label="Token-Embeddings als Spaltenvektoren">${vectorRow(inputVectors,'Embedding')}</div>
    <div class="architecture-attention-middle">
      <svg data-reveal="6" class="architecture-attention-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">${connections(tokens)}</svg>
      <svg data-reveal="6" class="architecture-context-arrows" viewBox="0 0 900 72" preserveAspectRatio="none" role="img" aria-label="Kontextbezug zwischen Katze und Sie">
        <defs><marker id="ntp-context-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0 10 5 0 10Z"/></marker></defs>
        <path class="architecture-context-link" d="M506.25 0 C506.25 18 731.25 10 731.25 68" marker-end="url(#ntp-context-arrow)"/>
        <path class="architecture-context-link" d="M731.25 0 C731.25 18 506.25 10 506.25 68" marker-end="url(#ntp-context-arrow)"/>
      </svg>
      <div data-reveal="5" class="architecture-transformer"><strong>Transformer</strong><span aria-label="Wiederholung">↻</span></div>
    </div>
    <div data-reveal="6" class="architecture-vector-row architecture-output-vectors" aria-label="Kontextualisierte Spaltenvektoren nach einem Transformer-Layer"></div>
  </div>
  <div data-reveal="8" class="architecture-mlp-stage">
    <svg class="architecture-readout-arrow" aria-hidden="true"><svg width="100%" height="100%" viewBox="0 0 100 36" preserveAspectRatio="none"><path d="M94.44 0V10H50V32" vector-effect="non-scaling-stroke"/></svg><svg x="50%" y="24" width="14" height="10" overflow="visible"><path d="M-6 0 0 8 6 0"/></svg></svg>
    <div class="architecture-mlp" role="img" aria-label="Symbolischer MLP-Layer zur Verarbeitung des letzten Kontextvektors"><strong>MLP</strong><svg viewBox="0 0 160 60" aria-hidden="true">${mlpLines}${mlpNodes}</svg></div>
  </div>
  <div class="architecture-output-row"><p data-reveal="9" class="architecture-token-output"><strong>↓<br><span class="architecture-token">süß</span></strong></p>
  <div data-reveal="10" class="architecture-repeat" role="img" aria-label="Nächstes Token vorhersagen: Vorgang wiederholen">↻</div></div>
</div></article>
</section>
  <section data-reveal="20"><article class="architecture-diffusion-detail"><h2>Denoising</h2><div data-reveal="21" class="architecture-diffusion-body"><h3 class="architecture-diffusion-kind">Bildgenerierung</h3><div class="architecture-diffusion">
    <div class="architecture-denoising-image"><canvas width="180" height="110" aria-label="Illustration: TV-Rauschen wird schrittweise zu einer Katze"></canvas><div class="architecture-matrix-surface" hidden><table class="architecture-action-matrix" aria-label="Zukünftige Gelenkwinkel: Zeilen sind Zeitschritte, Spalten sind Gelenke"><thead><tr><th scope="col">t</th>${['θ₀','θ₁','θ₂','θ₃','…'].map(label=>`<th scope="col">${label}</th>`).join('')}</tr></thead><tbody class="architecture-matrix">${Array.from({length:4},(_,r)=>`<tr><th scope="row">t+${r+1}</th>${Array.from({length:5},(_,c)=>`<td data-row="${r}" data-col="${c}"><span class="architecture-matrix-value">0,0°</span><canvas class="architecture-cell-noise" width="40" height="32" aria-hidden="true"></canvas></td>`).join('')}</tr>`).join('')}</tbody></table></div><span class="architecture-phase"></span></div>
    <div class="architecture-denoising-loop" role="img" aria-label="Wiederholtes schrittweises Entrauschen"><span aria-hidden="true">↻</span><strong class="architecture-denoiser-label">Entrauschen</strong></div>
    <div class="architecture-conditioning-arrow" role="img" aria-label="Konditionierung des Entrauschers"><span class="architecture-conditioning-label">Konditionierung</span><svg viewBox="0 0 160 24" preserveAspectRatio="none" aria-hidden="true"><path d="M158 12H4M16 2 4 12 16 22"/></svg></div>
    <div class="architecture-text-conditioning">
      <p>„Ein Bild einer Katze“</p><span class="architecture-conditioning-down" aria-hidden="true">↓</span>
      <strong>Tokenisierung</strong><div class="architecture-tokens"><span>Ein</span><span>Bild</span><span>einer</span><span>Katze</span></div>
      <span class="architecture-conditioning-down" aria-hidden="true">↓</span><div class="architecture-encoder">Text-Encoder</div><span class="architecture-conditioning-down" aria-hidden="true">↓</span>
    </div>
    <div class="architecture-text-conditioning architecture-robot-conditioning" hidden>
      <div class="architecture-conditioning-branches"><div class="architecture-image-branch">
      <strong>Kamerabilder</strong>
      <img class="architecture-policy-camera" alt="Beobachtung der externen Kamera"/>
      <span class="architecture-conditioning-down" aria-hidden="true">↓</span>
      <div class="architecture-encoder">Bild-Encoder</div>
      <span class="architecture-policy-state">+ aktueller Roboterzustand (θ₀, θ₁, …)</span>
      <span class="architecture-conditioning-down" aria-hidden="true">↓</span>
      </div><div class="architecture-optional-text" hidden>
        <strong>Sprachziel<br>(optional)</strong><p>„Greife das Bügeleisen“</p>
        <span class="architecture-conditioning-down" aria-hidden="true">↓</span>
        <span>Tokenisierung</span><span class="architecture-conditioning-down" aria-hidden="true">↓</span>
        <div class="architecture-encoder">Text-Encoder</div><span class="architecture-conditioning-down" aria-hidden="true">↓</span>
      </div></div>
    </div><div class="architecture-projection">Kontextvektoren</div>
  </div></div></article>
</section></div>
  <div class="architecture-task-stage" hidden>
    <div class="architecture-task-map">
      <div class="architecture-task-links"><span aria-hidden="true">↓</span><div><h3>Task-spezifische Policies ("visuomotor policies")</h3><ul><li>Kein Text-Ziel</li><li>Trainiert "from scratch"</li></ul></div><span aria-hidden="true">↓</span></div>
      <div class="architecture-task-cards">
        <article class="architecture-task-card architecture-task-oat-card"><h2>OAT (2026)</h2><div class="architecture-task-oat-preview"></div></article>
        <article class="architecture-task-card architecture-task-dp-card"><h2>Diffusion Policy (2023)</h2><div class="architecture-task-dp-preview"></div></article>
      </div>
      <div class="architecture-vlm-layer" hidden>
        <div class="architecture-task-links"><span aria-hidden="true">↓</span><div><h3>Vision-Language-Action Modelle (VLAs)</h3><ul><li>Vortrainierter VLM Backbone</li><li>Ziel sprachlich formuliert</li></ul></div><span aria-hidden="true">↓</span></div>
        <div class="architecture-task-cards">
          <article class="architecture-task-card architecture-task-rt2-card"><h2>RT-2-PaLM-E (2023)</h2></article>
          <article class="architecture-task-card architecture-task-pi0-card"><h2>π₀ (2024)</h2></article>
        </div>
      </div>
      <div class="architecture-world-layer" hidden>
        <div class="architecture-task-links architecture-world-links">
          <span class="architecture-univla-arrow" aria-hidden="true">↓</span>
          <div class="architecture-world-description"><h3>World-Action Models</h3><ul><li>Zukünftiger Weltzustand wird vorhergesagt und daraus die Aktion abgeleitet</li><li>Weltzustand = Beobachtung, vorhergesagt durch ein Videomodell (World Model)</li></ul></div>
          <span aria-hidden="true">↓</span>
        </div>
        <div class="architecture-task-cards"><aside class="architecture-task-card architecture-univla-card" aria-label="UniVLA (2025), wird nicht vertieft"><h2>UniVLA (2025)</h2></aside><article class="architecture-task-card architecture-world-card architecture-task-world-card"><h2>VPP (2024), DreamZero (2026)</h2></article></div>
      </div>
    </div>
    <article class="architecture-task-card architecture-task-oat-detail" hidden><h2>OAT (2026)</h2><div class="architecture-task-full-body">${oatDiagram}</div></article>
    <article class="architecture-task-card architecture-task-dp-detail" hidden><h2>Diffusion Policy (2023)</h2><div class="architecture-task-full-body"></div></article>
    <article class="architecture-task-card architecture-task-rt2-detail" hidden><h2>RT-2-PaLM-E (2023)</h2><div class="architecture-task-full-body">${vlaDiagram(false)}</div></article>
    <article class="architecture-task-card architecture-task-pi0-detail" hidden><h2>π₀ (2024)</h2><div class="architecture-task-full-body">${vlaDiagram(true)}</div></article>
    <article class="architecture-task-card architecture-task-world-detail" hidden><h2 class="architecture-world-model-title">VPP (2024)</h2><div class="architecture-task-full-body">
      <div class="architecture-vla-diagram architecture-world-diagram">
        <section class="architecture-world-input"><h3>Eingabe</h3><p>Kamerabilder<br>Sprachanweisung</p></section>
        <span class="architecture-world-input-arrow" aria-hidden="true"></span>
        <div class="architecture-act-block architecture-world-backbone">Video-Denoising-Modell</div>
        <span class="architecture-world-down" aria-hidden="true"></span>
        <div class="architecture-world-generation">
          <div class="architecture-act-block architecture-world-future">Zukünftige visuelle Repräsentation</div>
          <span class="architecture-world-between" aria-hidden="true"></span>
          <div class="architecture-act-block architecture-world-action">Inverse Dynamics · Aktionen entrauschen</div>
        </div>
        <span class="architecture-world-output-arrow" aria-hidden="true"></span><section class="architecture-world-output"><h3>Ausgabe</h3><p>Action-Chunk · 10 Schritte<br>Kartesische Poseänderung<br>Δx, Δy, Δz<br>Δrot<sub>x</sub>, Δrot<sub>y</sub>, Δrot<sub>z</sub><br>+ Greifer · CALVIN-Beispiel</p></section>
        <p class="architecture-world-caption">Zukunftsmerkmale leiten die Aktionsvorhersage</p>
      </div>
    </div></article>
  </div>`;
  host.querySelector('.architecture-root').textContent=slide.policyLabel;
  const canvas=host.querySelector('.architecture-denoising-image > canvas'),ctx=canvas.getContext('2d');
  const matrix=host.querySelector('.architecture-matrix-surface');
  const matrixCells=[...host.querySelectorAll('.architecture-matrix td')].map(cell=>({cell,value:cell.querySelector('.architecture-matrix-value'),noise:cell.querySelector('canvas'),context:cell.querySelector('canvas').getContext('2d')}));
  let taskMatrixCells=[],taskPhase=null;
  const textCondition=host.querySelector('.architecture-text-conditioning');
  const robotCondition=host.querySelector('.architecture-robot-conditioning');
  host.querySelectorAll('.architecture-policy-camera').forEach(img=>{
    if(cameraImage)img.src=cameraImage;
    else {img.hidden=true;img.parentElement.setAttribute('aria-label','Kamerabilder: externe Kamera');}
  });
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const worldDiagram=host.querySelector('.architecture-world-diagram');
  const worldBackbone=host.querySelector('.architecture-world-backbone');
  const worldAction=host.querySelector('.architecture-world-action');
  function connectDreamZero(){
    if(step!==43||!worldDiagram?.getBoundingClientRect)return;
    const area=worldDiagram.getBoundingClientRect();
    const from=worldBackbone.getBoundingClientRect(),to=worldAction.getBoundingClientRect();
    if(!area.width||!area.height)return;
    const scaleX=worldDiagram.clientWidth/area.width,scaleY=worldDiagram.clientHeight/area.height;
    worldDiagram.style.setProperty('--dream-arrow-x',`${(from.left+from.width/2-area.left)*scaleX}px`);
    worldDiagram.style.setProperty('--dream-arrow-top',`${(from.bottom-area.top)*scaleY}px`);
    worldDiagram.style.setProperty('--dream-arrow-height',`${Math.max(0,to.top-from.bottom)*scaleY}px`);
  }
  const worldResize=typeof ResizeObserver==='undefined'?null:new ResizeObserver(connectDreamZero);
  if(worldDiagram){worldResize?.observe(worldDiagram);worldResize?.observe(worldBackbone);worldResize?.observe(worldAction);}

  function drawCat(ctx,level){
      ctx.fillStyle='#d7e8de';ctx.fillRect(0,0,180,110);ctx.fillStyle='#d58b43';ctx.beginPath();ctx.ellipse(90,67,43,34,0,0,Math.PI*2);ctx.fill();
      ctx.beginPath();ctx.moveTo(50,52);ctx.lineTo(49,13);ctx.lineTo(76,38);ctx.lineTo(103,38);ctx.lineTo(131,13);ctx.lineTo(132,53);ctx.fill();
      ctx.fillStyle='#21332e';for(const x of [73,107]){ctx.beginPath();ctx.ellipse(x,61,4,7,0,0,7);ctx.fill();}ctx.fillRect(87,77,6,5);
      const pixels=ctx.getImageData(0,0,180,110);for(let i=0;i<pixels.data.length;i+=4){const n=Math.random()*255;for(let c=0;c<3;c++)pixels.data[i+c]=pixels.data[i+c]*level+n*(1-level);}ctx.putImageData(pixels,0,0);
  }
  drawCat(host.querySelector('.architecture-noise-preview canvas').getContext('2d'),.5);
  let last=-1,denoisingStart=null,diffusionZoomPending=false;
  function draw(time){
    const active=((step>=24&&step<=26)||step===33)&&!diffusionZoomPending;
    if(!active)denoisingStart=null;
    else if(denoisingStart===null)denoisingStart=time;
    const phase=active?(reduced?5:Math.floor((time-denoisingStart)/850)%8):0;
    const level=Math.min(phase,5)/5;
    if(phase!==last){last=phase;
      drawCat(ctx,level);
      host.querySelector('.architecture-phase').textContent=`Entrauschung: Schritt ${Math.min(phase,5)} / 5`;
      if(taskPhase)taskPhase.textContent=`Entrauschung: Schritt ${Math.min(phase,5)} / 5`;
      [...matrixCells,...taskMatrixCells].forEach(({cell,value,noise,context})=>{
        const target=Math.sin(Number(cell.dataset.row)*.3+Number(cell.dataset.col))*45;
        value.textContent=(target*level+(Math.random()*180-90)*(1-level)).toFixed(1).replace('.',',')+(cell.dataset.cartesian==='true'?'':'°');
        const pixels=context.createImageData(40,32);
        for(let i=0;i<pixels.data.length;i+=4){
          const n=Math.floor(Math.random()*256);
          pixels.data[i]=n;pixels.data[i+1]=n;pixels.data[i+2]=n;pixels.data[i+3]=255;
        }
        context.putImageData(pixels,0,0);noise.style.opacity=String(1-level);
      });
    }
    if(!reduced)frame=requestAnimationFrame(draw);
  }
  const overview=host.querySelector('.architecture-overview');
  const tree=host.querySelector('.architecture-tree');
  const root=host.querySelector('.architecture-root');
  function clearSplit(){
    diffusionZoomPending=false;
    collapseContents.forEach(node=>{node.style.removeProperty('display');node.hidden=step>=28;});collapseContents=[];
    splitAnimations.forEach(animation=>animation.cancel());
    splitGhosts.forEach(ghost=>ghost.remove());
    splitAnimations=[];splitGhosts=[];
  }
  function splitPolicy(origin){
    const cards=[...host.querySelectorAll('.architecture-overview-card')];
    cards.forEach((card,index)=>{
      const target=card.getBoundingClientRect();
      const ghost=document.createElement('div');
      ghost.className='architecture-split-ghost';
      ghost.setAttribute('aria-hidden','true');
      const label=document.createElement('span');
      label.textContent=slide.policyLabel;
      const heading=card.querySelector('h2').cloneNode(true);
      ghost.append(label,heading);host.append(ghost);splitGhosts.push(ghost);
      const start={left:`${origin.left}px`,top:`${origin.top}px`,width:`${origin.width}px`,height:`${origin.height}px`,borderRadius:'8px'};
      const middle={...start,left:`${origin.left+(index===0?-1:1)*(origin.width*.65)}px`,top:`${origin.top+35}px`,offset:.32};
      const animation=ghost.animate([start,middle,{left:`${target.left}px`,top:`${target.top}px`,width:`${target.width}px`,height:`${target.height}px`,borderRadius:'14px'}],{duration:1000,easing:'cubic-bezier(.2,.7,.2,1)'});
      animation.onfinish=()=>ghost.remove();
      splitAnimations.push(animation,
        label.animate([{opacity:1},{opacity:0,offset:.4},{opacity:0}],{duration:1000}),
        heading.animate([{opacity:0},{opacity:0,offset:.35},{opacity:1,offset:.8},{opacity:1}],{duration:1000}),
        card.animate([{opacity:0},{opacity:0,offset:.85},{opacity:1}],{duration:1000}));
    });
  }
  function update(){
    const detailStep=step-3;
    const nextActionDiffusion=step>=25;
    if(nextActionDiffusion!==actionDiffusion){actionDiffusion=nextActionDiffusion;denoisingStart=null;last=-1;}
    canvas.hidden=actionDiffusion;
    matrix.hidden=!actionDiffusion;
    textCondition.hidden=actionDiffusion;
    robotCondition.hidden=!actionDiffusion;
    const generalActionDiffusion=step===25;
    const cartesian=step>=26;
    const actionLabels=cartesian?['x','y','z','…','g']:['θ₀','θ₁','θ₂','θ₃','…'];
    host.querySelectorAll('.architecture-tree .architecture-action-matrix thead th').forEach((heading,index)=>{
      if(index>0)heading.textContent=actionLabels[index-1];
    });
    host.querySelectorAll('.architecture-tree .architecture-action-matrix').forEach(table=>table.setAttribute('aria-label',cartesian?'Zukünftige kartesische Aktionen: Zeilen sind Zeitschritte, Spalten sind Aktionskomponenten':'Zukünftige Gelenkwinkel: Zeilen sind Zeitschritte, Spalten sind Gelenke'));
    matrixCells.forEach(({cell})=>{cell.dataset.cartesian=String(cartesian);});
    tree.querySelector('.architecture-optional-text').hidden=!generalActionDiffusion;
    host.classList.toggle('architecture-general-action-diffusion',generalActionDiffusion);
    tree.querySelector('.architecture-diffusion-kind').textContent=generalActionDiffusion?'Action-Denoising':actionDiffusion?'':'Text-Bild-Denoising';
    tree.querySelector('.architecture-diffusion-kind').hidden=actionDiffusion&&!generalActionDiffusion;
    tree.querySelector('.architecture-projection').textContent=generalActionDiffusion?'Beobachtungs- und Zielmerkmale':actionDiffusion?'Beobachtungsmerkmale':'Kontextvektoren';
    tree.querySelector('.architecture-conditioning-label').textContent='Konditionierung';
    tree.querySelector('.architecture-denoiser-label').textContent='Entrauschen';
    const robotMode=detailStep>=11;
    if(robotMode!==renderedRobotMode){
      renderedRobotMode=robotMode;
      host.style.setProperty('--architecture-token-count',String(robotMode?robotTokens.length:tokens.length));
      tree.querySelector('.architecture-attention-lines').innerHTML=connections(robotMode?robotTokens:tokens);
      const observation=tree.querySelector('.architecture-observation');
      const sequence=tree.querySelector('.architecture-sequence');
      const output=tree.querySelector('.architecture-token-output');
      observation.innerHTML=robotMode?`<div class="architecture-camera-input"><img alt="Bild der externen Kamera: Roboter am Bügelbrett"/><span class="architecture-camera-split" aria-hidden="true"></span></div><span class="architecture-joint-input">(θ₀(t) = 30°, θ₁(t) = −15°, …)</span><span>(optional „Greife das Bügeleisen“)</span>`:'Hier sitzt eine Katze. Sie ist …';
      sequence.innerHTML=robotMode?robotTokens.map((token,index)=>index<4?`<span class="architecture-image-token"><img alt="${token}" style="left:${-(index%2)*100}%;top:${-Math.floor(index/2)*100}%"/></span>`:`<span>${token}</span>`).join(''):tokenRow;
      sequence.setAttribute('aria-label',robotMode?'Vier Bild-Patches, Gelenkwinkel und Sprach-Tokens':'Illustrative Subword-Tokens');
      output.innerHTML=robotMode?'<strong>↓<br><span class="architecture-token">θ₀(t+1): 34°</span></strong>':'<strong>↓<br><span class="architecture-token">süß</span></strong>';
      tree.querySelectorAll('.architecture-camera-input img,.architecture-image-token img').forEach(img=>{
        if(cameraImage)img.src=cameraImage;
        else {img.hidden=true;img.parentElement.setAttribute('aria-label','Externe Kamera · Vorschau ohne WebGL nicht verfügbar');}
      });
    }
    if(detailStep>=7&&!outputVectors)outputVectors=randomVectors();
    if(detailStep>=15&&!robotMeaningVectors)robotMeaningVectors=randomVectors(robotTokens);
    const meaning=robotMode?detailStep>=15:detailStep>=7;
    const values=robotMode?(meaning?robotMeaningVectors:robotInputVectors):(meaning?outputVectors:inputVectors);
    const vectors=vectorRow(values,meaning?'Bedeutungsvektor':'Embedding',robotMode?robotTokens:tokens);
    for(const selector of ['.architecture-input-vectors','.architecture-output-vectors']){
      const row=tree.querySelector(selector);
      row.innerHTML=vectors;
      row.setAttribute('aria-label',meaning?'Bedeutungsvektoren':'Token-Embeddings als Spaltenvektoren');
    }
    host.classList.toggle('architecture-robot-mode',robotMode);
    host.classList.toggle('architecture-image-tokenized',robotMode&&detailStep>=12);
    root.style.visibility=step===0?'visible':'hidden';
    root.setAttribute('aria-hidden',String(step!==0));
    const taskOverview=(step>=28&&step<=30)||step===32||step===34||step===35||step===37||step===39||step===40||step===44||step===45;
    const recap=step===27||taskOverview;
    overview.hidden=step>3&&step!==22&&!recap;
    tree.hidden=step<=3||step===22||step>=27;
    host.classList.toggle('architecture-return-overview',step===22||recap);
    host.classList.toggle('architecture-recap',recap);
    host.classList.toggle('architecture-diffusion-focus',step>=23);
    host.querySelector('.architecture-task-stage').hidden=step<28;
    host.querySelector('.architecture-task-map').hidden=!taskOverview;
    host.querySelector('.architecture-vlm-layer').hidden=step<35;
    host.querySelector('.architecture-world-layer').hidden=step<40;
    for(const [selector,threshold] of [['.architecture-task-links',29],['.architecture-task-cards',30]]){
      const node=host.querySelector(selector),visible=step>=threshold;
      node.style.visibility=visible?'visible':'hidden';
      node.setAttribute('aria-hidden',String(!visible));
    }
    for(const kind of new Set(Object.values(taskViews)))host.querySelector(`.architecture-task-${kind}-detail`).hidden=taskViews[step]!==kind;
    const dream=step>=43;
    host.classList.toggle('architecture-dreamzero',dream);
    host.classList.toggle('architecture-univla-aside',step===45);
    host.querySelector('.architecture-world-model-title').textContent=dream?'DreamZero (2026)':'VPP (2024)';
    host.querySelector('.architecture-world-backbone').textContent=dream?'Vortrainiertes Videomodell · Wan 2.1':'Video-Denoising-Modell';
    host.querySelector('.architecture-world-action').textContent=dream?'Video + Aktionen gemeinsam entrauschen ↻':'Inverse Dynamics · Aktionen entrauschen';
    host.querySelector('.architecture-world-input p').innerHTML=dream?'Aktuelle Kamerabilder<br>+ frühere Kamerabilder<br>Roboterzustand:<br>z. B. Gelenkwinkel θ₀, θ₁, …<br>Sprachanweisung':'Kamerabilder<br>Sprachanweisung';
    host.querySelector('.architecture-world-output p').innerHTML=dream?'Zukünftige Kamerabilder<br>+ Action-Chunk<br>Relative Gelenkpositionen<br>Δθ₀, Δθ₁, …<br>48 Schritte':'Action-Chunk · 10 Schritte<br>Kartesische Poseänderung<br>Δx, Δy, Δz<br>Δrot<sub>x</sub>, Δrot<sub>y</sub>, Δrot<sub>z</sub><br>+ Greifer · CALVIN-Beispiel';
    host.querySelector('.architecture-world-caption').textContent=dream?'':'Zukunftsmerkmale leiten die Aktionsvorhersage';
    host.querySelector('.architecture-world-caption').hidden=dream;
    host.classList.toggle('architecture-task-overview',taskOverview);
    for(const selector of ['.architecture-ntp-thumbnail','.architecture-diffusion-thumbnail']){
      host.querySelector(selector).hidden=step>=28;
    }
    host.classList.toggle('architecture-task-focused',!!taskViews[step]);
    hasZoomed ||= step>=4;
    host.classList.toggle('architecture-started',hasZoomed);
    host.classList.toggle('architecture-ntp-focus',detailStep<19);

    host.classList.toggle('architecture-ntp-language',!robotMode);
    host.querySelectorAll('[data-intro]').forEach(node=>{
      const visible=Number(node.dataset.intro)<=step;
      node.style.visibility=visible?'visible':'hidden';
      node.setAttribute('aria-hidden',String(!visible));
    });
    host.querySelectorAll('[data-reveal]').forEach(node=>{
      const original=Number(node.dataset.reveal);
      const robotStages={1:1,2:11,3:12,4:13,5:14,6:14,8:16,9:17,10:18};
      const threshold=robotMode?(robotStages[original]??original):original;
      const visible=threshold<=detailStep&&!(robotMode&&node.classList.contains('architecture-context-arrows'));
      node.style.visibility=visible?'visible':'hidden';
      if(!node.matches('svg'))node.setAttribute('aria-hidden',String(!visible));
    });
  }
  function snapshot(source){
    const copy=source.cloneNode(true);
    const originals=[source,...source.querySelectorAll('*')];
    const copies=[copy,...copy.querySelectorAll('*')];
    originals.forEach((node,index)=>{
      const computed=getComputedStyle(node);
      for(const property of computed)copies[index].style.setProperty(property,computed.getPropertyValue(property));
      if(node.tagName==='CANVAS')copies[index].getContext('2d').drawImage(node,0,0);
    });
    return copy;
  }
  function slideHeading(ghost,fromBox,toBox,fromHeading,toHeading,timing){
    const heading=ghost.querySelector('h2');
    // A constant text width prevents reflow while the surrounding box resizes.
    const width=Math.max(fromHeading.width,toHeading.width);
    const startX=fromHeading.left-fromBox.left+(fromHeading.width-width)/2;
    const endX=toHeading.left-toBox.left+(toHeading.width-width)/2;
    Object.assign(heading.style,{position:'absolute',margin:'0',left:`${startX}px`,top:`${fromHeading.top-fromBox.top}px`,width:`${width}px`,minWidth:'0',maxWidth:'none',whiteSpace:'nowrap',textAlign:'center',transform:'none'});
    splitAnimations.push(heading.animate([
      {transform:'translate(0,0)'},
      {transform:`translate(${endX-startX}px,${toHeading.top-toBox.top-(fromHeading.top-fromBox.top)}px)`}
    ],timing));
  }
  function captureThumbnail(kind='ntp'){
    const body=tree.querySelector(`.architecture-${kind}-body`);
    const size={width:body.getBoundingClientRect().width,height:body.scrollHeight};
    const copy=snapshot(body);
    copy.classList.add(`architecture-${kind}-detail`);
    copy.removeAttribute('data-reveal');
    copy.querySelectorAll('[data-reveal]').forEach(node=>node.removeAttribute('data-reveal'));
    copy.querySelector('.architecture-context-arrows')?.remove();
    host.querySelector(`.architecture-${kind}-thumbnail`).replaceChildren(copy);
    if(kind==='ntp'){thumbnail=copy;thumbnailSize=size;}
    else {diffusionThumbnail=copy;diffusionThumbnailSize=size;}
  }
  function fitThumbnail(kind='ntp'){
    const copy=kind==='ntp'?thumbnail:diffusionThumbnail,size=kind==='ntp'?thumbnailSize:diffusionThumbnailSize;
    if(!copy)return;
    const slot=host.querySelector(`.architecture-${kind}-thumbnail`);
    const scale=Math.min(slot.clientWidth/size.width,slot.clientHeight/size.height,1);
    Object.assign(copy.style,{width:`${size.width}px`,transform:`scale(${scale})`,transformOrigin:'top left'});
  }
  function prepareTaskPanels(){
    if(taskPanelsReady||!diffusionThumbnail)return;
    for(const selector of ['.architecture-task-dp-detail .architecture-task-full-body']){
      const copy=diffusionThumbnail.cloneNode(true);
      const originals=diffusionThumbnail.querySelectorAll('canvas');
      copy.querySelectorAll('canvas').forEach((canvas,i)=>canvas.getContext('2d').drawImage(originals[i],0,0));
      copy.style.transform='none';
      for(const selector of ['.architecture-optional-text','.architecture-diffusion-kind']){
        const node=copy.querySelector(selector);if(node)node.hidden=true;
      }
      const branches=copy.querySelector('.architecture-conditioning-branches');
      if(branches)branches.style.gridTemplateColumns='minmax(0,1fr)';
      const projection=copy.querySelector('.architecture-projection');
      if(projection)projection.textContent='Beobachtungsmerkmale';
      copy.querySelectorAll('.architecture-action-matrix thead th').forEach((node,index)=>{
        if(index)node.textContent=['x','y','z','…','g'][index-1];
      });
      copy.querySelectorAll('.architecture-matrix td').forEach(cell=>{cell.dataset.cartesian='true';});

      host.querySelector(selector).replaceChildren(copy);
      taskPhase=copy.querySelector('.architecture-phase');
      taskMatrixCells=[...copy.querySelectorAll('.architecture-matrix td')].map(cell=>({cell,value:cell.querySelector('.architecture-matrix-value'),noise:cell.querySelector('canvas'),context:cell.querySelector('canvas').getContext('2d')}));
      last=-1;
    }
    taskPanelsReady=true;
  }
  function fitTaskPanels(){
    prepareTaskPanels();
    for(const [selector,width,height] of [
      ['.architecture-task-dp-detail .architecture-task-full-body',diffusionThumbnailSize?.width,diffusionThumbnailSize?.height]
    ]){
      const slot=host.querySelector(selector),body=slot.firstElementChild;
      if(!body||!width||!height||!slot.clientWidth)continue;
      const scale=Math.min(slot.clientWidth/width,slot.clientHeight/height,1);
      Object.assign(body.style,{width:`${width}px`,transform:`scale(${scale})`,transformOrigin:'top left'});
    }
  }
  function layout(){
    if(step<27)return;
    const destination=step;
    if(!thumbnail){step=21;update();captureThumbnail();}
    if(!diffusionThumbnail){step=25;update();captureThumbnail('diffusion');}
    step=destination;update();fitThumbnail();fitThumbnail('diffusion');
    if(step>=28)fitTaskPanels();
    connectDreamZero();
  }
  update();draw(0);
  return {
    layout,
    advance(direction){
      let next=step+direction;
      if(next===26||next===42)next+=direction;
      if(next<0||next>45)return false;
      clearSplit();
      const collapsing=step===27&&next===28&&!reduced?[...overview.querySelectorAll('section')].map(card=>({
        card,height:card.getBoundingClientRect().height,
        padding:getComputedStyle(card).padding,
        heading:card.querySelector('h2'),
        margin:getComputedStyle(card.querySelector('h2')).marginBottom,
        contents:card.querySelector('.architecture-ntp-thumbnail,.architecture-diffusion-thumbnail')
      })):[];
      const closingTask=!reduced&&taskViews[step]&&!taskViews[next]?taskViews[step]:null;
      const closingPanel=closingTask?host.querySelector(`.architecture-task-${closingTask}-detail`):null;
      const closingBounds=closingPanel?.getBoundingClientRect();
      const closingGhost=closingPanel?snapshot(closingPanel):null;
      const closingHeading=closingPanel?.querySelector('h2').getBoundingClientRect();
      let taskOrigin,taskGhost,taskSelector,taskHeading,taskBackdropBottom=0;
      const taskBackdrops=[];
      if(taskViews[next]&&taskViews[next]!==taskViews[step]&&!reduced){
        const previous=step;step=next>=41?40:next>=36?35:30;update();fitTaskPanels();
        taskSelector=taskViews[next];
        const card=host.querySelector(`.architecture-task-${taskSelector}-card`);
        taskOrigin=card.getBoundingClientRect();taskGhost=snapshot(card);taskHeading=card.querySelector('h2').getBoundingClientRect();
        {
          // Keep the other cards stationary; the selected card exists only in the moving layer.
          for(const source of [overview,host.querySelector('.architecture-task-map')]){
            const bounds=source.getBoundingClientRect(),backdrop=snapshot(source);
            taskBackdropBottom=Math.max(taskBackdropBottom,bounds.bottom);
            const stationaryCard=backdrop.querySelector(`.architecture-task-${taskSelector}-card`);
            if(stationaryCard)stationaryCard.style.opacity='0';
            Object.assign(backdrop.style,{position:'fixed',left:`${bounds.left}px`,top:`${bounds.top}px`,width:`${bounds.width}px`,height:`${bounds.height}px`,margin:'0',zIndex:'99',pointerEvents:'none'});
            backdrop.setAttribute('aria-hidden','true');
            host.append(backdrop);splitGhosts.push(backdrop);taskBackdrops.push(backdrop);
          }
        }
        step=previous;update();
      }
      // A backwards entry from the next slide has no NTP snapshot yet.
      // Render its completed state briefly for measurement before restoring Diffusion.
      if(next===22&&!thumbnail&&step!==21){
        const previous=step;step=21;update();captureThumbnail();step=previous;update();
      }
      const shrinking=(step===21&&next===22)||(step===25&&next===27);
      const shrinkKind=step===25?'diffusion':'ntp';
      const shrinkTarget=shrinking?tree.querySelector(`.architecture-${shrinkKind}-detail`):null;
      const shrinkOrigin=shrinkTarget?.getBoundingClientRect();
      const shrinkGhost=shrinking&&!reduced?snapshot(shrinkTarget):null;
      const shrinkBodyOrigin=shrinkGhost?shrinkTarget.querySelector(`.architecture-${shrinkKind}-body`).getBoundingClientRect():null;
      const shrinkHeadingOrigin=shrinkGhost?shrinkTarget.querySelector('h2').getBoundingClientRect():null;
      if(shrinking)captureThumbnail(shrinkKind);
      const splitOrigin=step===0&&next===1&&!reduced?root.getBoundingClientRect():null;
      const openingNtp=step===3&&next===4;
      const openingDiffusion=step===22&&next===23;
      if(openingDiffusion){
        denoisingStart=null;last=-1;diffusionZoomPending=!reduced;
        drawCat(ctx,0);
        host.querySelector('.architecture-phase').textContent='Entrauschung: Schritt 0 / 5';
      }
      const source=openingNtp?overview.querySelector('section:first-child'):openingDiffusion?overview.querySelector('section:last-child'):null;
      const origin=source?.getBoundingClientRect();
      const sourceHeading=source&&!reduced?source.querySelector('h2').getBoundingClientRect():null;
      const sibling=source?(openingDiffusion?source.previousElementSibling:source.nextElementSibling):null;
      const overviewBottom=sibling?.getBoundingClientRect().bottom;
      const targetSelector=openingDiffusion?'.architecture-diffusion-detail':'.architecture-ntp-detail';
      if(openingNtp)overview.style.setProperty('--overview-card-height',`${origin.height}px`);
      // Keep the right card in place while the left card expands over it.
      if(source&&!reduced){
        const right=sibling,bounds=right.getBoundingClientRect();
        const backdrop=right.cloneNode(true);
        backdrop.classList.add('architecture-detail-backdrop');
        if(openingDiffusion)backdrop.classList.add('architecture-return-card');
        backdrop.setAttribute('aria-hidden','true');
        Object.assign(backdrop.style,{left:`${bounds.left}px`,top:`${bounds.top}px`,width:`${bounds.width}px`,height:`${bounds.height}px`});
        if(right.querySelector('canvas'))backdrop.querySelector('canvas').getContext('2d').drawImage(right.querySelector('canvas'),0,0);
        host.append(backdrop);splitGhosts.push(backdrop);
      }
      const ghost=source&&!reduced?source.cloneNode(true):null;
      if(ghost){
        if(source.querySelector('canvas')){
          const previewContext=ghost.querySelector('canvas').getContext('2d');
          if(openingDiffusion)drawCat(previewContext,0);
          else previewContext.drawImage(source.querySelector('canvas'),0,0);
        }
        ghost.classList.add('architecture-detail-zoom');
        ghost.setAttribute('aria-hidden','true');
        host.append(ghost);splitGhosts.push(ghost);
      }
      if(next===33){denoisingStart=null;last=-1;diffusionZoomPending=!!taskGhost;}
      step=next;update();
      if(reduced)draw(performance.now());
      if(step===22||step===27)fitThumbnail();
      if(step===27)fitThumbnail('diffusion');
      if(step>=28)fitTaskPanels();
      if(collapsing.length){
        const timing={duration:850,easing:'cubic-bezier(.2,.7,.2,1)'};
        // Measure both final cards before either animation stretches the shared grid row.
        const targets=collapsing.map(entry=>({...entry,
          targetHeight:entry.card.getBoundingClientRect().height,
          targetPadding:getComputedStyle(entry.card).padding,
          targetMargin:getComputedStyle(entry.heading).marginBottom
        }));
        targets.forEach(({card,height,padding,heading,margin,contents,targetHeight,targetPadding,targetMargin})=>{
          contents.hidden=false;contents.style.display='block';collapseContents.push(contents);
          const animation=card.animate([
            {height:`${height}px`,padding},
            {height:`${targetHeight}px`,padding:targetPadding}
          ],timing);
          animation.onfinish=()=>{contents.hidden=true;contents.style.removeProperty('display');};
          splitAnimations.push(animation,
            heading.animate([{marginBottom:margin},{marginBottom:targetMargin}],timing),
            contents.animate([{opacity:1},{opacity:0,offset:.65},{opacity:0}],{...timing,fill:'forwards'}));
        });
      }
      if(closingGhost){
        const target=host.querySelector(`.architecture-task-${closingTask}-card`),bounds=target.getBoundingClientRect();
        const rect=r=>({left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:`${r.height}px`});
        Object.assign(closingGhost.style,{position:'fixed',zIndex:'100',margin:'0',minHeight:'0',maxHeight:'none',overflow:'hidden',pointerEvents:'none',...rect(closingBounds)});
        closingGhost.setAttribute('aria-hidden','true');host.append(closingGhost);splitGhosts.push(closingGhost);
        const timing={duration:1250,easing:'cubic-bezier(.4,0,.2,1)'};
        const animation=closingGhost.animate([rect(closingBounds),rect(bounds)],timing);
        animation.onfinish=()=>closingGhost.remove();
        const body=closingGhost.querySelector('.architecture-task-full-body');
        const bodyBounds=body.getBoundingClientRect();
        Object.assign(body.style,{width:`${bodyBounds.width}px`,transformOrigin:'top left'});
        Object.assign(body.style,{position:'absolute',left:`${bodyBounds.left-closingBounds.left}px`,top:`${bodyBounds.top-closingBounds.top}px`});
        slideHeading(closingGhost,closingBounds,bounds,closingHeading,target.querySelector('h2').getBoundingClientRect(),timing);
        splitAnimations.push(animation,
          target.animate([{opacity:0},{opacity:0}],timing),
          body.animate([{opacity:1,transform:'scale(1)'},{opacity:0,transform:`scale(${bounds.width/closingBounds.width})`}],timing));
      }
      if(taskGhost){
        const target=host.querySelector(`.architecture-task-${taskSelector}-detail`);
        if(taskSelector==='rt2'||taskSelector==='pi0'||taskSelector==='world'){
          const bottom=Math.max(taskBackdropBottom,taskOrigin.bottom)+40;
          target.style.minHeight=`${Math.max(560,bottom-target.getBoundingClientRect().top)}px`;
          // Growing the panel can move the grid's vertical origin. Measure the
          // final layout again so the lower edge never retreats behind its source.
          for(let pass=0;pass<8;pass++){
            const actual=target.getBoundingClientRect();
            const missing=bottom-actual.bottom;
            if(missing<=.5)break;
            target.style.minHeight=`${actual.height+missing+2}px`;
          }
        }
        const bounds=target.getBoundingClientRect();
        const rect=r=>({left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:`${r.height}px`});
        Object.assign(taskGhost.style,{position:'fixed',zIndex:'100',margin:'0',minWidth:'0',minHeight:'0',maxWidth:'none',maxHeight:'none',overflow:'hidden',pointerEvents:'none',...rect(taskOrigin)});
        taskGhost.setAttribute('aria-hidden','true');host.append(taskGhost);splitGhosts.push(taskGhost);
        // One shared timeline moves all four edges from the actual card bounds.
        const timing={duration:1250,easing:'cubic-bezier(.4,0,.2,1)',fill:'both'};
        const animation=taskGhost.animate([
          {...rect(taskOrigin),padding:getComputedStyle(taskGhost).padding},
          {...rect(bounds),padding:getComputedStyle(target).padding}
        ],timing);
        animation.onfinish=()=>{taskGhost.remove();taskBackdrops.forEach(backdrop=>backdrop.remove());if(taskSelector==='dp'){diffusionZoomPending=false;denoisingStart=null;last=-1;}};
        slideHeading(taskGhost,taskOrigin,bounds,taskHeading,target.querySelector('h2').getBoundingClientRect(),timing);
        const body=taskGhost.querySelector('div');
        splitAnimations.push(animation,target.animate([{opacity:0},{opacity:0}],{...timing,fill:'none'}));
        if(body)splitAnimations.push(body.animate([{opacity:1},{opacity:0}],timing));
      }
      if(overviewBottom!==undefined){
        const target=tree.querySelector(targetSelector);
        const height=`${Math.max(0,overviewBottom-target.getBoundingClientRect().top)}px`;
        if(openingDiffusion){
          target.style.minHeight=height;
          target.style.height='auto';
        }else target.style.height=height;
      }
      if(shrinkGhost){
        const target=overview.querySelector(shrinkKind==='diffusion'?'section:last-child':'section:first-child'),bounds=target.getBoundingClientRect();
        shrinkGhost.classList.add('architecture-detail-zoom');
        // The snapshot inherits the detail panel's minimum height. Release it so
        // the animated height can reach the smaller overview without a final jump.
        Object.assign(shrinkGhost.style,{position:'fixed',zIndex:'100',margin:'0',minHeight:'0',maxHeight:'none',minWidth:'0',maxWidth:'none',overflow:'hidden',pointerEvents:'none'});
        shrinkGhost.setAttribute('aria-hidden','true');
        shrinkGhost.querySelectorAll('[data-reveal]').forEach(node=>node.removeAttribute('data-reveal'));
        host.append(shrinkGhost);splitGhosts.push(shrinkGhost);
        const timing={duration:850,easing:'cubic-bezier(.2,.7,.2,1)'};
        const rect=value=>({left:`${value.left}px`,top:`${value.top}px`,width:`${value.width}px`,height:`${value.height}px`});
        const animation=shrinkGhost.animate([rect(shrinkOrigin),rect(bounds)],timing);
        animation.onfinish=()=>shrinkGhost.remove();
        const body=shrinkGhost.querySelector(`.architecture-${shrinkKind}-body`);
        const slot=host.querySelector(`.architecture-${shrinkKind}-thumbnail`).getBoundingClientRect();
        const previewSize=shrinkKind==='diffusion'?diffusionThumbnailSize:thumbnailSize;
        const preview=shrinkKind==='diffusion'?diffusionThumbnail:thumbnail;
        const heading=shrinkGhost.querySelector('h2');
        const headingEnd=target.querySelector('h2').getBoundingClientRect();
        // Freeze the original layout; move and scale it in one continuous animation.
        Object.assign(body.style,{position:'absolute',left:`${shrinkBodyOrigin.left-shrinkOrigin.left}px`,top:`${shrinkBodyOrigin.top-shrinkOrigin.top}px`,width:`${previewSize.width}px`,margin:'0',transformOrigin:'top left'});
        slideHeading(shrinkGhost,shrinkOrigin,bounds,shrinkHeadingOrigin,headingEnd,timing);
        splitAnimations.push(animation,
          body.animate([
            {transform:'translate(0,0) scale(1)'},
            {transform:`translate(${slot.left-bounds.left-(shrinkBodyOrigin.left-shrinkOrigin.left)}px,${slot.top-bounds.top-(shrinkBodyOrigin.top-shrinkOrigin.top)}px) ${preview.style.transform}`}
          ],timing),
          target.animate([{opacity:0},{opacity:0}],timing));
      }
      if(splitOrigin)splitPolicy(splitOrigin);
      if(ghost){
        const target=tree.querySelector(targetSelector),bounds=target.getBoundingClientRect();
        const timing={duration:850,easing:'cubic-bezier(.2,.7,.2,1)'};
        const rectangle=rect=>({left:`${rect.left}px`,top:`${rect.top}px`,width:`${rect.width}px`,height:`${rect.height}px`});
        const animation=ghost.animate([
          {...rectangle(origin),padding:getComputedStyle(source).padding,borderRadius:'14px'},
          {...rectangle(bounds),padding:getComputedStyle(target).padding,borderRadius:'8px'}
        ],timing);
        animation.onfinish=()=>{splitGhosts.forEach(node=>node.remove());if(openingDiffusion)diffusionZoomPending=false;};
        splitAnimations.push(animation);
        splitAnimations.push(ghost.animate([
          {borderColor:'#b995e6',boxShadow:'0 0 0 0 #c5a0ff00, inset 0 0 0 0 #c5a0ff00'},
          {borderColor:'#f0e6ff',boxShadow:'0 0 22px 4px #c5a0ff88, inset 0 0 12px 1px #c5a0ff44',offset:.3},
          {borderColor:'#e5d2ff',boxShadow:'0 0 18px 2px #c5a0ff66, inset 0 0 8px 1px #c5a0ff33',offset:.7},
          {borderColor:'#b995e6',boxShadow:'0 0 0 0 #c5a0ff00, inset 0 0 0 0 #c5a0ff00'}
        ],timing));
        for(const child of ghost.children){
          if(child.tagName==='H2')continue;
          splitAnimations.push(child.animate([{opacity:1},{opacity:0,offset:.55},{opacity:0}],{...timing,fill:'forwards'}));
        }
        slideHeading(ghost,origin,bounds,sourceHeading,target.querySelector('h2').getBoundingClientRect(),timing);
        splitAnimations.push(target.animate([{opacity:0},{opacity:0}],timing));
      }
      return true;
    },
    destroy(){cancelAnimationFrame(frame);worldResize?.disconnect();clearSplit();}
  };
}
