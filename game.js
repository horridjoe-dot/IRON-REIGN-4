import * as THREE from 'three';

const host=document.querySelector('#game');
const scene=new THREE.Scene(); scene.background=new THREE.Color(0x050a12); scene.fog=new THREE.Fog(0x050a12,28,115);
const camera=new THREE.PerspectiveCamera(72,innerWidth/innerHeight,.1,220);
const renderer=new THREE.WebGLRenderer({antialias:true}); renderer.setPixelRatio(Math.min(devicePixelRatio,1.7)); renderer.setSize(innerWidth,innerHeight); renderer.shadowMap.enabled=true; host.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0x9bdfff,0x111622,1.4));
const sun=new THREE.DirectionalLight(0x8bdfff,2.1);sun.position.set(-12,24,8);scene.add(sun);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(180,180),new THREE.MeshStandardMaterial({color:0x101b25,roughness:.9}));floor.rotation.x=-Math.PI/2;floor.position.y=-.08;scene.add(floor);
const grid=new THREE.GridHelper(180,90,0x14566a,0x102b3a);grid.position.y=-.04;scene.add(grid);
for(let i=0;i<42;i++){let h=2+Math.random()*11,w=2+Math.random()*5;let m=new THREE.Mesh(new THREE.BoxGeometry(w,h,w),new THREE.MeshStandardMaterial({color:0x172b38,metalness:.55,roughness:.7}));m.position.set((Math.random()-.5)*130,h/2,(Math.random()-.5)*130);scene.add(m);let lamp=new THREE.PointLight(0x0aaacb,1.3,9);lamp.position.set(m.position.x,h*.8,m.position.z);scene.add(lamp);}
const player=new THREE.Group();scene.add(player);player.position.set(0,0,0);
const bodyMat=new THREE.MeshStandardMaterial({color:0x253e50,metalness:.8,roughness:.3});
const glowMat=new THREE.MeshStandardMaterial({color:0x19d8ed,emissive:0x087d9b,emissiveIntensity:2});
const torso=new THREE.Mesh(new THREE.BoxGeometry(1.35,1.7,.8),bodyMat);torso.position.y=2.0;player.add(torso);
const head=new THREE.Mesh(new THREE.BoxGeometry(.65,.5,.6),bodyMat);head.position.set(0,3.08,-.02);player.add(head);
const visor=new THREE.Mesh(new THREE.BoxGeometry(.48,.12,.08),glowMat);visor.position.set(0,3.12,-.34);player.add(visor);
for(const s of [-1,1]){let leg=new THREE.Mesh(new THREE.BoxGeometry(.48,1.25,.55),bodyMat);leg.position.set(s*.38,.75,0);player.add(leg);let arm=new THREE.Mesh(new THREE.BoxGeometry(.42,1.15,.5),bodyMat);arm.position.set(s*.95,2.0,-.02);player.add(arm);}
const gun=new THREE.Mesh(new THREE.BoxGeometry(.25,.28,1.5),new THREE.MeshStandardMaterial({color:0x354e5c,metalness:.8}));gun.position.set(.95,1.85,-.85);player.add(gun);
const muzzle=new THREE.PointLight(0x22dfff,0,8);muzzle.position.set(.95,1.85,-1.7);player.add(muzzle);
const enemies=[],shots=[];let kills=0,hp=100,first=true,fireHeld=false,aimX=0,aimY=0,moveX=0,moveY=0,yaw=0,pitch=0,lastShot=0;
function makeEnemy(){const g=new THREE.Group();let mat=new THREE.MeshStandardMaterial({color:0x642b36,metalness:.65,roughness:.45});let core=new THREE.Mesh(new THREE.BoxGeometry(1.3,1.7,.85),mat);core.position.y=1.8;g.add(core);let eye=new THREE.Mesh(new THREE.BoxGeometry(.55,.14,.08),new THREE.MeshStandardMaterial({color:0xff4358,emissive:0x9e1025,emissiveIntensity:2}));eye.position.set(0,2.15,-.47);g.add(eye);for(let s of [-1,1]){let l=new THREE.Mesh(new THREE.BoxGeometry(.42,1.1,.5),mat);l.position.set(s*.38,.65,0);g.add(l)}g.position.set((Math.random()-.5)*42,0,-25-Math.random()*40);g.userData={hp:3,speed:1.1+Math.random()*.5,fire:Math.random()*3};scene.add(g);enemies.push(g);}
for(let i=0;i<8;i++)makeEnemy();
function shoot(){let dir=new THREE.Vector3(0,0,-1).applyEuler(new THREE.Euler(pitch,yaw,0,'YXZ')).normalize();let origin=player.position.clone().add(new THREE.Vector3(0,2.2,0));let b=new THREE.Mesh(new THREE.SphereGeometry(.14,8,8),new THREE.MeshBasicMaterial({color:0x4cecff}));b.position.copy(origin);scene.add(b);shots.push({mesh:b,dir,life:1.8});muzzle.intensity=5;setTimeout(()=>muzzle.intensity=0,80);}
function resetStick(el,kind){const knob=el.querySelector('.knob');let active=null;function update(e){let r=el.getBoundingClientRect(),x=e.clientX-(r.left+r.width/2),y=e.clientY-(r.top+r.height/2),len=Math.hypot(x,y),max=42;if(len>max){x=x/len*max;y=y/len*max}knob.style.transform=`translate(${x}px,${y}px)`;if(kind==='move'){moveX=x/max;moveY=y/max}else{aimX=x/max;aimY=y/max;}}el.addEventListener('pointerdown',e=>{active=e.pointerId;el.setPointerCapture(active);update(e)});el.addEventListener('pointermove',e=>{if(e.pointerId===active)update(e)});function end(e){if(e.pointerId!==active)return;active=null;knob.style.transform='';if(kind==='move')moveX=moveY=0;else aimX=aimY=0;}el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);}
resetStick(document.querySelector('#move'),'move');resetStick(document.querySelector('#aim'),'aim');
document.querySelector('#fire').addEventListener('pointerdown',e=>{e.preventDefault();fireHeld=true});['pointerup','pointercancel','pointerleave'].forEach(ev=>document.querySelector('#fire').addEventListener(ev,()=>fireHeld=false));
document.querySelector('#view').onclick=()=>{first=!first;document.querySelector('#view').textContent=first?'VIEW: 1ST':'VIEW: 3RD';};
const clock=new THREE.Clock();
function animate(){requestAnimationFrame(animate);let dt=Math.min(clock.getDelta(),.04);
 yaw-=aimX*dt*2.5;pitch=Math.max(-.65,Math.min(.65,pitch+aimY*dt*1.8));
 const forward=new THREE.Vector3(Math.sin(yaw),0,-Math.cos(yaw)),right=new THREE.Vector3(Math.cos(yaw),0,Math.sin(yaw));player.position.addScaledVector(forward,-moveY*dt*9);player.position.addScaledVector(right,moveX*dt*9);player.position.x=Math.max(-65,Math.min(65,player.position.x));player.position.z=Math.max(-65,Math.min(65,player.position.z));player.rotation.y=yaw;
 if(fireHeld&&performance.now()-lastShot>230){shoot();lastShot=performance.now();}
 const target=new THREE.Vector3();if(first){camera.position.copy(player.position).add(new THREE.Vector3(0,2.75,0));let look=forward.clone().applyAxisAngle(new THREE.Vector3(0,1,0),0);look.y=Math.sin(pitch);camera.lookAt(camera.position.clone().add(look));}else{let back=forward.clone().multiplyScalar(-7);camera.position.copy(player.position).add(back).add(new THREE.Vector3(0,5,0));target.copy(player.position).add(new THREE.Vector3(0,2,0)).add(forward.clone().multiplyScalar(5));camera.lookAt(target);}
 for(let i=enemies.length-1;i>=0;i--){let e=enemies[i],to=player.position.clone().sub(e.position);to.y=0;let d=to.length();if(d>5)e.position.addScaledVector(to.normalize(),e.userData.speed*dt);e.lookAt(player.position.x,0,player.position.z);e.userData.fire-=dt;if(e.userData.fire<0&&d<32){hp=Math.max(0,hp-3);e.userData.fire=1.8+Math.random()*1.5;document.querySelector('#hp').textContent=hp;document.querySelector('#healthfill').style.width=hp+'%';if(hp===0){hp=100;player.position.set(0,0,0)}}}
 for(let i=shots.length-1;i>=0;i--){let s=shots[i];s.mesh.position.addScaledVector(s.dir,dt*48);s.life-=dt;let hit=false;for(let j=enemies.length-1;j>=0;j--){if(s.mesh.position.distanceTo(enemies[j].position.clone().add(new THREE.Vector3(0,1.5,0)))<1.5){enemies[j].userData.hp--;hit=true;if(enemies[j].userData.hp<=0){scene.remove(enemies[j]);enemies.splice(j,1);kills++;document.querySelector('#kills').textContent=kills;makeEnemy()}break;}}if(hit||s.life<0){scene.remove(s.mesh);shots.splice(i,1)}}
 renderer.render(scene,camera);}
animate();addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
