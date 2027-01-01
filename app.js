(()=>{
const view=document.getElementById('view'),SK='purple-ai-roadmap-settings-v2';
const get=k=>localStorage.getItem(k),done=(w,i)=>get(taskStoragePrefix+w.week+'-'+i)==='1';
const full=w=>w.tasks.every((t,i)=>done(w,i)),some=w=>w.tasks.some((t,i)=>done(w,i));
const now=()=>DATA.weeks.find(w=>!full(w))||DATA.weeks.at(-1);
const cfg=()=>{try{return{launchDate:'',runwayWeeks:12,softHours:2,mainHours:6,paused:false,...JSON.parse(get(SK)||'{}')}}catch{return{runwayWeeks:12,softHours:2,mainHours:6}}};
const check=(key,on,text)=>`<label><input type="checkbox" data-k="${esc(key)}" ${on?'checked':''}><span>${esc(text)}</span></label>`;
const row=w=>`<a class="row" href="#m${w.week}"><span>${esc(w.title)}</span><span class="m">${full(w)?'Done, ':some(w)?'In progress, ':''}${WHERE(w.week)[0]}</span></a>`;
function ring(cur){const gap=5,step=(360-6*gap)/32,pt=a=>{const r=(a-90)*Math.PI/180;return(200+172*Math.cos(r)).toFixed(1)+' '+(200+172*Math.sin(r)).toFixed(1)};
 return`<svg viewBox="0 0 400 400" aria-label="Your 32 modules">${DATA.weeks.map((w,i)=>{const a=i*step+w.phase*gap+gap/2;return`<a href="#m${w.week}" aria-label="${esc(w.title)}"><title>${w.week}. ${esc(w.title)}</title><path class="${w===cur?'now':full(w)?'full':some(w)?'part':''}" d="M${pt(a)}A172 172 0 0 1 ${pt(a+step-1.2)}"/></a>`}).join('')}<text x="200" y="208">${String(cur.week).padStart(2,'0')}</text><text x="200" y="242">of 32 modules</text></svg>`}
const V={
today(){const w=now(),t=w.tasks.find((t,i)=>!done(w,i)),c=cfg();return`<section class="today">${ring(w)}<div><div class="m">${P[w.phase][0]}, run on ${WHERE(w.week)[0]}</div><h1>${esc(w.title)}</h1><div class="task"><div class="m">${c.paused?'You’re paused. Pick up whenever you like.':'Your next step'}</div><div>${esc(t?t.task:'Every task is ticked. Review your portfolio.')}</div></div><a class="btn go" href="#m${w.week}">Open module</a><button data-ask="${w.week}">Ask the mentor</button></div></section>`},
path(){return`<h1>Your path</h1>${P.map((p,i)=>`<section class="phase"><div><h2>${p[0]}</h2><p class="m">${p[1]}</p></div><div>${DATA.weeks.filter(w=>w.phase===i).map(row).join('')}</div></section>`).join('')}`},
module(w,tab){const[res,focus]=M[w.week-1],l=L[w.week];
 const body={study:`<p class="big">${focus}.</p>${res.map(k=>`<a class="res" target="_blank" rel="noopener" href="https://${R[k][1]}"><span>${R[k][0]}</span><span class="m">${R[k][1].split('/')[0].replace('www.','')}</span></a>`).join('')}${l?`<details><summary>Read the lesson</summary><p>${l.idea} ${l.deep}</p><pre>${esc(l.code)}</pre><p><b>Expect:</b> ${l.expect}</p><p><b>If stuck:</b> ${l.stuck}</p><p><b>Defender view:</b> ${l.defend}</p></details>`:''}`,
 practise:w.tasks.map((t,i)=>check(taskStoragePrefix+w.week+'-'+i,done(w,i),t.task)).join(''),
 prove:`<h2>Publish</h2><p class="big">${esc(w.deliverable)}</p><h2>Challenge</h2><p>${esc(w.boss)}</p><h2>Interview bar</h2><p class="m">${P[w.phase][1]}</p>`}[tab];
 return`<div class="narrow"><a class="m" href="#path">${P[w.phase][0]}, module ${w.week}</a><h1>${esc(w.title)}</h1><p class="m">${esc(w.goal)}</p><p class="run"><b>Run on: ${WHERE(w.week)[0]}</b><br>${WHERE(w.week)[1]}<br><a href="#setup"><u>Setup steps</u></a></p><nav class="seg">${['study','practise','prove'].map(x=>`<a href="#m${w.week}-${x}" ${x===tab?'aria-current="page"':''}>${x[0].toUpperCase()+x.slice(1)}</a>`).join('')}</nav>${body}<p><button data-ask="${w.week}">Ask the mentor</button>${w.week<32?`<a class="btn" href="#m${w.week+1}">Next module</a>`:''}</p></div>`},
setup(){return`<div class="narrow"><h1>Set up your labs</h1><p class="m">Do each one only when you reach its modules. Download only from the linked official pages.</p>${SETUP.map(([t,steps,links])=>`<details><summary><b>${t}</b></summary><ol>${steps.map(x=>`<li>${x}</li>`).join('')}</ol><p>${links.map(([n,u])=>`<a class="btn" target="_blank" rel="noopener" href="https://${u}">${n}</a>`).join('')}</p></details>`).join('')}</div>`},
career(){return`<div class="narrow"><h1>Career readiness</h1>${[...new Set(EXTRA.map(e=>e[3]))].map(g=>`<h2>${g}</h2>${EXTRA.filter(e=>e[3]===g).map(e=>check(e[0]+e[1],get(e[0]+e[1])==='1',e[2])).join('')}`).join('<br>')}</div>`},
settings(){const c=cfg(),d=c.launchDate&&new Date(c.launchDate+'T12:00');if(d)d.setDate(d.getDate()+7*c.runwayWeeks);const h=Math.max(1,+c.mainHours||6);
 return`<div class="narrow"><h1>Your pace</h1><p class="m">${d?'Structured study starts '+d.toDateString()+'. ':''}About ${Math.ceil(300/h)} to ${Math.ceil(350/h)} weeks of study at ${h} hours a week. No deadlines.</p>${[['launchDate','Start date','date'],['runwayWeeks','Settling-in weeks','number'],['softHours','Hours a week while settling','number'],['mainHours','Hours a week after','number']].map(([k,n,t])=>`<label>${n}<input type="${t}" min="0" data-c="${k}" value="${esc(c[k])}"></label>`).join('')}<label><input type="checkbox" data-c="paused" ${c.paused?'checked':''}>Pause my plan</label><br><h2>Backup</h2><button class="go" id="x-out">Export backup</button><label>Import a backup<input type="file" id="x-in" accept=".json"></label><button id="x-reset">Reset task ticks</button><p><a class="m" href="classic.html">Original reference page: lab setup and resource library</a></p></div>`}};
const PRE=[taskStoragePrefix,'purple-ai-roadmap-extra-','purple-ai-roadmap-soft-','op1-uni'];
function draw(){const h=location.hash.slice(1)||'today',m=h.match(/^m(\d+)(?:-(study|practise|prove))?$/),w=m&&DATA.weeks[m[1]-1];
 view.innerHTML=w?V.module(w,m[2]||'study'):(V[h]||V.today)();
 document.querySelectorAll('header nav a').forEach(a=>a.getAttribute('href')==='#'+(w?'path':h)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))}
view.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.ask)window.mentor(+b.dataset.ask);
 if(b.id==='x-out'){const progress=Object.fromEntries(Object.keys(localStorage).filter(k=>PRE.some(p=>k.startsWith(p))).map(k=>[k,get(k)])),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({format:'purple-team-ai-security-backup',version:2,settings:cfg(),progress},null,2)],{type:'application/json'}));a.download='operator-backup.json';a.click()}
 if(b.id==='x-reset'){if(b.dataset.sure){Object.keys(localStorage).filter(k=>k.startsWith(taskStoragePrefix)).forEach(k=>localStorage.removeItem(k));draw()}else{b.dataset.sure=1;b.textContent='Click again to clear all task ticks'}}};
