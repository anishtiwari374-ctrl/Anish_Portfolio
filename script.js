// Mobile nav
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");

burger?.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

async function copyEmail(btn){
  const email = "anishtiwari374@gmail.com";
  try{
    await navigator.clipboard.writeText(email);
    const old = btn.textContent;
    btn.textContent = "Copied!";
    setTimeout(() => btn.textContent = old, 1200);
  }catch(e){ alert("Copy failed. Email: " + email); }
}

document.getElementById("copyEmail")?.addEventListener("click", (e)=>copyEmail(e.target));
document.getElementById("copyEmail2")?.addEventListener("click", (e)=>copyEmail(e.target));

document.getElementById("year").textContent = new Date().getFullYear();

// Reveal
const revealEls = document.querySelectorAll(".section, .hero, .timeline .t-item, .skills .skill-card, .certs .cert, .projects .project, .mini-cards .mini-card");
revealEls.forEach(el => el.classList.add("reveal"));
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){ entry.target.classList.add("show"); io.unobserve(entry.target); }
  });
},{threshold:0.12});
revealEls.forEach(el => io.observe(el));

// Progress bar
const bar = document.getElementById('progressBar');
function onScroll(){
  const h = document.documentElement;
  const sc = (h.scrollTop) / (h.scrollHeight - h.clientHeight);
  bar.style.width = Math.max(0, Math.min(1, sc)) * 100 + '%';
}
window.addEventListener('scroll', onScroll, {passive:true});
onScroll();

// Cursor glow
const glow = document.getElementById('cursorGlow');
let glowOn=false;
window.addEventListener('mousemove', (e)=>{
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
  if(!glowOn){ glow.style.opacity='1'; glowOn=true; }
});
window.addEventListener('mouseleave', ()=>{ glow.style.opacity='0'; glowOn=false; });

// Starfield
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
let w,h,stars;
function resize(){
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
  const count = Math.min(180, Math.floor((w*h)/18000));
  stars = Array.from({length:count}, ()=>({
    x: Math.random()*w, y: Math.random()*h,
    z: Math.random()*1 + 0.2,
    r: Math.random()*1.6 + 0.4,
    c: Math.random() < 0.6 ? 'rgba(55,230,255,.7)' : (Math.random()<0.5 ? 'rgba(154,92,255,.65)' : 'rgba(255,79,216,.6)')
  }));
}
window.addEventListener('resize', resize);
resize();
let t=0;
function draw(){
  t += 0.005;
  ctx.clearRect(0,0,w,h);
  for(const s of stars){
    s.y += s.z;
    s.x += Math.sin(t + s.y*0.002) * 0.18;
    if(s.y > h+10) s.y=-10;
    if(s.x > w+10) s.x=-10;
    if(s.x < -10) s.x=w+10;
    ctx.beginPath();
    ctx.fillStyle=s.c;
    ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
    ctx.fill();
  }
  requestAnimationFrame(draw);
}
draw();
