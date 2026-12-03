(() => {
 const $=id=>document.getElementById(id), canvas=$("gameCanvas"),ctx=canvas.getContext("2d");
 let running=false,raf=0,keys={},player, bots=[],shots=[],last=0,score=0,superReady=0;
 const mapSelect=$("mapSelect"),modeSelect=$("modeSelect"),fighterSelect=$("fighterSelect");
 window.FIGHTERS.forEach(f=>{fighterSelect.add(new Option(f.name,f.id));const card=document.createElement("article");card.className="fighter";card.innerHTML=`<div class="emoji">${f.emoji}</div><h3>${f.name}</h3><span class="tag">${f.rarity}</span><p>${f.description}</p><small>❤️ ${f.hp} · ⚔️ ${f.damage}</small>`;$("fighterGrid").append(card);});
 window.GAME_MAPS.forEach(m=>mapSelect.add(new Option(m.name,m.id)));
 window.GAME_MODES.forEach(m=>modeSelect.add(new Option(m.name,m.id)));
 function chosen(){return window.FIGHTERS.find(f=>f.id===fighterSelect.value)||window.FIGHTERS[0]}
 function map(){return window.GAME_MAPS.find(m=>m.id===mapSelect.value)||window.GAME_MAPS[0]}
 mapSelect.onchange=()=>{$("arenaTitle").textContent=map().name;draw();};
 function reset(){const f=chosen();player={x:450,y:260,r:17,hp:f.hp,maxHp:f.hp,speed:f.speed,damage:f.damage};bots=Array.from({length:4},(_,i)=>({x:140+(i%2)*620,y:130+Math.floor(i/2)*260,r:16,hp:70,maxHp:70,speed:1.1+Math.random()*.45,hit:0}));shots=[];score=0;superReady=0;}
 function blocked(x,y,r){return map().blocks.some(b=>x+r>b[0]&&x-r<b[0]+b[2]&&y+r>b[1]&&y-r<b[1]+b[3]);}
 function move(o,dx,dy){let nx=Math.max(o.r,Math.min(canvas.width-o.r,o.x+dx));if(!blocked(nx,o.y,o.r))o.x=nx;let ny=Math.max(o.r,Math.min(canvas.height-o.r,o.y+dy));if(!blocked(o.x,ny,o.r))o.y=ny;}
 function draw(){
  const m=map();ctx.fillStyle=m.ground;ctx.fillRect(0,0,900,520);
  ctx.globalAlpha=.13;ctx.strokeStyle="#18202b";for(let x=0;x<900;x+=40){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,520);ctx.stroke()}for(let y=0;y<520;y+=40){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(900,y);ctx.stroke()}ctx.globalAlpha=1;
  m.blocks.forEach((b,i)=>{ctx.fillStyle=m.wall;ctx.fillRect(...b);ctx.fillStyle=m.accent;ctx.fillRect(b[0]+5,b[1]+5,Math.max(8,b[2]-10),7);});
  shots.forEach(s=>{ctx.fillStyle="#ffe35b";ctx.beginPath();ctx.arc(s.x,s.y,5,0,Math.PI*2);ctx.fill();});
  bots.forEach((b,i)=>{if(b.hp<=0)return;ctx.fillStyle="#e85e70";ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,Math.PI*2);ctx.fill();ctx.fillStyle="#fff";ctx.fillRect(b.x-17,b.y-27,34,5);ctx.fillStyle="#62df85";ctx.fillRect(b.x-17,b.y-27,34*b.hp/b.maxHp,5);ctx.fillStyle="#fff";ctx.font="18px sans-serif";ctx.fillText(["🤖","🐀","👾","🍅"][i],b.x-12,b.y+6);});
  if(player){ctx.fillStyle="#5141b5";ctx.beginPath();ctx.arc(player.x,player.y,player.r,0,Math.PI*2);ctx.fill();ctx.font="25px sans-serif";ctx.fillText(chosen().emoji,player.x-13,player.y+8);ctx.fillStyle="#fff";ctx.fillRect(player.x-23,player.y-32,46,6);ctx.fillStyle="#62df85";ctx.fillRect(player.x-23,player.y-32,46*Math.max(0,player.hp/player.maxHp),6);}
  ctx.fillStyle="#fff";ctx.font="bold 17px Nunito, sans-serif";ctx.fillText("ELIMINACIONES: "+score,18,28);
 }
 function loop(t){if(!running)return;const dt=Math.min(32,t-last||16);last=t;const s=player.speed*dt/16;
  let dx=(keys.d?1:0)-(keys.a?1:0),dy=(keys.s?1:0)-(keys.w?1:0);if(dx&&dy){dx*=.707;dy*=.707;}move(player,dx*s,dy*s);
  bots.forEach(b=>{if(b.hp<=0)return;const vx=player.x-b.x,vy=player.y-b.y,d=Math.hypot(vx,vy)||1;if(d>30)move(b,vx/d*b.speed,vy/d*b.speed);if(d<player.r+b.r+3&&t-b.hit>600){player.hp-=8;b.hit=t;if(player.hp<=0){player.hp=player.maxHp;player.x=450;player.y=260;}}});
  shots.forEach(s=>{s.x+=s.vx;s.y+=s.vy;s.life--;bots.forEach(b=>{if(b.hp>0&&Math.hypot(s.x-b.x,s.y-b.y)<b.r+5){b.hp-=s.damage;s.life=0;if(b.hp<=0){score++;b.hp=b.maxHp;b.x=80+Math.random()*740;b.y=70+Math.random()*380;}}});});
  shots=shots.filter(s=>s.life>0&&s.x>0&&s.x<900&&s.y>0&&s.y<520);draw();raf=requestAnimationFrame(loop);
 }
 function start(){cancelAnimationFrame(raf);reset();running=true;last=0;$("gameStatus").textContent="¡Partida en curso! Eliminaciones: 0";$("startBtn").textContent="↻ REINICIAR";loop(performance.now());}
 $("startBtn").onclick=start;
 document.querySelectorAll(".nav").forEach(b=>b.onclick=()=>{document.querySelectorAll(".nav").forEach(n=>n.classList.toggle("active",n===b));document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+b.dataset.page));});
 window.addEventListener("keydown",e=>{const k=e.key.toLowerCase();if("wasd".includes(k)){keys[k]=true;e.preventDefault();}if(k===" "&&running&&player&&performance.now()>superReady){superReady=performance.now()+3000;bots.forEach(b=>{if(Math.hypot(b.x-player.x,b.y-player.y)<150)b.hp-=45;});}});
 window.addEventListener("keyup",e=>keys[e.key.toLowerCase()]=false);
 canvas.addEventListener("pointerdown",e=>{if(!running||!player)return;const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*900/r.width,y=(e.clientY-r.top)*520/r.height,d=Math.hypot(x-player.x,y-player.y)||1;shots.push({x:player.x,y:player.y,vx:(x-player.x)/d*7,vy:(y-player.y)/d*7,life:100,damage:player.damage});});
 document.querySelectorAll("[data-key]").forEach(b=>{const k=b.dataset.key;b.onpointerdown=e=>{e.preventDefault();keys[k]=true};["pointerup","pointerleave","pointercancel"].forEach(ev=>b.addEventListener(ev,()=>keys[k]=false));});
 draw();
})();
