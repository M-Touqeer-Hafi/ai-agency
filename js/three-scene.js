import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const isCoarse = matchMedia("(pointer: coarse)").matches;

function createHeroScene() {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas) return;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, .1, 100);
  camera.position.set(0, 0, 13);
  const renderer = new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:"high-performance"});
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.setClearColor(0x000000, 0);

  const group = new THREE.Group();
  scene.add(group);

  const sphereGeometry = new THREE.IcosahedronGeometry(3.15, 3);
  const sphereMaterial = new THREE.MeshPhysicalMaterial({
    color:0x1d1645, emissive:0x24105a, emissiveIntensity:.28,
    wireframe:true, transparent:true, opacity:.24, roughness:.25, metalness:.7
  });
  const sphere = new THREE.Mesh(sphereGeometry,sphereMaterial);
  group.add(sphere);

  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(2.55,2),
    new THREE.MeshPhysicalMaterial({color:0x15102e,emissive:0x5323be,emissiveIntensity:.18,transparent:true,opacity:.66,roughness:.25,metalness:.65})
  );
  group.add(core);

  const nodes = [];
  const nodeGeometry = new THREE.SphereGeometry(.055,8,8);
  const nodeMaterial = new THREE.MeshBasicMaterial({color:0x67e8f9});
  const purpleMaterial = new THREE.MeshBasicMaterial({color:0xa78bfa});
  const nodeCount = isCoarse ? 34 : 58;
  for(let i=0;i<nodeCount;i++){
    const phi = Math.acos(1 - 2*(i+.5)/nodeCount);
    const theta = Math.PI*(1+Math.sqrt(5))*i;
    const radius = 3.18;
    const node = new THREE.Mesh(nodeGeometry,i%4===0?purpleMaterial:nodeMaterial);
    node.position.set(Math.cos(theta)*Math.sin(phi)*radius,Math.sin(theta)*Math.sin(phi)*radius,Math.cos(phi)*radius);
    node.userData.base=node.position.clone();
    nodes.push(node);
    group.add(node);
  }

  const linePositions = [];
  const nearestCount = isCoarse ? 2 : 3;
  for(let i=0;i<nodes.length;i++){
    const distances = nodes.map((node,j)=>({j,d:node.position.distanceTo(nodes[i].position)})).sort((a,b)=>a.d-b.d).slice(1,nearestCount+1);
    distances.forEach(({j})=>{
      if(j>i){
        linePositions.push(nodes[i].position.x,nodes[i].position.y,nodes[i].position.z,nodes[j].position.x,nodes[j].position.y,nodes[j].position.z);
      }
    });
  }
  const lineGeometry = new THREE.BufferGeometry();
  lineGeometry.setAttribute("position",new THREE.Float32BufferAttribute(linePositions,3));
  const lines = new THREE.LineSegments(lineGeometry,new THREE.LineBasicMaterial({color:0x8b5cf6,transparent:true,opacity:.22}));
  group.add(lines);

  const particleCount = isCoarse ? 180 : 520;
  const positions = new Float32Array(particleCount*3);
  for(let i=0;i<particleCount;i++){
    const r = 4.3 + Math.random()*3.4;
    const theta = Math.random()*Math.PI*2;
    const phi = Math.acos(2*Math.random()-1);
    positions[i*3]=r*Math.sin(phi)*Math.cos(theta);
    positions[i*3+1]=r*Math.sin(phi)*Math.sin(theta);
    positions[i*3+2]=r*Math.cos(phi);
  }
  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute("position",new THREE.BufferAttribute(positions,3));
  const particles = new THREE.Points(particleGeometry,new THREE.PointsMaterial({color:0x67e8f9,size:.018,transparent:true,opacity:.65}));
  group.add(particles);

  const chipGeometry = new THREE.BoxGeometry(.58,.58,.12);
  const chipMaterial = new THREE.MeshPhysicalMaterial({color:0x17152b,emissive:0x2d1d68,emissiveIntensity:.45,metalness:.8,roughness:.2,transparent:true,opacity:.9});
  const chips = [];
  [[-4.6,2.2,1],[4.7,1.7,-.5],[3.7,-2.8,.8],[-3.8,-2.3,-1]].forEach((p,i)=>{
    const chip = new THREE.Mesh(chipGeometry,chipMaterial);
    chip.position.set(...p); chip.rotation.set(.45*i,.65*i,.3*i);
    chip.userData.base=chip.position.clone();
    chips.push(chip); group.add(chip);
  });

  scene.add(new THREE.PointLight(0x8b5cf6,18,30));
  const blueLight = new THREE.PointLight(0x22d3ee,14,25); blueLight.position.set(-5,-2,6); scene.add(blueLight);
  scene.add(new THREE.AmbientLight(0x34346a,.7));

  let mouseX=0,mouseY=0;
  if(!isCoarse){
    canvas.addEventListener("pointermove",event=>{
      const rect=canvas.getBoundingClientRect();
      mouseX=((event.clientX-rect.left)/rect.width-.5)*.32;
      mouseY=((event.clientY-rect.top)/rect.height-.5)*.22;
    });
  }

  let width=0,height=0;
  function resize(){
    const rect=canvas.getBoundingClientRect();
    if(rect.width===width&&rect.height===height)return;
    width=rect.width;height=rect.height;
    renderer.setSize(width,height,false);
    camera.aspect=width/height;
    camera.updateProjectionMatrix();
  }
  const clock=new THREE.Clock();
  let frameId;
  function animate(){
    const t=clock.getElapsedTime();
    if(!reduceMotion){
      group.rotation.y+=.0018;
      group.rotation.x+=((mouseY-group.rotation.x)*.018);
      group.rotation.y+=((mouseX-group.rotation.y)*.012);
      sphere.rotation.y=-t*.11; sphere.rotation.z=t*.035;
      core.rotation.y=t*.08;
      particles.rotation.y=t*.018;
      chips.forEach((chip,i)=>{
        chip.position.y=chip.userData.base.y+Math.sin(t*.7+i)*.22;
        chip.rotation.x+=.002*(i%2?1:-1);
        chip.rotation.y+=.003;
      });
    }
    resize();
    renderer.render(scene,camera);
    frameId=requestAnimationFrame(animate);
  }
  resize(); animate();
  window.addEventListener("beforeunload",()=>{
    cancelAnimationFrame(frameId);
    renderer.dispose(); sphereGeometry.dispose(); sphereMaterial.dispose(); lineGeometry.dispose();
  },{once:true});
}

