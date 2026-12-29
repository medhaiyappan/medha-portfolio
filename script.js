const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const view=$('#case');
const block=([k,v])=>{
 if(k==='i')return `<img src="assets/${v}.jpg" alt="Project artefact from ${v}">`;
 if(k==='w')return `<div class="g sw2">${v.map(c=>`<div style="background:${c};min-height:70px"><small>${c}</small></div>`).join('')}</div>`;
 return `<div class="g g-${k}">${v.map(x=>k==='f'?`<div>${x}</div>`:k==='s'?`<div><b>${x[0]}</b>${x[1]}</div>`:k==='m'?`<div><s>${x[0]}</s><b>→ ${x[1]}</b></div>`:`<div><b>${x[0]}</b>${x[1]}</div>`).join('')}</div>`;
};
P.forEach((d,i)=>{
 const b=document.createElement('a');b.className='folder';b.href='#case-'+d.k;b.style.setProperty('--c',d.c);
 b.innerHTML=`<span class="art"><i class="back"></i><i class="paper"><img src="./assets/${d.k}-cover.jpg" alt="${d.n} project preview" loading="lazy" onerror="this.onerror=null;this.src='./assets/${d.k==='wayfinder'?'x-way':d.k==='brown'?'x-impact':d.k==='learnsphere'?'x-paper':d.k==='erp'?'erp-s2':d.k==='atm'?'x-atm':d.k==='restaurant'?'x-wire':'x-lings'}.jpg'"></i><i class="front glass"><em>${d.meta.Role}</em></i><span class="project-open">Explore project <b>↗</b></span></span><b>${d.n}</b><small>${d.line}</small>`;
 const num=document.createElement('span');num.className='project-number';num.textContent=String(i+1).padStart(2,'0')+' / 07';b.querySelector('.art').append(num);
 $('#folders').append(b);
});
let savedY=0;
function route(){
 const i=P.findIndex(d=>location.hash==='#case-'+d.k),d=P[i];
 if(!d){if(!view.hidden){view.hidden=true;document.body.style.overflow='';scrollTo({top:savedY,behavior:'instant'})}return}
 if(view.hidden)savedY=scrollY;
 const next=P[(i+1)%P.length];
 view.style.setProperty('--violet',d.c);
 view.innerHTML=`<div class="case-inner"><a class="back-link" href="#work">← All selected work</a><header><span class="eyebrow">CASE STUDY / ${String(i+1).padStart(2,'0')}</span><h2>${d.n}</h2><p class="lead">${d.line}</p><dl>${Object.entries(d.meta).map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>${d.demo?`<a class="btn" target="_blank" rel="noopener" href="${d.demo}">Try the prototype ↗</a>`:''}<img class="shot" src="./assets/${d.k}-cover.jpg" alt="${d.n} project overview" onerror="this.onerror=null;this.src='./assets/${d.k==='wayfinder'?'x-way':d.k==='brown'?'x-impact':d.k==='learnsphere'?'x-paper':d.k==='erp'?'erp-s2':d.k==='atm'?'x-atm':d.k==='restaurant'?'x-wire':'x-lings'}.jpg'"></header><nav class="steps-nav">${d.steps.map((s,x)=>`<button data-x="${x}">${String(x+1).padStart(2,'0')} · ${s[0]}</button>`).join('')}</nav>${d.steps.map(([t,h,p,...g],x)=>`<article id="s${x}"><span>${String(x+1).padStart(2,'0')} · ${t}</span><h3>${h}</h3><p>${p}</p>${g.map(block).join('')}</article>`).join('')}<div class="case-end"><a class="back-link" href="#work">← All work</a><a class="next-project" href="#case-${next.k}">Next project: ${next.n} ↗</a></div></div>`;
 view.hidden=false;view.scrollTop=0;document.body.style.overflow='hidden';
 view.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>view.querySelector('#s'+b.dataset.x).scrollIntoView({behavior:'smooth'}));
}
addEventListener('hashchange',route);route();
const valueCopy={Clarity:'Making the next step feel clear and natural.',Empathy:'Starting with the person, their context and what they need.',Curiosity:'Asking better questions before jumping to a solution.',Craft:'Giving every detail a reason to be there.'};
all('.value-chip').forEach(btn=>btn.addEventListener('click',()=>{all('.value-chip').forEach(x=>x.classList.toggle('is-active',x===btn));$('#value-note').textContent=valueCopy[btn.dataset.value]}));
const card=$('#tilt');
if(card&&matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
 card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect();card.style.transform=`perspective(900px) rotateY(${((e.clientX-r.left)/r.width-.5)*7}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*7}deg)`});
 card.addEventListener('pointerleave',()=>card.style.transform='');
}
all('.process-step').forEach(btn=>btn.addEventListener('click',()=>{
 all('.process-step').forEach(x=>{x.classList.toggle('is-active',x===btn);x.setAttribute('aria-pressed',String(x===btn))});
 $('#say').textContent=btn.dataset.p;
}));
const cursor=$('#cur'),aura=$('.cursor-aura');
if(cursor&&aura&&matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
 document.body.classList.add('cursor-ready');let x=innerWidth/2,y=innerHeight/2,ax=x,ay=y,raf=0;
 addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;cursor.style.transform=`translate3d(${x}px,${y}px,0)`;if(!raf)raf=requestAnimationFrame(function follow(){ax+=(x-ax)*.17;ay+=(y-ay)*.17;aura.style.transform=`translate3d(${ax}px,${ay}px,0) translate(-50%,-50%)`;if(Math.abs(x-ax)+Math.abs(y-ay)>.35)raf=requestAnimationFrame(follow);else raf=0})},{passive:true});
 all('a,button,.folder').forEach(el=>{el.addEventListener('pointerenter',()=>document.body.classList.add('cursor-hover'));el.addEventListener('pointerleave',()=>document.body.classList.remove('cursor-hover'))});
}
const navLinks=all('nav a');
function spy(){let active=navLinks[0];navLinks.forEach(a=>{const s=$(a.hash);if(s&&s.getBoundingClientRect().top<innerHeight*.45)active=a});navLinks.forEach(a=>a===active?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}
addEventListener('scroll',spy,{passive:true});spy();
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const targets=all('.section-top,.work-intro,.work-meta,.folder,.work-outro,.about-layout,.about-bottom,.toolkit,.process-intro,.process-step,.process-feedback,.experience-intro,.experience-grid article,.contact-section>h2,.contact-bottom');
 targets.forEach((el,i)=>{el.classList.add('reveal');el.style.transitionDelay=`${(i%3)*55}ms`});
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');io.unobserve(e.target)}}),{threshold:.1});
 targets.forEach(el=>io.observe(el));
}
const fr=$('.fr'),dim=$('#dim');if(fr&&dim){const size=()=>dim.textContent=`${fr.offsetWidth} × ${fr.offsetHeight}`;addEventListener('resize',size);document.fonts.ready.then(size)}
// Low-resolution animated gradient canvas. It yields to reduced-motion preferences.
const canvas=$('#bg'),gl=canvas&&canvas.getContext('webgl');
if(gl){
 const program=gl.createProgram();
 [[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,`precision mediump float;uniform vec2 r,m;uniform float t;void main(){vec2 u=gl_FragCoord.xy/r;vec2 q=u+.10*vec2(sin(u.y*5.+t),cos(u.x*4.-t*.8))+(m-.5)*.05;float a=sin(q.x*3.+q.y*2.+t*.35)*.5+.5;float b=sin(q.y*4.-q.x*2.-t*.25)*.5+.5;vec3 c=mix(vec3(.98,.95,.92),vec3(.93,.78,.80),smoothstep(.25,.9,a));c=mix(c,vec3(.81,.76,.91),smoothstep(.35,.95,b)*.55);gl_FragColor=vec4(c,.72);}`]].forEach(([type,src])=>{const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);gl.attachShader(program,sh)});
 gl.linkProgram(program);gl.useProgram(program);const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const loc=gl.getAttribLocation(program,'a');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
 const ur=gl.getUniformLocation(program,'r'),um=gl.getUniformLocation(program,'m'),ut=gl.getUniformLocation(program,'t');let mx=.5,my=.5;
 addEventListener('pointermove',e=>{mx=e.clientX/innerWidth;my=1-e.clientY/innerHeight},{passive:true});
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
 function draw(t){canvas.width=Math.max(1,innerWidth/3);canvas.height=Math.max(1,innerHeight/3);gl.viewport(0,0,canvas.width,canvas.height);gl.uniform2f(ur,canvas.width,canvas.height);gl.uniform2f(um,mx,my);gl.uniform1f(ut,t/4000);gl.drawArrays(gl.TRIANGLES,0,3);if(!reduced)requestAnimationFrame(draw)}
 draw(0);
}