view.onchange=async e=>{const t=e.target,{k,c}=t.dataset;
 if(k)localStorage.setItem(k,t.checked?'1':'0');
 if(c){localStorage.setItem(SK,JSON.stringify({...cfg(),[c]:t.type==='checkbox'?t.checked:t.value}));draw()}
 if(t.id==='x-in'&&t.files[0])try{const p=JSON.parse(await t.files[0].text());if(p.format!=='purple-team-ai-security-backup'||!p.progress)throw 0;
  Object.keys(localStorage).filter(k=>PRE.some(x=>k.startsWith(x))&&(k!=='op1-uni'||k in p.progress)).forEach(k=>localStorage.removeItem(k));
  Object.entries(p.progress).forEach(([k,v])=>{if(PRE.some(x=>k.startsWith(x)))localStorage.setItem(k,v)});if(p.settings)localStorage.setItem(SK,JSON.stringify(p.settings));draw();view.insertAdjacentHTML('afterbegin','<p role="status">Backup imported.</p>')}catch{view.insertAdjacentHTML('afterbegin','<p role="alert">That file isn’t a valid backup.</p>')}};
document.getElementById('x-mentor').onclick=()=>window.mentor(now().week);
addEventListener('hashchange',()=>{draw();scrollTo(0,0)});draw();
})();
