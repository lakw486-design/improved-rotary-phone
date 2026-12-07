(()=>{
const PR=store.get("pr",{xp:0,lv:1,m:{}});
document.body.insertAdjacentHTML("beforeend",'<canvas id="mm" width="110" height="110" style="display:none;position:fixed;top:calc(52px + var(--sa));right:8px;width:100px;height:100px;border-radius:50%;border:3px solid #fff8;background:#0008;z-index:2;pointer-events:none"></canvas><div id="qs" class="hid" style="position:fixed;top:calc(42px + var(--sa));left:50%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;z-index:2;pointer-events:none"><div class="pill" id="mis" style="font-size:12px"></div><div class="pill hid" id="jobp" style="font-size:12px;background:#b8860bcc"></div></div>');
$("coins").insertAdjacentHTML("afterend",'<div class="pill" id="lvl"></div>');
const MS=[{id:"coin10",t:"🪙 Pegar 10 moedas",n:10,r:10},{id:"eat",t:"🍕 Comer algo",n:1,r:8},{id:"visit",t:"🚪 Entrar em 3 lugares",n:3,r:12},{id:"drive",t:"🚗 Dirigir 800 m",n:800,r:20},{id:"job",t:"🛵 Entregar 1 pizza",n:1,r:25},{id:"coin40",t:"🪙 Pegar 40 moedas",n:40,r:30}];
function xpAdd(n){PR.xp+=n;let need=PR.lv*40;while(PR.xp>=need){PR.xp-=need;PR.lv++;need=PR.lv*40;S.coins+=10;snd(520,.3,"triangle",.06,1040);say("⭐ Nível "+PR.lv+"! +10 🪙",2800)}store.set("pr",PR)}
function misUp(){const m=MS.find(x=>(PR.m[x.id]||0)<x.n);$("mis").textContent=m?"🎯 "+m.t+" "+Math.floor(PR.m[m.id]||0)+"/"+m.n:"🏆 Todas as missões feitas!"}
function prog(id,v=1){const m=MS.find(x=>x.id===id);if(!m||(PR.m[id]||0)>=m.n)return;PR.m[id]=Math.min(m.n,(PR.m[id]||0)+v);
 if(PR.m[id]>=m.n){snd(660,.4,"square",.05,1320);say("🎯 Missão cumprida! +"+m.r+" 🪙",3000);gain(m.r)}misUp();store.set("pr",PR)}
let job=null,bcn=null,mmF=0,acc=0,shown=0;
function startJob(){if(job){say("Termine a entrega atual! 🛵");return}const b=pick(DOORS.filter(x=>x.id!=="pizza"));job={b,t:100};
 bcn=new THREE.Mesh(CY(1.2,1.2,14,16),new THREE.MeshBasicMaterial({color:0xffe066,transparent:true,opacity:.35}));bcn.position.set(b.dx,7,b.dz);sc.add(bcn);$("jobp").classList.remove("hid")}
function endJob(){sc.remove(bcn);bcn=null;job=null;$("jobp").classList.add("hid")}
function updJob(dt){if(!job)return;job.t-=dt;bcn.material.opacity=.3+.15*Math.sin(T*6);$("jobp").textContent="🛵 "+job.b.n+" — "+Math.ceil(job.t)+"s";
 if(!inside&&Math.hypot(P.x-job.b.dx,P.z-job.b.dz)<4.5){const r=15+Math.ceil(job.t/5);endJob();gain(r);prog("job");say("🛵 Entrega feita! +"+r+" 🪙",3000);snd(880,.3,"square",.05,1320)}
 else if(job.t<=0){endJob();say("⏰ Tempo esgotado! Tente de novo na Pizzaria",3000)}}
const clouds=[];for(let i=0;i<10;i++){const c=add(BX(rnd(14,26),2,rnd(8,14)),0xffffff,rnd(-140,140),rnd(38,60),rnd(-110,110));c.castShadow=false;clouds.push(c)}
const mmc=$("mm"),mx=mmc.getContext("2d");
function mp(x,z){const dx=x-P.x,dz=z-P.z;return[55+(dx*Math.cos(cy)-dz*Math.sin(cy))*.9,55+(dx*Math.sin(cy)+dz*Math.cos(cy))*.9]}
function poly(p,col){mx.fillStyle=col;mx.beginPath();p.forEach(([x,z],i)=>{const[a,b]=mp(x,z);i?mx.lineTo(a,b):mx.moveTo(a,b)});mx.fill()}
function drawMM(){if(!S.playing)return;mmc.style.display=inside?"none":"block";if(inside)return;
 mx.clearRect(0,0,110,110);mx.save();mx.beginPath();mx.arc(55,55,55,0,7);mx.clip();mx.fillStyle="#3d7a3a";mx.fillRect(0,0,110,110);
 poly([[-95,-6],[95,-6],[95,6],[-95,6]],"#555");
 for(const b of DOORS)poly([[b.x-8,b.z-6],[b.x+8,b.z-6],[b.x+8,b.z+6],[b.x-8,b.z+6]],hex(b.c));
 mx.fillStyle="#ffd23f";for(const c of coins)if(c.on){const[a,b]=mp(c.g.position.x,c.g.position.z);mx.fillRect(a-1,b-1,3,3)}
 mx.fillStyle="#ff4d6d";for(const p of parked){const[a,b]=mp(p.g.position.x,p.g.position.z);mx.fillRect(a-2,b-2,5,5)}
 if(job){let[a,b]=mp(job.b.dx,job.b.dz);const d=Math.hypot(a-55,b-55);if(d>50){a=55+(a-55)/d*50;b=55+(b-55)/d*50}mx.fillStyle=T%1<.5?"#fff":"#ffe066";mx.beginPath();mx.arc(a,b,5,0,7);mx.fill()}
 mx.fillStyle="#fff";mx.beginPath();mx.moveTo(55,47);mx.lineTo(60,60);mx.lineTo(50,60);mx.fill();mx.restore()}
const _hud=hud;hud=function(){_hud();$("lvl").textContent="⭐ Nv "+PR.lv+" · "+PR.xp+"/"+PR.lv*40};
const _gain=gain;gain=function(n){_gain(n);xpAdd(n);if(n===1){prog("coin10");prog("coin40")}hud()};
const _eat=eat;eat=function(n){_eat(n);prog("eat")};
const _gi=goIn;goIn=function(b){_gi(b);prog("visit")};
const _dc=driveCar;driveCar=function(dt,ax,ay){const x=P.x,z=P.z;_dc(dt,ax,ay);acc+=Math.hypot(P.x-x,P.z-z);if(acc>=10){prog("drive",acc);acc=0}
 if(drv&&Math.abs(drv.vel)>1&&(drv.sn=(drv.sn||0)-dt)<=0){drv.sn=.14;snd(50+Math.abs(drv.vel)*7,.14,"sawtooth",.018)}};
const _p=ACT.pizza;ACT.pizza=function(c){_p(c);c.append(h("button",{className:"row",on:{click:()=>{startJob();closeSheet()}}},h("span",{textContent:"🛵 Trabalho: entregar pizza"}),h("b",{textContent:"grátis"})))};
const _u=updNPC;updNPC=function(dt){_u(dt);if(S.playing&&!shown){shown=1;$("qs").classList.remove("hid");$("mm").style.display="block";misUp()}
 updJob(dt);for(const c of clouds){c.position.x+=dt*2;if(c.position.x>150)c.position.x=-150}if(++mmF%3===0)drawMM()};
for(let i=0;i<4;i++)mkNPC("walk");spawnAI();spawnAI();
hud();misUp();window.UP={get job(){return job},PR,startJob,prog};
})();
