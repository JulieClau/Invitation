/*
====================================================
 Mission Spéciale - Jujutsu Kaisen
 script_part1.js
 Partie 1 : Initialisation et effets principaux
====================================================
*/

const $ = (s)=>document.querySelector(s);
const $$ = (s)=>document.querySelectorAll(s);

const loader = $("#loader");
const music = $("#music");
const magicSound = $("#magicSound");
const flashSound = $("#flashSound");
const acceptBtn = $("#acceptMission");
const flash = $("#flash");
const mission = $("#mission");
const transition = $("#transition");
const energyRing = $("#energyRing");
const canvas = $("#particles");
const ctx = canvas.getContext("2d");

let started = false;

/* ---------------- Canvas ---------------- */

function resizeCanvas(){
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}
addEventListener("resize", resizeCanvas);
resizeCanvas();

class Particle{
  constructor(){
    this.reset();
  }
  reset(){
    this.x = Math.random()*canvas.width;
    this.y = Math.random()*canvas.height;
    this.r = Math.random()*2+1;
    this.vx = (Math.random()-0.5)*0.3;
    this.vy = Math.random()*0.8+0.2;
    this.a = Math.random()*0.8+0.2;
  }
  update(){
    this.x += this.vx;
    this.y += this.vy;
    if(this.y>canvas.height+10){
      this.y=-10;
      this.x=Math.random()*canvas.width;
    }
  }
  draw(){
    ctx.beginPath();
    ctx.fillStyle=`rgba(180,120,255,${this.a})`;
    ctx.arc(this.x,this.y,this.r,0,Math.PI*2);
    ctx.fill();
  }
}

const particles = [];
for(let i=0;i<180;i++){
  particles.push(new Particle());
}

