import * as THREE from 'three';

// Choreographed slapstick, not a cloth or robot physics simulation.
export function createIroningScene(root, {smash = false, lookLeft = false, nod = false, hierarchy = false, requirements = false, flow = false, introStage = null, screenTexture = null, laptopColor = 0x425c66, pointingTarget = () => null, reasonStep = () => -1, reducedMotion = () => false} = {}) {
  const mint=0xa0f0cf, pale=0xd9e5e9, orange=0xff9b69;
  const mesh=(geometry,color,parent=root)=>{
    const object=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({color,roughness:.5,metalness:.15}));
    parent.add(object);return object;
  };
  const box=(size,color,position,parent=root)=>{
    const object=mesh(new THREE.BoxGeometry(...size),color,parent);object.position.set(...position);return object;
  };
  const board=new THREE.Group();root.add(board);
  if (smash) {
    for(let i=0;i<6;i++) box([4.4/6-.015,.16,2.4],0x2f4953,[-2.2+(i+.5)*4.4/6,-.08,.25],board);
  } else box([4.4,.16,2.4],0x2f4953,[0,-.08,.25],board);
  for(const x of [-1.6,1.6]) for(const z of [-.6,1.1]) box([.12,1.2,.12],pale,[x,-.75,z],board);
  const boardRest=board.children.map(piece=>piece.position.clone());
  const outline=[[-.6,-.9],[-.6,.25],[-1.1,0],[-1.4,.55],[-.55,.95],[-.25,.75],[.25,.75],[.55,.95],[1.4,.55],[1.1,0],[.6,.25],[.6,-.9]];
  const shape=new THREE.Shape();outline.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y));shape.closePath();
  // Subdivide the flat shape so its fall can bend over the board edge.
  const flatGeometry=new THREE.ShapeGeometry(shape,12);
  let geometry=flatGeometry.toNonIndexed();
  flatGeometry.dispose();
  for(let pass=0;pass<3;pass++) {
    const source=geometry.attributes.position.array, points=[];
    for(let i=0;i<source.length;i+=9) {
      const a=new THREE.Vector3(...source.slice(i,i+3)), b=new THREE.Vector3(...source.slice(i+3,i+6)), c=new THREE.Vector3(...source.slice(i+6,i+9));
      const ab=a.clone().lerp(b,.5),bc=b.clone().lerp(c,.5),ca=c.clone().lerp(a,.5);
      for(const p of [a,ab,ca,ab,b,bc,ca,bc,c,ab,bc,ca]) points.push(p.x,p.y,p.z);
    }
    geometry.dispose();geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  }
  geometry.rotateX(-Math.PI/2);geometry.computeVertexNormals();
  const cloth=mesh(geometry,mint);cloth.material.side=THREE.DoubleSide;
  const humanoid=new THREE.Group();root.add(humanoid);humanoid.position.set(-3,-1.3,.25);humanoid.rotation.y=Math.PI/2;humanoid.scale.setScalar(1.2);
  box([.7,.95,.35],pale,[0,1.55,0],humanoid);
  box([.62,.55,.48],mint,[0,2.35,0],humanoid);
  for(const x of [-.2,.2])box([.2,.9,.22],pale,[x,.58,0],humanoid);
  for(const x of [-.48,.48])box([.2,.85,.22],pale,[x,1.55,0],humanoid);
  for(const x of [-.13,.13])box([.07,.07,.025],0x172b32,[x,2.38,.255],humanoid);
  humanoid.visible=false;
  const original=geometry.attributes.position.array.slice();
  const base=mesh(new THREE.CylinderGeometry(.4,.55,.24,24),pale);base.position.set(-2.6,-1.2,-.6);
  // Computer and a fixed camera remain independent of the animated board.
  const laptopParts=[];
  laptopParts.push(box([.9,.12,.65],laptopColor,[-3.2,-1.2,1.25]));
  laptopParts.push(box([.78,.55,.08],laptopColor,[-3.2,-.86,.97]));
  if(screenTexture) {
    const display=new THREE.Mesh(new THREE.PlaneGeometry(.65,.4),new THREE.MeshBasicMaterial({map:screenTexture}));
    display.position.set(-3.2,-.86,1.04);root.add(display);
  } else laptopParts.push(box([.65,.4,.025],0x86c9be,[-3.2,-.86,1.02]));
  const laptopError=new THREE.Group();
  laptopError.position.set(-3.2,-.86,1.04);root.add(laptopError);
  const warningShape=new THREE.Shape();warningShape.moveTo(0,.17);warningShape.lineTo(-.18,-.15);warningShape.lineTo(.18,-.15);warningShape.closePath();
  const warning=mesh(new THREE.ShapeGeometry(warningShape),0xff3f45,laptopError);
  warning.material.emissive.setHex(0xff2020);warning.material.emissiveIntensity=.65;
  box([.025,.12,.015],0xffffff,[0,.025,.015],laptopError);
  box([.025,.025,.015],0xffffff,[0,-.085,.015],laptopError);
  laptopError.visible=false;
  const laptopQuestion=new THREE.Group();
  laptopQuestion.position.set(-3.2,-.86,1.045);root.add(laptopQuestion);
  // A question mark made of geometric segments keeps the display offline and legible.
  const questionMaterialColor=0x263f4a;
  box([.17,.025,.015],questionMaterialColor,[0,.12,0],laptopQuestion);
  box([.025,.07,.015],questionMaterialColor,[.075,.08,0],laptopQuestion);
  box([.08,.025,.015],questionMaterialColor,[.035,.04,0],laptopQuestion);
  box([.025,.055,.015],questionMaterialColor,[0,.015,0],laptopQuestion);
  box([.03,.03,.015],questionMaterialColor,[0,-.07,0],laptopQuestion);
  laptopQuestion.visible=smash;
  const smoke=new THREE.Group();root.add(smoke);
  const smokePuffs=Array.from({length:4},(_,i)=>{
    const puff=mesh(new THREE.TorusGeometry(.075+i*.015,.014,8,24),0xbacbd0,smoke);
    puff.material.transparent=true;puff.material.opacity=.6;return puff;
  });
  smoke.visible=smash;
  let requirementSmokeLevel=0;
  const requirementSmoke=requirements?[-3.2,-2.6].flatMap((x,source)=>Array.from({length:8},(_,i)=>{
    const puff=mesh(new THREE.SphereGeometry(.09,12,8),0xb9c8ca);puff.material.transparent=true;puff.material.depthWrite=false;
    return {puff,index:i,x,y:source===0?-.48:1.35,z:source===0?1.05:-.6};
  })):[];
  const spectator=new THREE.Group();root.add(spectator);
  spectator.position.set(introStage===3?-1.8:2.9,introStage===3?-1.45:-1.28,introStage===3?3.4:-.4);spectator.scale.setScalar(introStage===3?.9:.72);spectator.visible=smash;
  const personBody=new THREE.Group();spectator.add(personBody);
  box([.6,.8,.32],0x7b9ab0,[0,1.05,0],personBody);
  for(const x of [-.16,.16]) box([.17,.65,.2],0x455866,[x,.34,0],personBody);
  const head=mesh(new THREE.SphereGeometry(.3,20,14),0xe4b798,personBody);head.position.set(0,1.84,0);
  const questionCanvas=document.createElement('canvas');questionCanvas.width=128;questionCanvas.height=128;
  const questionContext=questionCanvas.getContext('2d');questionContext.fillStyle='#ffb58e';questionContext.font='bold 100px sans-serif';questionContext.textAlign='center';questionContext.textBaseline='middle';questionContext.fillText('?',64,65);
  const questionTexture=new THREE.CanvasTexture(questionCanvas);questionTexture.colorSpace=THREE.SRGBColorSpace;
  const spectatorQuestion=new THREE.Sprite(new THREE.SpriteMaterial({map:questionTexture,transparent:true,depthWrite:false}));spectatorQuestion.userData.ownedTexture=questionTexture;spectatorQuestion.position.set(0,2.5,0);spectatorQuestion.scale.set(.65,.65,1);spectatorQuestion.visible=false;personBody.add(spectatorQuestion);
  const glasses=new THREE.Group();glasses.position.set(0,1.87,.27);personBody.add(glasses);
  for(const x of [-.13,.13]) {
    const rim=mesh(new THREE.TorusGeometry(.105,.014,8,20),0x1b3038,glasses);rim.position.x=x;
  }
  box([.08,.025,.02],0x1b3038,[0,0,0],glasses);
  function limb(a,b,width,color) {
    const start=new THREE.Vector3(...a),end=new THREE.Vector3(...b),delta=end.clone().sub(start);
    const segment=mesh(new THREE.CylinderGeometry(width,width,delta.length(),12),color,personBody);
    segment.position.copy(start).lerp(end,.5);segment.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());
  }
  limb([-.32,1.3,0],[-.55,.85,.02],.08,0x7b9ab0);
  box([1.9,.12,.9],0x597783,[.65,.82,.6],spectator);
  for(const x of [-.12,1.4]) for(const z of [.3,.9]) box([.1,.8,.1],pale,[x,.4,z],spectator);
  const shirt=mesh(new THREE.ShapeGeometry(shape),0xb8d9f0,spectator);
  shirt.rotation.x=-Math.PI/2;shirt.scale.setScalar(.32);shirt.position.set(.65,.9,.65);shirt.material.side=THREE.DoubleSide;
  const humanIron=new THREE.Group();spectator.add(humanIron);
  box([.38,.12,.2],pale,[0,0,0],humanIron);
  box([.2,.1,.08],orange,[0,.11,0],humanIron);
  const humanArm=mesh(new THREE.CylinderGeometry(.065,.08,1,12),0x7b9ab0,personBody);
  const notes=Array.from({length:3},(_,i)=>{
    const note=new THREE.Group();spectator.add(note);
    const head=mesh(new THREE.SphereGeometry(.075,12,8),mint,note);head.scale.set(1,.7,.55);
    box([.025,.34,.025],mint,[.065,.16,0],note);
    box([.14,.025,.025],mint,[.12,.32,0],note);
    return note;
  });
  const cablePoints=(introStage===1
    ? [[-2.8,-1.18,1.22],[-2.55,-1.31,1.05],[-2.6,-1.31,.45],[-3,-.65,.25]]
    : [[-2.8,-1.18,1.22],[-2.5,-1.31,1.1],[-2.25,-1.31,.25],[-2.6,-1.2,-.25]]).map(p=>new THREE.Vector3(...p));
  const cableCurve=new THREE.CatmullRomCurve3(cablePoints);
  const robotCable=mesh(new THREE.TubeGeometry(cableCurve,32,.025,6,false),0xff9b69);
  const makeSignal=()=>{
    const signal=mesh(new THREE.SphereGeometry(.055,12,8),0x83bbdf);
    signal.material.emissive.setHex(0x4b9bce);signal.material.emissiveIntensity=1.1;return signal;
  };
  const signals=flow?Array.from({length:4},makeSignal):[];
  const feedback=flow?Array.from({length:4},makeSignal):[];
  const cameraBase=mesh(new THREE.CylinderGeometry(.22,.26,.08,16),pale);cameraBase.position.set(2.7,-1.3,-1.45);
  const cameraPole=mesh(new THREE.CylinderGeometry(.045,.045,2.6,12),pale);cameraPole.position.set(2.7,.04,-1.45);
  const cameraMount=new THREE.Group();cameraMount.position.set(2.7,1.4,-1.45);root.add(cameraMount);
  cameraMount.userData.externalCamera=true;
  cameraMount.lookAt(0,0,.25);
  box([.5,.32,.26],0x425c66,[0,0,0],cameraMount);
  const lens=mesh(new THREE.CylinderGeometry(.09,.09,.06,16),mint,cameraMount);lens.rotation.x=Math.PI/2;lens.position.z=.16;
  const cameraCableCurve=new THREE.CatmullRomCurve3([
    [2.7,1.35,-1.45],[2.7,-1.2,-1.45],[1.5,-1.3,-1.55],[-1.7,-1.3,-1.55],[-3.3,-1.25,-.7],[-3.3,-1.18,1.1]
  ].map(p=>new THREE.Vector3(...p)));
  mesh(new THREE.TubeGeometry(cameraCableCurve,72,.022,6,false),0x73949d);
  const cameraSignals=flow?Array.from({length:5},makeSignal):[];
  const joints=Array.from({length:4},()=>mesh(new THREE.SphereGeometry(.18,16,12),mint));
  const links=Array.from({length:3},()=>mesh(new THREE.CylinderGeometry(.1,.14,1,16),pale));
  const iron=new THREE.Group();root.add(iron);
  const soleShape=new THREE.Shape();soleShape.moveTo(-.4,-.23);soleShape.lineTo(.3,-.23);soleShape.lineTo(.65,0);soleShape.lineTo(.3,.23);soleShape.lineTo(-.4,.23);soleShape.closePath();
  const sole=mesh(new THREE.ExtrudeGeometry(soleShape,{depth:.1,bevelEnabled:false}),pale,iron);sole.rotation.x=-Math.PI/2;
  box([.62,.2,.37],orange,[0,.19,0],iron);
  box([.44,.08,.08],pale,[0,.49,0],iron);
  for(const x of [-.18,.18]) box([.07,.22,.08],pale,[x,.37,0],iron);
  const ironSmoke=introStage!==null && introStage>=2 ? Array.from({length:4},()=>{
    const puff=mesh(new THREE.SphereGeometry(.09,12,8),0xbacbd0,iron);puff.material.transparent=true;puff.material.depthWrite=false;puff.visible=false;return puff;
  }) : [];
  const gripper=new THREE.Group();root.add(gripper);
  box([.22,.13,.34],0x536e78,[0,.15,0],gripper);
  const fingers=[-1,1].map(side=>box([.1,.28,.08],pale,[0,0,side*.085],gripper));
  const tactilePads=[-1,1].map(side=>{
    const pad=box([.085,.2,.008],0xffb36c,[0,0,side*.041],gripper);pad.visible=false;return pad;
  });
  const smoothingHand=lookLeft?mesh(new THREE.SphereGeometry(.1,16,10),0xe4b798,personBody):null;
  if(smoothingHand){smoothingHand.scale.set(1.35,.4,1);smoothingHand.visible=false;}
  let robotStop=null,robotQuestion=null;
  if(lookLeft){
    const canvas=document.createElement('canvas');canvas.width=128;canvas.height=128;
    const context=canvas.getContext('2d');context.fillStyle='#ff9b69';context.font='bold 110px sans-serif';context.textAlign='center';context.textBaseline='middle';context.fillText('!',64,64);
    const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
    robotStop=new THREE.Sprite(new THREE.SpriteMaterial({map:texture,transparent:true,depthTest:false,depthWrite:false}));
    robotQuestion=new THREE.Sprite(new THREE.SpriteMaterial({map:questionTexture,transparent:true,depthTest:false,depthWrite:false}));
    robotQuestion.scale.set(.8,.8,1);robotQuestion.visible=false;root.add(robotQuestion);
    robotStop.userData.ownedTexture=texture;robotStop.scale.set(.8,.8,1);robotStop.visible=false;root.add(robotStop);
  }
  const baby=lookLeft?new THREE.Group():null;
  const babyLimbs=[];
  const babyData=[];
  if(baby){
    root.add(baby);baby.visible=false;
    for(let i=0;i<3;i++){
      const canvas=document.createElement('canvas');canvas.width=256;canvas.height=128;
      const context=canvas.getContext('2d');context.font='bold 64px sans-serif';context.textAlign='center';context.textBaseline='middle';
      context.lineWidth=7;context.strokeStyle='#172b32';context.strokeText('1 GB',128,64);
      context.fillStyle='#a0f0cf';context.fillText('1 GB',128,64);
      const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
      const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:texture,transparent:true,depthTest:false,depthWrite:false}));
      sprite.userData.ownedTexture=texture;sprite.scale.set(.85,.425,1);baby.add(sprite);babyData.push(sprite);
    }
    const torso=mesh(new THREE.SphereGeometry(.25,20,14),0xf0c279,baby);
    torso.scale.set(1.5,.7,.9);torso.position.y=.37;
    const head=mesh(new THREE.SphereGeometry(.22,20,14),0xe4b798,baby);head.position.set(.39,.53,0);
    for(const z of [-.09,.09]){
      const eye=mesh(new THREE.SphereGeometry(.025,10,8),0x263f4a,baby);eye.position.set(.59,.56,z);
    }
    for(const x of [-.23,.23])for(const z of [-.17,.17]){
      const limb=new THREE.Group();limb.position.set(x,.32,z);baby.add(limb);
      const segment=mesh(new THREE.CylinderGeometry(.065,.075,.25,12),0xf0c279,limb);segment.position.y=-.1;
      const hand=mesh(new THREE.SphereGeometry(.075,12,8),0xe4b798,limb);hand.position.set(.05,-.23,0);
      babyLimbs.push(limb);
    }
  }
  let previousReason=-2,reasonStarted=0;
  let previewReach=0;
  let previewGrip=0;
  function gripIron(open=0, rest=0) {
    gripper.quaternion.copy(iron.quaternion);
    gripper.position.copy(new THREE.Vector3(0,.49,0).applyQuaternion(iron.quaternion).add(iron.position));
    gripper.position.add(new THREE.Vector3(-rest*.85*(1-previewReach),open*.3+rest*.35*(1-previewReach),-rest*.18*(1-previewReach)));
    fingers.forEach((finger,i)=>{finger.position.z=(i?1:-1)*(.085+open*.16);});
    const wrist=gripper.position.clone().add(new THREE.Vector3(0,.25,0).applyQuaternion(gripper.quaternion));
    const shoulder=joints[1].position;
    const reach=wrist.clone().sub(shoulder),distance=Math.min(reach.length(),3.89),direction=reach.normalize();
    const upper=2.05,lower=1.85;
    const along=(upper*upper-lower*lower+distance*distance)/(2*Math.max(distance,.001));
    const height=Math.sqrt(Math.max(0,upper*upper-along*along));
    const bend=new THREE.Vector3(0,1,0).addScaledVector(direction,-direction.y).normalize();
    const elbow=shoulder.clone().addScaledVector(direction,along).addScaledVector(bend,height);
    joints[2].position.copy(elbow);
    const upperDelta=elbow.clone().sub(shoulder);
    links[1].position.copy(shoulder).lerp(elbow,.5);links[1].scale.y=upperDelta.length();links[1].quaternion.setFromUnitVectors(up,upperDelta.normalize());
    const delta=wrist.clone().sub(elbow);
    joints[3].position.copy(wrist);
    links[2].position.copy(elbow).lerp(wrist,.5);
    links[2].scale.y=delta.length();
    links[2].quaternion.setFromUnitVectors(up,delta.normalize());
    face.position.copy(wrist);
  }
  // Small eyes on the wrist make the final puzzled tilt readable.
  const face=new THREE.Group();root.add(face);face.visible=!lookLeft;
  box([.45,.3,.23],pale,[0,0,0],face);
  for(const x of [-.1,.1]) box([.055,.07,.025],0x15272c,[x,.02,.13],face);
  const impacts=Array.from({length:6},(_,i)=>{
    const ray=box([.045,.32,.045],orange,[0,0,0]);ray.rotation.z=i*Math.PI/3;return ray;
  });
  const smooth=v=>{v=THREE.MathUtils.clamp(v,0,1);return v*v*(3-2*v);};
  const up=new THREE.Vector3(0,1,0);
  let nodStarted=0;
  let nodDirection=1;
  const pointingDirection=new THREE.Vector3(-1,.3,0).normalize();
  let putDownStarted=null;
  let liftStarted=null;
  let exhaustionTarget=0, exhaustionStart=0, exhaustionFrom=0;
  const exhaustionAt=time=>THREE.MathUtils.lerp(exhaustionFrom,exhaustionTarget,smooth((time-exhaustionStart)/1.4));
  function update(t) {
    laptopError.visible=!smash&&!lookLeft&&!nod&&!hierarchy&&t>=3.2;
    requirementSmoke.forEach(({puff,index,x,y,z})=>{
      const phase=(t*.22+index/8)%1;const strength=THREE.MathUtils.clamp(requirementSmokeLevel*8-index,0,1);
      puff.visible=strength>0;puff.position.set(x+Math.sin(phase*5+index)*.1,y+phase*.85,z);puff.scale.setScalar(.65+phase*1.5);puff.material.opacity=strength*(1-phase)*.38;
    });
    if(hierarchy) {
      const reach=smooth((t-.4)/1.4), close=smooth((t-1.6)/.6);
      const stroke=t>2.4 ? Math.sin(Math.min(t-2.4,5)*2.1)*.48*smooth((t-2.4)/.6)*(1-smooth((t-6.6)/.8)) : 0;
      iron.position.set(-.25+stroke,.06,.2);iron.rotation.set(0,.35,0);
      const shoulder=new THREE.Vector3(-2.6,1.1,-.6);
      joints[0].position.set(-2.6,-1.05,-.6);joints[1].position.copy(shoulder);
      const baseDelta=shoulder.clone().sub(joints[0].position);links[0].position.copy(joints[0].position).lerp(shoulder,.5);links[0].scale.y=baseDelta.length();links[0].quaternion.setFromUnitVectors(up,baseDelta.normalize());
      gripIron(1-close,1-reach);
      cloth.position.y=.055;cloth.material.polygonOffset=true;cloth.material.polygonOffsetFactor=-1;cloth.material.polygonOffsetUnits=-1;
      impacts.forEach(ray=>{ray.visible=false;});
      return;
    }
    if(nod) {
      const elapsed=Math.max(0,t-nodStarted);
      const progress=Math.min(1,elapsed/.9);
      const gesture=putDownStarted===null&&elapsed<.9?Math.sin((nodDirection<0?1-progress:progress)*Math.PI):0;
      const downElapsed=liftStarted===null?(putDownStarted===null?0:t-putDownStarted):Math.max(0,2.25-(t-liftStarted));
      const lower=putDownStarted===null?0:smooth(downElapsed/1.1);
      const points=[new THREE.Vector3(-2.6,-1.05,-.6),new THREE.Vector3(-2.6,1.1,-.6),new THREE.Vector3(-1.3,1.8-gesture*.12-lower*.25,-.35),new THREE.Vector3(-.25,1.5-gesture*.35-lower*.88,.2)];
      joints.forEach((joint,i)=>joint.position.copy(points[i]));
      links.forEach((link,i)=>{const delta=points[i+1].clone().sub(points[i]);link.position.copy(points[i]).lerp(points[i+1],.5);link.scale.y=delta.length();link.quaternion.setFromUnitVectors(up,delta.normalize());});
      iron.position.copy(points[3]).add(new THREE.Vector3(0,-.6,0));
      // The iron's pointed end is local +X; aim it toward the presentation camera.
      const towardViewer=new THREE.Vector3(7,.6,9).sub(iron.position).normalize();
      iron.quaternion.setFromUnitVectors(new THREE.Vector3(1,0,0),towardViewer);
      iron.rotateZ(-gesture*.5);
      iron.quaternion.slerp(new THREE.Quaternion().setFromEuler(new THREE.Euler(0,.35,0)),lower);
      face.position.copy(points[3]);
      face.rotation.set(gesture*.55,-.65,0);
      const open=putDownStarted===null?0:smooth((downElapsed-1.1)/.4)*(1-previewGrip);
      const rest=putDownStarted===null?0:smooth((downElapsed-1.5)/.75);
      gripIron(open,rest);
      if(requirements){
        const exhausted=exhaustionAt(t);
        iron.position.lerp(new THREE.Vector3(-.1,.06,.2),exhausted);
        iron.quaternion.slerp(new THREE.Quaternion().setFromEuler(new THREE.Euler(0,.35,0)),exhausted);
        gripper.position.lerp(new THREE.Vector3(-.1,.24,.2),exhausted);
        joints[2].position.lerp(new THREE.Vector3(-1.35,.32,-.3),exhausted);
        joints[3].position.lerp(new THREE.Vector3(-.1,.32,.2),exhausted);
        face.position.copy(joints[3].position);face.rotation.z=-1.1*exhausted;
        links.forEach((link,i)=>{const a=joints[i].position,b=joints[i+1].position,delta=b.clone().sub(a);link.position.copy(a).lerp(b,.5);link.scale.y=delta.length();link.quaternion.setFromUnitVectors(up,delta.normalize());});
      }
      cloth.position.y=.055;cloth.material.polygonOffset=true;cloth.material.polygonOffsetFactor=-1;cloth.material.polygonOffsetUnits=-1;
      impacts.forEach(ray=>{ray.visible=false;});
      return;
    }
    if(smash || introStage===3) {
      spectator.visible=true;
      spectatorQuestion.visible=smash?t>=3.95:introStage===3&&t>=4.8;
      const glance=smash?smooth((t-3.7)/.5):0;
      glasses.position.set(-.25*glance,1.87,.27-.15*glance);glasses.rotation.y=-1.15*glance;
      spectator.scale.setScalar(introStage===3?.9:.72);
      spectator.rotation.y=-.35;
      personBody.rotation.y=introStage===3?(1.45+Math.PI/2)*smooth((t-4)/.8):0;
      const ironX=.6+Math.sin(t*2)*.35;
      humanIron.position.set(ironX,.99,.65);
      const shoulder=new THREE.Vector3(.32,1.3,0),hand=new THREE.Vector3(ironX,1.09,.65),armDelta=hand.clone().sub(shoulder);
      humanArm.position.copy(shoulder).lerp(hand,.5);humanArm.scale.y=armDelta.length();humanArm.quaternion.setFromUnitVectors(up,armDelta.normalize());
      notes.forEach((note,i)=>{const phase=(t*.2+i/3)%1;note.position.set(-.5+i*.45,2.05+phase*.8,.12);note.scale.setScalar(.65);});
    }
    if(smash) smokePuffs.forEach((puff,i)=>{
      const phase=(t*.26+i*.25)%1;
      puff.position.set(-3.2+Math.sin(phase*5+i)*.07,-.52+phase*.85,1.02);
      puff.scale.setScalar(.65+phase*.8);
      puff.material.opacity=.45*(1-phase);
    });
    if (lookLeft) {
      const stage=reasonStep();
      if(stage!==previousReason){
        reasonStarted=t;previousReason=stage;
        geometry.attributes.position.array.set(original);geometry.attributes.position.needsUpdate=true;
        geometry.computeVertexNormals();geometry.computeBoundingSphere();
      }
      spectator.visible=stage===0||stage===4;
      baby.visible=stage===3;
      smoke.visible=stage===3;
      if(stage===3)smokePuffs.forEach((puff,i)=>{
        const phase=reducedMotion()?i/4:((t-reasonStarted)*.35+i/4)%1;
        puff.position.set(-3.2+Math.sin(phase*5+i)*.12,-.48+phase*.8,1.02);
        puff.scale.setScalar(.7+phase*1.4);puff.material.opacity=.65*(1-phase);
      });
      if(stage===3){
        const crawl=reducedMotion()?2:Math.max(0,t-reasonStarted);
        baby.position.set(-1.1+2.2*smooth((crawl%8)/7),-1.3,2.05);
        babyLimbs.forEach((limb,i)=>{limb.rotation.z=reducedMotion()?0:Math.sin(crawl*5+(i===0||i===3?0:Math.PI))*.35;});
        babyData.forEach((sprite,i)=>{
          const age=crawl-i*.8;
          const phase=((age%2.4)+2.4)%2.4/2.4;
          sprite.visible=reducedMotion()?i===0:age>=0;
          sprite.position.set(.39,.95+(reducedMotion()?0:phase*1.15),0);
          sprite.material.opacity=reducedMotion()?1:Math.min(1,phase*10)*(1-phase);
        });
      }
      robotStop.visible=false;
      robotQuestion.visible=false;
      cloth.material.color.setHex(stage>=1?0x82b7f2:mint);
      cloth.position.set(stage>=1?.35:0,.055,stage>=1?.15:0);
      cloth.rotation.set(0,stage>=1?Math.PI/6:0,0);
      if(stage===4){
        const cheerfulTime=reducedMotion()?0:t-reasonStarted;
        spectator.position.set(.65,-1.3,-1.55);spectator.scale.setScalar(1.1);spectator.rotation.y=0;
        spectator.children.forEach(child=>{child.visible=child===personBody||child===humanIron||notes.includes(child);});
        spectatorQuestion.visible=false;smoothingHand.visible=false;
        root.updateMatrixWorld(true);
        const ironOnShirt=new THREE.Vector3(.15+Math.sin(cheerfulTime*2)*.4,.13,-.35);
        humanIron.position.copy(spectator.worldToLocal(root.localToWorld(ironOnShirt)));
        humanIron.rotation.set(0,0,0);
        const hand=humanIron.position.clone().add(new THREE.Vector3(0,.1,0));
        const shoulder=new THREE.Vector3(.32,1.3,0),delta=hand.clone().sub(shoulder);
        humanArm.position.copy(shoulder).lerp(hand,.5);humanArm.scale.y=delta.length();
        humanArm.quaternion.setFromUnitVectors(up,delta.normalize());
        notes.forEach((note,i)=>{
          const phase=(cheerfulTime*.2+i/3)%1;
          note.position.set(-.5+i*.45,2.05+phase*.6,.12);note.scale.setScalar(.65);
        });
      }
      if(stage<=1){
        const elapsed=reducedMotion()?1:Math.max(0,t-reasonStarted);
        // Das Eisen hält oberhalb des Arbeitsbereichs, während die Hand den Stoff glättet.
        iron.visible=true;iron.rotation.set(0,.35,0);
        const approach=stage===0?smooth(elapsed/.8):0;
        iron.position.set(-1.65+1.4*approach,1.25-.55*approach,.2+.35*approach);
        joints[0].position.set(-2.6,-1.05,-.6);joints[1].position.set(-2.6,1.1,-.6);
        const baseDelta=joints[1].position.clone().sub(joints[0].position);
        links[0].position.copy(joints[0].position).lerp(joints[1].position,.5);
        links[0].scale.y=baseDelta.length();links[0].quaternion.setFromUnitVectors(up,baseDelta.normalize());
        gripIron();face.rotation.set(0,-.65,0);
        robotStop.visible=stage===0&&elapsed>=.8;
        robotStop.position.copy(joints[2].position).add(new THREE.Vector3(0,.65,0));
        robotQuestion.visible=stage===1;
        robotQuestion.position.copy(joints[2].position).add(new THREE.Vector3(-.8,0,0));
        cloth.position.y=.055;
        cloth.material.polygonOffset=true;cloth.material.polygonOffsetFactor=-1;cloth.material.polygonOffsetUnits=-1;
        impacts.forEach(ray=>{ray.visible=false;});
        if(stage===0){
          spectator.position.set(.65,-1.3,-1.55);spectator.scale.setScalar(1.1);spectator.rotation.y=0;
          spectator.children.forEach(child=>{child.visible=child===personBody;});
          spectatorQuestion.visible=false;
          root.updateMatrixWorld(true);
          const reach=smooth(elapsed/.7);
          const stroke=Math.sin(Math.max(0,elapsed-.7)*2)*.28;
          const handWorld=root.localToWorld(new THREE.Vector3(.22+stroke,.13,-.45));
          const hand=personBody.worldToLocal(handWorld);
          const shoulder=new THREE.Vector3(.32,1.3,0);
          hand.lerpVectors(new THREE.Vector3(.5,.85,.1),hand,reach);
          const delta=hand.clone().sub(shoulder);
          humanArm.position.copy(shoulder).lerp(hand,.5);humanArm.scale.y=delta.length();
          humanArm.quaternion.setFromUnitVectors(up,delta.normalize());
          smoothingHand.visible=true;smoothingHand.position.copy(hand);
        }
        return;
      }
      if(stage===2){
        const elapsed=reducedMotion()?3:Math.max(0,t-reasonStarted);
        const lower=smooth(elapsed/.8),stroke=smooth((elapsed-.8)/1.2);
        const curl=smooth((elapsed-.8)/.25);
        // Illustrative Stauchung: Eine lokale Stoffwelle baut sich direkt vor dem Eisen auf.
        const positions=geometry.attributes.position;
        const waveCenter=-.8+.5*stroke+.8; // Folgt dem Eisen mit festem Abstand.
        for(let i=0;i<positions.count;i++){
          const x=original[i*3],y=original[i*3+1],z=original[i*3+2];
          const distance=x-waveCenter;
          const across=Math.exp(-Math.pow((z-.15)/.55,4));
          const wave=Math.exp(-Math.pow(distance/.23,2))*across*curl;
          positions.setXYZ(i,x-.07*wave*Math.tanh(distance/.12),y+.32*wave,z);
        }
        positions.needsUpdate=true;geometry.computeVertexNormals();geometry.computeBoundingSphere();
        iron.visible=true;iron.rotation.set(0,Math.PI/6,0);
        iron.position.copy(new THREE.Vector3(-.8+.5*stroke,.06+.95*(1-lower),.15).applyEuler(cloth.rotation).add(cloth.position));
        joints[0].position.set(-2.6,-1.05,-.6);joints[1].position.set(-2.6,1.1,-.6);
        const baseDelta=joints[1].position.clone().sub(joints[0].position);
        links[0].position.copy(joints[0].position).lerp(joints[1].position,.5);
        links[0].scale.y=baseDelta.length();links[0].quaternion.setFromUnitVectors(up,baseDelta.normalize());
        gripIron();
        robotQuestion.visible=elapsed>=2;
        robotQuestion.position.copy(joints[2].position).add(new THREE.Vector3(-.8,0,0));
        impacts.forEach(ray=>{ray.visible=false;});
        return;
      }
      const target=stage===3?baby.position.clone().add(new THREE.Vector3(.39,.53,0)):pointingTarget();
      const start=new THREE.Vector3(-2.6,1.1,-.6);
      const desired=target ? target.clone().sub(start).normalize() : new THREE.Vector3(-1,.3,0).normalize();
      pointingDirection.lerp(desired,.12).normalize();
      const direction=pointingDirection;
      const wiggle=.2*Math.sin(t*3.2);
      const wrist=start.clone().addScaledVector(direction,1.9+wiggle);
      if(stage===3)wrist.y=Math.max(.85,wrist.y);
      const elbow=start.clone().lerp(wrist,.5).add(new THREE.Vector3(0,.35,0));
      const points=[new THREE.Vector3(-2.6,-1.05,-.6),start,elbow,wrist];
      joints.forEach((joint,i)=>joint.position.copy(points[i]));
      links.forEach((link,i)=>{const delta=points[i+1].clone().sub(points[i]);link.position.copy(points[i]).lerp(points[i+1],.5);link.scale.y=delta.length();link.quaternion.setFromUnitVectors(up,delta.normalize());});
      iron.visible=true;
      iron.position.copy(wrist);
      iron.quaternion.setFromUnitVectors(new THREE.Vector3(1,0,0),direction);
      if(stage===3)iron.rotation.set(0,Math.atan2(-direction.z,direction.x),0);
      gripIron();
      impacts.forEach(ray=>{ray.visible=false;});
      face.position.copy(wrist);face.rotation.set(0,-.65,0);
      cloth.position.y=.055;
      cloth.material.polygonOffset=true;cloth.material.polygonOffsetFactor=-1;cloth.material.polygonOffsetUnits=-1;
      return;
    }
    const lift=smooth(t/.8),slam=smooth((t-1)/.18),push=smooth((t-2.25)/1.35);
    const stroke=t>1.35&&t<2.25 ? Math.sin((t-1.35)*15)*.52*Math.sin((t-1.35)/.9*Math.PI) : 0;
    const wobble=t<1?Math.sin(t*16)*.12*lift:0;
    let x=-.25+stroke+push*1.1;
    let y=.06+lift*1.3*(1-slam)+wobble;
    const breakTime=3.15;
    const collapse=smash?smooth((t-breakTime)/.8):0;
    const beat=t%1.05;
    const strike=smash&&t<breakTime&&beat>.85;
    if(smash) {
      x=-.2+Math.sin(Math.floor(t/1.05)*2)*.25;
      y=t<breakTime ? .08+1.8*smooth(beat/.65)*(1-smooth((beat-.72)/.18)) : .08-.85*collapse;
    }
    iron.position.set(x,y+Math.abs(stroke)*.15,.2+stroke*.55);
    iron.rotation.set(stroke*.25, .35+stroke*.85, (1-slam)*Math.sin(t*13)*.3+stroke*.22);
    const impact=smash ? (strike?Math.sin(t*80)*.08:0) : t>1.15&&t<1.5?Math.sin((t-1.15)*65)*.06*Math.exp(-(t-1.15)*9):0;
    board.position.y=impact;
    if(smash) board.children.forEach((piece,i)=>{
      const rest=boardRest[i];
      piece.position.copy(rest);
      piece.position.y=THREE.MathUtils.lerp(rest.y,i<6?-1.2:-1.23,collapse);
      piece.position.x+=Math.sign(rest.x)*collapse*(i<6?.25:.5);
      piece.rotation.set(i<6?collapse*(i%2?.08:-.08):collapse*Math.PI/2,0,i<6?collapse*(i%2?.08:-.08):0);
    });
    impacts.forEach((ray,i)=>{ray.visible=smash?(strike||(t>=breakTime&&t<breakTime+.2)):(t>1.15&&t<1.35);ray.position.set(-.25+Math.cos(i*Math.PI/3)*.65,.15+Math.sin(i*Math.PI/3)*.4,.45);});
    const fall=smooth((t-3.2)/.8);
    const positions=geometry.attributes.position;
    for(let i=0;i<positions.count;i++) {
      const px=original[i*3]+.15+(smash?3.6:push*3.6);
      const over=Math.max(0,px-2.2);
      positions.setXYZ(i,px,smash?-1.305:.035+impact-Math.min(1.34,over*.85+fall*1.34),original[i*3+2]+.25+Math.sin(original[i*3]*5+(smash?5:t))*.05*(smash?1:fall));
    }
    positions.needsUpdate=true;geometry.computeVertexNormals();geometry.computeBoundingSphere();
    const confused=smooth((t-3.9)/.5);
    const wrist=new THREE.Vector3(x,y+.7,.2+stroke*.55);
    const points=[new THREE.Vector3(-2.6,-1.05,-.6),new THREE.Vector3(-2.6,1.1,-.6),new THREE.Vector3(-1+x*.35,1.65+wobble,-.5),wrist];
    joints.forEach((joint,i)=>joint.position.copy(points[i]));
    links.forEach((link,i)=>{const delta=points[i+1].clone().sub(points[i]);link.position.copy(points[i]).lerp(points[i+1],.5);link.scale.y=delta.length();link.quaternion.setFromUnitVectors(up,delta.normalize());});
    face.position.copy(wrist);face.rotation.z=confused*(-.3+Math.sin(t*3)*.08);
    face.rotation.y=lookLeft?-.65:0;
    gripIron();
  }
  update(0);
  if(introStage!==null && introStage<2){
    root.children.forEach(child=>{child.visible=child===board||child===cloth||laptopParts.includes(child)||(child===robotCable||child===humanoid)&&introStage===1;});
  }
  update.nodAt=(time,direction=1)=>{nodStarted=time;nodDirection=direction;};
  update.setRequirementSmoke=level=>{requirementSmokeLevel=THREE.MathUtils.clamp(level,0,1);};
  update.setExhausted=(active,time,instant=false)=>{const target=active?1:0;if(target===exhaustionTarget)return;exhaustionFrom=exhaustionAt(time);exhaustionTarget=target;exhaustionStart=instant?time-1.4:time;};
  update.setIronSmokeTime=time=>ironSmoke.forEach((puff,i)=>{
    const phase=(time*.3+i/ironSmoke.length)%1;puff.visible=time>=3.2;puff.position.set(.12+Math.sin(phase*5+i)*.08,.4+phase*.8,0);puff.scale.setScalar(.55+phase);puff.material.opacity=.42*(1-phase);
  });
  update.putDownAt=time=>{putDownStarted=time;liftStarted=null;};
  update.liftAt=time=>{putDownStarted=0;liftStarted=time;};
  update.setPreviewReach=amount=>{previewReach=amount;};
  update.setPreviewGrip=amount=>{previewGrip=amount;};
  update.setObservation=active=>{lens.material.emissive.setHex(active?0xffb36c:0);lens.material.emissiveIntensity=active?1.5:0;};
  update.setFlowTime=time=>{
    signals.forEach((signal,i)=>signal.position.copy(cableCurve.getPoint(1-(time*.35+i/signals.length)%1)));
    feedback.forEach((signal,i)=>signal.position.copy(cableCurve.getPoint((time*.35+i/feedback.length+.12)%1)));
    cameraSignals.forEach((signal,i)=>signal.position.copy(cameraCableCurve.getPoint((time*.2+i/cameraSignals.length)%1)));
  };
  update.jointPositions=()=>joints.map(joint=>joint.getWorldPosition(new THREE.Vector3()));
  update.kinematicParts=[...joints,...links];
  update.gripper=gripper;
  update.iron=iron;
  update.gripperFingers=fingers;
  update.tactilePads=tactilePads;
  update.cloth=cloth;
  update.clothOutline=outline;
  return update;
}
