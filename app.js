const R={
bandit:['OverTheWire Bandit','overthewire.org/wargames/bandit/'],unhatched:['NDG Linux Unhatched','www.netdevgroup.com/online/courses/open-source/linux-unhatched'],
net:['Cisco Networking Basics','www.netacad.com/courses/networking-basics/how-routers-work?courseLang=en-US'],shark:['Wireshark documentation','www.wireshark.org/docs/'],nmap:['Nmap reference guide','nmap.org/book/man.html'],utm:['UTM virtual machines','getutm.app/'],
splunk:['Cisco: Introduction to Splunk','www.netacad.com/courses/splunk-introduction-to-splunk?courseLang=en-US'],soc:['Cisco: Splunk for the defense analyst','www.netacad.com/courses/splunk-security-operations-and-the-defense-analyst?courseLang=en-US'],
sysmon:['Microsoft Sysmon','learn.microsoft.com/sysinternals/downloads/sysmon'],btlo:['Blue Team Labs Online','blueteamlabs.online/'],wazuh:['Wazuh quickstart','documentation.wazuh.com/current/quickstart.html'],
paths:['PortSwigger learning paths','portswigger.net/web-security/learning-paths/'],sqli:['PortSwigger: SQL injection','portswigger.net/web-security/sql-injection'],xss:['PortSwigger: cross-site scripting','portswigger.net/web-security/cross-site-scripting'],auth:['PortSwigger: authentication','portswigger.net/web-security/authentication'],access:['PortSwigger: access control','portswigger.net/web-security/access-control'],ssrf:['PortSwigger: SSRF','portswigger.net/web-security/ssrf'],
attack:['MITRE ATT&CK resources','attack.mitre.org/resources/'],nav:['ATT&CK Navigator','mitre-attack.github.io/attack-navigator/'],art:['Atomic Red Team: getting started','www.atomicredteam.io/docs/invoke-atomicredteam/getting-started'],sigma:['Sigma rules and guide','github.com/SigmaHQ/sigma'],spec:['Sigma specification','github.com/SigmaHQ/sigma-specification'],
owasp:['OWASP LLM Top 10','github.com/GenAI-Security-Project/GenAI-LLM-Top10'],atlas:['MITRE ATLAS','atlas.mitre.org/'],llm:['PortSwigger: LLM attacks','portswigger.net/web-security/llm-attacks'],indirect:['Lab: indirect prompt injection','portswigger.net/web-security/llm-attacks/lab-indirect-prompt-injection'],ollama:['Ollama documentation','docs.ollama.com/'],garak:['garak reference','reference.garak.ai/en/stable/'],pyrit:['PyRIT documentation','microsoft.github.io/PyRIT/'],gh:['GitHub','github.com/']};
// one row per module: resources, what to cover
const M=`unhatched bandit|Navigation, files, help pages; Bandit levels 0 to 3
unhatched bandit|Permissions, users, processes, logs
net shark|DNS, TCP, TLS, HTTP; follow one request in a capture
nmap utm|Host discovery, port states, service detection
soc btlo|Alerts, triage, escalation; one beginner investigation
splunk|Search, filter, stats, time ranges
sysmon|Process, network and file events; event IDs 1, 3, 11
btlo soc|Form a hypothesis, build a timeline
wazuh utm|One server, one agent, one alert end to end
attack paths|Scope, rules of engagement, phases of a test
nmap|Enumeration and recording evidence
sqli xss|Concept pages, then the apprentice labs
auth access ssrf|Concept pages, then the apprentice labs
attack nav|Tactics versus techniques; map one attack chain
attack art|Pair each action with the telemetry it should leave
art|Read a test before running it; run in a VM; clean up
sigma spec|Rule fields, log sources, conditions, false positives
sigma nav|Tune a noisy rule; mark real coverage
art nav|Run, detect, fix, retest, report
owasp atlas|Draw trust boundaries; map threats
llm indirect|Direct and indirect injection, then the lab
owasp llm|Retrieval permissions and data leakage
ollama|Local API, model choice, logging
garak|Choose probes, read failures, retest
pyrit|Targets, attacks, scorers
owasp atlas|Controls and the log fields that reveal abuse
owasp atlas|Scope, data flow, threats, success criteria
ollama gh|Smallest working app with deliberate weaknesses
llm garak pyrit|Manual tests first, then automated
owasp|One control per finding, then retest
sigma wazuh|Log prompts safely; alert on abuse
gh attack|Publish sanitised evidence; rehearse explaining it`.split('\n').map(l=>{const[a,b]=l.split('|');return[a.split(' '),b]});
const P=[
['Foundations','Explain what happens on a host and a network when someone runs a command or opens a site.'],
['SOC analyst','Take an alert, gather evidence, build a timeline and defend your verdict.'],
['Offensive basics','Perform a scoped test and write a finding an engineer can act on.'],
['Detection engineering','Write a rule, prove it fires, measure its false positives and state what it misses.'],
['AI security','Threat-model an LLM app, demonstrate an injection and verify a fix.'],
['Portfolio','Walk an interviewer through one system you built, attacked, hardened and monitored.']];
const done=(w,i)=>localStorage.getItem(taskStoragePrefix+w.week+'-'+i)==='1';
const full=w=>w.tasks.every((t,i)=>done(w,i));
const $=s=>document.querySelector(s);
function draw(){const w=DATA.weeks.find(x=>'#m'+x.week===location.hash)||DATA.weeks.find(x=>!full(x))||DATA.weeks[0],[res,focus]=M[w.week-1],l=L[w.week];
$('aside').innerHTML='<strong>Operator / 01</strong>'+P.map((p,i)=>{const ms=DATA.weeks.filter(x=>x.phase===i);return`<a class="ph" href="#m${ms[0].week}">${p[0]} <span class="m">${ms.filter(full).length}/${ms.length}</span></a>`+(i===w.phase?ms.map(x=>`<a href="#m${x.week}" ${x===w?'aria-current="page"':''}>${x.week}. ${esc(x.title)}</a>`).join(''):'')}).join('')+'<h2>Tools</h2><a href="classic.html">Schedule, backup and checklists</a>';
$('main').innerHTML=`<div class="m">Module ${w.week} of ${DATA.weeks.length}, ${P[w.phase][0]}</div><h1>${esc(w.title)}</h1><p class="m">${esc(w.goal)}</p>
<h2>1. Study</h2><p>${focus}.</p><ul>${res.map(k=>`<li><a href="https://${R[k][1]}" target="_blank" rel="noopener">${R[k][0]}</a></li>`).join('')}</ul>${l?`<details><summary>Read the built-in lesson</summary><p>${l.idea} ${l.deep}</p><pre>${esc(l.code)}</pre><p>Expect: ${l.expect}</p><p>If stuck: ${l.stuck}</p><p>Defender view: ${l.defend}</p></details>`:''}
<h2>2. Practise</h2>${w.tasks.map((t,i)=>`<label><input type="checkbox" data-i="${i}" ${done(w,i)?'checked':''}><span>${esc(t.task)}</span></label>`).join('')}
<h2>3. Prove it</h2><p>Publish: ${esc(w.deliverable)}</p><p>Challenge: ${esc(w.boss)}</p>
<h2>Job-ready bar for this phase</h2><p>${P[w.phase][1]}</p><button>Quiz or ask the mentor</button>`;
$('main').querySelectorAll('input').forEach(c=>c.onchange=()=>{localStorage.setItem(taskStoragePrefix+w.week+'-'+c.dataset.i,c.checked?'1':'0');const y=scrollY;draw();scrollTo(0,y)});
$('main button').onclick=()=>window.mentor(w.week)}
addEventListener('hashchange',()=>{draw();scrollTo(0,0)});draw();