function animateParticles(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particles.forEach(p=>{
    p.update();
    p.draw();
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

/* ---------------- Loader ---------------- */

window.addEventListener("load",()=>{
  setTimeout(()=>{
    loader.style.opacity="0";
    loader.style.pointerEvents="none";
    setTimeout(()=>loader.remove(),900);
  },1800);
});

/* ---------------- Sons ---------------- */

function playSound(audio){
  if(!audio) return;
  audio.currentTime=0;
  audio.play().catch(()=>{});
}

/* ---------------- Éclairs ---------------- */

function createLightning(){
  const container=$("#lightningContainer");
  const bolt=document.createElement("div");
  bolt.className="lightning";
  bolt.style.left=Math.random()*100+"vw";
  bolt.style.top=Math.random()*70+"vh";
  bolt.style.transform=`rotate(${Math.random()*40-20}deg)`;
  container.appendChild(bolt);
  setTimeout(()=>bolt.remove(),250);
}

setInterval(()=>{
  if(started && Math.random()>0.55){
    createLightning();
  }
},1200);

/* ---------------- Explosion ---------------- */

function energyExplosion(x,y){
  for(let i=0;i<25;i++){
    const e=document.createElement("div");
    e.className="energyExplosion";
    e.style.left=x+"px";
    e.style.top=y+"px";
    document.body.appendChild(e);

    const angle=Math.random()*Math.PI*2;
    const dist=120+Math.random()*180;

    e.animate([
      {transform:"translate(0,0) scale(.2)",opacity:1},
      {
        transform:`translate(${Math.cos(angle)*dist}px,${Math.sin(angle)*dist}px) scale(2.5)`,
        opacity:0
      }
    ],{
      duration:1000,
      easing:"ease-out"
    });

    setTimeout(()=>e.remove(),1000);
  }
}

/* ---------------- Cartes ---------------- */

function revealCards(){
  $$(".card").forEach((card,index)=>{
    setTimeout(()=>{
      card.classList.add("show");
    },index*350);
  });
}

/* ---------------- Mission ---------------- */

function startMission(){

  if(started) return;
  started=true;

  playSound(music);
  playSound(magicSound);
  playSound(flashSound);

  flash.classList.add("active");
  document.body.classList.add("shake");
  energyRing.classList.add("active");

  const r=acceptBtn.getBoundingClientRect();

  energyExplosion(
    r.left+r.width/2,
    r.top+r.height/2
  );

  setTimeout(()=>{
    transition.style.opacity="1";
  },300);

  setTimeout(()=>{
    transition.style.opacity="0";
    mission.scrollIntoView({
      behavior:"smooth"
    });
    revealCards();
  },2400);

  setTimeout(()=>{
    flash.classList.remove("active");
    document.body.classList.remove("shake");
    energyRing.classList.remove("active");
  },1200);
}

acceptBtn?.addEventListener("click",startMission);

/* ---------------- Pluie d'énergie ---------------- */

function spawnEnergyParticle(){
  const p=document.createElement("div");
  p.className="energyParticle";
  p.style.left=Math.random()*100+"vw";
  p.style.animationDuration=(2+Math.random()*4)+"s";
  document.body.appendChild(p);
  setTimeout(()=>p.remove(),6000);
}

setInterval(()=>{
  if(started){
    for(let i=0;i<3;i++) spawnEnergyParticle();
  }
},250);

/* ---------------- Étoiles ---------------- */

for(let i=0;i<80;i++){
  const s=document.createElement("div");
  s.className="star";
  s.style.left=Math.random()*100+"vw";
  s.style.top=Math.random()*100+"vh";
  s.style.animationDelay=(Math.random()*4)+"s";
  document.body.appendChild(s);
}

/* --------- Fin Partie 1 --------- */


/* ====================================================
   DÉBUT DE LA PARTIE 2
==================================================== */

/*
====================================================
 Mission Spéciale - Jujutsu Kaisen
 script_part2.js
 Partie 2 : Effets avancés et cinématiques
====================================================
*/

const hero = document.getElementById("heroCharacter");
const aura = document.getElementById("purpleAura");

/* -------- Parallaxe -------- */

document.addEventListener("mousemove",(e)=>{
  const x=(e.clientX/window.innerWidth-0.5)*20;
  const y=(e.clientY/window.innerHeight-0.5)*20;

  if(hero){
    hero.style.transform=
      `translate(${x}px,${y}px)`;
  }

  if(aura){
    aura.style.transform=
      `translate(${x*2}px,${y*2}px)`;
  }
});

/* -------- Poussière magique -------- */

function spawnDust(){
  const d=document.createElement("div");
  d.className="magicDust";
  d.style.left=Math.random()*100+"vw";
  d.style.top=(60+Math.random()*40)+"vh";
  d.style.animationDuration=(5+Math.random()*5)+"s";
  document.body.appendChild(d);
  setTimeout(()=>d.remove(),10000);
}

setInterval(spawnDust,180);

/* -------- Ondes -------- */

function createWave(x,y){
  const w=document.createElement("div");
  w.className="wave";
  w.style.width="30px";
  w.style.height="30px";
  w.style.left=(x-15)+"px";
  w.style.top=(y-15)+"px";
  document.body.appendChild(w);
  setTimeout(()=>w.remove(),2000);
}

document.addEventListener("click",(e)=>{
  createWave(e.clientX,e.clientY);
});

/* -------- Domaine -------- */

function openDomain(){
  document.body.classList.add("domainOpen");

  for(let i=0;i<40;i++){
    setTimeout(()=>{
      const x=Math.random()*innerWidth;
      const y=Math.random()*innerHeight;
      createWave(x,y);
    },i*80);
  }

  setTimeout(()=>{
    document.body.classList.remove("domainOpen");
  },3200);
}

setTimeout(openDomain,5000);

/* -------- Flashs aléatoires -------- */

function randomFlash(){
  const f=document.getElementById("flash");
  if(!f) return;

  f.classList.add("active");
  setTimeout(()=>{
    f.classList.remove("active");
  },300);
}

setInterval(()=>{
  if(Math.random()>0.93){
    randomFlash();
  }
},2500);

/* -------- Musique -------- */

const music=document.getElementById("music");

document.addEventListener("visibilitychange",()=>{
  if(!music) return;

  if(document.hidden){
    music.pause();
  }else{
    music.play().catch(()=>{});
  }
});

/* -------- Halo personnage -------- */

if(hero){
  setInterval(()=>{
    hero.animate([
      {filter:"drop-shadow(0 0 20px #7b2cff)"},
      {filter:"drop-shadow(0 0 60px #d19cff)"},
      {filter:"drop-shadow(0 0 20px #7b2cff)"}
    ],{
      duration:3000
    });
  },3000);
}

/* -------- Optimisation -------- */

window.addEventListener("blur",()=>{
  console.log("Animations ralenties");
});

window.addEventListener("focus",()=>{
  console.log("Animations normales");
});

/* -------- Message final -------- */

console.log("%cMission spéciale prête !",
"color:#b66cff;font-size:18px;font-weight:bold");

/* -------- Fin Partie 2 -------- */
