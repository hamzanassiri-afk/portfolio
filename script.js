{
const city=`<svg viewBox="0 0 520 320" preserveAspectRatio="xMidYMid slice"><rect width="520" height="320" fill="#0a2230"/>
<circle cx="410" cy="80" r="38" fill="#dff1f7" opacity=".9"/>
<g fill="#1c4150"><rect x="40" y="120" width="60" height="150"/><rect x="190" y="90" width="50" height="180"/><rect x="330" y="140" width="56" height="130"/></g>
<g fill="#dff1f7"><rect x="100" y="70" width="70" height="200"/><rect x="250" y="130" width="62" height="140"/><rect x="400" y="110" width="70" height="160"/></g>
<g fill="#b5d6e1"><rect x="100" y="70" width="22" height="200"/><rect x="250" y="130" width="20" height="140"/><rect x="400" y="110" width="22" height="160"/></g>
<g fill="#ff2e7e"><rect x="136" y="96" width="12" height="12"/><rect x="136" y="128" width="12" height="12"/><rect x="284" y="160" width="12" height="12"/><rect x="436" y="140" width="12" height="12"/><rect x="436" y="200" width="12" height="12"/></g>
<line x1="350" y1="270" x2="350" y2="200" stroke="#93b3bf" stroke-width="5"/><rect x="340" y="176" width="20" height="46" rx="6" fill="#061a24"/><circle cx="350" cy="188" r="5" fill="#ff2e7e"/><circle cx="350" cy="200" r="5" fill="#2a5566"/><circle cx="350" cy="212" r="5" fill="#6fd6ff"/>
<rect x="0" y="270" width="520" height="50" fill="#061a24"/><path d="M0 295H520" stroke="#dff1f7" stroke-width="3" stroke-dasharray="22 16"/>
<path d="M70 270 V250 M210 270 V240" stroke="#6fd6ff" stroke-width="3"/><circle cx="70" cy="246" r="5" fill="#6fd6ff"/><circle cx="210" cy="236" r="5" fill="#6fd6ff"/>
<path d="M75 240 q20 -20 40 0 M215 230 q20 -20 40 0" fill="none" stroke="#6fd6ff" stroke-width="2" opacity=".6"/></svg>`;
const brain=`<svg viewBox="0 0 520 320" preserveAspectRatio="xMidYMid slice"><rect width="520" height="320" fill="#0a2230"/>
<g transform="translate(70 70)"><path d="M90 12 C40 8 6 50 12 92 C-6 130 26 172 74 166 C104 190 150 182 164 162 C206 170 232 130 220 96 C238 58 204 14 162 20 C140 0 110 0 90 12Z" fill="#dff1f7"/>
<path d="M90 12 C40 8 6 50 12 92 C-6 130 26 172 74 166 C58 142 46 116 60 86 C46 60 64 30 90 12Z" fill="#b5d6e1"/>
<path d="M120 16 C116 56 134 86 118 130 M60 72 C90 80 104 64 120 78 M166 58 C150 80 180 100 158 124 M66 132 C90 124 104 140 126 130 M180 140 C170 150 150 150 140 160" fill="none" stroke="#5d8796" stroke-width="4" stroke-linecap="round"/>
<g fill="#ff2e7e"><circle cx="40" cy="60" r="7"/><circle cx="196" cy="48" r="7"/><circle cx="214" cy="128" r="7"/><circle cx="110" cy="176" r="7"/></g></g>
<path d="M300 170 H330 l8 -40 l12 80 l10 -60 l10 30 h20 l8 -24 l10 46 l10 -30 h18 l8 -14 l8 14 H500" fill="none" stroke="#6fd6ff" stroke-width="4" stroke-linejoin="round"/>
<rect x="320" y="226" width="150" height="48" rx="10" fill="#061a24" stroke="#2a5566"/><text x="395" y="256" text-anchor="middle" fill="#dff1f7" font-family="Inter,sans-serif" font-size="14" font-weight="600">Analyse : indicateurs</text></svg>`;
const web=`<svg viewBox="0 0 520 320" preserveAspectRatio="xMidYMid slice"><rect width="520" height="320" fill="#0a2230"/>
<rect x="80" y="50" width="360" height="230" rx="16" fill="#dff1f7"/><rect x="80" y="50" width="360" height="38" rx="16" fill="#b5d6e1"/><rect x="80" y="72" width="360" height="16" fill="#b5d6e1"/>
<circle cx="104" cy="69" r="6" fill="#ff2e7e"/><circle cx="124" cy="69" r="6" fill="#061a24" opacity=".3"/><circle cx="144" cy="69" r="6" fill="#061a24" opacity=".3"/>
<rect x="104" y="108" width="140" height="16" rx="4" fill="#061a24"/>
<g fill="#c3e0ea"><rect x="104" y="140" width="312" height="22" rx="5"/><rect x="104" y="170" width="312" height="22" rx="5"/><rect x="104" y="200" width="312" height="22" rx="5"/><rect x="104" y="230" width="312" height="22" rx="5"/></g>
<g fill="#4d6f7c"><rect x="116" y="148" width="90" height="6" rx="3"/><rect x="116" y="178" width="110" height="6" rx="3"/><rect x="116" y="208" width="80" height="6" rx="3"/><rect x="116" y="238" width="100" height="6" rx="3"/></g>
<g font-family="Syne,sans-serif" font-size="14" font-weight="700" fill="#061a24" text-anchor="end"><text x="404" y="156">16,5</text><text x="404" y="186">14,0</text><text x="404" y="216">17,25</text><text x="404" y="246">12,75</text></g>
<rect x="340" y="198" width="74" height="26" rx="6" fill="none" stroke="#ff2e7e" stroke-width="3"/></svg>`;

const projects=[
{n:"01",art:city,tag:"Projet de fin d'études",t:"Smart City",d:"Conception et réalisation d'une smart city fonctionnelle à l'échelle réelle, intégrant plusieurs systèmes automatisés et intelligents. Gestion et automatisation de différents équipements urbains grâce aux systèmes embarqués, aux capteurs et à la commande automatisée, pour améliorer la gestion, l'efficacité et l'interconnexion des services de la ville.",c:["Systèmes embarqués","Capteurs","Commande automatisée","Automatisation"]},
{n:"02",art:brain,tag:"Projet de stage · CHU Mohammed VI",t:"Neuro-Embedded",d:"Développement d'un système embarqué permettant l'analyse de données cérébrales afin d'identifier des indicateurs associés à la maladie d'Alzheimer et d'afficher le résultat de l'analyse.",c:["Système embarqué","Données cérébrales","Biomédical"]},
{n:"03",art:web,tag:"Stage · TESSI Maroc",t:"Gestion des notes",d:"Conception et développement d'un site web destiné à faciliter la saisie, le suivi et la consultation des résultats, avec une interface simple et intuitive pour mieux gérer et organiser les données.",c:["Développement web","Base de données","Interface utilisateur"]}
];
document.getElementById('projList').innerHTML=projects.map(p=>`<article class="p"><div class="art">${p.art}</div><div class="txt"><div class="kind">${p.tag}</div><h3>${p.t}</h3><p>${p.d}</p><ul class="chips">${p.c.map(x=>`<li>${x}</li>`).join('')}</ul></div></article>`).join('');

const exp=[
{w:"Stage",t:"TESSI · Maroc",i:["Conception et développement d'un site web de gestion des notes destiné à faciliter la saisie, le suivi et la consultation des résultats.","Mise en place d'une interface simple et intuitive pour améliorer la gestion et l'organisation des données."]},
{w:"Stage",t:"CHU Mohammed VI · Biomédical",i:["Projet Neuro-Embedded : analyse de données cérébrales et développement d'une solution d'aide à l'identification d'indicateurs associés à la maladie d'Alzheimer."]}
];
document.getElementById('expList').innerHTML=exp.map(e=>`<div class="row"><time>${e.w}</time><div><h4>${e.t}</h4><ul>${e.i.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>`).join('');

const edu=[
{w:"2026 – aujourd'hui",t:"ENIAD · École Nationale de l'Intelligence Artificielle et du Digital",d:"Cycle ingénieur · Génie Informatique"},
{w:"2024 – 2026",t:"École Supérieure de Technologie (EST)",d:"Formation en Génie Informatique Embarquée"},
{w:"2025",t:"DELF B2",d:"Diplôme d'études en langue française"},
{w:"2024",t:"Baccalauréat",d:"Sciences Physiques"}
];
document.getElementById('eduList').innerHTML=edu.map(e=>`<div class="row"><time>${e.w}</time><div><h4>${e.t}</h4><p>${e.d}</p></div></div>`).join('');

const pages=[...document.querySelectorAll('.page')],subs=pages.filter(x=>x.id!=='accueil');
document.getElementById('doors').innerHTML=subs.map(x=>`<a href="#${x.id}"><b>${x.dataset.t}</b><span>${x.dataset.d}</span><i>→</i></a>`).join('');
subs.forEach((x,i)=>{const w=x.querySelector('.wrap');
w.insertAdjacentHTML('afterbegin',`<div class="crumb"><a href="#accueil">← Accueil</a><span>${x.dataset.t}</span></div>`);
const pv=subs[i-1],nx=subs[i+1];
const pg=`<div class="pager">${pv?`<a href="#${pv.id}"><small>← Précédent</small><b>${pv.dataset.t}</b></a>`:''}${nx?`<a class="nx" href="#${nx.id}"><small>Suivant →</small><b>${nx.dataset.t}</b></a>`:`<a class="nx" href="#accueil"><small>Retour →</small><b>Accueil</b></a>`}</div>`;
const lg=w.querySelector('.legal');lg?lg.insertAdjacentHTML('beforebegin',pg):w.insertAdjacentHTML('beforeend',pg);});

const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const anim=cur=>{if(still)return;
cur.querySelectorAll('.wrap>*,.hero>*,.stats>div,.doors>a,.proj>article,.row,.sk>.box,.soft>.box,.ways>.way').forEach((e,i)=>{e.classList.remove('rise');void e.offsetWidth;e.style.animationDelay=Math.min(i*60,900)+'ms';e.classList.add('rise')});
if(cur.id==='accueil')count();};
const count=()=>{document.querySelectorAll('[data-n]').forEach(e=>{const n=+e.dataset.n,t0=performance.now();const f=t=>{const k=Math.min((t-t0)/1100,1);e.textContent=Math.round(n*(1-(1-k)**3));if(k<1)requestAnimationFrame(f)};e.textContent='0';requestAnimationFrame(f)});
document.querySelectorAll('[data-s]').forEach(e=>{const w=e.dataset.s,A='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';let i=0;const id=setInterval(()=>{e.textContent=[...w].map((c,j)=>j<i/3?c:A[Math.floor(Math.random()*A.length)]).join('');if(++i>w.length*3){clearInterval(id);e.textContent=w}},40)})};
const navs=[...document.querySelectorAll('.links a')];
const show=()=>{const id=location.hash.slice(1),cur=pages.find(x=>x.id===id)||pages[0];
pages.forEach(x=>x.hidden=x!==cur);
navs.forEach(a=>a.toggleAttribute('aria-current',a.getAttribute('href')==='#'+cur.id));
document.title=(cur.id==='accueil'?'':cur.dataset.t+' – ')+'Hamza Nassiri – Portfolio';
scrollTo(0,0);anim(cur);};
addEventListener('hashchange',show);show();

// barre de progression
const bar=document.getElementById('bar');
const prog=()=>{const h=document.documentElement.scrollHeight-innerHeight;bar.style.width=(h>0?scrollY/h*100:0)+'%'};
addEventListener('scroll',prog,{passive:true});addEventListener('hashchange',()=>setTimeout(prog,50));
// clavier
addEventListener('keydown',e=>{if(e.target.closest('input,textarea')||e.metaKey||e.ctrlKey||e.altKey)return;
const order=['accueil',...subs.map(x=>x.id)],i=Math.max(0,order.indexOf(location.hash.slice(1)));
if(e.key==='ArrowRight'&&i<order.length-1)location.hash=order[i+1];
if(e.key==='ArrowLeft'&&i>0)location.hash=order[i-1];});
// texte tapé
const tw=document.getElementById('typed'),words=['Élève ingénieur · ENIAD','Ouvert aux stages','Systèmes embarqués · STM32 · Arduino','Smart City · Neuro-Embedded'];
if(!still){let wi=0,ci=words[0].length,del=true;const tick=()=>{const w=words[wi];
if(del){ci--;if(ci<=0){del=false;wi=(wi+1)%words.length}}else{ci++;if(ci>=words[wi].length){del=true;tw.textContent=words[wi];return setTimeout(tick,2200)}}
tw.textContent=words[wi].slice(0,ci);setTimeout(tick,del?28:55)};setTimeout(tick,2400)}
// sonde sur la trace
const tr=document.getElementById('trace'),pr=document.getElementById('probe'),pr2=document.getElementById('probe2'),sc=document.getElementById('scan');
if(!still&&tr){const L=tr.getTotalLength();let t0=null;const run=t=>{if(!document.hidden&&!document.getElementById('accueil').hidden){t0??=t;const k=((t-t0)/5200)%1,pt=tr.getPointAtLength(k*L);
for(const c of [pr,pr2]){c.setAttribute('cx',pt.x);c.setAttribute('cy',pt.y)}sc.setAttribute('x1',pt.x);sc.setAttribute('x2',pt.x)}requestAnimationFrame(run)};requestAnimationFrame(run)}
// inclinaison de l'oscilloscope
const scope=document.querySelector('.scope');
if(!still&&matchMedia('(hover:hover)').matches){scope.addEventListener('pointermove',e=>{const r=scope.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;scope.style.transform=`perspective(900px) rotateY(${x*8}deg) rotateX(${-y*8}deg)`});
scope.addEventListener('pointerleave',()=>scope.style.transform='')}
// halo qui suit la souris
document.querySelectorAll('.doors a,.p,.box,.way,.pager a').forEach(c=>{c.classList.add('card-fx');c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')})});
// fond animé : circuits et impulsions
const cv=document.getElementById('fx');
if(!still&&cv){const ctx=cv.getContext('2d');let W,H,paths=[],pulses=[],mx=-999,my=-999;
const build=()=>{const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);
paths=[];const g=48,n=Math.round(W*H/26000);for(let i=0;i<n;i++){let x=Math.round(Math.random()*W/g)*g,y=Math.round(Math.random()*H/g)*g;const pts=[[x,y]];
for(let k=0;k<4;k++){const dir=Math.floor(Math.random()*3),l=g*(1+Math.floor(Math.random()*3));if(dir===0)x+=l;else if(dir===1){x+=l;y+=(Math.random()<.5?-l:l)}else y+=(Math.random()<.5?-l:l);pts.push([x,y])}paths.push(pts)}
pulses=paths.map(()=>({t:Math.random(),v:.0015+Math.random()*.003}))};
const len=pts=>{let L=0;for(let i=1;i<pts.length;i++)L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);return L};
const at=(pts,t)=>{let L=len(pts)*t;for(let i=1;i<pts.length;i++){const s=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);if(L<=s){const k=L/s;return[pts[i-1][0]+(pts[i][0]-pts[i-1][0])*k,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*k]}L-=s}return pts[pts.length-1]};
const draw=()=>{if(!document.hidden&&!document.getElementById('accueil').hidden){ctx.clearRect(0,0,W,H);ctx.lineWidth=1.2;
paths.forEach((pts,i)=>{const [ex,ey]=pts[0],near=Math.max(0,1-Math.hypot(ex-mx,ey-my)/320);
ctx.strokeStyle=`rgba(223,241,247,${.05+near*.18})`;ctx.beginPath();pts.forEach(([x,y],j)=>j?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
ctx.fillStyle=`rgba(223,241,247,${.12+near*.3})`;ctx.beginPath();ctx.arc(ex,ey,2.5,0,7);ctx.fill();
const p=pulses[i];p.t=(p.t+p.v*(1+near*3))%1;const [px,py]=at(pts,p.t);
ctx.fillStyle=i%5===0?'rgba(255,46,126,.9)':'rgba(111,214,255,.8)';ctx.beginPath();ctx.arc(px,py,2.2,0,7);ctx.fill()})}
requestAnimationFrame(draw)};
const hd=cv.parentElement;hd.addEventListener('pointermove',e=>{const r=hd.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});hd.addEventListener('pointerleave',()=>{mx=my=-999});
const ro=new ResizeObserver(build);ro.observe(cv);build();requestAnimationFrame(draw)}

document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{
const old=b.textContent;
try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Copié ✓'}catch(e){b.textContent='Impossible'}
setTimeout(()=>b.textContent=old,1800);
}));
}
