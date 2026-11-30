const $ = id => document.getElementById(id), C = CONFIG;
$('forHer').textContent = 'for ' + C.herName;
$('title').textContent = C.title; $('skyTitle').textContent = C.title;
$('introText').textContent = C.introText;

/* twinkling background */
const cv = $('bg'), g = cv.getContext('2d'); let S = [];
function size(){ cv.width = innerWidth; cv.height = innerHeight;
  S = Array.from({length: Math.min(160, innerWidth/6)}, () => ({x:Math.random()*cv.width,y:Math.random()*cv.height,r:Math.random()*1.4+.3,p:Math.random()*6.3,s:Math.random()*.02+.005})); }
size(); addEventListener('resize', size);
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
(function draw(){ g.clearRect(0,0,cv.width,cv.height);
  S.forEach(s => { s.p += s.s; g.globalAlpha = .35 + .65*Math.abs(Math.sin(s.p)); g.fillStyle = '#fff'; g.beginPath(); g.arc(s.x,s.y,s.r,0,6.3); g.fill(); });
  if(!still) requestAnimationFrame(draw); })();

/* helpers */
function sparkle(x, y, n = 14){
  for(let i=0;i<n;i++){ const e=document.createElement('span'); e.className='fx'; e.textContent=['✦','✧','💗','✨'][i%4];
    e.style.left=x+'px'; e.style.top=y+'px'; e.style.fontSize=(12+Math.random()*16)+'px';
    e.style.setProperty('--dx',(Math.random()*240-120)+'px'); e.style.setProperty('--dy',(Math.random()*240-150)+'px');
    document.body.appendChild(e); setTimeout(()=>e.remove(),1700); } }
function shoot(){ const s=document.createElement('div'); s.className='shoot';
  s.style.left=(Math.random()*40)+'vw'; s.style.top=(Math.random()*30+5)+'vh'; document.body.appendChild(s); setTimeout(()=>s.remove(),1400); }
function openCard(t, p, extra){ $('cTitle').textContent=t; $('cText').textContent=p; $('cExtra').innerHTML=''; if(extra) $('cExtra').appendChild(extra); $('card').classList.add('open'); }
$('cClose').onclick = () => $('card').classList.remove('open');

/* intro */
$('begin').onclick = () => { $('intro').classList.add('gone'); shoot(); setTimeout(shoot,500); updateCount(); };

/* stars */
const found = new Set(), total = C.memories.length, starsEl = $('stars');
function updateCount(){
  if(found.size < total){ $('count').textContent = `${found.size} of ${total} stars found`; $('hint').textContent = 'Tap the glowing stars'; }
  else { $('count').textContent = 'Constellation complete 💞'; $('hint').textContent = C.herName + ' + ' + C.yourName; }
}
C.memories.forEach((m,i) => {
  const b = document.createElement('button'); b.className='star'; b.style.left=m.x+'%'; b.style.top=m.y+'%';
  b.innerHTML = `<span>Month ${i+1}</span>`; b.setAttribute('aria-label','Month '+(i+1));
  b.onclick = e => { openCard(m.title, m.text); if(!found.has(i)){ found.add(i); b.classList.add('found'); sparkle(e.clientX,e.clientY); updateCount(); if(found.size===total) setTimeout(complete,700); } };
  starsEl.appendChild(b);
});

/* constellation lines */
function complete(){
  $('card').classList.remove('open');
  const pts = [...C.memories, C.finalStar];
  $('lines').innerHTML = pts.slice(1).map((p,i) => `<path pathLength="1" d="M${pts[i].x} ${pts[i].y} L${p.x} ${p.y}" vector-effect="non-scaling-stroke"/>`).join('');
  $('lines').querySelectorAll('path').forEach(p => p.setAttribute('vector-effect','non-scaling-stroke'));
  requestAnimationFrame(() => $('lines').classList.add('on'));
  const f = document.createElement('button'); f.className='star final show'; f.style.left=C.finalStar.x+'%'; f.style.top=C.finalStar.y+'%';
  f.innerHTML = `<span style="color:var(--rose)">${C.finalStar.label}</span>`;
  f.onclick = openFinal; setTimeout(() => starsEl.appendChild(f), 1400);
  shoot(); setTimeout(shoot,400); updateCount();
}

function openFinal(){
  const d = Math.max(0, Date.now() - new Date(C.startDate+'T00:00:00')), box = document.createElement('div');
  box.innerHTML = `<div class="counter"><div><b>${Math.floor(d/864e5)}</b><small>days</small></div><div><b>${Math.floor(d/36e5)%24}</b><small>hours</small></div><div><b>${Math.floor(d/6e4)%60}</b><small>min</small></div></div>`;
  const yes = document.createElement('button'); yes.textContent = C.foreverButton; yes.style.marginRight='8px';
  yes.onclick = e => { $('cText').textContent = C.ending; yes.remove(); for(let i=0;i<5;i++) setTimeout(()=>{ sparkle(Math.random()*innerWidth, innerHeight*.5, 16); shoot(); }, i*300); };
  box.appendChild(yes);
  openCard('Dear ' + C.herName + ',', C.letter + '\n\n— ' + C.yourName, box);
}

/* wishes */
let bag = [];
$('wish').onclick = () => {
  if(!bag.length) bag = [...C.wishes].sort(() => Math.random()-.5);
  shoot(); const t = $('toast'); t.textContent = bag.pop(); t.classList.add('show');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 3200);
};
