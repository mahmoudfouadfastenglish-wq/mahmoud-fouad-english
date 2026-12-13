document.title='Practice - Grade '+(+new URLSearchParams(location.search).get('g')||12)+' | Mahmoud Fouad Portal';
const G=+new URLSearchParams(location.search).get('g')||12;let IDS=[];
const SK={grammar:'Grammar',vocabulary:'Vocabulary',grammarandvocabulary:'Grammar and vocabulary',reading:'Reading'};
const KEY='portal-progress-v1';
const P=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}};
const save=p=>localStorage.setItem(KEY,JSON.stringify(p));
const day=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function record(kind,id,pct){const p=P();p.prac=p.prac||{};p.prac[id]=Math.max(p.prac[id]||0,pct);p.days=p.days||[];const t=day(new Date());if(!p.days.includes(t))p.days.push(t);save(p)}
function streak(p){const s=new Set(p.days||[]);let n=0,d=new Date();if(!s.has(day(d)))d.setDate(d.getDate()-1);while(s.has(day(d))){n++;d.setDate(d.getDate()-1)}return n}
let TESTS=[],POOL=[],META=[];
const mlist=()=>{const p=P();return ((p.mistakes||{})[G])||[]};
function setM(l){const p=P();p.mistakes=p.mistakes||{};p.mistakes[G]=l.slice(-40);save(p)}
function seeded(seed){let x=0;for(const c of seed)x=(x*31+c.charCodeAt(0))>>>0;return()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296}}
function shuffle(a,r){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function build(){for(const T of TESTS)for(const s of T.sections){const sk=s.id.replace(/\d+$/,'');if(!SK[sk])continue;let hint='';const items=[];for(const it of s.items){if(it.divider){hint=it.divider;continue}if(it.n&&(it.type==='short'?it.accept:it.options)&&!it.imgOptions)items.push(Object.assign({},it,{hint:hint||((it.type==='short'||!it.options)?((s.intro||[]).find(x=>/short answer/i.test(x))||''):'')}))}if(items.length<4)continue;if(!s.passage&&!items.every(x=>x.passage))continue;POOL.push({sk,title:(s.passageTitle||SK[sk]),pass:s.passage||'',intro:(s.intro||[])[0]||'',items,src:T.id+' '+s.id})}}
const norm=s=>String(s).toLowerCase().replace(/[\u2019']/g,'').replace(/[^a-z0-9: ]+/g,' ').replace(/\b(a|an|the)\b/g,' ').replace(/\s+/g,' ').trim();
function shortOK(it,v){const x=norm(v);if(!x)return false;return it.accept.some(a=>{const y=norm(a);return y&&(x===y||(x.split(' ').length<=y.split(' ').length+3&&(' '+x+' ').includes(' '+y+' ')))})}
function home(){
 const p=P(),b=p.best||{};const done=IDS.filter(i=>b[i]!=null).length;const top=Math.max(0,...IDS.map(i=>b[i]||0));
 let h=`<div class="hero"><h1><span class="hero-accent">Grade ${G}</span> - Semester 1</h1><p><span class="pbadge">Private review copy. Not for sharing yet.</span></p></div>
 <div class="stats"><div class="stat"><b>${done} / ${IDS.length}</b>Tests done</div><div class="stat"><b>${top?top+'%':'-'}</b>Best mark</div><div class="stat"><b>${streak(p)} day${streak(p)===1?'':'s'}</b>Streak</div><div class="stat"><b>1 passage</b><a style="color:#fff" href="#daily">Today's challenge</a></div></div>
 <p class="tag">Progress is saved on this device only. No names, no accounts.</p>
 ${POOL.length?`<div class="tcard"><div><b>Today's challenge</b><div class="meta">One short passage, same for everyone today</div></div><div class="acts"><a class="btn gold" href="#daily">Start</a></div></div>
 <div class="tcard"><div><b>Random test</b><div class="meta">2 passages (grammar/vocab and reading), different every time</div></div><div class="acts"><a class="btn gold" href="#random">Start</a></div></div>`:''}
${mlist().length?`<div class="tcard"><div><b>Review mistakes</b><div class="meta">${mlist().length} question${mlist().length===1?'':'s'} to look at again</div></div><div class="acts"><a class="btn gold" href="#mistakes">Review</a></div></div>`:''}
 ${POOL.length?'<h2 class="ph">Practice by skill</h2>':''}`;
 for(const k in SK)if(POOL.some(q=>q.sk===k))h+=`<div class="tcard"><div><b>${SK[k]}</b><div class="meta">${POOL.filter(q=>q.sk===k).length} sets, ${POOL.filter(q=>q.sk===k).reduce((n,x)=>n+x.items.length,0)} questions</div></div><div class="acts"><a class="btn gold" href="#skill-${k}">Practise</a></div></div>`;
 h+='<h2 class="ph">Full mock exams</h2>';
 for(const T of TESTS){const m=b[T.id];h+=`<div class="tcard"><div><b>${esc(T.title.replace(/^Grade \d+( - | )?(Semester 1 - |Unit \d+ - )?/,''))}</b><div class="meta">${T.totalMarks} marks, ${T.durationMin} min${m!=null?' · Best: '+m+'%':' · Not tried'}</div></div><div class="acts"><a class="btn gold" href="test.html?id=${T.id}">Start</a>${window.PDF&&PDF[T.id]?`<a class="btn" href="pdfs/${T.id}.pdf">Print PDF</a>`:''}</div></div>`}
 return h;
}
function run(title,sets,id){sets=(sets||[]).filter(Boolean);if(!sets.length){location.hash='';return}
 let h=`<div class="hero"><h1>${esc(title)}</h1><p><a class="btn gold" href="#">Back</a></p></div>`,n=0;const qs=[];
 sets.forEach(S=>{h+=`<div class="card sec"><h2>${esc(S.title)}</h2><p class="meta">${esc(S.intro)}</p><div class="pass" style="white-space:pre-line;background:#14356b;color:#fff;padding:10px;border-radius:8px">${esc(S.pass)}</div>`;
  let lastH='';const gaps=[...S.pass.matchAll(/\((\d+)\)\s*_{2,}|_{2,}\s*\((\d+)\)/g)].map(m=>m[1]||m[2]);let gi=0;S.items.forEach(it=>{const i=qs.length;qs.push(it);META[i]={from:S.title};if(it.hint&&it.hint!==lastH){h+=`<p class="meta"><b>${esc(it.hint)}</b></p>`;lastH=it.hint}const opts=it.type==='short'||!it.options?`<input type="text" maxlength="60" placeholder="Short answer" style="width:100%;padding:10px;font:inherit">`:it.options.map((o,k)=>`<label><input type="radio" name="q${i}" value="${k}"> ${esc(o)}</label>`).join('');
   const st=(!it.stem||it.stem==='Choose the correct option.')?'Gap ('+(gaps[gi++]||it.n)+')':it.stem;
   META[i].text=(it.passage?it.passage+' ':'')+st;{const g=st.match(/^(?:Gap )?\((\d+)\)$/);if(g){const k=S.pass.indexOf('('+g[1]+')');if(k>=0)META[i].text='Gap ('+g[1]+'): ...'+S.pass.slice(Math.max(0,k-70),k+60).replace(/\s+/g,' ')+'...'}}h+=`<div class="pq" data-i="${i}"><div><b>${i+1}.</b> ${esc(it.passage?it.passage+' ':'')}${esc(st)}</div>${opts}<div class="fb"></div></div>`});h+='</div>'});
 h+=`<div class="score"><div><span class="big" id="sc">-</span></div><div><button class="btn" id="go">Submit and mark</button></div></div>`;
 app.innerHTML=h;
 go.onclick=()=>{let a=0;qs.forEach((q,i)=>{const el=document.querySelector(`[data-i="${i}"]`);let ok,shown;if(q.type==='short'||!q.options){const v=el.querySelector('input').value.trim();ok=shortOK(q,v);shown=q.answerText||q.accept[0]}else{const c=el.querySelector('input:checked');ok=c&&+c.value===q.answer;shown=q.options[q.answer]}
  META[i].shown=shown;META[i].ok=!!ok;if(ok)a++;el.classList.add(ok?'ok':'no');el.querySelector('.fb').innerHTML=(ok?'✅ Correct':'❌ Not correct. Answer: '+esc(shown))+(q.explanation?'<br><small>'+esc(q.explanation)+'</small>':'');el.querySelectorAll('input').forEach(x=>x.disabled=true)});const pct=Math.round(a/qs.length*100);sc.textContent=a+' / '+qs.length+' ('+pct+'%)';record('p',id,pct);{let l=mlist();qs.forEach((q,i)=>{const m=META[i],k=m.from+'|'+m.text;l=l.filter(x=>x.k!==k);if(!m.ok)l.push({k,from:m.from,text:m.text,ans:m.shown})});setM(l)}go.disabled=true}
}
function review(){const l=mlist();let h=`<div class="hero"><h1>Review mistakes</h1><p><a class="btn gold" href="#">Back</a></p></div>`;
 if(!l.length)h+='<div class="card sec"><p>No mistakes saved. Well done.</p></div>';
 else{h+='<p class="tag">Questions you got wrong, with the correct answer. Saved on this device only. A question leaves this list when you answer it correctly.</p>';
  l.slice().reverse().forEach(x=>{h+=`<div class="card sec"><p class="meta">${esc(x.from)}</p><p><b>${esc(x.text)}</b></p><p>✅ Answer: ${esc(x.ans)}</p></div>`});
  h+='<p><button class="btn" id="clr">Clear this list</button></p>'}
 app.innerHTML=h;const c=document.getElementById('clr');if(c)c.onclick=()=>{setM([]);review()}}
function route(){window.scrollTo(0,0);const h=location.hash.slice(1);
 if(h==='mistakes')review();
 else if(h==='daily'){const r=seeded(day(new Date()));run("Today's challenge",shuffle(POOL,r).slice(0,1),'daily')}
 else if(h==='random'){const gp=POOL.filter(q=>q.sk!=='reading'),rp=POOL.filter(q=>q.sk==='reading'),g=shuffle(gp,Math.random)[0],rd=shuffle(rp,Math.random)[0];run('Random test',[g,rd].filter(Boolean),'random')}
 else if(h.startsWith('skill-')){const k=h.slice(6);run(SK[k]+' practice',shuffle(POOL.filter(q=>q.sk===k),Math.random).slice(0,1),'skill-'+k)}
 else app.innerHTML=home()}
(async()=>{topbar();const cat=await getJSON('data/catalog.json');IDS=cat.tests.filter(x=>x.grade===G).map(x=>x.id);TESTS=await Promise.all(IDS.map(i=>getJSON('data/tests/'+i+'.json')));build();const pdf={};await Promise.all(IDS.map(i=>fetch('pdfs/'+i+'.pdf',{method:'HEAD'}).then(r=>{pdf[i]=r.ok}).catch(()=>{pdf[i]=false})));window.PDF=pdf;footer();route();addEventListener('hashchange',route)})();
