import * as THREE from 'three';
import { createIroningScene } from './ironing-scene.js';
import { cameraViews, interfaceGroups } from './interface-tour.js';
import { diagramText } from './texts.js';

export function createScene(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.set(6, 5, 8);
  camera.lookAt(0, 0.3, 0);
  scene.add(new THREE.HemisphereLight(0xc6efff, 0x172027, 3));
  const light = new THREE.DirectionalLight(0xffffff, 4);
  light.position.set(3, 6, 4);
  scene.add(light);
  const group = new THREE.Group();
  scene.add(group);
  const grid = new THREE.GridHelper(12, 24, 0x3c5c61, 0x21333d);
  grid.position.y = -1.35;
  scene.add(grid);
  const mint = 0xa0f0cf, orange = 0xff9b69, pale = 0xd9e5e9;
  let tick = () => {};
  let hierarchyPlaying=false,hierarchyStart=null;
  function setHierarchyPlayback(playing){if(playing!==hierarchyPlaying)hierarchyStart=null;hierarchyPlaying=playing;}
  const sensorCamera = new THREE.PerspectiveCamera(58, 1, .1, 100);
  let showProjection = false;
  let currentKind, sensors = [], cameraLabels = [], depthPoints, ioBoxes = [];
  let reasonsPoint = null;
  let reasonsStage=-1;
  let nodRobot;
  let outputMode=null, outputAxes, outputJointOverlay, outputFutureAxes, outputFutureJoints;
  let outputMaterials=[], outputExternalCamera, outputCone, outputFlow, actCameras=[];
  let laptopZoom;
  let putDownTransition;
  let laptopPreview;
  let inputCameraPreview;
  let externalCameraImage;
  let ioCameraFlight, lastIOFocus;
  let inputCameras=[];
  let inputCameraIndex=-1, inputViewTarget, inputViewLastFrame=0;
  const inputViewCamera=new THREE.PerspectiveCamera(70,240/150,.04,100);
  let inputKinematicParts=[];
  let kinematicOverlay;
  let inputEndeffectorAxes, inputGripperFingers=[];
  let inputTactilePads=[];
  let inputMotionMode=false, inputMotionRobot, inputMotionGhosts=[], inputMotionHistory=[], lastMotionCapture=0;
  let representationPoints, representationMaterials=[], goalPreview;
  let controllerParts;
  const viewPosition = new THREE.Vector3(6,5,8);
  const viewTarget = new THREE.Vector3(0,.3,0);
  const lookTarget = viewTarget.clone();
  function setCameraFocus(index, labels = [], projection = false) {
    showProjection = projection;
    const view = cameraViews[index];
    viewPosition.set(...view.eye); viewTarget.set(...view.target);
    cameraLabels = labels;
    sensorCamera.position.set(...view.position); sensorCamera.lookAt(0,.1,.3);
    const activeIndex = index === 4 ? 0 : index;
    sensors.forEach((parts, i) => parts.forEach(part => {
      const active = i === activeIndex;
      part.material.color.setHex(active && index === 4 ? 0xff4545 : 0x76ffba);
      part.material.opacity = active ? (part.userData.beam ? .65 : 1) : .12;
    }));
    if (depthPoints) depthPoints.visible = index === 4;
  }
  function cameraScene() {
    const green = 0x41b989;
    const wireBox = (p, size) => {
      const object = box(p,size,green);
      object.material.dispose();
      object.material = new THREE.MeshBasicMaterial({color:green,wireframe:true,transparent:true,opacity:.35});
      return object;
    };
    // Same table and body in all five views: stable spatial references.
    wireBox([0,-.08,.3],[3.6,.16,2.5]);
    for (const x of [-1.5,1.5]) for (const z of [-.7,1.3]) wireBox([x,-.7,z],[.1,1.25,.1]);
    for (let x=-1.8;x<=1.81;x+=.3) line([[x,.015,-.95],[x,.015,1.55]],0x235d49);
    for (let z=-.95;z<=1.56;z+=.25) line([[-1.8,.015,z],[1.8,.015,z]],0x235d49);
    wireBox([-.6,.22,.4],[.6,.4,.6]);
    const cloth = line([[-.1,.04,.3],[.2,.04,.7],[.7,.04,.7],[1,.04,.3],[.7,.04,.1],[.55,.04,-.1],[.25,.04,-.1],[.1,.04,.1],[-.1,.04,.3]],0xa0f0cf);
    wireBox([0,1.55,-1.5],[.9,1.25,.4]);
    wireBox([0,2.65,-1.5],[.55,.55,.5]);
    for (const x of [-.28,.28]) wireBox([x,.05,-1.5],[.28,1.7,.3]);
    const joints = [[-.65,2,-1.5],[-.95,1.2,-.7],[-.6,.55,.1],[.65,2,-1.5],[1.1,1.25,-.4],[.7,.85,.6]];
    joints.forEach(p => { const m=sphere(p,.09,green); m.material.wireframe=true; });
    line(joints.slice(0,3),green);line(joints.slice(3),green);
    line([[-2.7,-1.3,2.2],[-2.7,2.7,2.2]],green);
    sensors = cameraViews.slice(0,4).map(view => {
      const origin = new THREE.Vector3(...view.position);
      const body=box(view.position,[.28,.2,.18],mint);
      const lens=sphere(origin.clone().add(new THREE.Vector3(0,0,.14)).toArray(),.07,orange);
      body.material.transparent=true; lens.material.transparent=true;
      const corners=[[-.9,.06,-.4],[.9,.06,-.4],[.9,.06,1.1],[-.9,.06,1.1]];
      const beam=line(corners.flatMap((p,i)=>[p,view.position,p,corners[(i+1)%4]]),mint);
      beam.material.transparent=true; beam.userData.beam=true;
      return [body,lens,beam];
    });
    const dots=[];
    for(let x=-1.6;x<=1.6;x+=.12) for(let z=-.8;z<1.5;z+=.12) dots.push(x,.07,z);
    const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(dots,3));
    depthPoints=new THREE.Points(geometry,new THREE.PointsMaterial({color:0xff4545,size:.035,transparent:true,opacity:.9}));
    group.add(depthPoints);depthPoints.visible=false;
  }
  function mesh(geometry, color, position) {
    const m = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.15 }));
    m.position.set(...position); group.add(m); return m;
  }
  function box(position, size, color) { return mesh(new THREE.BoxGeometry(...size), color, position); }
  function sphere(position, radius, color) { return mesh(new THREE.SphereGeometry(radius, 24, 16), color, position); }
  function line(points, color) {
    const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points.map(p => new THREE.Vector3(...p))), new THREE.LineBasicMaterial({ color }));
    group.add(l); return l;
  }
  function arm(wave=false) {
    mesh(new THREE.CylinderGeometry(0.65, 0.8, 0.24, 32), pale, [-1.8, -1.15, 0]);
    const joints = [[-1.8,-0.95,0],[-1.8,0.9,0],[-0.25,1.7,0],[1.05,0.8,0]];
    const jointMeshes=joints.map(p => sphere(p, 0.23, mint));
    const links=joints.slice(1).map((p,i) => {
      const a = new THREE.Vector3(...joints[i]), b = new THREE.Vector3(...p);
      const m = mesh(new THREE.CylinderGeometry(0.13, 0.18, a.distanceTo(b), 24), pale, a.clone().add(b).multiplyScalar(0.5).toArray());
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0), b.sub(a).normalize());
      return m;
    });
    const palm=box([1.05,0.52,0],[0.55,0.2,0.35],orange);
    const fingers=[-0.2,0.2].map(x=>box([1.05+x,0.3,0],[0.08,0.4,0.3],pale));
    if(wave){
      const pivot=new THREE.Group();pivot.position.set(...joints[2]);group.add(pivot);group.updateMatrixWorld(true);
      [jointMeshes[3],links[2],palm,...fingers].forEach(part=>pivot.attach(part));
      const upright=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,0,1),1.3);
      const facing=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),-Math.PI/2);
      const sideways=new THREE.Quaternion();
      tick=t=>{
        sideways.setFromAxisAngle(new THREE.Vector3(0,0,1),reduced.matches?0:Math.sin(t*2.8)*.45);
        pivot.quaternion.copy(sideways).multiply(facing).multiply(upright);
      };
    }
  }
  function addWavingPerson(){
    const person=new THREE.Group();person.position.set(1.3,-1.9,2.8);person.scale.setScalar(.85);group.add(person);
    const part=(geometry,color,position,parent=person)=>{const object=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({color,roughness:.6}));object.position.set(...position);parent.add(object);return object;};
    part(new THREE.BoxGeometry(.6,.8,.32),0x7b9ab0,[0,1.05,0]);
    for(const x of [-.16,.16])part(new THREE.BoxGeometry(.17,.65,.2),0x455866,[x,.34,0]);
    part(new THREE.SphereGeometry(.3,20,14),0xe4b798,[0,1.84,0]);
    for(const x of [-.13,.13])part(new THREE.TorusGeometry(.105,.014,8,20),0x1b3038,[x,1.87,.27]);
    part(new THREE.BoxGeometry(.08,.025,.02),0x1b3038,[0,1.87,.27]);
    const lower=part(new THREE.CylinderGeometry(.08,.08,.55,12),0x7b9ab0,[-.43,1.06,0]);lower.rotation.z=-.5;
    const wavingArm=new THREE.Group();wavingArm.position.set(.32,1.34,0);person.add(wavingArm);
    part(new THREE.CylinderGeometry(.075,.08,.65,12),0x7b9ab0,[0,.32,0],wavingArm);
    part(new THREE.SphereGeometry(.1,12,8),0xe4b798,[0,.7,0],wavingArm);
    const updateRobot=tick;tick=t=>{updateRobot(t);wavingArm.rotation.z=reduced.matches?-.55:-.55+Math.sin(t*2.8+.8)*.35;};
  }
  function classicConveyor(){
    const belt=new THREE.Group();belt.rotation.y=Math.PI/4;group.add(belt);
    const part=(parent,geometry,color,pos)=>{const m=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({color,roughness:.55,metalness:.15}));m.position.set(...pos);parent.add(m);return m;};
    const block=(parent,size,color,pos)=>part(parent,new THREE.BoxGeometry(...size),color,pos);
    block(belt,[30,.25,2.2],0x2f4953,[0,-.2,0]);
    for(const z of [-1.12,1.12])block(belt,[30,.13,.1],pale,[0,-.02,z]);
    for(const x of [-2.4,2.4]) for(const z of [-.8,.8]) block(belt,[.13,1.025,.13],pale,[x,-.8375,z]);
    const outline=[[-.52,-.72],[-.52,.22],[-.9,0],[-1.1,.42],[-.48,.8],[-.22,.62],[.22,.62],[.48,.8],[1.1,.42],[.9,0],[.52,.22],[.52,-.72]];
    const shape=new THREE.Shape();outline.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y));shape.closePath();
    const shirts=[];
    for(let i=-4;i<=4;i++){
      const holder=new THREE.Group();belt.add(holder);
      const shirt=part(holder,new THREE.ShapeGeometry(shape),mint,[0,.025,0]);shirt.rotation.x=-Math.PI/2;shirt.scale.setScalar(.62);shirt.material.side=THREE.DoubleSide;
      for(const angle of [-Math.PI/4,Math.PI/4]){const mark=block(holder,[.4,.025,.045],orange,[0,.055,0]);mark.rotation.y=angle;}
      for(const z of [-.43,.43]){
        block(holder,[.14,.16,.12],pale,[0,.08,z]);
        block(holder,[.22,.06,.12],pale,[.06,.16,z]);
      }
      shirts.push({holder,index:i});
    }
    const base=new THREE.Vector3(-1.6,-1.2,-2.2), shoulder=new THREE.Vector3(-1.6,1,-2.2), elbow=new THREE.Vector3(-.8,1.65,-1.1);
    part(group,new THREE.CylinderGeometry(.4,.5,.22,24),pale,base.toArray());
    // Schaltschrank mit abstrahiertem Industrie-PC und SPS.
    block(group,[1.15,1.8,.65],0x56717a,[-3.2,-.35,-2.4]);
    block(group,[.95,1.5,.06],0x263d46,[-3.2,-.32,-2.04]);
    block(group,[.65,.38,.05],0x142b31,[-3.2,.12,-2]);
    block(group,[.52,.25,.02],0x86c9be,[-3.2,.12,-1.96]);
    block(group,[.62,.3,.06],0xd9e5e9,[-3.2,-.46,-2]);
    for(let i=0;i<5;i++)block(group,[.055,.13,.025],0x425c66,[-3.43+i*.115,-.46,-1.96]);
    for(let i=0;i<3;i++)part(group,new THREE.SphereGeometry(.035,10,8),i===0?0xa0f0cf:0xffb36c,[-3.45+i*.12,-.72,-1.96]);
    for(let i=0;i<2;i++){
      const cablePath=new THREE.CatmullRomCurve3([
        new THREE.Vector3(-2.66,-.95,-2.4+i*.13),new THREE.Vector3(-2.5,-1.27,-2.4+i*.13),
        new THREE.Vector3(-1.95,-1.27,-2.4+i*.13),new THREE.Vector3(-1.65,-1.13,-2.2+i*.13)
      ]);
      part(group,new THREE.TubeGeometry(cablePath,32,.035,8,false),i===0?0xff9b69:0x7899a0,[0,0,0]);
    }
    // Der Zaun liegt zwischen Anlage und Beobachter; die Figur steht dahinter.
    const fence=new THREE.Group();fence.rotation.y=Math.PI/4;fence.position.set(2.6,.2,2.6);fence.scale.y=1.2;group.add(fence);
    for(const x of [-3.8,-1.9,0,1.9,3.8])block(fence,[.08,2.2,.08],pale,[x,-.25,0]);
    for(const y of [-1.3,.8])block(fence,[7.6,.07,.08],pale,[0,y,0]);
    const fenceMaterial=new THREE.LineBasicMaterial({color:0x6f9993,transparent:true,opacity:.48});
    const fencePoints=[];
    for(let x=-3.8;x<=3.8;x+=.25)fencePoints.push(x,-1.25,0,x,.75,0);
    for(let y=-1.25;y<=.75;y+=.25)fencePoints.push(-3.8,y,0,3.8,y,0);
    const fenceGeometry=new THREE.BufferGeometry();fenceGeometry.setAttribute('position',new THREE.Float32BufferAttribute(fencePoints,3));fence.add(new THREE.LineSegments(fenceGeometry,fenceMaterial));
    const person=new THREE.Group();person.position.set(3.2,-1.35,3.6);person.scale.setScalar(.75);group.add(person);
    block(person,[.6,.8,.32],0x7b9ab0,[0,1.05,0]);
    for(const x of [-.16,.16])block(person,[.17,.65,.2],0x455866,[x,.34,0]);
    part(person,new THREE.SphereGeometry(.3,20,14),0xe4b798,[0,1.84,0]);
    for(const x of [-.13,.13])part(person,new THREE.TorusGeometry(.105,.014,8,20),0x1b3038,[x,1.87,.27]);
    for(const x of [-.42,.42])block(person,[.15,.65,.18],0x7b9ab0,[x,1.05,0]);
    const emergencyStop=new THREE.Group();emergencyStop.position.set(1.9,.25,.1);fence.add(emergencyStop);
    block(emergencyStop,[.62,.48,.24],0xf1cc35,[0,0,0]);
    const stopButton=part(emergencyStop,new THREE.CylinderGeometry(.19,.19,.15,32),0xe51e25,[0,0,.2]);stopButton.rotation.x=Math.PI/2;
    const joints=[base.clone().add(new THREE.Vector3(0,.18,0)),shoulder,elbow,new THREE.Vector3()];
    const nodes=joints.map(p=>part(group,new THREE.SphereGeometry(.18,16,12),mint,p.toArray()));
    const links=Array.from({length:3},()=>part(group,new THREE.CylinderGeometry(.1,.14,1,16),pale,[0,0,0]));
    const iron=new THREE.Group();group.add(iron);
    block(iron,[.65,.12,.42],pale,[0,0,0]);block(iron,[.43,.2,.3],orange,[0,.15,0]);block(iron,[.3,.06,.07],pale,[0,.34,0]);
    block(group,[.35,.22,.35],0x425c66,[0,2.5,0]);
    const laser=part(group,new THREE.CylinderGeometry(.012,.012,2.4,10),0xff504b,[0,1.28,0]);
    laser.material.emissive.setHex(0xff3028);laser.material.emissiveIntensity=2;
    const laserPoint=part(group,new THREE.SphereGeometry(.055,12,8),0xff504b,[0,.08,0]);laserPoint.material.emissive.setHex(0xff3028);laserPoint.material.emissiveIntensity=2;
    const axis=new THREE.Vector3(1,0,0).applyAxisAngle(new THREE.Vector3(0,1,0),Math.PI/4);
    const messages=['Hemd angekommen','Laser: Markierung prüfen','Position geprüft · Ziel X 0 / Z 0','Zielposition anfahren','Bügelstrich ausführen','Förderband weiterfahren'];
    let lastLogStage=-1;
    tick=t=>{
      const phase=reduced.matches?0:t%6;
      const advance=phase<3.5?0:phase<5.5?(phase-3.5)/2:1;
      shirts.forEach(({holder,index})=>{holder.position.x=((index*3.5+advance*3.5+15.75)%31.5+31.5)%31.5-15.75;});
      const stroke=phase<1.8?-.38:phase<3.3?-.38+(phase-1.8)/1.5*.76:.38;
      const height=phase<1.2?.55:phase<1.8?.55-(phase-1.2)/.6*.4:phase<3.3?.15:.55;
      iron.position.copy(axis).multiplyScalar(stroke);iron.position.y=height;iron.rotation.y=Math.PI/4;
      laser.visible=laserPoint.visible=phase<1.2;
      const stage=phase<.35?0:phase<.85?1:phase<1.2?2:phase<1.8?3:phase<3.5?4:5;
      const log=canvas.parentElement?.querySelector('.conveyor-log-lines');
      if(log && (stage!==lastLogStage || !log.childElementCount)){
        log.replaceChildren(...messages.slice(0,stage+1).map(message=>{const row=document.createElement('div');row.textContent=`› ${message}`;return row;}));
        lastLogStage=stage;
      }
      joints[3].copy(iron.position).add(new THREE.Vector3(0,.4,0));
      nodes.forEach((node,i)=>node.position.copy(joints[i]));
      links.forEach((link,i)=>{const d=joints[i+1].clone().sub(joints[i]);link.position.copy(joints[i]).add(joints[i+1]).multiplyScalar(.5);link.scale.y=d.length();link.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());});
    };
    viewPosition.set(6,7,9);viewTarget.set(0,0,0);
  }
  function cubeSymbol(kind) {
    const icon=new THREE.Group();
    const material=new THREE.MeshBasicMaterial({color:0x172d32});
    const point=(x,y,r=.025)=>{const node=new THREE.Mesh(new THREE.SphereGeometry(r,12,8),material);node.position.set(x,y,.43);icon.add(node);};
    const segment=(x1,y1,x2,y2,r=.014)=>{
      const from=new THREE.Vector3(x1,y1,.43),to=new THREE.Vector3(x2,y2,.43),delta=to.clone().sub(from);
      const part=new THREE.Mesh(new THREE.CylinderGeometry(r,r,delta.length(),8),material);
      part.position.copy(from).lerp(to,.5);part.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());icon.add(part);
    };
    const ring=(x,y,r)=>{const part=new THREE.Mesh(new THREE.TorusGeometry(r,.014,8,24),material);part.position.set(x,y,.43);icon.add(part);};
    if(kind===0){
      segment(-.31,.31,.02,.31);segment(.02,.31,.02,.1);segment(.02,.1,-.31,.1);segment(-.31,.1,-.31,.31);ring(-.145,.205,.06);
      segment(-.26,.31,-.22,.36);segment(-.22,.36,-.13,.36);
      ring(.17,-.14,.1);segment(.17,-.14,.17,-.07);segment(.17,-.14,.23,-.17);
      point(-.22,-.24,.04);point(-.05,-.19,.04);segment(-.22,-.24,-.05,-.19);
    } else if(kind===1){
      const layers=[[-.27,-.24,0,.24],[0,-.3,-.1,.1,.3],[.27,-.24,0,.24]];
      layers.slice(0,2).forEach((layer,i)=>layer.slice(1).forEach(y=>layers[i+1].slice(1).forEach(y2=>segment(layer[0],y,layers[i+1][0],y2,.008))));
      layers.forEach(layer=>layer.slice(1).forEach(y=>point(layer[0],y,.027)));
    } else {
      point(-.23,-.2,.055);point(.06,.03,.055);segment(-.23,-.2,.06,.03,.025);segment(.06,.03,.23,.25,.025);
      segment(-.08,-.32,.25,-.32);segment(.16,-.24,.25,-.32);segment(.25,-.32,.16,-.4);
    }
    // Center the actual geometry, rather than relying on the drawing coordinates.
    const bounds=new THREE.Box3().setFromObject(icon);
    const center=bounds.getCenter(new THREE.Vector3());
    icon.children.forEach(child=>{child.position.x-=center.x;child.position.y-=center.y;});
    icon.visible=false;return icon;
  }
  function setSlide(kind) {
    grid.position.y = kind === 'arm-wave' ? -2.05 : -1.35;
    if (kind === 'cameras' && currentKind === kind) return;
    outputMaterials.forEach(({object,original,wire})=>{object.material=original;wire.dispose();});outputMaterials=[];outputExternalCamera=undefined;outputCone=undefined;outputFlow=undefined;actCameras=[];
    if(inputCameraPreview){
      inputCameraPreview.scene.traverse(object=>{object.geometry?.dispose();if(Array.isArray(object.material))object.material.forEach(m=>m.dispose());else object.material?.dispose();});
      inputCameraPreview.target.dispose();inputCameraPreview=undefined;
    }
    if(inputViewTarget){inputViewTarget.dispose();inputViewTarget=undefined;}
    inputCameraIndex=-1;
    currentKind = kind; showProjection = false; hierarchyStart=null;
    camera.fov = kind === 'cameras' ? (camera.aspect < 1.15 ? 70 : 50) : 36;
    camera.updateProjectionMatrix();
    if(goalPreview){goalPreview.scene.traverse(object=>{object.geometry?.dispose();if(Array.isArray(object.material))object.material.forEach(m=>m.dispose());else object.material?.dispose();});goalPreview.target.dispose();goalPreview=undefined;}
    cameraLabels = []; sensors = []; depthPoints = undefined; ioBoxes = []; nodRobot=undefined;outputAxes=undefined;outputJointOverlay=undefined;outputFutureAxes=undefined;outputFutureJoints=undefined;outputMode=null;ioCameraFlight=undefined;lastIOFocus=undefined;controllerParts=undefined;inputCameras=[];inputKinematicParts=[];kinematicOverlay=undefined;inputEndeffectorAxes=undefined;inputGripperFingers=[];inputTactilePads=[];inputMotionMode=false;inputMotionRobot=undefined;inputMotionGhosts=[];inputMotionHistory=[];representationPoints=undefined;representationMaterials=[];
    viewPosition.set(6,5,8); viewTarget.set(0,.3,0);
    tick = () => {};
    for (const child of [...group.children]) {
      child.traverse(object => {
        object.geometry?.dispose();
        object.userData.ownedTexture?.dispose();
        if (Array.isArray(object.material)) object.material.forEach(material => material.dispose());
        else object.material?.dispose();
      });
      group.remove(child);
    }
    group.rotation.set(0, 0, 0);
    if (kind === 'classic-conveyor') {
      classicConveyor();
    } else if (kind === 'cameras') {
      cameraScene();
    } else if(kind==='shirt-probability'){
      const current=createIroningScene(group,{nod:true});current.putDownAt(0);current(3);
      current.kinematicParts.forEach(part=>{part.material.color.setHex(mint);part.material.emissive.setHex(0x2d7d61);part.material.emissiveIntensity=.2;});
      group.updateMatrixWorld(true);
      const wireframe=new THREE.Group();
      group.traverse(object=>{
        if(!object.isMesh||!object.geometry)return;
        for(let parent=object;parent && parent!==group;parent=parent.parent)if(!parent.visible)return;
        const edges=new THREE.EdgesGeometry(object.geometry,15);
        const lines=new THREE.LineSegments(edges,new THREE.LineBasicMaterial({color:mint,transparent:true,opacity:.72,depthTest:false,depthWrite:false}));
        object.updateWorldMatrix(true,false);
        lines.applyMatrix4(object.matrixWorld);
        lines.renderOrder=4;wireframe.add(lines);
      });
      group.add(wireframe);
      const futureRoot=new THREE.Group();
      const future=createIroningScene(futureRoot,{nod:true});future.putDownAt(0);future.setPreviewReach(.8);future(3);
      const ghost=new THREE.Group();group.add(ghost);
      [...future.kinematicParts,future.gripper,future.iron].forEach(part=>{
        const copy=part.clone(true);
        copy.traverse(object=>{
          if(!object.isMesh)return;
          object.geometry=object.geometry.clone();
          object.material=new THREE.MeshBasicMaterial({color:orange,transparent:true,opacity:.36,depthWrite:false});
        });
        ghost.add(copy);
      });
      futureRoot.traverse(object=>{object.geometry?.dispose();if(Array.isArray(object.material))object.material.forEach(m=>m.dispose());else object.material?.dispose();});
      viewPosition.set(7,5,9);viewTarget.set(.2,.2,0);
    } else if (kind === 'ironing-wireframe') {
      inputViewTarget=new THREE.WebGLRenderTarget(240,150);inputViewTarget.texture.colorSpace=THREE.SRGBColorSpace;
      const robot=createIroningScene(group,{nod:true});robot.putDownAt(0);robot(3);
      inputKinematicParts=robot.kinematicParts;
      inputMotionRobot=robot;
      inputGripperFingers=robot.gripperFingers;
      inputTactilePads=robot.tactilePads;
      group.traverse(object=>{
        if(!object.isMesh)return;
        object.material.dispose();
        object.material=new THREE.MeshBasicMaterial({color:0x54cd99,wireframe:true,transparent:true,opacity:.55});
        representationMaterials.push(object.material);
      });
      group.updateMatrixWorld(true);
      const samples=[];
      group.traverse(object=>{
        if(!object.isMesh||!object.visible||object.userData.externalCamera)return;
        const positions=object.geometry.attributes.position;if(!positions)return;
        const stride=Math.max(1,Math.ceil(positions.count/250));
        for(let i=0;i<positions.count;i+=stride){const p=new THREE.Vector3().fromBufferAttribute(positions,i).applyMatrix4(object.matrixWorld);samples.push(p.x,p.y,p.z);}
      });
      const pointsGeometry=new THREE.BufferGeometry();pointsGeometry.setAttribute('position',new THREE.Float32BufferAttribute(samples,3));
      const pointsMaterial=new THREE.ShaderMaterial({uniforms:{size:{value:4},soft:{value:0}},vertexShader:'uniform float size; void main(){vec4 mv=modelViewMatrix*vec4(position,1.0); gl_Position=projectionMatrix*mv; gl_PointSize=size;}',fragmentShader:'uniform float soft; void main(){float d=length(gl_PointCoord-vec2(.5)); if(d>.5)discard; float a=soft>0.5?exp(-d*d*14.0):1.0; gl_FragColor=vec4(.45,1.0,.73,a);}',transparent:true,depthWrite:false});
      representationPoints=new THREE.Points(pointsGeometry,pointsMaterial);representationPoints.visible=false;group.add(representationPoints);
      const goalScene=new THREE.Scene();goalScene.background=new THREE.Color(0x12222a);goalScene.add(new THREE.HemisphereLight(0xc6efff,0x172027,3));
      const goalLight=new THREE.DirectionalLight(0xffffff,4);goalLight.position.set(3,6,4);goalScene.add(goalLight);
      const goalGroup=new THREE.Group();goalScene.add(goalGroup);const goalRobot=createIroningScene(goalGroup,{nod:true});goalRobot(0);
      const goalCamera=new THREE.PerspectiveCamera(45,1.6,.1,100);goalCamera.position.set(7,5,9);goalCamera.lookAt(.2,.2,0);
      const goalTarget=new THREE.WebGLRenderTarget(800,500);goalTarget.texture.colorSpace=THREE.SRGBColorSpace;
      const goalPlane=new THREE.Mesh(new THREE.PlaneGeometry(4.8,3),new THREE.ShaderMaterial({uniforms:{image:{value:goalTarget.texture}},vertexShader:'varying vec2 uv0; void main(){uv0=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',fragmentShader:'uniform sampler2D image; varying vec2 uv0; void main(){vec4 c=texture2D(image,uv0); gl_FragColor=vec4(mix(c.rgb,vec3(.65,1.0,.8),.12),1.0);}'}));goalPlane.position.set(0,.6,1.5);goalPlane.visible=false;group.add(goalPlane);
      goalPreview={scene:goalScene,camera:goalCamera,target:goalTarget,plane:goalPlane,robot:goalRobot,mode:null,start:null};
      // Draw a regular grid clipped to the shirt outline, avoiding triangulation artifacts.
      robot.cloth.visible=false;
      const outline=robot.clothOutline;
      const shirtLines=[];
      const addSegment=(x1,y1,x2,y2)=>shirtLines.push(x1,.068,-y1,x2,.068,-y2);
      outline.forEach(([x,y],i)=>{const next=outline[(i+1)%outline.length];addSegment(x,y,...next);});
      for(const horizontal of [true,false]){
        for(let value=-1.4;value<=1.401;value+=.14){
          const hits=[];
          outline.forEach((a,i)=>{
            const b=outline[(i+1)%outline.length];
            const av=horizontal?a[1]:a[0],bv=horizontal?b[1]:b[0];
            if((av<=value&&bv>value)||(bv<=value&&av>value)){
              const t=(value-av)/(bv-av);hits.push(horizontal?a[0]+t*(b[0]-a[0]):a[1]+t*(b[1]-a[1]));
            }
          });
          hits.sort((a,b)=>a-b);
          for(let i=0;i+1<hits.length;i+=2){
            if(horizontal)addSegment(hits[i],value,hits[i+1],value);
            else addSegment(value,hits[i],value,hits[i+1]);
          }
        }
      }
      const shirtGeometry=new THREE.BufferGeometry();shirtGeometry.setAttribute('position',new THREE.Float32BufferAttribute(shirtLines,3));
      group.add(new THREE.LineSegments(shirtGeometry,new THREE.LineBasicMaterial({color:0x75ddb0,transparent:true,opacity:.85})));
      const joints=robot.jointPositions();
      kinematicOverlay=new THREE.Group();kinematicOverlay.visible=false;group.add(kinematicOverlay);
      const chainMaterial=new THREE.MeshBasicMaterial({color:0xffb36c,depthTest:false});
      joints.slice(1).forEach((end,i)=>{
        const start=joints[i],delta=end.clone().sub(start);
        const segment=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,delta.length(),12),chainMaterial);
        segment.position.copy(start).lerp(end,.5);segment.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());
        segment.renderOrder=10;kinematicOverlay.add(segment);
      });
      joints.forEach(position=>{
        const marker=new THREE.Mesh(new THREE.SphereGeometry(.09,16,12),new THREE.MeshBasicMaterial({color:0xffb36c,depthTest:false}));marker.position.copy(position);marker.renderOrder=10;kinematicOverlay.add(marker);
      });
      joints.forEach((position,index)=>{
        const labelCanvas=document.createElement('canvas');labelCanvas.width=128;labelCanvas.height=64;
        const context=labelCanvas.getContext('2d');context.fillStyle='#ffe3cb';context.font='bold 36px sans-serif';context.textAlign='center';
        context.fillText(`θ${['₀','₁','₂','₃'][index]??index}`,64,44);
        const texture=new THREE.CanvasTexture(labelCanvas);texture.colorSpace=THREE.SRGBColorSpace;
        const label=new THREE.Sprite(new THREE.SpriteMaterial({map:texture,transparent:true,depthTest:false}));
        label.scale.set(.6,.3,1);label.position.copy(position).add(new THREE.Vector3(0,.34,.05));label.renderOrder=12;kinematicOverlay.add(label);
      });
      for(let i=1;i<joints.length-1;i++){
        const origin=joints[i],a=joints[i-1].clone().sub(origin).normalize(),b=joints[i+1].clone().sub(origin).normalize();
        const angle=Math.acos(THREE.MathUtils.clamp(a.dot(b),-1,1));
        const axis=a.clone().cross(b).normalize();
        if(axis.lengthSq()<1e-8)continue;
        const arc=Array.from({length:25},(_,j)=>origin.clone().add(a.clone().applyAxisAngle(axis,angle*j/24).multiplyScalar(.3)));
        const curve=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(arc),32,.035,8,false),new THREE.MeshBasicMaterial({color:0xffd384,depthTest:false}));curve.renderOrder=11;kinematicOverlay.add(curve);
      }
      inputEndeffectorAxes=new THREE.AxesHelper(.75);
      inputEndeffectorAxes.position.copy(robot.gripper.position);
      inputEndeffectorAxes.quaternion.copy(robot.gripper.quaternion);
      inputEndeffectorAxes.visible=false;group.add(inputEndeffectorAxes);
      inputMotionGhosts=Array.from({length:3},(_,ghostIndex)=>{
        const ghost=new THREE.Group();ghost.visible=false;group.add(ghost);
        inputKinematicParts.forEach(part=>{
          const copy=new THREE.Mesh(part.geometry.clone(),new THREE.MeshBasicMaterial({color:0x94eac2,wireframe:true,transparent:true,opacity:.24-ghostIndex*.06,depthWrite:false}));ghost.add(copy);
        });
        return ghost;
      });
      tick=t=>{
        if(!inputMotionMode)return;
        robot.setPreviewReach((1-Math.cos(t*2.2))*.3);robot(3);
        if(t-lastMotionCapture>.12){
          lastMotionCapture=t;inputMotionHistory.unshift(inputKinematicParts.map(part=>({position:part.position.clone(),quaternion:part.quaternion.clone(),scale:part.scale.clone()})));inputMotionHistory.length=Math.min(inputMotionHistory.length,7);
        }
        inputMotionGhosts.forEach((ghost,i)=>{
          const frame=inputMotionHistory[(i+1)*2-1];ghost.visible=!!frame;
          if(frame)ghost.children.forEach((part,j)=>{part.position.copy(frame[j].position);part.quaternion.copy(frame[j].quaternion);part.scale.copy(frame[j].scale);});
        });
      };
      const wrist=box([-1.1,1.15,-.05],[.25,.18,.2],orange);
      const wristLens=mesh(new THREE.SphereGeometry(.075,12,8),orange,wrist.position.clone().add(new THREE.Vector3(0,0,.13)).toArray());
      wristLens.material.emissive.setHex(orange);wristLens.material.emissiveIntensity=.5;
      const platform=box([-2.12,1.35,-.6],[.55,.08,.32],0x54cd99);
      platform.material.wireframe=true;
      const mountedCamera=new THREE.Group();mountedCamera.position.set(-1.98,1.5,-.6);mountedCamera.lookAt(0,0,.25);group.add(mountedCamera);
      const mountedBody=new THREE.Mesh(new THREE.BoxGeometry(.3,.2,.2),new THREE.MeshStandardMaterial({color:orange}));mountedCamera.add(mountedBody);
      const mountedLens=new THREE.Mesh(new THREE.SphereGeometry(.075,12,8),new THREE.MeshStandardMaterial({color:orange,emissive:orange,emissiveIntensity:.5}));mountedLens.position.z=.14;mountedCamera.add(mountedLens);
      const torso=box([-2.2,.45,-.6],[.28,.2,.2],orange);torso.lookAt(0,0,.25);
      const torsoLens=new THREE.Mesh(new THREE.SphereGeometry(.07,12,8),new THREE.MeshStandardMaterial({color:orange}));torsoLens.position.z=.14;torso.add(torsoLens);
      const external=group.children.find(object=>object.userData.externalCamera);
      inputCameras=[[external],[wrist,wristLens],[mountedCamera],[torso],[external]];
      viewPosition.set(7,5,9);viewTarget.set(.2,.2,0);
    } else if (kind === 'shirt' || kind === 'shirt-smash' || kind === 'shirt-reasons' || kind === 'shirt-requirements' || kind==='shirt-output' || kind==='shirt-hierarchy' || kind.startsWith('shirt-intro-')) {
      const introStage=kind.startsWith('shirt-intro-')?Number(kind.at(-1)):null;
      const updateIroning = createIroningScene(group, {introStage,smash: kind === 'shirt-smash', lookLeft:kind==='shirt-reasons', reasonStep:()=>reasonsStage, reducedMotion:()=>reduced.matches, nod:kind==='shirt-requirements'||kind==='shirt-output', requirements:kind==='shirt-requirements', hierarchy:kind==='shirt-hierarchy', flow:kind==='shirt-output', laptopColor:laptopPreview?.kind==='architecture'?0xc5a0ff:0x425c66, screenTexture:['shirt-reasons','shirt-requirements','shirt-output','shirt-hierarchy'].includes(kind)?laptopPreview?.target.texture:null, pointingTarget:()=>{
        if (!reasonsPoint) return null;
        const canvasRect=canvas.getBoundingClientRect();
        const pointRect=reasonsPoint.getBoundingClientRect();
        const x=((pointRect.right-canvasRect.left)/canvasRect.width)*2-1;
        const y=-((pointRect.top+pointRect.height/2-canvasRect.top)/canvasRect.height)*2+1;
        const depth=new THREE.Vector3(-2.6,1.1,-.6).project(camera).z;
        return new THREE.Vector3(x,y,depth).unproject(camera);
      }});
      if(kind==='shirt-requirements') nodRobot=updateIroning;
      if(kind==='shirt-output') updateIroning.putDownAt(0);
      if(kind==='shirt-output'){
        group.traverse(object=>{
          if(!object.isMesh||!object.material)return;
          const original=object.material,wire=original.clone();wire.wireframe=true;wire.transparent=true;wire.opacity=.65;
          outputMaterials.push({object,original,wire});
        });
        outputExternalCamera=group.children.find(object=>object.userData.externalCamera);
        const cameraOrigin=[2.7,1.4,-1.45],corners=[[-1,.08,-.5],[1,.08,-.5],[1,.08,1.2],[-1,.08,1.2]];
        const conePoints=[];corners.forEach((corner,i)=>{conePoints.push(new THREE.Vector3(...cameraOrigin),new THREE.Vector3(...corner),new THREE.Vector3(...corner),new THREE.Vector3(...corners[(i+1)%corners.length]));});
        outputCone=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(conePoints),new THREE.LineBasicMaterial({color:mint,transparent:true,opacity:.8}));outputCone.visible=false;group.add(outputCone);
        const flowGroup=new THREE.Group();flowGroup.visible=false;group.add(flowGroup);
        const flowPaths=[
          {color:mint,points:[[2.7,1.4,-1.45],[3,-1.3,.7],[2,-1.7,2.8],[-1.7,-2.1,1.7],[-3.2,-2.1,1.04],[-3.2,-1.8,1.04]]},
          {color:orange,points:[[-3.2,-.58,1.04],[-3.35,1.4,.9],[-2.25,3.45,.4],[-1.5,3.5,-.3],[-1.5,3.2,-.3]]}
        ].map(({color,points})=>{
          const curve=new THREE.CatmullRomCurve3(points.map(point=>new THREE.Vector3(...point)));
          const line=new THREE.Mesh(new THREE.TubeGeometry(curve,48,.025,8,false),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.8}));flowGroup.add(line);
          const head=new THREE.Mesh(new THREE.ConeGeometry(.12,.3,12),new THREE.MeshBasicMaterial({color}));head.position.copy(curve.getPoint(1));head.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),curve.getTangent(1).normalize());flowGroup.add(head);
          const pulse=new THREE.Mesh(new THREE.SphereGeometry(.095,12,8),new THREE.MeshBasicMaterial({color}));flowGroup.add(pulse);
          return {curve,pulse};
        });
        outputFlow={group:flowGroup,paths:flowPaths};
        const extraCamera=new THREE.Group();extraCamera.position.set(-1.8,2.8,-1.6);extraCamera.lookAt(0,0,.25);group.add(extraCamera);
        const cameraBody=new THREE.Mesh(new THREE.BoxGeometry(.5,.32,.26),new THREE.MeshStandardMaterial({color:0x6cd4a6,emissive:0x174a35,emissiveIntensity:.5}));extraCamera.add(cameraBody);
        const cameraLens=new THREE.Mesh(new THREE.SphereGeometry(.1,16,10),new THREE.MeshStandardMaterial({color:0x6cd4a6,emissive:0x225d45}));cameraLens.position.z=.17;extraCamera.add(cameraLens);
        const cameraStand=new THREE.Group();group.add(cameraStand);
        const standMaterial=new THREE.MeshStandardMaterial({color:0xb8cbd0});
        const standPole=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,4.1,12),standMaterial);standPole.position.set(-1.8,.75,-1.6);cameraStand.add(standPole);
        const standBase=new THREE.Mesh(new THREE.CylinderGeometry(.22,.26,.08,16),standMaterial);standBase.position.set(-1.8,-1.3,-1.6);cameraStand.add(standBase);
        const wristCamera=new THREE.Group();wristCamera.position.set(.18,.22,0);updateIroning.gripper.add(wristCamera);
        const wristBody=new THREE.Mesh(new THREE.BoxGeometry(.24,.15,.19),new THREE.MeshStandardMaterial({color:0x6cd4a6,emissive:0x174a35,emissiveIntensity:.5}));wristCamera.add(wristBody);
        const wristLens=new THREE.Mesh(new THREE.SphereGeometry(.065,12,8),new THREE.MeshStandardMaterial({color:0x6cd4a6,emissive:0x225d45}));wristLens.position.z=.12;wristCamera.add(wristLens);
        const headCamera=new THREE.Group();headCamera.position.set(-1.98,1.5,-.6);headCamera.lookAt(0,0,.25);group.add(headCamera);
        const headBody=new THREE.Mesh(new THREE.BoxGeometry(.24,.13,.15),new THREE.MeshStandardMaterial({color:0x6cd4a6,emissive:0x174a35,emissiveIntensity:.5}));headCamera.add(headBody);
        const headLens=new THREE.Mesh(new THREE.SphereGeometry(.055,12,8),new THREE.MeshStandardMaterial({color:0xa0f0cf,emissive:0x35d99a}));headLens.position.z=.1;headCamera.add(headLens);
        actCameras=[extraCamera,cameraStand,wristCamera,headCamera];actCameras.forEach(item=>item.visible=false);
        outputAxes=new THREE.AxesHelper(.75);outputAxes.visible=false;group.add(outputAxes);
        const futureRoot=new THREE.Group();futureRoot.visible=false;group.add(futureRoot);
        const futureRobot=createIroningScene(futureRoot,{nod:true});futureRobot.putDownAt(0);futureRobot(3);
        const ghost=new THREE.Group();ghost.visible=false;group.add(ghost);
        const futureParts=[...futureRobot.kinematicParts,futureRobot.gripper];
        const ghostParts=futureParts.map(part=>{
          const copy=part.clone(true);
          copy.traverse(object=>{if(object.isMesh){object.geometry=object.geometry.clone();object.material=new THREE.MeshBasicMaterial({color:0xffb36c,wireframe:true,transparent:true,opacity:.55,depthWrite:false});}});
          ghost.add(copy);return copy;
        });
        updateIroning.future={root:futureRoot,robot:futureRobot,parts:futureParts,ghost,ghostParts};
        updateIroning.future.trajectory=Array.from({length:3},()=>{
          const trajectory=new THREE.Group();trajectory.visible=false;group.add(trajectory);
          const parts=futureParts.map(part=>{const copy=part.clone(true);copy.traverse(object=>{if(object.isMesh){object.geometry=object.geometry.clone();object.material=new THREE.MeshBasicMaterial({color:orange,wireframe:true,transparent:true,opacity:.42,depthWrite:false});}});trajectory.add(copy);return copy;});
          return {group:trajectory,parts};
        });
        outputJointOverlay=new THREE.Group();outputJointOverlay.visible=false;group.add(outputJointOverlay);
        const labels=['θ₀','θ₁','θ₂','θ₃','Greiferöffnung'];
        labels.forEach((label,index)=>{
          const marker=new THREE.Group();outputJointOverlay.add(marker);
          const ring=new THREE.Mesh(new THREE.TorusGeometry(index===4?.23:.22,.025,8,32,Math.PI*1.6),new THREE.MeshBasicMaterial({color:0xffb36c,depthTest:false}));marker.add(ring);
          const labelCanvas=document.createElement('canvas');labelCanvas.width=256;labelCanvas.height=64;
          const context=labelCanvas.getContext('2d');context.fillStyle='#ffe3cb';context.font='bold 30px sans-serif';context.textAlign='center';context.fillText(label,128,44);
          const texture=new THREE.CanvasTexture(labelCanvas);texture.colorSpace=THREE.SRGBColorSpace;
          const textSprite=new THREE.Sprite(new THREE.SpriteMaterial({map:texture,transparent:true,depthTest:false}));textSprite.scale.set(1.2,.3,1);textSprite.position.set(0,.34,.05);marker.add(textSprite);
        });
        outputFutureAxes=new THREE.AxesHelper(.75);outputFutureAxes.visible=false;group.add(outputFutureAxes);
        outputFutureJoints=outputJointOverlay.clone(true);outputFutureJoints.visible=false;
        outputFutureJoints.traverse(part=>{if(part.geometry)part.geometry=part.geometry.clone();if(part.material)part.material=part.material.clone();});group.add(outputFutureJoints);
      }
      let started;
      tick = t => {
        started ??= t;
        if(introStage!==null && introStage<3)return;
        if(kind==='shirt-output'){
          if(outputFlow?.group.visible)outputFlow.paths.forEach(({curve,pulse})=>pulse.position.copy(curve.getPoint(reduced.matches ? .5 : (t*.35)%1)));
          const moving=outputMode===null||outputMode==='Aktion'||outputMode==='vla-rt1'||outputMode==='open-loop'||outputMode==='survey'||outputMode==='closed-loop'||outputMode==='Nächster Weltzustand'||outputMode==='joint-space'||outputMode==='cartesian-space';
          let reach=(1-Math.cos(t*Math.PI))/2*(['Aktion','vla-rt1'].includes(outputMode)?.18:.65);
          let grip=0;
          const sequencePhase=t%4.5;
          if(outputMode==='open-loop'||outputMode==='survey'){
            reach=Math.min(sequencePhase/2.4,1);
            grip=Math.max(0,Math.min((sequencePhase-2.4)/.65,1));
          }
          if(outputMode==='closed-loop'){
            reach=sequencePhase<1?sequencePhase*.42:sequencePhase<1.6?.42:sequencePhase<2.6?.42+(sequencePhase-1.6)*.58:1;
            grip=Math.max(0,Math.min((sequencePhase-2.6)/.65,1));
          }
          if(outputMode==='Nächster Weltzustand'){
            reach=Math.min((t%4.5)/2.4,1);
            grip=Math.max(0,Math.min(((t%4.5)-2.4)/.65,1));
          }
          updateIroning.setObservation(outputMode==='closed-loop'&&sequencePhase>=1&&sequencePhase<1.6);
          const actionPreview=['Aktion','vla-rt1','open-loop','survey','closed-loop','joint-space','cartesian-space'].includes(outputMode);
          updateIroning.setPreviewReach(reduced.matches||!moving||actionPreview?0:reach);
          updateIroning.setPreviewGrip(reduced.matches||actionPreview?0:grip);
          updateIroning.setFlowTime(reduced.matches?0:t);
          updateIroning(3);
          if(outputMode==='model-overview'){
            const visual=canvas.parentElement,overlay=visual?.querySelector('.model-goal-overlay'),arrow=visual?.querySelector('.model-goal-arrow');
            if(overlay&&arrow){
              const bounds=visual.getBoundingClientRect(),box=overlay.getBoundingClientRect();
              const startX=box.left-bounds.left,startY=box.top-bounds.top+box.height*.5;
              camera.updateMatrixWorld();
              const target=new THREE.Vector3(-3.7,-1.8,1.08).project(camera);
              const endX=(target.x*.5+.5)*bounds.width,endY=(-target.y*.5+.5)*bounds.height;
              const angle=Math.atan2(endY-startY,endX-startX),size=12;
              const line=arrow.querySelector('line');line.setAttribute('x1',startX);line.setAttribute('y1',startY);line.setAttribute('x2',endX);line.setAttribute('y2',endY);
              arrow.querySelector('polygon').setAttribute('points',`${endX},${endY} ${endX-size*Math.cos(angle-.5)},${endY-size*Math.sin(angle-.5)} ${endX-size*Math.cos(angle+.5)},${endY-size*Math.sin(angle+.5)}`);
            }
          }
          const future=updateIroning.future;
          if(future){
            future.ghost.visible=actionPreview;
            if(future.ghost.visible){
              future.robot.setPreviewReach(reduced.matches?0:reach);future.robot.setPreviewGrip(reduced.matches?0:grip);future.robot(3);
              future.parts.forEach((part,i)=>{future.ghostParts[i].position.copy(part.position);future.ghostParts[i].quaternion.copy(part.quaternion);future.ghostParts[i].scale.copy(part.scale);});
            }
            future.trajectory.forEach((sample,index)=>{
              sample.group.visible=outputMode==='model-overview';
              if(sample.group.visible){future.robot.setPreviewReach((index+1)/4);future.robot.setPreviewGrip(0);future.robot(3);future.parts.forEach((part,i)=>{sample.parts[i].position.copy(part.position);sample.parts[i].quaternion.copy(part.quaternion);sample.parts[i].scale.copy(part.scale);});}
            });
          }
          if(outputAxes){outputAxes.position.copy(updateIroning.gripper.position);outputAxes.quaternion.copy(updateIroning.gripper.quaternion);}
          if(future?.ghost.visible && outputFutureAxes?.visible){outputFutureAxes.position.copy(future.robot.gripper.position);outputFutureAxes.quaternion.copy(future.robot.gripper.quaternion);}
          if(outputJointOverlay?.visible){
            const positions=updateIroning.jointPositions();positions.push(updateIroning.gripper.position.clone());
            outputJointOverlay.children.forEach((marker,i)=>{marker.position.copy(positions[i]);marker.children[0].quaternion.copy(camera.quaternion);});
          }
          if(future?.ghost.visible && outputFutureJoints?.visible){
            const positions=future.robot.jointPositions();positions.push(future.robot.gripper.position.clone());
            outputFutureJoints.children.forEach((marker,i)=>{marker.position.copy(positions[i]);marker.children[0].quaternion.copy(camera.quaternion);});
          }
        } else {
          const phase=reduced.matches ? 0 : kind==='shirt-hierarchy' ? (hierarchyPlaying?(t-(hierarchyStart??=t))%8:0) : kind==='shirt-reasons'?t-started:kind === 'shirt-requirements' ? t : kind === 'shirt-smash' ? Math.min(t - started, 7) : introStage!==null ? Math.min(t - started, 5.5) : (t - started) % (kind==='shirt-hierarchy'?8:5.5);
          updateIroning(phase);
          if(introStage!==null) updateIroning.setIronSmokeTime(reduced.matches ? 0 : t-started);
          if(kind==='shirt-hierarchy'){
            const thought=canvas.parentElement?.querySelector('.hierarchy-thought');const execution=canvas.parentElement?.querySelector('.hierarchy-execution');
            const placeOverlay=(node,point,side)=>{
              const p=point.project(camera),width=canvas.clientWidth,height=canvas.clientHeight;
              const x=(p.x*.5+.5)*width,y=(-p.y*.5+.5)*height;
              const left=side==='below'?x-node.offsetWidth/2:x+24;
              const top=side==='below'?y+34:y-node.offsetHeight-85;
              node.style.left=`${Math.max(12,Math.min(left,width-node.offsetWidth-12))}px`;
              node.style.top=`${Math.max(12,Math.min(top,height-node.offsetHeight-12))}px`;
            };
            if(thought)placeOverlay(thought,new THREE.Vector3(-3.2,-1.2,1.25),'below');
            if(execution){const step=phase<2.4?1:2;execution.textContent=`System 1 · VLA führt Schritt ${step} aus: ${step===1?'Bügeleisen greifen':'Hemd bügeln'}`;placeOverlay(execution,new THREE.Vector3(0,1.2,0),'right');}
          }
        }
      };
      viewPosition.set(7,5,9); viewTarget.set(.2,.2,0);
    } else if (kind === 'arm' || kind === 'arm-wave') {
      arm(kind==='arm-wave');
      if(kind==='arm-wave'){
        addWavingPerson();
        viewPosition.set(0,2.2,10); viewTarget.set(0,.1,0);
      }
      box([0,-1,0.7],[5,0.15,3.1],0x2f4953);
      if(kind==='arm-wave') for(const x of [-2.2,2.2]) for(const z of [-.55,1.95]) box([x,-1.56,z],[.15,.97,.15],pale);
      const shape = new THREE.Shape();
      const outline = [[-0.6,-1],[-0.6,0.35],[-1.2,0],[-1.55,0.65],[-0.55,1.15],[-0.28,0.9],[0.28,0.9],[0.55,1.15],[1.55,0.65],[1.2,0],[0.6,0.35],[0.6,-1]];
      outline.forEach(([x,y],i)=>i ? shape.lineTo(x,y) : shape.moveTo(x,y)); shape.closePath();
      const cloth = mesh(new THREE.ShapeGeometry(shape, 24), mint, [0.35,-0.9,0.9]);
      cloth.rotation.x = -Math.PI/2; cloth.material.side = THREE.DoubleSide;
      for(let i=0;i<5;i++) line([[-0.15+i*0.2,-0.88,0.1],[-0.25+i*0.2,-0.83,0.8],[-0.1+i*0.2,-0.88,1.7]],0x4e9d8b);
    } else if (kind === 'diffusion') {
      const paths = [];
      for(let j=0;j<7;j++) paths.push(line(Array.from({length:48},()=>[0,0,0]),j===3 ? orange : mint));
      tick = t => {
        const noise = (1+Math.cos(t*0.7))/2;
        paths.forEach((path,j)=>{
          const a=path.geometry.attributes.position;
          for(let i=0;i<48;i++) {
            const u=i/47;
            a.setXYZ(i, u*5-2.5, Math.sin(u*Math.PI)*1.3 + noise*Math.sin(i*2.3+j*4)*0.9, (j-3)*0.12+noise*Math.cos(i*1.7+j)*0.9);
          }
          a.needsUpdate=true;
          path.geometry.computeBoundingSphere();
        });
      };
    } else if (kind === 'loop') {
      const ring=mesh(new THREE.TorusGeometry(1.8,0.025,8,80),mint,[0,0.4,0]); ring.rotation.x=Math.PI/2;
      for(let i=0;i<3;i++) {const a=i*Math.PI*2/3; box([Math.cos(a)*1.8,0.4,Math.sin(a)*1.8],[0.7,0.7,0.7],i===1?orange:pale);}
      const dot=sphere([0,0.4,0],0.14,orange);
      tick=t=>dot.position.set(Math.cos(t*0.7)*1.8,0.4,Math.sin(t*0.7)*1.8);
    } else {
      const stages = kind==='world'?4:3;
      for(let i=0;i<stages;i++) {
        const spacing=kind==='pipeline'?2.05:1.65;
        const x=(i-(stages-1)/2)*spacing;
        const splitInput=kind==='pipeline'&&i===0;
        const baseY=splitInput?.075:.4;
        const cube=box([x,baseY,0],[0.8,splitInput?.55:1.25,0.8],i===stages-1?orange:stages===3&&i===1?0xc5a0ff:mint);
        if(kind==='pipeline') {
          cube.rotation.y=-.08;
          if(splitInput){
            const top=new THREE.Mesh(new THREE.BoxGeometry(.8,.55,.8),cube.material);
            top.position.y=.65;cube.add(top);
            const goal=new THREE.Mesh(new THREE.BoxGeometry(.8,.55,.8),cube.material);
            goal.position.y=1.3;cube.add(goal);
          }
          const symbol=cubeSymbol(i);cube.add(symbol);
          if(splitInput) symbol.position.y=.325;
          let question;
          if(i===1){
            const questionCanvas=document.createElement('canvas');questionCanvas.width=128;questionCanvas.height=128;
            const ctx=questionCanvas.getContext('2d');ctx.fillStyle='#172d32';ctx.font='bold 105px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('?',64,67);
            const texture=new THREE.CanvasTexture(questionCanvas);texture.colorSpace=THREE.SRGBColorSpace;
            question=new THREE.Sprite(new THREE.SpriteMaterial({map:texture,transparent:true,depthTest:false,depthWrite:false}));question.renderOrder=10;question.userData.ownedTexture=texture;question.scale.set(.8,.8,1);question.position.z=.46;cube.add(question);
          }
          ioBoxes.push({cube,symbol,question,baseY,color:i===0?mint:i===1?0xc5a0ff:orange,group:['input','model','output'][i]});
        }
        if(i<stages-1) {
          const start=x+.51,end=x+spacing-.51;
          const shaft=mesh(new THREE.CylinderGeometry(.035,.035,end-start-.18,12),pale,[(start+end-.18)/2,.4,.1]);shaft.rotation.z=-Math.PI/2;
          const arrow=mesh(new THREE.ConeGeometry(0.13,0.26,12),pale,[end-.12,.4,.1]); arrow.rotation.z=-Math.PI/2;
        }
        if(kind==='world') {
          const frame=box([x,1.65,-0.15],[1,0.65,0.06],pale);
          frame.material.wireframe=true;
        }
      }
      if(kind==='vla') {
        for(let i=0;i<3;i++) sphere([-2.7,0.1+i*0.65,0.2],0.13,pale);
      }
      if(kind==='pipeline'){
        const controller=new THREE.Group();controller.position.set(4.1,.4,0);group.add(controller);
        const inputMiddleware=new THREE.Group();inputMiddleware.position.set(-3.5,.4,0);group.add(inputMiddleware);
        // Match the height of the two Ist-Zustand blocks, leaving the goal block separate.
        const inputBody=new THREE.Mesh(new THREE.BoxGeometry(.72,1.2,.7),new THREE.MeshStandardMaterial({color:0x83bbdf,roughness:.45,metalness:.15}));inputMiddleware.add(inputBody);
        const inputArrow=new THREE.Group();group.add(inputArrow);
        for(const y of [.075,.725]){
          const inputShaft=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.34,12),new THREE.MeshBasicMaterial({color:pale}));inputShaft.position.set(-2.88,y,.1);inputShaft.rotation.z=-Math.PI/2;inputArrow.add(inputShaft);
          const inputHead=new THREE.Mesh(new THREE.ConeGeometry(.11,.22,12),new THREE.MeshBasicMaterial({color:pale}));inputHead.position.set(-2.62,y,.1);inputHead.rotation.z=-Math.PI/2;inputArrow.add(inputHead);
        }
        inputMiddleware.visible=false;inputArrow.visible=false;
        const body=new THREE.Mesh(new THREE.BoxGeometry(.8,1.25,.8),new THREE.MeshStandardMaterial({color:0x83bbdf,roughness:.45,metalness:.15}));controller.add(body);
        const rosCanvas=document.createElement('canvas');rosCanvas.width=512;rosCanvas.height=256;
        const rosContext=rosCanvas.getContext('2d');rosContext.fillStyle='#173047';
        for(let row=0;row<3;row++)for(let col=0;col<3;col++){rosContext.beginPath();rosContext.arc(68+col*34,92+row*34,11,0,Math.PI*2);rosContext.fill();}
        rosContext.font='bold 115px sans-serif';rosContext.textAlign='left';rosContext.textBaseline='middle';rosContext.fillText(diagramText.rosLabel,190,128,310);
        const rosTexture=new THREE.CanvasTexture(rosCanvas);rosTexture.colorSpace=THREE.SRGBColorSpace;
        const rosSymbol=new THREE.Mesh(new THREE.PlaneGeometry(.72,.36),new THREE.MeshBasicMaterial({map:rosTexture,transparent:true}));rosSymbol.position.set(0,0,.405);controller.add(rosSymbol);
        const inputRosSymbol=new THREE.Mesh(new THREE.PlaneGeometry(.64,.32),new THREE.MeshBasicMaterial({map:rosTexture,transparent:true}));inputRosSymbol.position.set(0,0,.355);inputMiddleware.add(inputRosSymbol);
        const arrow=new THREE.Group();group.add(arrow);
        const shaft=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.9,12),new THREE.MeshBasicMaterial({color:pale}));shaft.position.set(3.08,.4,.1);shaft.rotation.z=-Math.PI/2;arrow.add(shaft);
        const arrowHead=new THREE.Mesh(new THREE.ConeGeometry(.13,.26,12),new THREE.MeshBasicMaterial({color:pale}));arrowHead.position.set(3.6,.4,.1);arrowHead.rotation.z=-Math.PI/2;arrow.add(arrowHead);
        const cap=new THREE.Group();cap.position.set(0,.7,0);controller.add(cap);
        const capTop=new THREE.Mesh(new THREE.CylinderGeometry(.37,.4,.17,16),new THREE.MeshStandardMaterial({color:0x243c79}));cap.add(capTop);
        const brim=new THREE.Mesh(new THREE.BoxGeometry(.72,.055,.3),new THREE.MeshStandardMaterial({color:0x1b2f5d}));brim.position.set(0,-.07,.27);cap.add(brim);
        const badge=new THREE.Mesh(new THREE.CircleGeometry(.09,6),new THREE.MeshBasicMaterial({color:0xffd76a}));badge.position.set(0,.02,.38);cap.add(badge);
        controller.visible=false;arrow.visible=false;cap.visible=false;controllerParts={controller,arrow,cap,inputMiddleware,inputArrow};
        viewPosition.set(0,3.2,10);viewTarget.set(0,.4,0);
        const previewScene=new THREE.Scene();previewScene.background=new THREE.Color(0x101b22);
        previewScene.add(new THREE.HemisphereLight(0xc6efff,0x172027,3));
        const previewLight=new THREE.DirectionalLight(0xffffff,4);previewLight.position.set(3,6,4);previewScene.add(previewLight);
        const previewGroup=new THREE.Group();previewScene.add(previewGroup);
        const robot=createIroningScene(previewGroup,{nod:true,screenTexture:laptopPreview?.kind==='architecture'?laptopPreview.target.texture:null,laptopColor:laptopPreview?.kind==='architecture'?0xc5a0ff:0x425c66});robot.putDownAt(0);robot(3);
        previewGroup.traverse(object=>{if(object.userData.externalCamera)object.visible=false;});
        const previewGrid=new THREE.GridHelper(12,24,0x3c5c61,0x21333d);previewGrid.position.y=-1.35;previewScene.add(previewGrid);
        const previewCamera=new THREE.PerspectiveCamera(68,16/10,.1,100);
        const mount=new THREE.Vector3(2.7,1.4,-1.45), targetPoint=new THREE.Vector3(-.4,.35,.15);
        previewCamera.position.copy(mount).add(targetPoint.clone().sub(mount).normalize().multiplyScalar(.34));
        previewCamera.lookAt(targetPoint);
        const target=new THREE.WebGLRenderTarget(640,400);target.texture.colorSpace=THREE.SRGBColorSpace;
        const inputCube=ioBoxes.find(item=>item.group==='input').cube;
        const screen=new THREE.Mesh(new THREE.PlaneGeometry(.72,.43),new THREE.MeshBasicMaterial({map:target.texture}));
        screen.position.set(0,.65,.407);screen.visible=false;inputCube.add(screen);
        const chain=new THREE.Group();chain.position.set(0,-.16,.415);chain.visible=false;inputCube.add(chain);
        const chainMaterial=new THREE.MeshBasicMaterial({color:0x173c35});
        const chainJoints=Array.from({length:4},()=>{const joint=new THREE.Mesh(new THREE.SphereGeometry(.025,12,8),chainMaterial);chain.add(joint);return joint;});
        const chainLinks=Array.from({length:3},()=>{const link=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,1,8),chainMaterial);chain.add(link);return link;});
        chainJoints.forEach((joint,index)=>{
          const labelCanvas=document.createElement('canvas');labelCanvas.width=128;labelCanvas.height=96;
          const context=labelCanvas.getContext('2d');context.fillStyle='#173c35';context.font='600 64px sans-serif';context.textAlign='center';context.textBaseline='middle';
          context.fillText(['θ₀','θ₁','θ₂','θ₃'][index],64,48);
          const texture=new THREE.CanvasTexture(labelCanvas);texture.colorSpace=THREE.SRGBColorSpace;
          const label=new THREE.Mesh(new THREE.PlaneGeometry(.12,.09),new THREE.MeshBasicMaterial({map:texture,transparent:true,depthTest:false}));
          label.position.set(index%2===0?-.065:.065,.055,.01);label.renderOrder=2;joint.add(label);
        });
        function updateChain() {
          previewScene.updateMatrixWorld(true);previewCamera.updateMatrixWorld(true);
          const points=robot.jointPositions().map(position=>{const projected=position.project(previewCamera);return new THREE.Vector3(projected.x*.36,projected.y*.215,0);});
          chainJoints.forEach((joint,i)=>joint.position.copy(points[i]));
          chainLinks.forEach((link,i)=>{const delta=points[i+1].clone().sub(points[i]);link.position.copy(points[i]).lerp(points[i+1],.5);link.scale.y=delta.length();link.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());});
        }
        updateChain();
        const textCanvas=document.createElement('canvas');textCanvas.width=512;textCanvas.height=320;
        const context=textCanvas.getContext('2d');context.fillStyle='#173c35';context.textAlign='center';context.font='600 54px sans-serif';
        const example=interfaceGroups[0].sections.find(section=>section.id==='goal').example;
        const phrase=example.match(/„([^“]+)“/)?.[1] ?? example;
        const words=phrase.split(' ');const lines=[''];
        words.forEach(word=>{const current=lines.length-1;const candidate=(lines[current]+' '+word).trim();if(context.measureText(candidate).width>460&&lines[current])lines.push(word);else lines[current]=candidate;});
        lines.forEach((line,i)=>context.fillText(line,256,160+(i-(lines.length-1)/2)*64,460));
        const textTexture=new THREE.CanvasTexture(textCanvas);textTexture.colorSpace=THREE.SRGBColorSpace;
        const goalText=new THREE.Mesh(new THREE.PlaneGeometry(.72,.43),new THREE.MeshBasicMaterial({map:textTexture,transparent:true}));
        goalText.position.set(0,1.3,.407);goalText.visible=false;inputCube.add(goalText);
        const outputCube=ioBoxes.find(item=>item.group==='output').cube;
        const outputChain=chain.clone(true);outputChain.position.set(0,-.1,.415);outputChain.scale.setScalar(1.6);outputChain.visible=false;outputCube.add(outputChain);
        // Illustrative Endeffektorpose: Achsen treffen sich am Greifer.
        function makePoseDiagram(cube, y, scale) {
          const pose=new THREE.Group();pose.position.set(0,y,.43);pose.scale.setScalar(scale);pose.visible=false;cube.add(pose);
          const label=(text,x,y,width,color='#173c35')=>{
            const canvas=document.createElement('canvas');canvas.width=512;canvas.height=100;
            const ctx=canvas.getContext('2d');ctx.fillStyle=color;ctx.font='600 64px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,256,50);
            const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
            const mesh=new THREE.Mesh(new THREE.PlaneGeometry(width,width*100/512),new THREE.MeshBasicMaterial({map:texture,transparent:true,depthTest:false}));
            mesh.position.set(x,y,.025);mesh.renderOrder=3;pose.add(mesh);
          };
          // Schematischer Roboterarm: Die Pose des Greifers bezieht sich auf die Basis.
          const base=new THREE.Vector3(.27,-.2,.008);
          const armPoints=[base,new THREE.Vector3(.27,.04,.008),new THREE.Vector3(.14,.12,.008),new THREE.Vector3(0,.035,.008)];
          const armLine=new THREE.Line(
            new THREE.BufferGeometry().setFromPoints(armPoints),
            new THREE.LineDashedMaterial({color:0x41665b,dashSize:.025,gapSize:.018})
          );
          armLine.computeLineDistances();pose.add(armLine);
          const baseFoot=new THREE.Mesh(new THREE.BoxGeometry(.1,.022,.012),new THREE.MeshBasicMaterial({color:0x41665b}));
          baseFoot.position.copy(base);pose.add(baseFoot);
          label('Basis',.25,-.27,.4);
          const origin=new THREE.Vector3(0,0,.01);
          [[new THREE.Vector3(1,0,0),0xd93c39],
           [new THREE.Vector3(0,1,0),0x198343],
           [new THREE.Vector3(0,0,1),0x285bce]].forEach(([direction,color])=>{
            // Orientierung aus derselben Kameraansicht wie das Roboterbild übernehmen.
            // So zeigen beide horizontalen Achsen sichtbar in die Tiefe.
            direction.applyAxisAngle(new THREE.Vector3(0,1,0),Math.PI/4);
            direction.applyQuaternion(robot.gripper.getWorldQuaternion(new THREE.Quaternion()));
            direction.applyQuaternion(previewCamera.getWorldQuaternion(new THREE.Quaternion()).invert());
            const projected=new THREE.Vector3(direction.x,direction.y,0);
            pose.add(new THREE.ArrowHelper(projected.clone().normalize(),origin,.22*projected.length(),color,.04,.025));
          });
          const material=new THREE.MeshBasicMaterial({color:0x173c35});
          [[0,.035,.11,.025],[-.045,-.025,.025,.11],[.045,-.025,.025,.11]].forEach(([x,y,w,h])=>{
            const finger=new THREE.Mesh(new THREE.BoxGeometry(w,h,.015),material);finger.position.set(x,y,.018);pose.add(finger);
          });
          label('x, y, z; α, β, γ',0,.23,.82);
          label('g = 0.9',.06,-.17,.55);
          return pose;
        }
        const inputPose=makePoseDiagram(inputCube,-.02,1);
        const outputPose=makePoseDiagram(outputCube,.05,1.2);
        inputCameraPreview={scene:previewScene,camera:previewCamera,target,screen,chain,goalText,robot,updateChain,outputChain,inputPose,outputPose};
      }
    }
  }
  const resize = new ResizeObserver(() => {
    // CSS transforms must never feed back into the renderer's layout size.
    const width=canvas.parentElement.clientWidth,height=canvas.parentElement.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width,height,false); camera.aspect=width/Math.max(height,1);
    camera.fov = currentKind === 'cameras' ? (camera.aspect < 1.15 ? 70 : 50) : currentKind==='shirt-output'&&outputMode==='Nächster Weltzustand'?68:36;
    camera.updateProjectionMatrix();
  });
  resize.observe(canvas.parentElement);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  renderer.setAnimationLoop(ms=>{
    if(document.hidden) return;
    const t = reduced.matches ? 2 : ms/1000;
    if(laptopZoom){
      const u=Math.min(1,(ms-laptopZoom.start)/(laptopZoom.duration??850));
      const ease=laptopZoom.fitScreen?u*u*u*(u*(u*6-15)+10):u*u*(3-2*u);
      // Near the screen, small world-space movements cause a large visual shrink.
      // Increase distance geometrically to spread that shrink across the zoom.
      const ratio=laptopZoom.distanceRatio??1;
      const progress=ratio>1.01?(laptopZoom.reverse?1-(Math.pow(ratio,1-ease)-1)/(ratio-1):(Math.pow(ratio,ease)-1)/(ratio-1)):ease;
      camera.position.copy(laptopZoom.position).lerp(laptopZoom.endPosition,progress);
      lookTarget.copy(laptopZoom.target).lerp(laptopZoom.endTarget,progress);
      if(u===1){const done=laptopZoom.done;laptopZoom=null;done();}
    } else if(ioCameraFlight){
      const phase=Math.min(1,(ms-ioCameraFlight.start)/1200);
      const smooth=u=>u*u*(3-2*u);
      const from=ioCameraFlight.from,to=ioCameraFlight.to;
      if(phase<.5){const u=smooth(phase*2);camera.position.copy(from.position).lerp(new THREE.Vector3(0,3.2,10),u);lookTarget.copy(from.target).lerp(new THREE.Vector3(0,.4,0),u);}
      else {const u=smooth((phase-.5)*2);camera.position.set(0,3.2,10).lerp(to.position,u);lookTarget.set(0,.4,0).lerp(to.target,u);}
      if(phase===1)ioCameraFlight=undefined;
    } else {
      camera.position.lerp(viewPosition, reduced.matches ? 1 : .065);
      lookTarget.lerp(viewTarget, reduced.matches ? 1 : .065);
    }
    camera.lookAt(lookTarget);
    tick(t);
    if(putDownTransition && ms-putDownTransition.start>=2350){const done=putDownTransition.done;putDownTransition=null;done();}
    renderer.setScissorTest(false);
    if(laptopPreview && (laptopPreview.kind==='architecture'||laptopPreview.kind==='architecture-overview'||['shirt-reasons','shirt-requirements','shirt-output','shirt-hierarchy'].includes(currentKind))) {
      renderer.setRenderTarget(laptopPreview.target);
      renderer.setClearColor(0x101b22,1);
      renderer.clear();
      renderer.render(laptopPreview.scene,laptopPreview.camera);
      renderer.setRenderTarget(null);
      renderer.setClearColor(0x000000,0);
    }
    if(currentKind==='pipeline'&&inputCameraPreview?.screen.visible){
      inputCameraPreview.robot.setPreviewReach(0);inputCameraPreview.robot(3);inputCameraPreview.updateChain();
      renderer.setRenderTarget(inputCameraPreview.target);renderer.clear();renderer.render(inputCameraPreview.scene,inputCameraPreview.camera);renderer.setRenderTarget(null);
      if(inputCameraPreview.outputChain.visible){
        const reach=!reduced.matches?(1-Math.cos(t*Math.PI))/2*.65:0;
        inputCameraPreview.robot.setPreviewReach(reach);inputCameraPreview.robot(3);inputCameraPreview.updateChain();
        inputCameraPreview.chain.children.forEach((part,i)=>{
          const copy=inputCameraPreview.outputChain.children[i];copy.position.copy(part.position);copy.quaternion.copy(part.quaternion);copy.scale.copy(part.scale);
        });
        const jointBounds=new THREE.Box3();
        inputCameraPreview.outputChain.children.slice(0,4).forEach(joint=>jointBounds.expandByPoint(joint.position));
        const center=jointBounds.getCenter(new THREE.Vector3());
        inputCameraPreview.outputChain.position.set(-center.x*1.6,-center.y*1.6-.1,.415);
        inputCameraPreview.robot.setPreviewReach(0);inputCameraPreview.robot(3);inputCameraPreview.updateChain();
      }
    }
    if((currentKind==='ironing-wireframe'||currentKind==='shirt-output')&&goalPreview?.plane.visible){
      if(goalPreview.mode==='demonstration'){
        goalPreview.start ??= t;
        const phase=reduced.matches?4:(t-goalPreview.start)%5;
        goalPreview.robot.putDownAt(0);
        goalPreview.robot.setPreviewReach(Math.min(phase/2,1));
        goalPreview.robot.setPreviewGrip(Math.max(0,Math.min((phase-2)/.8,1)));
        goalPreview.robot(3);
      }
      renderer.setRenderTarget(goalPreview.target);renderer.clear();renderer.render(goalPreview.scene,goalPreview.camera);renderer.setRenderTarget(null);
      goalPreview.plane.quaternion.copy(camera.quaternion);
    }
    const size = renderer.getSize(new THREE.Vector2());
    renderer.setViewport(0,0,size.x,size.y);
    renderer.render(scene,camera);
    if(currentKind==='ironing-wireframe'&&inputCameraIndex>=0&&inputViewTarget&&ms-inputViewLastFrame>120){
      const preview=canvas.parentElement?.querySelector('.camera-view-preview');
      const reference=canvas.parentElement?.querySelector('.human-camera-reference');
      const objects=inputCameras[inputCameraIndex===4?0:inputCameraIndex];const cameraObject=objects?.[0];
      if(preview&&reference&&!reference.hidden&&cameraObject){
        inputViewLastFrame=ms;cameraObject.getWorldPosition(inputViewCamera.position);
        const target=inputCameraIndex===1?new THREE.Vector3(-.1,.05,.2):new THREE.Vector3(0,.05,.25);
        const direction=target.clone().sub(inputViewCamera.position).normalize();inputViewCamera.position.addScaledVector(direction,.2);inputViewCamera.lookAt(target);inputViewCamera.updateProjectionMatrix();
        const hidden=[];inputCameras.slice(0,4).flat().forEach(object=>{if(object&&!hidden.some(entry=>entry.object===object)){hidden.push({object,visible:object.visible});object.visible=false;}});
        renderer.setRenderTarget(inputViewTarget);renderer.setClearColor(0x10251f,1);renderer.clear();renderer.render(scene,inputViewCamera);
        const pixels=new Uint8Array(240*150*4);renderer.readRenderTargetPixels(inputViewTarget,0,0,240,150,pixels);renderer.setRenderTarget(null);renderer.setClearColor(0x000000,0);
        hidden.forEach(({object,visible})=>{object.visible=visible;});
        const context=preview.getContext('2d');if(context){const frame=context.createImageData(240,150);for(let y=0;y<150;y++)frame.data.set(pixels.subarray((149-y)*240*4,(150-y)*240*4),y*240*4);context.putImageData(frame,0,0);if(inputCameraIndex===0)externalCameraImage=preview.toDataURL();}
      }
    }
    if (showProjection) {
      const insetWidth = size.x * .48, insetHeight = size.y * .4;
      sensorCamera.aspect = insetWidth / insetHeight; sensorCamera.updateProjectionMatrix();
      renderer.setScissor(size.x * .52,40,insetWidth,insetHeight);
      renderer.setViewport(size.x * .52,40,insetWidth,insetHeight);
      renderer.setScissorTest(true);
      renderer.setClearColor(0x071a14,1);
      sensors.forEach(parts => parts.forEach(part => {part.visible=false;}));
      renderer.render(scene,sensorCamera);
      sensors.forEach(parts => parts.forEach(part => {part.visible=true;}));
      renderer.setClearColor(0x000000,0);
      renderer.setScissorTest(false);
      renderer.setViewport(0,0,size.x,size.y);
    }
    if (currentKind === 'cameras') cameraLabels.forEach((label,i) => {
      const p = new THREE.Vector3(...cameraViews[i].position).project(camera);
      label.style.left = `${Math.max(13, Math.min(87, (p.x * .5 + .5) * 100))}%`;
      label.style.top = `${(-p.y * .5 + .5) * 100}%`;
      label.hidden = p.z < -1 || p.z > 1;
    });
  });
  function setIOFocus(step, learned=false, focusModel=false, showFlow=false, poseMode) {
    if(step===8 && currentKind==='pipeline'){
      if(laptopPreview?.kind!=='architecture')prepareLaptopPreview('pipeline',7);
      setSlide('shirt-output');
      setOutputMode('model-overview');
      if(outputFlow)outputFlow.group.visible=showFlow;
      return;
    }
    if(step===8 && currentKind==='shirt-output' && outputFlow)outputFlow.group.visible=showFlow;
    if(step<8 && currentKind==='shirt-output')setSlide('pipeline');
    if(inputCameraPreview){
      inputCameraPreview.screen.visible=step>=1;
      inputCameraPreview.chain.visible=step>=1&&poseMode!=='input';
      inputCameraPreview.inputPose.visible=poseMode==='input';
      inputCameraPreview.outputPose.visible=poseMode==='output';
      inputCameraPreview.goalText.visible=step>=2;
      inputCameraPreview.outputChain.visible=step>=4&&poseMode!=='output';
      if(step===1){viewPosition.set(-2.05,1.12,3.05);viewTarget.set(-2.05,.52,0);}
      else if(step===2){viewPosition.set(-2.05,1.85,2.9);viewTarget.set(-2.05,1.37,0);}
      else if(step===3){viewPosition.set(0,1.8,4.5);viewTarget.set(0,.4,0);}
      else if(step===4&&focusModel){viewPosition.set(0,1.8,4.5);viewTarget.set(0,.4,0);}
      else if(step===4){viewPosition.set(2.05,1.15,2.4);viewTarget.set(2.05,.4,0);}
      else if(step===5||step===6){viewPosition.set(4.1,1.8,4.5);viewTarget.set(4.1,.4,0);}
      else if(step===7){viewPosition.set(-2.8,2.05,5.5);viewTarget.set(-2.8,.72,0);}
      else {viewPosition.set(0,3.2,10);viewTarget.set(0,.4,0);}
      const mainPart=value=>value===0?'overview':value<3?'input':value===3?'model':value===4?'output':value<7?'controller':'input-middleware';
      const changesPart=lastIOFocus!==undefined&&mainPart(lastIOFocus)!==mainPart(step);
      if(changesPart&&lastIOFocus>0&&step>0&&!reduced.matches){
        ioCameraFlight={start:performance.now(),from:{position:camera.position.clone(),target:lookTarget.clone()},to:{position:viewPosition.clone(),target:viewTarget.clone()}};
      } else if(lastIOFocus!==step) ioCameraFlight=undefined;
      lastIOFocus=step;
    }
    if(controllerParts){controllerParts.controller.visible=step>=5;controllerParts.arrow.visible=step>=5;controllerParts.cap.visible=step>=6;controllerParts.inputMiddleware.visible=step>=7;controllerParts.inputArrow.visible=step>=7;}
    const focused=focusModel?'model':step<3?'input':step===3?'model':'output';
    ioBoxes.forEach(({cube,symbol,question,baseY,color,group})=>{
      const active=step>0&&group===focused;
      cube.material.emissive.setHex(color);
      cube.material.emissiveIntensity=active?.48:.03;
      const scale=active?1.14:1;
      cube.scale.set(scale,scale,scale);
      cube.position.y=baseY+(active?.08:0);
      symbol.visible=group==='model'&&step>=3&&learned;
      if(question)question.visible=step>=3&&!learned;
    });
  }
  function setReasonsPoint(point,step=-1) { reasonsPoint=point;reasonsStage=step; }
  function setOutputMode(mode){
    outputMode=mode;
    if(outputCone)outputCone.visible=mode==='model-overview';
    const video=mode==='Nächster Weltzustand';
    outputMaterials.forEach(({object,original})=>{object.material=original;});
    if(['survey','vla-rt1'].includes(mode)&&outputExternalCamera){
      outputExternalCamera.traverse(part=>{
        const entry=outputMaterials.find(item=>item.object===part);
        if(entry){part.material=entry.wire;entry.wire.color.setHex(0xa0f0cf);entry.wire.emissive?.setHex(0x35d99a);entry.wire.emissiveIntensity=.8;entry.wire.wireframe=false;entry.wire.opacity=1;}
      });
    }
    if(outputExternalCamera)outputExternalCamera.visible=!video&&mode!=='vla-rt1';
    if(video){
      const mount=new THREE.Vector3(2.7,1.4,-1.45),target=new THREE.Vector3(-.4,.35,.15);
      viewPosition.copy(mount).add(target.clone().sub(mount).normalize().multiplyScalar(.34));viewTarget.copy(target);
    } else {viewPosition.set(7,5,9);viewTarget.set(.2,.2,0);}
    camera.fov=video?68:36;camera.updateProjectionMatrix();
    if(outputAxes)outputAxes.visible=mode==='cartesian-space';if(outputFutureAxes)outputFutureAxes.visible=mode==='cartesian-space';
    if(outputJointOverlay){
      outputJointOverlay.visible=mode==='joint-space'||mode==='survey';
      outputJointOverlay.children.forEach((marker,index)=>{
        marker.visible=mode!=='survey'||index<4;
        marker.traverse(part=>{if(part.material?.color)part.material.color.setHex(mode==='survey'?0xa0f0cf:part.isSprite?0xffffff:0xffb36c);});
      });
    }
    if(outputFutureJoints)outputFutureJoints.visible=mode==='joint-space';
  }
  function setInputCamera(index){
    inputCameraIndex=index;inputViewLastFrame=0;
    const active=index===4?0:index;
    inputCameras.slice(0,4).forEach((objects,i)=>objects.forEach(object=>object?.traverse(part=>{
      if(!part.isMesh)return;
      const material=part.material;const selected=index===4||i===active;
      material.color.setHex(selected?(index===4?0xff4545:0xffb36c):0x4c9078);
      if(material.emissive){material.emissive.setHex(selected?(index===4?0xff2020:0xff8c36):0);material.emissiveIntensity=selected?.7:0;}
      material.transparent=true;material.opacity=selected?1:.4;
    })));
  }
  function setInputKinematics(mode){
    inputMotionMode=mode==='history'&&!reduced.matches;
    if(!inputMotionMode){inputMotionHistory=[];inputMotionGhosts.forEach(ghost=>{ghost.visible=false;});if(inputMotionRobot){inputMotionRobot.setPreviewReach(0);inputMotionRobot(3);}}
    if(kinematicOverlay) kinematicOverlay.visible=mode==='chain';
    if(inputEndeffectorAxes)inputEndeffectorAxes.visible=mode==='endeffector';
    inputGripperFingers.forEach(finger=>{
      finger.material.color.setHex(mode==='tool'?0xffb36c:0x54cd99);
      finger.material.opacity=mode==='tool'?1:.55;
      finger.material.wireframe=mode!=='tool';
    });
    inputTactilePads.forEach(pad=>{pad.visible=mode==='tactile';pad.material.color.setHex(0xffb36c);pad.material.wireframe=false;pad.material.opacity=1;});
    inputKinematicParts.forEach((part,index)=>{
      const highlighted=mode==='joints'&&index<4;
      part.material.color.setHex(highlighted?0xffb36c:0x54cd99);
      part.material.opacity=highlighted?1:.55;
      part.material.wireframe=!highlighted;
    });
  }
  function setInputRepresentation(representation,goal){
    if(goalPreview){
      goalPreview.plane.visible=!!goal;
      goalPreview.mode=goal;
      goalPreview.start=null;
      if(goal==='image'){goalPreview.robot.putDownAt(null);goalPreview.robot.setPreviewReach(0);goalPreview.robot.setPreviewGrip(0);goalPreview.robot(0);}
    }
    const points=representation==='Punktwolke'||representation==='NeRF / Gaussian Splats';
    if(representationPoints){representationPoints.visible=points;representationPoints.material.uniforms.size.value=representation==='Punktwolke'?4:12;representationPoints.material.uniforms.soft.value=representation==='Punktwolke'?0:1;}
    representationMaterials.forEach(material=>{material.opacity=points?.08:.55;});
  }
  function prepareLaptopPreview(kind, focus=0, stackData=null) {
    if(laptopPreview){
      laptopPreview.scene.traverse(object=>{object.geometry?.dispose();if(typeof object.userData.ownedTexture?.dispose==='function')object.userData.ownedTexture.dispose();if(Array.isArray(object.material)) object.material.forEach(m=>m.dispose());else object.material?.dispose();});
      laptopPreview.target.dispose();
    }
    if(kind==='architecture-overview'&&stackData?.surface){
      const texture=new THREE.CanvasTexture(stackData.surface);texture.colorSpace=THREE.SRGBColorSpace;
      const previewScene=new THREE.Scene();const plane=new THREE.Mesh(new THREE.PlaneGeometry(2,1.23),new THREE.MeshBasicMaterial({map:texture}));plane.userData.ownedTexture=texture;previewScene.add(plane);
      const previewCamera=new THREE.OrthographicCamera(-1,1,.615,-.615,.1,10);previewCamera.position.z=2;
      laptopPreview={kind,scene:previewScene,camera:previewCamera,target:new THREE.WebGLRenderTarget(1560,960)};laptopPreview.target.texture.colorSpace=THREE.SRGBColorSpace;return;
    }
    if(kind==='architecture'&&stackData){
      // Read the opening state from the same slide data used by the HTML slide.
      const surface=document.createElement('canvas');surface.width=975;surface.height=600;
      const ctx=surface.getContext('2d');ctx.fillStyle='#101b22';ctx.fillRect(0,0,975,600);
      ctx.fillStyle='#a0f0cf';ctx.font='16px sans-serif';ctx.fillText(stackData.section.toUpperCase(),44,42);
      ctx.fillStyle='#e8eeed';ctx.font='52px sans-serif';ctx.fillText(stackData.title,44,110,887);
      ctx.fillStyle='#bccbd0';ctx.font='20px sans-serif';
      const words=stackData.lead.split(' ');let line='',y=156;
      for(const word of words){if(ctx.measureText(line+word).width>870){ctx.fillText(line,44,y);y+=28;line='';}line+=word+' ';}ctx.fillText(line,44,y);
      ctx.font='26px sans-serif';const width=ctx.measureText(stackData.policyLabel).width+48,x=(975-width)/2;
      ctx.fillStyle='#30253f';ctx.fillRect(x,y+35,width,54);ctx.strokeStyle='#c5a0ff';ctx.strokeRect(x,y+35,width,54);
      ctx.fillStyle='#f0e6ff';ctx.textAlign='center';ctx.fillText(stackData.policyLabel,487.5,y+71);
      const texture=new THREE.CanvasTexture(surface);texture.colorSpace=THREE.SRGBColorSpace;
      const previewScene=new THREE.Scene();const plane=new THREE.Mesh(new THREE.PlaneGeometry(2,1.23),new THREE.MeshBasicMaterial({map:texture}));plane.userData.ownedTexture=texture;previewScene.add(plane);
      const previewCamera=new THREE.OrthographicCamera(-1,1,.615,-.615,.1,10);previewCamera.position.z=2;
      laptopPreview={kind,scene:previewScene,camera:previewCamera,target:new THREE.WebGLRenderTarget(975,600)};laptopPreview.target.texture.colorSpace=THREE.SRGBColorSpace;return;
    }
    if(kind==='classic-stack'&&stackData){
      const surface=document.createElement('canvas');surface.width=975;surface.height=600;
      const ctx=surface.getContext('2d');ctx.fillStyle='#101b22';ctx.fillRect(0,0,975,600);ctx.translate(487.5,300);ctx.scale(.82,.82);ctx.translate(-487.5,-300);ctx.textAlign='center';ctx.fillStyle='#d8c4ff';ctx.font='bold 39px sans-serif';ctx.fillText('Beispiel: modularer Stack',487,52);
      ctx.font='30px sans-serif';stackData.stackBlocks.forEach((label,index)=>{const y=75+index*96;ctx.fillStyle='#44335a';ctx.fillRect(110,y,755,57);ctx.strokeStyle='#b995e6';ctx.strokeRect(110,y,755,57);ctx.fillStyle='#f0e6ff';ctx.fillText(label,487,y+39);if(index<stackData.stackBlocks.length-1){ctx.fillStyle='#c5a0ff';ctx.fillText('↓',487,y+86);}});
      ctx.fillStyle='#a0f0cf';ctx.font='26px sans-serif';ctx.fillText(stackData.stackFeedback,487,498);ctx.fillStyle='#ffb58e';ctx.font='23px sans-serif';ctx.fillText(stackData.stackSafety,487,550);
      const texture=new THREE.CanvasTexture(surface);texture.colorSpace=THREE.SRGBColorSpace;
      const previewScene=new THREE.Scene();const material=new THREE.MeshBasicMaterial({map:texture});const plane=new THREE.Mesh(new THREE.PlaneGeometry(2,1.23),material);plane.userData.ownedTexture=texture;previewScene.add(plane);
      const previewCamera=new THREE.OrthographicCamera(-1,1,.615,-.615,.1,10);previewCamera.position.z=2;
      laptopPreview={scene:previewScene,camera:previewCamera,target:new THREE.WebGLRenderTarget(975,600)};laptopPreview.target.texture.colorSpace=THREE.SRGBColorSpace;return;
    }
    setSlide(kind);
    if(kind==='pipeline') setIOFocus(focus);
    const previewScene=new THREE.Scene();
    scene.children.forEach(child=>{
      if(child===group||child===grid||child.isLight){
        const copy=child.clone(true);
        copy.traverse(object=>{
          if(object.geometry)object.geometry=object.geometry.clone();
          if(object.material){
            object.material=Array.isArray(object.material)?object.material.map(m=>m.clone()):object.material.clone();
            if(object.userData.ownedTexture&& !Array.isArray(object.material)&&object.material.map){object.material.map=object.material.map.clone();object.material.map.needsUpdate=true;object.userData.ownedTexture=object.material.map;}
          }
        });
        previewScene.add(copy);
      }
    });
    const previewCamera=new THREE.PerspectiveCamera(camera.fov,.65/.4,.1,100);
    if(focus){previewCamera.position.set(.25,4.4,17);previewCamera.lookAt(.25,.4,0);}
    else {previewCamera.position.copy(viewPosition);previewCamera.lookAt(viewTarget);}
    laptopPreview={scene:previewScene,camera:previewCamera,target:new THREE.WebGLRenderTarget(975,600)};
    laptopPreview.target.texture.colorSpace=THREE.SRGBColorSpace;
  }
  function nodForRequirement(direction=1) { if(!reduced.matches) nodRobot?.nodAt(performance.now()/1000,direction); }
  function setRequirementSmoke(level) { nodRobot?.setRequirementSmoke(level);nodRobot?.setExhausted(level>=1,reduced.matches?2:performance.now()/1000,reduced.matches); }
  function putDownIron(done) {
    if(reduced.matches||!nodRobot){done();return;}
    const start=performance.now();nodRobot.putDownAt(start/1000);putDownTransition={start,done};
  }
  function laptopScreenDistance(){
    const width=Math.max(1,canvas.parentElement.clientWidth),height=Math.max(1,canvas.parentElement.clientHeight);
    renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();
    const halfFov=THREE.MathUtils.degToRad(camera.fov/2);
    return Math.max(.4/(2*Math.tan(halfFov)),.65/(2*Math.tan(halfFov)*camera.aspect));
  }
  function zoomIntoLaptop(done,{duration=850,fitScreen=false}={}) {
    if(reduced.matches){done();return;}
    const distance=fitScreen?laptopScreenDistance():.45;
    laptopZoom={duration,fitScreen,reverse:fitScreen,distanceRatio:fitScreen?camera.position.distanceTo(lookTarget)/distance:1,start:performance.now(),position:camera.position.clone(),target:lookTarget.clone(),endPosition:new THREE.Vector3(-3.2,-.86,1.02+distance),endTarget:new THREE.Vector3(-3.2,-.86,1.02),done};
  }
  function zoomOutOfLaptop(done,{duration=850,fitScreen=false}={}){
    if(reduced.matches){done();return;}
    if(fitScreen)camera.position.set(-3.2,-.86,1.02+laptopScreenDistance());
    else camera.position.set(-3.2,-.86,1.47);
    lookTarget.set(-3.2,-.86,1.02);camera.lookAt(lookTarget);
    laptopZoom={duration,fitScreen,distanceRatio:fitScreen?viewPosition.distanceTo(viewTarget)/camera.position.distanceTo(lookTarget):1,start:performance.now(),position:camera.position.clone(),target:lookTarget.clone(),endPosition:viewPosition.clone(),endTarget:viewTarget.clone(),done};
  }
  function putIronDownImmediately(){nodRobot?.putDownAt(0);}
  function liftIron(done){if(reduced.matches||!nodRobot){done();return;}const start=performance.now();nodRobot.liftAt(start/1000);putDownTransition={start,done};}
  function getExternalCameraImage(){
    if(externalCameraImage)return externalCameraImage;
    // Direct slide links use the same procedural scene and external camera pose.
    const previewScene=new THREE.Scene();previewScene.background=new THREE.Color(0x10251f);
    previewScene.add(new THREE.HemisphereLight(0xc6efff,0x172027,3));
    const light=new THREE.DirectionalLight(0xffffff,4);light.position.set(3,6,4);previewScene.add(light);
    const previewGroup=new THREE.Group();previewScene.add(previewGroup);
    const robot=createIroningScene(previewGroup,{nod:true});robot.putDownAt(0);robot(3);
    previewGroup.traverse(object=>{if(object.userData.externalCamera)object.visible=false;});
    const previewCamera=new THREE.PerspectiveCamera(70,240/150,.04,100);
    previewCamera.position.set(...cameraViews[0].position);
    const aim=new THREE.Vector3(0,.05,.25);previewCamera.position.addScaledVector(aim.clone().sub(previewCamera.position).normalize(),.2);previewCamera.lookAt(aim);
    const target=new THREE.WebGLRenderTarget(240,150);target.texture.colorSpace=THREE.SRGBColorSpace;
    const previousTarget=renderer.getRenderTarget();
    try{
      renderer.setRenderTarget(target);renderer.clear();renderer.render(previewScene,previewCamera);
      const pixels=new Uint8Array(240*150*4);renderer.readRenderTargetPixels(target,0,0,240,150,pixels);
      const image=document.createElement('canvas');image.width=240;image.height=150;
      const ctx=image.getContext('2d'),frame=ctx.createImageData(240,150);
      for(let y=0;y<150;y++)frame.data.set(pixels.subarray((149-y)*240*4,(150-y)*240*4),y*240*4);
      ctx.putImageData(frame,0,0);externalCameraImage=image.toDataURL();
    }finally{
      renderer.setRenderTarget(previousTarget);target.dispose();
      const materials=new Set(),textures=new Set();previewScene.traverse(object=>{object.geometry?.dispose();if(object.material)(Array.isArray(object.material)?object.material:[object.material]).forEach(material=>materials.add(material));});
      materials.forEach(material=>{if(material.map)textures.add(material.map);material.dispose();});textures.forEach(texture=>texture.dispose());
    }
    return externalCameraImage;
  }
  function setActCameras(mode){actCameras.forEach((item,index)=>item.visible=(mode==='act'&&index<3)||(mode==='diffusion'&&index===2)||(mode==='rt1'&&index===3));}
  return {setHierarchyPlayback, getExternalCameraImage, setSlide, setCameraFocus, setIOFocus, setReasonsPoint, setInputCamera, setInputKinematics, setInputRepresentation, setOutputMode, setActCameras, nodForRequirement, setRequirementSmoke, putDownIron, putIronDownImmediately, liftIron, zoomIntoLaptop, zoomOutOfLaptop, prepareLaptopPreview};
}
