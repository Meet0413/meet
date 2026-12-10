'use strict';
document.documentElement.classList.add('js');
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
$('#year').textContent = new Date().getFullYear();
const menu = $('.menu-toggle');
const links = $('#nav-links');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  links.classList.toggle('open', open);
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
$$('a', links).forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { setMenu(false); menu.focus(); }
});
document.addEventListener('pointerdown', event => { if (!event.target.closest('.nav')) setMenu(false); });
matchMedia('(min-width: 761px)').addEventListener('change', () => setMenu(false));
const filters = $$('.filters button');
const projects = $$('.project');
filters.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  let count = 0;
  projects.forEach(project => {
    project.hidden = filter !== 'all' && project.dataset.category !== filter;
    if (!project.hidden) { project.classList.add('visible'); count++; }
  });
  $('#filter-status').textContent = `${count} projects shown.`;
}));
const copy = $('#copy-email');
copy.addEventListener('click', async () => {
  try {
    if (!navigator.clipboard) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(copy.dataset.email);
    $('#copy-status').textContent = 'Email copied to clipboard.';
  } catch (_) { $('#copy-status').textContent = `Copy this address: ${copy.dataset.email}`; }
});
const motion = matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !motion.matches) {
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); reveal.unobserve(entry.target); } });
  }, { threshold: 0.08 });
  $$('.section-id,.split,.heading-row,.expert,.project,.company-layout,.contact-panel').forEach(el => { el.classList.add('reveal'); reveal.observe(el); });
  document.documentElement.classList.add('motion-ready');
  motion.addEventListener('change', event => { if(event.matches) { reveal.disconnect(); document.documentElement.classList.remove('motion-ready'); } });
}
const progress = $('.progress');
const navAnchors = $$('.nav-links a');
const sections = navAnchors.map(a => $(a.getAttribute('href'))).filter(Boolean);
let pending = false;
function updateScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? Math.min(1,Math.max(0,scrollY/max)) : 0})`;
  let current = '';
  sections.forEach(section => { if (section.getBoundingClientRect().top <= 150) current = section.id; });
  if (max > 0 && scrollY >= max - 3) current = 'contact';
  navAnchors.forEach(a => { if(a.hash === '#' + current) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current'); });
  pending = false;
}
addEventListener('scroll', () => { if (!pending) { pending = true; requestAnimationFrame(updateScroll); } }, {passive:true});
addEventListener('resize', updateScroll); updateScroll();
// Cinematic scroll chapter + pointer interactions, progressively enhanced.
(() => {
  const root = document.documentElement;
  const pause = $('.motion-toggle');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const story = $('.motion-story');
  const hero = $('.hero-art');
  const dot = $('.cursor-dot');
  const ring = $('.cursor-ring');
  const label = $('span', ring);
  let paused = false, pointerSeen = false, px = 0, py = 0, rx = 0, ry = 0, raf = 0;
  const clamp = v => Math.max(0, Math.min(1, v));
  const enabled = () => !paused && !motion.matches;
  function syncMotion() {
    root.classList.toggle('motion-live', enabled());
    root.classList.toggle('motion-paused', !enabled());
    pause.hidden = motion.matches;
    pause.setAttribute('aria-pressed', String(paused));
    pause.innerHTML = paused ? '<span aria-hidden="true">▶</span> Resume motion' : '<span aria-hidden="true">Ⅱ</span> Pause motion';
    if (!enabled()) { root.classList.remove('cursor-active'); pointerSeen = false; }
    schedule();
  }
  pause.addEventListener('click', () => { paused = !paused; syncMotion(); });
  motion.addEventListener('change', syncMotion);
  fine.addEventListener('change', () => { if (!fine.matches) { root.classList.remove('cursor-active'); pointerSeen = false; } });
  function cursorHide() { root.classList.remove('cursor-active'); pointerSeen = false; }
  function frame() {
    raf = 0;
    const r = story.getBoundingClientRect();
    const t = enabled() ? clamp(-r.top / Math.max(1, r.height - innerHeight)) : 0;
    story.style.setProperty('--story', t.toFixed(4));
    story.style.setProperty('--disc-y', `${-t * 115}px`);
    story.style.setProperty('--disc-scale', `${1 + t*.18}`);
    story.style.setProperty('--back-y', `${t * 48}px`);
    story.style.setProperty('--mid-y', `${t * 83}px`);
    story.style.setProperty('--front-y', `${t * 128}px`);
    story.style.setProperty('--text-y', `${-t * 72}px`);
    hero.style.setProperty('--hero-scroll', `${enabled() ? clamp(scrollY / Math.max(1,innerHeight)) * 120 : 0}px`);
    if (enabled() && pointerSeen && fine.matches) {
      const under = document.elementFromPoint(px,py);
      const link = under && under.closest('a,button');
      const projectLink = link && link.closest('.project');
      ring.classList.toggle('is-link', !!link && !projectLink);
      ring.classList.toggle('is-project', !!projectLink);
      label.textContent = projectLink ? 'OPEN ↗' : link ? '↗' : '';
      rx += (px-rx)*.19; ry += (py-ry)*.19;
      dot.style.transform = `translate3d(${px}px,${py}px,0) translate(-3px,-2px)`;
      ring.style.transform = `translate3d(${rx+22}px,${ry+22}px,0) translate(-50%,-50%)`;
      if (Math.abs(px-rx)+Math.abs(py-ry) > .3) schedule();
    }
  }
  function schedule() { if (!raf) raf = requestAnimationFrame(frame); }
  addEventListener('scroll', schedule, {passive:true}); addEventListener('resize', schedule, {passive:true});
  document.addEventListener('pointermove', e => {
    if (!enabled() || !fine.matches || e.pointerType !== 'mouse') {cursorHide(); return;}
    if (!pointerSeen) {rx=e.clientX; ry=e.clientY; pointerSeen=true;}
    px=e.clientX; py=e.clientY;
    const link=e.target.closest('a,button');
    // Only advertise a click on an actual actionable element.
    const projectLink=link && link.closest('.project');
    ring.classList.toggle('is-link', !!link && !projectLink);
    ring.classList.toggle('is-project', !!projectLink);
    label.textContent = projectLink ? 'OPEN ↗' : link ? '↗' : '';
    root.classList.add('cursor-active'); schedule();
  }, {passive:true});
  document.documentElement.addEventListener('pointerleave', cursorHide);
  addEventListener('blur', cursorHide); document.addEventListener('keydown', e=>{if(e.key==='Tab')cursorHide();});
  document.addEventListener('pointerdown', ()=>ring.classList.add('is-down'));
  document.addEventListener('pointerup', ()=>ring.classList.remove('is-down'));
  document.addEventListener('pointercancel', ()=>{ring.classList.remove('is-down');cursorHide();});
  hero.addEventListener('pointermove', e=>{
    if(!enabled()||!fine.matches)return;
    const b=hero.getBoundingClientRect();
    hero.style.setProperty('--px', `${(e.clientX-b.left-b.width/2)*.095}px`);
    hero.style.setProperty('--py', `${(e.clientY-b.top-b.height/2)*.095}px`);
  });
  hero.addEventListener('pointerleave', ()=>{hero.style.setProperty('--px','0px');hero.style.setProperty('--py','0px');});
  $$('.project-art').forEach(el=>{
    el.addEventListener('pointermove', e=>{if(!enabled()||!fine.matches)return;const b=el.getBoundingClientRect();el.style.setProperty('--tile-x',`${(e.clientX-b.left-b.width/2)*.06}px`);el.style.setProperty('--tile-y',`${(e.clientY-b.top-b.height/2)*.08}px`);});
    el.addEventListener('pointerleave',()=>{el.style.setProperty('--tile-x','0px');el.style.setProperty('--tile-y','0px');});
  });
  syncMotion();
})();
// Original real-time, software-rendered 3D torus knot. No CDN or WebGL required.
(() => {
  const canvas = $('#knot'), art = $('.hero-art');
  const ctx = canvas.getContext('2d'); if (!ctx) return;
  let w=0,h=0,ratio=1,phase=.35,px=0,py=0,tx=0,ty=0,visible=true,last=0,raf=0;
  const n=144,m=24,TAU=Math.PI*2;
  const add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), scale=(a,k)=>a.map(v=>v*k);
  const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0), norm=a=>scale(a,1/Math.hypot(...a)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const center=t=>[(1.25+.48*Math.cos(3*t))*Math.cos(2*t),(1.25+.48*Math.cos(3*t))*Math.sin(2*t),.55*Math.sin(3*t)];
  const mesh=[];
  for(let i=0;i<n;i++){
    const t=i/n*TAU,c=center(t),tangent=norm(sub(center(t+.001),center(t-.001))),normal=norm(cross(tangent,[0,0,1])),binormal=norm(cross(tangent,normal));
    mesh.push(Array.from({length:m},(_,j)=>{const a=j/m*TAU;const normal2=add(scale(normal,Math.cos(a)),scale(binormal,Math.sin(a)));return {p:add(c,scale(normal2,.30)),n:normal2};}));
  }
  function resize(){const b=art.getBoundingClientRect();ratio=Math.min(devicePixelRatio||1,1.5);w=b.width;h=b.height;canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);draw();}
  function draw(){if(!w||!h)return;ctx.clearRect(0,0,w,h);const angleX=.58+py*.55,angleY=phase*.58+px*.8,angleZ=phase*.19-.45;
    const ca=Math.cos(angleX),sa=Math.sin(angleX),cb=Math.cos(angleY),sb=Math.sin(angleY),cc=Math.cos(angleZ),sc=Math.sin(angleZ);
    const rot=([x,y,z])=>{let y1=y*ca-z*sa,z1=y*sa+z*ca,x2=x*cb+z1*sb,z2=-x*sb+z1*cb;return [x2*cc-y1*sc,x2*sc+y1*cc,z2];};
    const size=Math.min(w,h)*.221;const project=p=>{let f=5/(5-p[2]);return [w*.5+p[0]*size*f,h*.5+p[1]*size*f,p[2]]};
    const transformed=mesh.map(r=>r.map(v=>({p:project(rot(v.p)),n:rot(v.n)})));
    const faces=[];const light=norm([-.55,-.65,1]),half=norm(add(light,[0,0,1]));
    for(let i=0;i<n;i++)for(let j=0;j<m;j++){
      const a=transformed[i][j],b=transformed[(i+1)%n][j],c=transformed[(i+1)%n][(j+1)%m],d=transformed[i][(j+1)%m];
      const normal=norm(add(add(a.n,b.n),add(c.n,d.n)));if(normal[2]<-.13)continue;
      const diffuse=Math.max(0,dot(normal,light)),spec=Math.pow(Math.max(0,dot(normal,half)),15),rim=Math.pow(1-Math.max(0,normal[2]),2);
      const hue=250+40*Math.sin(i/n*TAU*2+phase*.5)+20*Math.sin(j/m*TAU);
      const brightness=Math.min(94,30+diffuse*37+spec*31+rim*12);
      faces.push({p:[a.p,b.p,c.p,d.p],z:(a.p[2]+b.p[2]+c.p[2]+d.p[2])/4,color:`hsl(${hue},${77+spec*12}%,${brightness}%)`});
    }
    faces.sort((a,b)=>a.z-b.z);for(const f of faces){ctx.beginPath();ctx.moveTo(f.p[0][0],f.p[0][1]);for(let i=1;i<4;i++)ctx.lineTo(f.p[i][0],f.p[i][1]);ctx.closePath();ctx.fillStyle=f.color;ctx.strokeStyle=f.color;ctx.lineWidth=.75;ctx.fill();ctx.stroke();}
  }
  const active=()=>!motion.matches&&!document.documentElement.classList.contains('motion-paused')&&visible&&!document.hidden;
  function tick(now){raf=0;if(!active())return;if(now-last>=40){phase+=Math.min(100,now-last||40)*.00045;last=now;px+=(tx-px)*.08;py+=(ty-py)*.08;draw();}schedule();}
  function schedule(){if(active()&&!raf)raf=requestAnimationFrame(tick);}
  art.addEventListener('pointermove',e=>{const b=art.getBoundingClientRect();tx=(e.clientX-b.left)/b.width-.5;ty=(e.clientY-b.top)/b.height-.5;},{passive:true});
  art.addEventListener('pointerleave',()=>{tx=ty=0;});
  if('ResizeObserver'in window)new ResizeObserver(resize).observe(art);else addEventListener('resize',resize);
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{visible=es[0].isIntersecting;schedule();}).observe(art);
  $('.motion-toggle').addEventListener('click',schedule);motion.addEventListener('change',schedule);document.addEventListener('visibilitychange',schedule);
  resize();art.classList.add('canvas-ready');schedule();
})();
