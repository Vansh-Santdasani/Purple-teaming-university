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
const EXTRA=[["purple-ai-roadmap-soft-", "workspace", "Set up your learning home 20 min \u00b7 Create folders for notes, labs, evidence and projects.", "Warm-ups before you start"], ["purple-ai-roadmap-soft-", "terminal", "Have a calm terminal session 15\u201320 min \u00b7 Run pwd, whoami, uname -a and ls -la. Ask AI to explain each output.", "Warm-ups before you start"], ["purple-ai-roadmap-soft-", "bandit", "Try OverTheWire Bandit level 0 20\u201330 min \u00b7 One tiny Linux win is enough.", "Warm-ups before you start"], ["purple-ai-roadmap-soft-", "notes", "Write your first field note 15 min \u00b7 Explain one command or security concept in your own words.", "Warm-ups before you start"], ["purple-ai-roadmap-soft-", "browse", "Explore the learning playground 20 min \u00b7 Bookmark one TryHackMe free room or PortSwigger learning path.", "Warm-ups before you start"], ["purple-ai-roadmap-extra-", "portfolio-0", "Linux host-triage checklist and packet-flow diagram", "Portfolio and readiness"], ["purple-ai-roadmap-extra-", "portfolio-1", "Two SOC investigations with evidence timelines", "Portfolio and readiness"], ["purple-ai-roadmap-extra-", "portfolio-2", "A small Splunk dashboard and at least 10 tested SPL searches", "Portfolio and readiness"], ["purple-ai-roadmap-extra-", "portfolio-3", "Two Sigma rules with matching and benign sample events", "Portfolio and readiness"], ["purple-ai-roadmap-extra-", "portfolio-4", "One controlled Atomic Red Team exercise with cleanup proof", "Portfolio and readiness"], ["purple-ai-roadmap-extra-", "portfolio-5", "ATT&CK Navigator coverage layer and purple-team exercise report", "Portfolio and readiness"], ["purple-ai-roadmap-extra-", "portfolio-6", "AI application threat model mapped to OWASP GenAI Top 10 and MITRE ATLAS", "Portfolio and readiness"], ["purple-ai-roadmap-extra-", "portfolio-7", "Sanitised garak and PyRIT assessment results against a local model/app", "Portfolio and readiness"], ["purple-ai-roadmap-extra-", "portfolio-8", "Capstone source, setup instructions, before/after tests, monitoring and residual-risk register", "Portfolio and readiness"], ["purple-ai-roadmap-extra-", "portfolio-9", "A 10-minute recorded or live demonstration and concise project write-up", "Portfolio and readiness"], ["purple-ai-roadmap-extra-", "ready-0", "I can explain a process, user, permission, service and log source on Linux.", "Portfolio and readiness"], ["purple-ai-roadmap-extra-", "ready-1", "I can explain DNS, TCP, TLS, ports and reconstruct a basic connection from a packet capture.", "Portfolio and readiness"], ["purple-ai-roadmap-extra-", "ready-2", "I can read Windows Security and Sysmon events and build a defensible timeline.", "Portfolio and readiness"], ["purple-ai-roadmap-extra-", "ready-3", "I can write and explain SPL searches, investigate an alert and document uncertainty.", "Portfolio and readiness"], ["purple-ai-roadmap-extra-", "ready-4", "I can conduct authorised web testing in a lab and explain root cause and remediation.", "Portfolio and readiness"], ["purple-ai-roadmap-extra-", "ready-5", "I can map observed behaviours to ATT&CK without claiming techniques I did not observe.", "Portfolio and readiness"], ["purple-ai-roadmap-extra-", "ready-6", "I can inspect an Atomic test before execution, run it in a disposable VM and verify cleanup.", "Portfolio and readiness"], ["purple-ai-roadmap-extra-", "ready-7", "I can write, validate and tune Sigma rules against real lab telemetry.", "Portfolio and readiness"], ["purple-ai-roadmap-extra-", "ready-8", "I can threat-model an LLM application including data, retrieval, tools, identity and trust boundaries.", "Portfolio and readiness"], ["purple-ai-roadmap-extra-", "ready-9", "I can use garak and PyRIT against an authorised local target and explain their limits.", "Portfolio and readiness"], ["purple-ai-roadmap-extra-", "ready-10", "I can demonstrate a repeatable attack \u2192 telemetry \u2192 detection \u2192 mitigation \u2192 retest loop.", "Portfolio and readiness"], ["purple-ai-roadmap-extra-", "ready-11", "I can show a clean portfolio with reproducible steps and no secrets or private data.", "Portfolio and readiness"]];
