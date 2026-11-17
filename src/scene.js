import * as THREE from 'three';
import { cameraViews } from './interface-tour.js';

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
  const sensorCamera = new THREE.PerspectiveCamera(58, 1, .1, 100);
  let showProjection = false;
  let currentKind, sensors = [], cameraLabels = [], depthPoints;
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
  function arm() {
    mesh(new THREE.CylinderGeometry(0.65, 0.8, 0.24, 32), pale, [-1.8, -1.15, 0]);
    const joints = [[-1.8,-0.95,0],[-1.8,0.9,0],[-0.25,1.7,0],[1.05,0.8,0]];
    joints.forEach(p => sphere(p, 0.23, mint));
    joints.slice(1).forEach((p,i) => {
      const a = new THREE.Vector3(...joints[i]), b = new THREE.Vector3(...p);
      const m = mesh(new THREE.CylinderGeometry(0.13, 0.18, a.distanceTo(b), 24), pale, a.clone().add(b).multiplyScalar(0.5).toArray());
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0), b.sub(a).normalize());
    });
    box([1.05,0.52,0],[0.55,0.2,0.35],orange);
    [-0.2,0.2].forEach(x=>box([1.05+x,0.3,0],[0.08,0.4,0.3],pale));
  }
  function setSlide(kind) {
    if (kind === 'cameras' && currentKind === kind) return;
    currentKind = kind; showProjection = false;
    camera.fov = kind === 'cameras' ? (camera.aspect < 1.15 ? 70 : 50) : 36;
    camera.updateProjectionMatrix();
    cameraLabels = []; sensors = []; depthPoints = undefined;
    viewPosition.set(6,5,8); viewTarget.set(0,.3,0);
    tick = () => {};
    for (const child of [...group.children]) {
      child.geometry?.dispose();
      child.material?.dispose();
      group.remove(child);
    }
    group.rotation.set(0, 0, 0);
    if (kind === 'cameras') {
      cameraScene();
    } else if (kind === 'shirt' || kind === 'arm') {
      arm();
      box([0,-1,0.7],[5,0.15,3.1],0x2f4953);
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
        const x=(i-(stages-1)/2)*1.65;
        box([x,0.4,0],[0.8,1.25,0.8],i===stages-1?orange:mint);
        if(i<stages-1) {
          line([[x+0.4,0.4,0],[x+1.2,0.4,0]],pale);
          const arrow=mesh(new THREE.ConeGeometry(0.09,0.23,12),pale,[x+1.12,0.4,0]); arrow.rotation.z=-Math.PI/2;
        }
        if(kind==='world') {
          const frame=box([x,1.65,-0.15],[1,0.65,0.06],pale);
          frame.material.wireframe=true;
        }
      }
      if(kind==='vla') {
        for(let i=0;i<3;i++) sphere([-2.7,0.1+i*0.65,0.2],0.13,pale);
      }
    }
  }
  const resize = new ResizeObserver(() => {
    const {width,height}=canvas.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width,height,false); camera.aspect=width/Math.max(height,1);
    camera.fov = currentKind === 'cameras' ? (camera.aspect < 1.15 ? 70 : 50) : 36;
    camera.updateProjectionMatrix();
  });
  resize.observe(canvas);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  renderer.setAnimationLoop(ms=>{
    if(document.hidden) return;
    const t = reduced.matches ? 2 : ms/1000;
    camera.position.lerp(viewPosition, reduced.matches ? 1 : .065);
    lookTarget.lerp(viewTarget, reduced.matches ? 1 : .065);
    camera.lookAt(lookTarget);
    tick(t);
    renderer.setScissorTest(false);
    const size = renderer.getSize(new THREE.Vector2());
    renderer.setViewport(0,0,size.x,size.y);
    renderer.render(scene,camera);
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
  return {setSlide, setCameraFocus};
}
