(()=>{
const K='op1-uni',S='op1-secret';
const read=(k,d)=>{try{return{...d,...JSON.parse(localStorage.getItem(k)||'{}')}}catch{return d}};
const load=()=>read(K,{journal:[],chats:{},scores:{},provider:'ollama',url:'http://localhost:11434',model:'qwen3:4b',cloud:''});
const save=d=>{try{localStorage.setItem(K,JSON.stringify(d))}catch{alert('Storage is full. Export a backup, then delete old journal entries.')}};
const MODES={'Teach me':'Give an intuitive explanation, then technical depth, a safe demo with expected output, troubleshooting, and one exercise.','Socratic':'Ask one guiding question at a time; do not give the answer first.','Lab instructor':'Guide one lab step at a time. State expected output and wait for the learner’s result.','Explain commands':'Explain every flag, what changes on the system, risk, and how to undo it.','Quiz me':'Ask 5 questions, one at a time. Only after all 5 are answered, end with exactly SCORE: n/10 and list gaps.','Incident simulator':'Run a fictional SOC incident. Reveal evidence only when asked; debrief at the end.','Weakness review':'Re-teach and re-test the weak modules listed.'};
const TPL={'SOC investigation':'Alert:\nTimeline:\nEvidence:\nATT&CK technique:\nVerdict:\nResponse:','Detection rule':'Behaviour:\nLog source:\nSigma rule:\nTrue-positive test:\nFalse positives:\nATT&CK mapping:','AI vulnerability assessment':'System and scope:\nOWASP LLM / ATLAS item:\nTest performed:\nResult:\nImpact:\nMitigation:\nRetest:'};
const mod=n=>DATA.weeks.find(w=>w.week==n);
function status(w,d){const s=d.scores[w.week],lab=d.journal.some(j=>j.module==w.week&&j.type==='Lab'&&j.text.trim().length>=80);
 const ticked=w.tasks.some((t,i)=>localStorage.getItem(taskStoragePrefix+w.week+'-'+i)==='1');
 const level=lab&&s?.score>=7?'Demonstrated':lab?'Practised':s?.score>=7?'Quiz passed':ticked?'Studied':'Not started';
 const flag=s&&s.score<7?'Weak':s&&Date.now()-s.at>14*864e5?'Revise':'';return{level,flag,s}}
document.head.insertAdjacentHTML('beforeend',`<style>
#uo{position:fixed;right:18px;bottom:18px;z-index:50}
#uni{width:min(1100px,96vw);height:92vh;padding:0;border:1px solid #3b4235;border-radius:14px;background:#131513;color:#e9ece4}
#uni[open]{display:flex;flex-direction:column}#uni::backdrop{background:#000b;backdrop-filter:blur(8px)}
#uni nav,.ur{display:flex;gap:8px;flex-wrap:wrap;padding:10px 14px}#uni main{flex:1;overflow:auto;padding:0 14px 14px}
#uni button,#uni select,#uni input,#uni textarea,#uo{font:inherit;background:#1e211d;color:inherit;border:1px solid #3b4235;border-radius:8px;padding:8px 12px}
#uo,#uni .go,#uni [aria-current]{background:#c8f44a;color:#151810}#uni textarea{width:100%;box-sizing:border-box;min-height:90px}
.um{white-space:pre-wrap;max-width:78ch;padding:10px 14px;margin:8px 0;border-left:2px solid #56604b;line-height:1.6}.um.user{border-color:#c8f44a;background:#1b1e19}
#uni table{width:100%;border-collapse:collapse}#uni td{padding:8px;border-bottom:1px solid #2b3027}</style>`);
document.body.insertAdjacentHTML('beforeend','<button id="uo">Open mentor (⌘K)</button><dialog id="uni" aria-label="Mentor workstation"><nav></nav><main></main></dialog>');
const dlg=document.getElementById('uni'),main=dlg.querySelector('main'),nav=dlg.querySelector('nav'),$=id=>document.getElementById(id);
let tab='Instructor',cur=1,mode='Teach me',abort;
const opts=(a,sel)=>a.map(([v,l])=>`<option value="${esc(v)}" ${v==sel?'selected':''}>${esc(l)}</option>`).join('');
const modules=()=>opts(DATA.weeks.map(w=>[w.week,w.week+'. '+w.title]),cur);
const key=()=>cur+'|'+mode;
function draw(){const d=load();
 nav.innerHTML=['Instructor','Skills','Journal','AI setup','Close'].map(t=>`<button ${t===tab?'aria-current="page"':''}>${t}</button>`).join('');
 nav.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.textContent==='Close')return dlg.close();tab=b.textContent;draw()});
 if(tab==='Instructor'){main.innerHTML=`<div class="ur"><select id="m">${modules()}</select><select id="md">${opts(Object.keys(MODES).map(x=>[x,x]),mode)}</select><button id="clr">New session</button></div><div id="log">${(d.chats[key()]||[]).map(x=>`<div class="um ${x.role==='user'?'user':''}">${esc(x.content)}</div>`).join('')||'<p>Pick a module and mode, then ask or say “start”. Needs a connected model (see AI setup). AI answers can be wrong: verify commands before running them.</p>'}</div><textarea id="q" aria-label="Message"></textarea><div class="ur"><button class="go" id="send">Send</button><button id="stop">Stop</button></div>`;
  $('m').onchange=e=>{abort?.abort();cur=+e.target.value;draw()};$('md').onchange=e=>{abort?.abort();mode=e.target.value;draw()};
  $('clr').onclick=()=>{abort?.abort();const x=load();delete x.chats[key()];save(x);draw()};$('send').onclick=send;$('stop').onclick=()=>abort?.abort()}
 if(tab==='Skills'){const hrs=d.journal.reduce((a,j)=>a+j.hours,0);main.innerHTML=`<p>${hrs.toFixed(1)} hours logged. “Demonstrated” needs lab evidence and a quiz score of 7/10 or more (AI-graded). Ticking tasks only counts as studied.</p><table>${DATA.weeks.map(w=>{const r=status(w,d);return`<tr><td>${w.week}. ${esc(w.title)}</td><td>${r.level}</td><td>${r.s?r.s.score+'/10':''} ${r.flag}</td></tr>`}).join('')}</table>`}
 if(tab==='Journal'){main.innerHTML=`<div class="ur"><select id="m">${modules()}</select><select id="ty">${opts(['Lab','Lesson','Reflection'].map(x=>[x,x]))}</select><input id="h" type="number" min="0" max="24" step="0.25" placeholder="Hours" aria-label="Hours"><select id="tp">${opts([['','Use a portfolio template'],...Object.keys(TPL).map(x=>[x,x])])}</select></div><textarea id="tx" aria-label="Entry" placeholder="Commands, sanitised output, and why it happened. No employer or customer data."></textarea><div class="ur"><button class="go" id="add">Save entry</button><button id="md2">Download journal (.md)</button><input id="find" placeholder="Search journal"></div><div id="list"></div>`;
  const list=()=>{const f=$('find').value.toLowerCase();$('list').innerHTML=load().journal.filter(j=>(j.type+j.text+mod(j.module)?.title).toLowerCase().includes(f)).reverse().map(j=>`<div class="um">${esc(j.date)}, ${esc(j.type)}, module ${+j.module}\n${esc(j.text)}</div>`).join('')};
  $('m').onchange=e=>cur=+e.target.value;$('tp').onchange=e=>{if(e.target.value)$('tx').value+=TPL[e.target.value]};$('find').oninput=list;
  $('add').onclick=()=>{const text=$('tx').value.trim();if(!text)return;const x=load();x.journal.push({module:cur,type:$('ty').value,hours:Math.min(24,Math.max(0,+$('h').value||0)),text,date:new Date().toLocaleDateString('en-CA')});save(x);$('tx').value='';list()};
  $('md2').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([load().journal.map(j=>`## ${j.date} ${j.type}: ${mod(j.module)?.title}\n\n${j.text}\n`).join('\n')],{type:'text/markdown'}));a.download='journal.md';a.click()};list()}
 if(tab==='AI setup'){main.innerHTML=`<div class="ur"><select id="provider">${opts([['ollama','Ollama (local)'],['cloud','Cloud proxy']],d.provider)}</select></div>${[['url','Ollama address'],['model','Ollama model'],['cloud','Cloud proxy URL']].map(([k,l])=>`<p><label>${l} <input id="${k}" size="36" value="${esc(d[k])}"></label></p>`).join('')}<p><label>Proxy passphrase (kept on this device, not in backups) <input id="pass" type="password"></label></p><button class="go" id="sv">Save</button> <button id="test">Test Ollama</button><p id="res" role="status"></p>`;
  $('pass').value=read(S,{pass:''}).pass;
  const keep=()=>{const x=load();['provider','url','model','cloud'].forEach(k=>x[k]=$(k).value.trim());save(x);localStorage.setItem(S,JSON.stringify({pass:$('pass').value}))};
  $('sv').onclick=()=>{keep();$('res').textContent='Saved.'};
  $('test').onclick=async()=>{keep();try{const r=await(await fetch(load().url+'/api/tags')).json();$('res').textContent='Connected. Installed: '+(r.models.map(m=>m.name).join(', ')||'none, run ollama pull qwen3:4b')}catch{$('res').textContent='Cannot reach Ollama. Check it is running and OLLAMA_ORIGINS allows this site (see README).'}}}
}
async function send(){const q=$('q').value.trim();if(!q||$('send').disabled)return;
 const d=load(),k=key(),w=mod(cur),m=mode,id=cur,hist=d.chats[k]||[];hist.push({role:'user',content:q});
 const weak=DATA.weeks.filter(x=>d.scores[x.week]?.score<7).map(x=>x.title).join('; ')||'none recorded';
 const system=`You mentor Vansh: HPE L1 infrastructure support (servers, iLO, Linux, Windows, VMware), little hands-on security, doesn't usually write code unaided. Goal: purple team, detection engineering, AI security. Mac is Apple Silicon. Labs only on systems he owns or is authorised to test. Mode: ${m}. ${MODES[m]}\nModule: ${w.title}. Run on: ${WHERE(w.week).join(". ")} Goal: ${w.goal} Tasks: ${w.tasks.map(t=>t.task).join(' | ').slice(0,1500)}\nWeak modules: ${weak}`;
 const log=$('log');log.insertAdjacentHTML('beforeend',`<div class="um user">${esc(q)}</div><div class="um">Thinking…</div>`);const out=log.lastElementChild;
 $('send').disabled=true;const ac=abort=new AbortController();let text='';
 try{const local=d.provider==='ollama',messages=[{role:'system',content:system},...hist.slice(-12)];
  const res=await fetch(local?d.url+'/api/chat':d.cloud,{method:'POST',signal:ac.signal,headers:{'Content-Type':'application/json',...(local?{}:{Authorization:'Bearer '+read(S,{pass:''}).pass})},body:JSON.stringify(local?{model:d.model,messages,think:false,keep_alive:'2m',options:{num_ctx:4096}}:{messages})});
  if(!res.ok)throw Error('HTTP '+res.status);
  const rd=res.body.getReader(),dec=new TextDecoder();let buf='';
  const eat=l=>{if(!l.trim())return;const j=JSON.parse(l);if(j.error)throw Error(j.error);text+=j.message?.content||'';if(text)out.textContent=text};
  for(;;){const{done,value}=await rd.read();if(done)break;buf+=dec.decode(value,{stream:true});const lines=buf.split('\n');buf=lines.pop();lines.forEach(eat)}
  eat(buf);if(!text)throw Error('empty reply');
  const x=load();x.chats[k]=[...hist,{role:'assistant',content:text}].slice(-30);
  const sc=text.match(/SCORE:\s*(10|\d)\/10/);if(m==='Quiz me'&&sc&&hist.filter(h=>h.role==='user').length>=6)x.scores[id]={score:+sc[1],at:Date.now()};
  save(x);if(out.isConnected)$('q').value='';
 }catch(e){out.textContent=ac.signal.aborted?'Stopped. This reply was not saved.':'No reply: '+e.message+'. Check AI setup.'}
 if(out.isConnected)$('send').disabled=false}
const open=()=>{if(!dlg.open){dlg.showModal();draw()}};window.mentor=n=>{cur=n;tab='Instructor';open()};$('uo').onclick=open;dlg.onclose=()=>abort?.abort();
addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key==='k'){e.preventDefault();open()}});
})();
