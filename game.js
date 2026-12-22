import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const $=s=>document.querySelector(s), mount=$('#game');
const scene=new THREE.Scene();scene.background=new THREE.Color(0x91cddd);scene.fog=new THREE.Fog(0x91cddd,38,100);
const camera=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,180);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;mount.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xdaf7ff,0x46543c,2.1));
const sun=new THREE.DirectionalLight(0xffedc6,2.5);sun.position.set(-18,30,14);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-40;sun.shadow.camera.right=40;sun.shadow.camera.top=40;sun.shadow.camera.bottom=-40;scene.add(sun);
const mat=(c,r=.85,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
const groundMat=mat(0x57965a), sandMat=mat(0xc5ad75), woodMat=mat(0x765039), leafMats=[mat(0x246747),mat(0x2d7950),mat(0x397e4c)];
const island=new THREE.Mesh(new THREE.CylinderGeometry(38,38,2.5,72),groundMat);island.position.y=-1.25;island.receiveShadow=true;scene.add(island);
const rim=new THREE.Mesh(new THREE.CylinderGeometry(38.5,36.8,2.2,72),mat(0x66503b));rim.position.y=-2.7;scene.add(rim);
const water=new THREE.Mesh(new THREE.CircleGeometry(120,80),mat(0x247d9b,.35));water.rotation.x=-Math.PI/2;water.position.y=-3.85;scene.add(water);
const beach=new THREE.Mesh(new THREE.RingGeometry(31,36,72),sandMat);beach.rotation.x=-Math.PI/2;beach.position.y=.02;scene.add(beach);
const sunBall=new THREE.Mesh(new THREE.SphereGeometry(3,20,16),new THREE.MeshBasicMaterial({color:0xffe6a1}));sunBall.position.set(-35,34,-65);scene.add(sunBall);
function shadow(mesh){mesh.castShadow=true;mesh.receiveShadow=true;return mesh}
function tree(x,z,s=1){const g=new THREE.Group();const trunk=shadow(new THREE.Mesh(new THREE.CylinderGeometry(.16*s,.24*s,1.55*s,7),woodMat));trunk.position.y=.78*s;g.add(trunk);for(let j=0;j<3;j++){const crown=shadow(new THREE.Mesh(new THREE.ConeGeometry((1.05-j*.12)*s,2.2*s,7),leafMats[(j+Math.floor(x))%3<0?0:(j+Math.floor(x))%3]));crown.position.y=(1.8+j*.55)*s;g.add(crown)}g.position.set(x,0,z);scene.add(g)}
function rock(x,z,s){const o=shadow(new THREE.Mesh(new THREE.DodecahedronGeometry(s,1),mat(0x778781)));o.position.set(x,s*.45,z);o.rotation.set(Math.random(),Math.random(),Math.random());scene.add(o)}
for(let i=0;i<48;i++){const a=i*2.399,r=13+(i%8)*2.7;tree(Math.cos(a)*r,Math.sin(a)*r,.65+(i%5)*.12)}
for(let i=0;i<24;i++){const a=i*2.11,r=5+(i%6)*5;rock(Math.cos(a)*r,Math.sin(a)*r,.35+(i%4)*.16)}
// A small abandoned research shelter gives the island a landmark.
const hut=new THREE.Group();const walls=shadow(new THREE.Mesh(new THREE.BoxGeometry(4,2.2,3.2),mat(0x98734d)));walls.position.y=1.1;hut.add(walls);
const roof=shadow(new THREE.Mesh(new THREE.ConeGeometry(3.2,1.7,4),mat(0x354d59)));roof.rotation.y=Math.PI/4;roof.position.y=3;hut.add(roof);
const door=new THREE.Mesh(new THREE.BoxGeometry(.8,1.5,.08),mat(0x45352c));door.position.set(0,.75,-1.65);hut.add(door);hut.position.set(-19,0,-17);scene.add(hut);
// Player: explorer body, head, visor, backpack and ground ring.
const player=new THREE.Group();scene.add(player);
const suit=mat(0xe2a63a), dark=mat(0x233b4c), skin=mat(0xc98d63), glow= new THREE.MeshBasicMaterial({color:0x5cecff});
const torso=shadow(new THREE.Mesh(new THREE.CapsuleGeometry(.43,.65,5,10),suit));torso.position.y=1.15;player.add(torso);
const head=shadow(new THREE.Mesh(new THREE.SphereGeometry(.34,16,12),skin));head.position.y=1.95;player.add(head);
const visor=new THREE.Mesh(new THREE.BoxGeometry(.5,.15,.12),mat(0x16354b,.22,.3));visor.position.set(0,2,-.29);player.add(visor);
const pack=shadow(new THREE.Mesh(new THREE.BoxGeometry(.58,.72,.28),dark));pack.position.set(0,1.25,.48);player.add(pack);
const armMat=mat(0xd89b38);for(const side of [-1,1]){const arm=shadow(new THREE.Mesh(new THREE.CapsuleGeometry(.12,.48,4,7),armMat));arm.position.set(side*.53,1.2,0);arm.rotation.z=side*.18;player.add(arm);const boot=shadow(new THREE.Mesh(new THREE.BoxGeometry(.25,.25,.4),dark));boot.position.set(side*.22,.18,-.03);player.add(boot)}
const ring=new THREE.Mesh(new THREE.TorusGeometry(.75,.045,8,40),new THREE.MeshBasicMaterial({color:0xf7d35c}));ring.rotation.x=Math.PI/2;ring.position.y=.07;player.add(ring);
const aura=new THREE.Mesh(new THREE.CircleGeometry(.9,32),new THREE.MeshBasicMaterial({color:0x4bd9ed,transparent:true,opacity:.1,side:THREE.DoubleSide}));aura.rotation.x=-Math.PI/2;aura.position.y=.035;player.add(aura);
player.position.set(0,0,0);
// Crystals and robot sentries.
const crystals=[],crystalMat=new THREE.MeshStandardMaterial({color:0x75f5ff,emissive:0x19aabd,emissiveIntensity:2,metalness:.25,roughness:.15});
function crystal(x,z){const g=new THREE.Group();const gem=new THREE.Mesh(new THREE.OctahedronGeometry(.55),crystalMat);gem.scale.set(.8,1.35,.8);shadow(gem);g.add(gem);const base=new THREE.Mesh(new THREE.TorusGeometry(.48,.035,8,24),new THREE.MeshBasicMaterial({color:0x9bffff}));base.rotation.x=Math.PI/2;base.position.y=-.35;g.add(base);g.position.set(x,.95,z);scene.add(g);crystals.push(g)}
[[-8,-5],[9,-7],[-12,9],[13,10],[2,17],[-2,-19],[20,-1],[-20,-4]].forEach(p=>crystal(...p));
const medkits=[];const medkitMat=new THREE.MeshStandardMaterial({color:0x42e28b,emissive:0x0b5428,emissiveIntensity:.7});
function medkit(x,z){const g=new THREE.Group();const box=new THREE.Mesh(new THREE.BoxGeometry(.7,.45,.55),medkitMat);box.position.y=.45;g.add(box);const bar1=new THREE.Mesh(new THREE.BoxGeometry(.42,.12,.08),new THREE.MeshBasicMaterial({color:0xffffff}));bar1.position.set(0,.47,-.29);g.add(bar1);const bar2=new THREE.Mesh(new THREE.BoxGeometry(.12,.32,.08),new THREE.MeshBasicMaterial({color:0xffffff}));bar2.position.set(0,.47,-.29);g.add(bar2);g.position.set(x,0,z);scene.add(g);medkits.push(g)}
[[-24,-13],[18,-18],[-4,25],[24,8]].forEach(p=>medkit(...p));
const enemies=[];
const bolts=[];let eliminated=0,lastShot=0,selectedWeapon='blaster',weaponLevel=1,medkitCount=0;
const weaponStats={blaster:{cooldown:420,damage:1,speed:19,color:0x66edff,life:1.5},rapid:{cooldown:170,damage:1,speed:23,color:0x8cff9b,life:1.25},heavy:{cooldown:850,damage:2,speed:15,color:0xffbd62,life:1.8}};
const boltMat=new THREE.MeshBasicMaterial({color:0x66edff});
function fireBlaster(){const now=performance.now();if(!running||ended||now-lastShot<Math.max(100,weaponStats[selectedWeapon].cooldown-(weaponLevel-1)*25))return;lastShot=now;
 const stats=weaponStats[selectedWeapon];const dir=new THREE.Vector3(Math.sin(player.rotation.y),0,Math.cos(player.rotation.y)).normalize();
 const mesh=new THREE.Mesh(new THREE.SphereGeometry(selectedWeapon==='heavy'?.25:.16,8,8),new THREE.MeshBasicMaterial({color:stats.color}));mesh.position.copy(player.position).add(new THREE.Vector3(0,1.35,0)).addScaledVector(dir,.9);scene.add(mesh);bolts.push({mesh,dir,life:stats.life,speed:stats.speed,damage:stats.damage+Math.floor((weaponLevel-1)/2)});
}

function enemy(x,z){const g=new THREE.Group();const shell=shadow(new THREE.Mesh(new THREE.BoxGeometry(.85,1.05,.7),mat(0x596c83,.38,.45)));shell.position.y=.9;g.add(shell);const dome=shadow(new THREE.Mesh(new THREE.SphereGeometry(.35,12,10),mat(0x71889a,.35,.5)));dome.scale.y=.55;dome.position.y=1.55;g.add(dome);const eye=new THREE.Mesh(new THREE.BoxGeometry(.48,.13,.08),new THREE.MeshBasicMaterial({color:0xff553d}));eye.position.set(0,1.05,-.39);g.add(eye);for(const dx of [-.25,.25]){const leg=shadow(new THREE.Mesh(new THREE.CylinderGeometry(.09,.12,.5,7),mat(0x26394d)));leg.position.set(dx,.28,0);g.add(leg)}g.position.set(x,0,z);g.userData={home:new THREE.Vector3(x,0,z),stunned:0,lastHit:0,phase:Math.random()*5,hp:2+Math.floor(Math.random()*2)};scene.add(g);enemies.push(g)}
[[-15,-12],[15,3],[-3,22],[23,15],[-22,3]].forEach(p=>enemy(...p));
let health=100,count=0,seconds=0,running=false,ended=false,paused=false,last=performance.now(),pulseUntil=0,dashReady=0,damageFlash=0;
let selectedSkin='gold';
const skins={gold:0xe2a63a,forest:0x4f9b68,ice:0x65c9e8};
const bestKey='mican-survival-best';
function refreshBest(){const best=Number(localStorage.getItem(bestKey)||0);$('#best-time').textContent=`BEST SURVIVAL: ${best}s`}
function selectSkin(name){selectedSkin=name;suit.color.setHex(skins[name]);document.querySelectorAll('.skin-choice').forEach(b=>b.classList.toggle('selected',b.dataset.skin===name))}
document.querySelectorAll('.skin-choice').forEach(b=>b.addEventListener('click',()=>selectSkin(b.dataset.skin)));
refreshBest();
const keys={},held={up:false,down:false,left:false,right:false};
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.code==='Space'){e.preventDefault();pulse()}if(e.key.toLowerCase()==='shift')dash();if(e.key.toLowerCase()==='f')fireBlaster()});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
document.querySelectorAll('[data-dir]').forEach(b=>{const d=b.dataset.dir;const on=e=>{e.preventDefault();held[d]=true},off=e=>{e.preventDefault();held[d]=false};b.addEventListener('pointerdown',on);['pointerup','pointercancel','pointerleave'].forEach(n=>b.addEventListener(n,off))});
function pulse(){if(!running||ended||performance.now()<pulseUntil+500)return;pulseUntil=performance.now()+650;for(const e of enemies)if(e.position.distanceTo(player.position)<5.5)e.userData.stunned=performance.now()+2600;$('#message').textContent='PULSE ACTIVATED — nearby sentries are stunned!'}
function dash(){const now=performance.now();if(!running||now<dashReady)return;dashReady=now+2200;const dir=new THREE.Vector3((keys.d||keys.arrowright||held.right?1:0)-(keys.a||keys.arrowleft||held.left?1:0),0,(keys.s||keys.arrowdown||held.down?1:0)-(keys.w||keys.arrowup||held.up?1:0));if(dir.lengthSq())player.position.addScaledVector(dir.normalize(),4.5);clampIsland();$('#message').textContent='QUICK DASH!'}
$('#pulse').addEventListener('pointerdown',pulse);$('#dash').addEventListener('pointerdown',dash);$('#fire').addEventListener('pointerdown',fireBlaster);
document.querySelectorAll('[data-weapon]').forEach(b=>b.addEventListener('click',()=>{selectedWeapon=b.dataset.weapon;document.querySelectorAll('[data-weapon]').forEach(x=>x.classList.toggle('selected',x===b));$('#weapon-tip').textContent=`${selectedWeapon.toUpperCase()} · Press F to fire`;}));
$('#upgrade').addEventListener('click',()=>{if(!running||count<3){$('#message').textContent='Collect 3 crystals during a run to upgrade your weapon.';return}if(weaponLevel>=5){$('#message').textContent='WEAPON LEVEL MAXED OUT!';return}count-=3;weaponLevel++;$('#crystals').textContent=count;$('#message').textContent=`WEAPON UPGRADED · LEVEL ${weaponLevel}`;});
function useMedkit(){if(!running||ended||medkitCount<1||health>=100)return;medkitCount--;health=Math.min(100,health+35);$('#health').textContent=health;$('#medkits').textContent=medkitCount;$('#medkit-count').textContent=medkitCount;$('#message').textContent='MEDKIT USED — health restored.'}
$('#use-medkit').addEventListener('click',useMedkit);addEventListener('keydown',e=>{if(e.key.toLowerCase()==='e')useMedkit()});
function finish(win){ended=true;running=false;const oldBest=Number(localStorage.getItem(bestKey)||0);if(Math.floor(seconds)>oldBest)localStorage.setItem(bestKey,String(Math.floor(seconds)));refreshBest();$('#end-title').textContent=win?'ISLAND SECURED!':'MISSION ENDED';$('#end-copy').textContent=`You collected ${count} crystals and survived ${seconds|0} seconds.`;$('#end-screen').classList.remove('hidden')}
function pauseGame(){if(!running||ended)return;paused=true;running=false;$('#pause-screen').classList.remove('hidden')}
function resumeGame(){if(ended)return;paused=false;running=true;last=performance.now();$('#pause-screen').classList.add('hidden')}
$('#pause').addEventListener('click',pauseGame);$('#resume').addEventListener('click',resumeGame);
function start(){paused=false;health=100;count=0;seconds=0;medkitCount=0;weaponLevel=1;eliminated=0;$('#medkits').textContent='0';$('#medkit-count').textContent='0';$('#bots').textContent='0';ended=false;running=true;player.position.set(0,0,0);crystals.forEach(c=>c.visible=true);medkits.forEach(m=>m.visible=true);bolts.forEach(b=>scene.remove(b.mesh));bolts.length=0;enemies.forEach(e=>{e.position.copy(e.userData.home);e.userData.stunned=0;e.userData.lastHit=0;e.userData.hp=2+Math.floor(Math.random()*2);e.visible=true});$('#health').textContent=health;$('#crystals').textContent=count;$('#time').textContent=0;$('#start-screen').classList.add('hidden');$('#end-screen').classList.add('hidden');$('#pause-screen').classList.add('hidden');weaponLevel=1;selectedWeapon='blaster';document.querySelectorAll('.weapon-choice').forEach(b=>b.classList.toggle('selected',b.dataset.weapon==='blaster'));$('#weapon-tip').textContent='BLASTER · Press F to fire';$('#mission').textContent='MISSION: Collect 5 energy crystals. Survive for 45 seconds.';$('#message').textContent='Find the glowing crystals. Use PULSE when sentries get close.';selectSkin(selectedSkin)}
$('#start').onclick=start;$('#restart').onclick=start;
function clampIsland(){const d=Math.hypot(player.position.x,player.position.z);if(d>31){player.position.x*=31/d;player.position.z*=31/d}}
function update(dt,now){if(!running)return;seconds+=dt;
 const x=(keys.d||keys.arrowright||held.right?1:0)-(keys.a||keys.arrowleft||held.left?1:0),z=(keys.s||keys.arrowdown||held.down?1:0)-(keys.w||keys.arrowup||held.up?1:0),v=new THREE.Vector3(x,0,z);
 if(v.lengthSq()){v.normalize();player.position.addScaledVector(v,dt*7.8);player.rotation.y=Math.atan2(v.x,v.z);torso.position.y=1.15+Math.sin(now*.012)*.035}
 clampIsland();ring.rotation.z+=dt*.4;
 crystals.forEach(c=>{if(!c.visible)return;c.rotation.y+=dt*1.35;c.position.y=.95+Math.sin(now*.002+c.position.x)*.16;if(c.position.distanceTo(player.position)<1.55){c.visible=false;count++;$('#crystals').textContent=count;$('#message').textContent='Energy crystal secured!';if(count>=5)$('#mission').textContent='MISSION: 5 crystals collected — survive until the timer reaches 45 seconds.'}});
 medkits.forEach(m=>{if(!m.visible)return;m.rotation.y+=dt*.8;if(m.position.distanceTo(player.position)<1.5){m.visible=false;medkitCount++;$('#medkits').textContent=medkitCount;$('#medkit-count').textContent=medkitCount;$('#message').textContent='MEDKIT COLLECTED — press E or tap USE KIT.'}});
 for(let i=bolts.length-1;i>=0;i--){const b=bolts[i];b.mesh.position.addScaledVector(b.dir,dt*b.speed);b.life-=dt;let hit=false;for(const e of enemies){if(e.visible&&b.mesh.position.distanceTo(new THREE.Vector3(e.position.x,e.position.y+1,e.position.z))<1.05){e.userData.hp-=b.damage;hit=true;if(e.userData.hp<=0){e.visible=false;eliminated++;$('#bots').textContent=eliminated;$('#message').textContent='Sentry disabled!';}else{$('#message').textContent='Sentry damaged!';}break}}if(hit||b.life<=0||Math.hypot(b.mesh.position.x,b.mesh.position.z)>38){scene.remove(b.mesh);bolts.splice(i,1)}}
 for(const e of enemies){if(!e.visible)continue;const d=e.position.distanceTo(player.position);if(now<e.userData.stunned){e.rotation.y+=dt*4;continue}if(d>1.4){const target=d<18?player.position:e.userData.home;const dx=target.x-e.position.x,dz=target.z-e.position.z,len=Math.hypot(dx,dz)||1;e.position.x+=dx/len*dt*(d<18?2.3:1);e.position.z+=dz/len*dt*(d<18?2.3:1);e.rotation.y=Math.atan2(dx,dz)}else if(now-e.userData.lastHit>1050){health=Math.max(0,health-7);e.userData.lastHit=now;$('#health').textContent=health;$('#message').textContent='A sentry hit you! Use PULSE or DASH to escape.';if(health<=0)finish(false)}}
 if(count>=5&&seconds>=45)finish(true);
}
function animate(now){requestAnimationFrame(animate);const dt=Math.min((now-last)/1000,.04);last=now;update(dt,now);const desired=new THREE.Vector3(player.position.x,player.position.y+10.5,player.position.z+14.5);camera.position.lerp(desired,.075);camera.lookAt(player.position.x,.7,player.position.z);if(running)$('#time').textContent=Math.floor(seconds);renderer.render(scene,camera)}
requestAnimationFrame(animate);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
