// Typewriter animation for subtitle
const phrases = [
  "I’m driven by curiosity, systems thinking, and learning by building.",
  "Always building, learning, and helping teams work smarter.",
  "Passionate about coherence in tech, design, and systems."
];
const el = document.getElementById('typewriter');

let p = 0, i = 0, deleting = false;
const typeSpeed = 40;     // ms per character when typing
const deleteSpeed = 25;   // ms per character when deleting
const holdTime = 1200;    // pause when a phrase is complete

function tick(){
  const phrase = phrases[p % phrases.length];
  if(!deleting){
    i++;
    el.textContent = phrase.slice(0, i);
    if(i === phrase.length){
      deleting = true;
      setTimeout(tick, holdTime);
      return;
    }
    setTimeout(tick, typeSpeed);
  } else {
    i--;
    el.textContent = phrase.slice(0, i);
    if(i === 0){
      deleting = false;
      p++;
      setTimeout(tick, 200);
      return;
    }
    setTimeout(tick, deleteSpeed);
  }
}
tick();

// Simple floating dots background (unchanged)
const c = document.getElementById('bg');
const ctx = c.getContext('2d');
function resize(){ c.width = innerWidth; c.height = innerHeight }
addEventListener('resize', resize); resize();
const dots = Array.from({length:60}, () => ({
  x: Math.random()*c.width, y: Math.random()*c.height,
  r: Math.random()*2+0.6, vx:(Math.random()-0.5)*0.22, vy:(Math.random()-0.5)*0.22
}));
function loopBg(){
  ctx.clearRect(0,0,c.width,c.height);
  ctx.fillStyle = 'rgba(138,180,255,.7)';
  dots.forEach(d=>{
    d.x+=d.vx; d.y+=d.vy;
    if(d.x<0||d.x>c.width) d.vx*=-1;
    if(d.y<0||d.y>c.height) d.vy*=-1;
    ctx.beginPath(); ctx.arc(d.x,d.y,d.r,0,Math.PI*2); ctx.fill();
  });
  requestAnimationFrame(loopBg);
}
loopBg();
