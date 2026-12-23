const $=s=>document.querySelector(s);
const block=([k,v])=>k==='i'?`<img src="assets/${v}.jpg" alt="Design work">`:k==='w'?`<div class="g sw2">${v.map(c=>`<div style="background:${c}"><small>${c}</small></div>`).join('')}</div>`:`<div class="g g-${k}">${v.map(x=>k==='f'?`<div>${x}</div>`:k==='s'?`<div><b>${x[0]}</b>${x[1]}</div>`:k==='m'?`<div><s>${x[0]}</s><b>→ ${x[1]}</b></div>`:`<div><b>${x[0]}</b>${x[1]}</div>`).join('')}</div>`;
const view=$('#case');
P.forEach(d=>{
 const b=document.createElement('a');b.className='folder';b.href='#case-'+d.k;b.style.setProperty('--c',d.c);
 b.innerHTML=`<span class="art"><i class="back"></i><i class="paper"><img src="assets/${d.k}-cover.jpg" alt="${d.n} screen"></i><i class="front glass"><em>${d.meta.Role}</em></i></span><b>${d.n}</b><small>${d.line}</small>`;
 $('#folders').append(b);
});
let y=0;
function route(){
 const i=P.findIndex(d=>location.hash==='#case-'+d.k),d=P[i];
 if(!d){if(!view.hidden){view.hidden=true;document.body.style.overflow='';scrollTo({top:y,behavior:'instant'})}return}
 if(view.hidden)y=scrollY;
 const n=P[(i+1)%P.length];view.style.setProperty('--violet',d.c);
 view.innerHTML=`<a class="back-link" href="#work">← All work</a><header><h2>${d.n}</h2><p class="lead">${d.line}</p><dl>${Object.entries(d.meta).map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>${d.demo?`<a class="btn" target="_blank" href="${d.demo}">Try the prototype</a>`:''}<img class="shot" src="assets/${d.k}-cover.jpg" alt=""></header><nav class="steps-nav">${d.steps.map((s,x)=>`<button data-x="${x}">${x+1}. ${s[0]}</button>`).join('')}</nav>${d.steps.map(([t,h,p,...g],x)=>`<article id="s${x}"><span>${String(x+1).padStart(2,'0')} · ${t}</span><h3>${h}</h3><p>${p}</p>${g.map(block).join('')}</article>`).join('')}<a class="btn" href="#case-${n.k}">Next: ${n.n} →</a>`;
 view.hidden=false;view.scrollTop=0;document.body.style.overflow='hidden';
 view.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>view.querySelector('#s'+b.dataset.x).scrollIntoView({behavior:'smooth'}));
}
addEventListener('hashchange',route);route();
[['Plum','#7a2a48'],['Playful','#c4502a'],['Earthy','#3f6249'],['Dreamy','#7556a3'],['Midnight','#2b2860']].forEach(([n,c])=>{const b=document.createElement('button');b.textContent=n;b.style.setProperty('--s',c);b.onclick=()=>document.documentElement.style.setProperty('--violet',c);$('.range').append(b)});
const card=$('#tilt');
if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
 card.onpointermove=e=>{const r=card.getBoundingClientRect();card.style.transform=`perspective(800px) rotateY(${((e.clientX-r.left)/r.width-.5)*10}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*10}deg)`};
 card.onpointerleave=()=>card.style.transform='';
}

const all=s=>document.querySelectorAll(s);
function pick(sel,fn){const bs=all(sel),go=x=>{bs.forEach(y=>y.setAttribute('aria-pressed',y===x));fn(x)};bs.forEach(x=>x.onclick=()=>go(x));go(bs[0])}
pick('.layers button',x=>{const [t,p]=x.dataset.t.split('|');$('#at').textContent=t;$('#ap').textContent=p});
pick('.flow button',x=>$('#say').textContent=x.dataset.p);
$('#send').onclick=()=>location.href='mailto:medhaiyappan@gmail.com?subject=Hello Medha&body='+encodeURIComponent($('#msg').value);
const cur=$('#cur');
if(matchMedia('(pointer:fine)').matches){
 addEventListener('pointermove',e=>{
  
  document.documentElement.classList.add('figma');
  cur.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;cur.hidden=false});
 document.documentElement.addEventListener('pointerleave',()=>cur.hidden=true);
}
const links=[...all('nav a')];
function spy(){let on=links[0];links.forEach(a=>{const s=$(a.hash);if(s&&s.getBoundingClientRect().top<innerHeight/2)on=a});
 if(innerHeight+scrollY>=document.body.scrollHeight-4)on=links[links.length-1];
 links.forEach(a=>a===on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}
addEventListener('scroll',spy,{passive:true});spy();

const fr=$('.fr'),size=()=>$('#dim').textContent=`${fr.offsetWidth} × ${fr.offsetHeight}`;addEventListener('resize',size);document.fonts.ready.then(size);
// flowing gradient, written for this site
const c=$('#bg'),g=c.getContext('webgl');
if(g){const p=g.createProgram();[[35633,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'],[35632,`precision mediump float;uniform vec2 r,m;uniform float t;
void main(){vec2 u=gl_FragCoord.xy/r;vec2 q=u+.12*vec2(sin(u.y*5.+t),cos(u.x*4.-t*.8))+(m-.5)*.08;
vec3 col=mix(vec3(.98,.95,.92),vec3(.93,.76,.70),smoothstep(.2,1.,sin(q.x*3.+q.y*2.+t*.5)*.5+.5));
col=mix(col,vec3(.80,.73,.90),smoothstep(.4,1.,sin(q.y*4.-q.x*2.-t*.4)*.5+.5)*.7);gl_FragColor=vec4(col,1);}`]].forEach(([y,s])=>{const h=g.createShader(y);g.shaderSource(h,s);g.compileShader(h);g.attachShader(p,h)});
g.linkProgram(p);g.useProgram(p);g.bindBuffer(34962,g.createBuffer());g.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,5126,false,0,0);
const L=n=>g.getUniformLocation(p,n);let mx=.5,my=.5;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth;my=1-e.clientY/innerHeight});
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
(function draw(t){c.width=innerWidth/3;c.height=innerHeight/3;g.viewport(0,0,c.width,c.height);g.uniform2f(L('r'),c.width,c.height);g.uniform2f(L('m'),mx,my);g.uniform1f(L('t'),t/4000);g.drawArrays(4,0,3);if(!still)requestAnimationFrame(draw)})(0)}