function createTechScene(){
  const canvas=document.getElementById("tech-canvas");
  if(!canvas)return;
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(38,1,.1,100); camera.position.z=10;
  const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:"high-performance"});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.5)); renderer.setClearColor(0x000000,0);
  const group=new THREE.Group(); scene.add(group);
  const nodePositions=[];
  const nodeGeometry=new THREE.SphereGeometry(.13,10,10);
  const nodeMaterial=new THREE.MeshBasicMaterial({color:0x22d3ee});
  for(let i=0;i<6;i++){
    const angle=i/6*Math.PI*2;
    const pos=new THREE.Vector3(Math.cos(angle)*3.35,Math.sin(angle)*3.35,Math.sin(angle*2)*.45);
    nodePositions.push(pos);
    const node=new THREE.Mesh(nodeGeometry,nodeMaterial); node.position.copy(pos); group.add(node);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(.28,.012,6,32),new THREE.MeshBasicMaterial({color:0x8b5cf6,transparent:true,opacity:.7}));
    ring.position.copy(pos); ring.lookAt(camera.position); group.add(ring);
  }
  const linePositions=[];
  nodePositions.forEach((pos,i)=>{linePositions.push(0,0,0,...pos.toArray());if(i>0){linePositions.push(...nodePositions[i-1].toArray(),...pos.toArray())}});
  const lineGeometry=new THREE.BufferGeometry(); lineGeometry.setAttribute("position",new THREE.Float32BufferAttribute(linePositions,3));
  group.add(new THREE.LineSegments(lineGeometry,new THREE.LineBasicMaterial({color:0x3b82f6,transparent:true,opacity:.32})));
  let w=0,h=0;
  function resize(){const r=canvas.getBoundingClientRect();if(r.width===w&&r.height===h)return;w=r.width;h=r.height;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
  function animate(){resize();if(!reduceMotion)group.rotation.z+=.001;renderer.render(scene,camera);requestAnimationFrame(animate)}
  animate();
}

createHeroScene();
createTechScene();
