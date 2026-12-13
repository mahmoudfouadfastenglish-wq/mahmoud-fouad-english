const qs=new URLSearchParams(location.search);
let EXAM=qs.get('mode')==='exam';
const norm=s=>String(s).toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9: ]+/g,' ').replace(/\b(a|an|the)\b/g,' ').replace(/\s+/g,' ').trim();
function shortOK(it,v){const x=norm(v);if(!x)return false;return it.accept.some(a=>{const y=norm(a);if(!y)return false;return x===y||(x.split(' ').length<=y.split(' ').length+3&&(' '+x+' ').includes(' '+y+' '))})}
let T,state={done:false};
const API="https://script.google.com/macros/s/AKfycbyElZHEQkinN-82TnnCz0NOXUEn88lfLtYg7B_h_wWBe-G9V_jY4caA7CK0Wp4D_aTj/exec";
let COLLECT=false,SEND=false,CID=(crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random()).replace(/[^a-z0-9-]/gi,'').slice(0,36),PHOTOS=[];
const sel=it=>document.querySelector(`[data-q="${it.n}"]`);
function getAns(it){const q=sel(it);if(it.type==='short')return q.querySelector('input').value.trim();const c=q.querySelector('input:checked');return c?+c.value:null}
const emo=e=>[...e].map(c=>`<img class="em" alt="" src="img/${c.codePointAt(0).toString(16)}.svg">`).join('');
const picGrid=ps=>ps?`<div class="pics">${ps.map(p=>`<div class="pic"><div class="e">${typeof p==='string'?`<img src="${p}" alt="" style="max-width:100%;max-height:120px">`:emo(p.emoji)}</div><b>${typeof p==='string'?String.fromCharCode(65+ps.indexOf(p)):p.id}</b></div>`).join('')}</div>`:'';
const textsBox=ts=>ts?`<div class="passage ltr" style="margin:8px 0">${ts.map(x=>`<p style="margin:6px 0;white-space:pre-line"><b>${esc(x.id)}.</b> ${esc(x.text.replace(/^[A-F]\.\s*/,''))}</p>`).join('')}</div>`:'';
const picGridPaper=ps=>ps?`<div class="pics">${ps.map(p=>`<div class="pic"><div class="e">${typeof p==='string'?`<img src="${p}" alt="" style="max-width:100%;max-height:120px">`:emo(p.emoji)}</div><b>${typeof p==='string'?String.fromCharCode(65+ps.indexOf(p)):p.id}</b></div>`).join('')}</div>`:'';
function qHTML(it,i){
 const lab=it.imgOptions?it.imgOptions.map((src,k)=>`<label class="imgopt"><img src="${src}" alt=""><br><input type="radio" name="q${it.n}" value="${k}"> <b>${esc(it.options?it.options[k]:'')}</b></label>`).join(''):it.options?it.options.map((o,k)=>`<label><input type="radio" name="q${it.n}" value="${k}"><span>${esc(o)}</span></label>`).join(''):`<input type="text" maxlength="60" placeholder="${arT('__short_ph')}" dir="rtl">`;
 const letters=it.options&&it.options.every(o=>/^[A-F]$/.test(o));
 const emoji=/^[^\w\s]{1,6}$/u.test(it.stem);
 return `<div class="q ${letters||/^Gap \(\d+\)$/.test(it.stem||'')?'inl':''}" data-q="${it.n}"><div class="stem"><span class="num">${it.n}.</span>${emoji?`<span class="bigE">${emo(it.stem)}</span>`:esc(String(it.stem).replace(/^Gap (\(\d+\))$/,'$1'))}${it.star?' <span class="star" title="challenge">★</span>':''}</div>${/^g5-s1-/.test(T.id)&&it.img?`<div class="qimg"><img src="${it.img}" alt="" style="max-width:100%;max-height:170px;display:block;margin:6px 0"></div>`:''}<div class="opts">${lab}</div><div class="res hide"></div></div>`;
}
function audioBlock(s,id){if(s.audioPending)return `<div class="note">${LANG==='ar'?'التسجيل الصوتي قيد الإعداد.':'Audio recording coming soon.'}</div>`;return s.audio?`<div class="audio"><audio controls preload="metadata" src="${s.audio}"></audio><div style="text-align:center;font-size:12px"><a href="listen.html?t=${id}&s=${s.id}"><img alt="QR" src="qr/${id}-${s.id}.svg"></a><br>${t('scan')}</div></div>`:''}
function screenHTML(){
 let h=`<div class="hero"><h1>${esc(T.title)}</h1><p>${t('time2')}: ${T.durationMin} min · ${T.totalMarks} ${t('marks')} · ${t('stars')}</p><p class="actions"><button class="btn gold" onclick="doPrint(false)">${t('print')}</button> ${/^(g8|g9|g11)-s1-test[123]$|^g10-s1-test[1-8]$|^g12-s1-mock\d+$|^g5-u4-test1$/.test(T.id)?`${!/^(g8|g9|g11)-s1-test[123]$|^g12-s1-mock\d+$|^g5-u4-test1$/.test(T.id)?'':`${!/^(g8|g9|g11)-s1-test[123]$|^g12-s1-mock\d+$|^g5-u4-test1$/.test(T.id)?'':`${!/^(g8|g9|g11)-s1-test[123]$|^g12-s1-mock\d+$|^g5-u4-test1$/.test(T.id)?'':`<a class="btn gold" href="pdfs/${T.id}.pdf" download>${t('pdf')}</a>`}`}`}`:''}</p></div>${COLLECT?'<div class="ins" dir="rtl" lang="ar">يُصحّح النظام أسئلة الاختيار تلقائياً، ويُصحّح المعلم الإجابات الكتابية القصيرة ومهام الكتابة.</div>':insBlock(['__short'])}`;
 for(const s of T.sections){
  h+=`<div class="card sec"><h2>${esc(s.header||s.title)}</h2>`;
  h+=audioBlock(s,T.id);
  if(s.intro&&s.intro.length&&s.type!=='writing')h+=insBlock(s.intro);
  if(s.passageTitle)h+=`<b>${esc(s.passageTitle)}</b>`;
  h+=picGrid(s.pictures);
  h+=textsBox(s.texts);
  if(s.passage)h+=`<div class="passage ltr">${esc(s.passage)}</div>`;
  if(s.type==='writing'){h+=`<div class="q ltr" style="direction:ltr">${s.intro.filter(l=>!/^Mark on the SAH/.test(l)).map(esc).join('<br>')}${s.img?`<div style="text-align:center;margin:8px 0"><img src="${s.img}" style="max-width:100%"></div>`:''}<br><br><textarea rows="9" data-w="${s.id}"></textarea>${COLLECT?attachBox(s.id):''}${insBlock(['__write'])}<div class="model hide"><b>${t('model')}</b><div class="passage ltr">${esc(s.model||'')}</div></div></div>`}
  let i=0;for(const it of s.items){
   if(it.divider){h+=insBlock([it.divider]);continue}
   if(it.passage)h+=`<div class="passage ltr">${esc(it.passage)}</div>`;
   h+=qHTML(it,i++);
  }
  h+='</div>';
 }
 if(SEND)h+=collectCard();
 h+=`<div id="result" class="card hide"></div><div class="score"><div><span class="big" id="sc">–</span></div><div><button class="btn" id="sub">${t('submit')}</button> <button class="btn ghost hide" id="rt">${t('retry')}</button></div></div>`;
 return h;
}
function items(){return T.sections.flatMap(s=>s.items.filter(i=>i.n).map(i=>({s,i})))}
function submit(){
 if(SEND){const n=document.getElementById('sn').value.trim(),c=document.getElementById('sc2').value.trim();if(!n||!c){alert('Please write your full name and your class (for example 12/1) before you submit.');(n?document.getElementById('sc2'):document.getElementById('sn')).focus();return}}
 let sc=0,tot=0;const by=[],det=[],wrong=[];
 for(const s of T.sections){let a=0,b=0;for(const it of s.items){if(!it.n)continue;
   if(COLLECT&&it.type==='short'){const q=sel(it),r=q.querySelector('.res');q.classList.add('pend');r.classList.remove('hide');r.innerHTML='\u23f3 Your answer: <b>'+esc(getAns(it)||'(not answered)')+'</b> \u00b7 Your teacher will mark this answer.';q.querySelectorAll('input').forEach(x=>x.disabled=true);continue}
   b++;const q=sel(it),v=getAns(it);
   const ok=it.type==='short'?shortOK(it,v||''):v===it.answer;if(ok)a++;else wrong.push({s:s,i:it});det.push({n:it.n,sec:s.title,ok:ok?1:0});
   q.classList.add(ok?'ok':'no');const r=q.querySelector('.res');r.classList.remove('hide');
   const yours=v===null||v===''?t('unans'):(it.options?it.options[v]:v);
   r.innerHTML=`${ok?'✅ '+t('correct'):'❌ '+t('wrong')} · ${t('yourAns')}: <b>${esc(yours)}</b>${ok?'':` · ${t('answer')}: <b>${esc(it.answerText||it.options[it.answer])}</b>${it.explanation?`<div class="why"><b>${t('why')}:</b> ${esc(it.explanation)}</div>`:''}`}`;
   q.querySelectorAll('input').forEach(x=>x.disabled=true)}
  if(b)by.push([s.title,a,b]);sc+=a;tot+=b}
 const pctv=tot?Math.round(sc/tot*100):0;
 document.getElementById('sc').textContent=`${COLLECT?'Objective score':t('score')}: ${sc} ${t('of')} ${tot} · ${pctv}%`;
 OBJ=[sc,tot];try{if(tot&&T&&T.id){const K='portal-progress-v1',p=JSON.parse(localStorage.getItem(K)||'{}');p.best=p.best||{};p.best[T.id]=Math.max(p.best[T.id]||0,Math.round(sc/tot*100));p.days=p.days||[];const D=new Date(),d=D.getFullYear()+'-'+String(D.getMonth()+1).padStart(2,'0')+'-'+String(D.getDate()).padStart(2,'0');if(!p.days.includes(d))p.days.push(d);localStorage.setItem(K,JSON.stringify(p))}}catch(e){}
 const R=document.getElementById('result');R.classList.remove('hide');
 const manual=COLLECT?manualMax():0,sman=COLLECT?manualItems().length:0;
 R.innerHTML=`<h2>Your result</h2><div class="rbig"><span class="rnum">${sc}</span><span class="rof">/ ${tot}</span><span class="rpct">${pctv}%</span></div><p class="rtip">You got ${sc} of ${tot} right in the questions marked on this page.</p><table class="tbl">${by.map(x=>`<tr><td>${esc(x[0])}</td><td>${x[1]} / ${x[2]}</td></tr>`).join('')}</table>${manual?`<p class="rtip" style="margin-top:10px">Your teacher marks ${manual} more marks: ${sman?'the short written answers and the writing':'the writing'}.</p>`:''}${COLLECT?'':insBlock(['__write'])}<p style="margin-top:12px"><b>Best wishes,<br>Mr. Mahmoud Fouad</b></p>`;
 if(!COLLECT)document.querySelectorAll('.model').forEach(m=>m.classList.remove('hide'));
 try{const bd=badgesFor(pctv,tot,wrong.length);if(bd.length)R.insertAdjacentHTML('beforeend','<p style="margin-top:10px">'+bd.map(b=>'<span style="display:inline-block;background:#fff6dd;border:1px solid #e8cf8a;border-radius:999px;padding:4px 10px;margin:0 4px 4px 0;font-size:13px">'+b+'</span>').join('')+'</p>')}catch(e){}
 if(!COLLECT&&wrong.length)R.insertAdjacentHTML('beforeend','<p style="margin-top:14px"><button class="btn" id="drillbtn">تدرّب على '+wrong.length+' سؤال غلطت فيهم</button></p>'),document.getElementById('drillbtn').onclick=()=>startDrill(wrong);
 document.getElementById('sub').classList.add('hide');document.getElementById('rt').classList.remove('hide');
 R.scrollIntoView({behavior:'smooth'});
 if(SEND)startSend(by);
try{R.insertAdjacentHTML("beforeend","<p style=\"margin-top:14px\"><input id=\"dlname\" placeholder=\"اسمك وصفك\" style=\"padding:8px;border:1px solid #ccc;border-radius:8px;min-width:200px\"><button class=\"btn\" id=\"dlres\" style=\"margin-inline-start:8px\">⬇ نزّل نتيجتي</button></p>");document.getElementById("dlres").onclick=function(){var nm=(document.getElementById("dlname").value||"").trim();var o={app:"mf-portal",v:1,test:T.id,title:T.title,grade:T.grade,name:nm,date:new Date().toISOString(),score:sc,total:tot,pct:pctv,sections:by,items:det};var b=new Blob([JSON.stringify(o)],{type:"application/json"});var u=URL.createObjectURL(b);var a=document.createElement("a");a.href=u;a.download="result-"+T.id+"-"+o.date.slice(0,10)+".json";document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},3000)}}catch(e){}
}

function manualItems(){return T.sections.flatMap(s=>s.items.filter(i=>i.n&&i.type==='short').map(i=>({s,i})))}
function manualMax(){return T.sections.filter(x=>x.type==='writing').reduce((a,x)=>a+x.marks,0)+manualItems().length}
function collectCard(){
 const wr=T.sections.filter(x=>x.type==='writing');
 return `<div class="card" id="whoCard"><h2>Your name, your class, then submit</h2>
 <p>1) Solve the questions. 2) ${wr.length?'Write your writing task'+(wr.length>1?'s':'')+' in the box'+(wr.length>1?'es':'')+', then ':''}write your full name and your class below. 3) Press Submit.</p>
 <p>You will see your objective score at once. The questions with a short written answer are marked by your teacher, not by the page. Your teacher marks these answers${wr.length?' and your writing':''} (${manualMax()} marks in all) and sends you the marks and feedback. You will get a receipt code. Save it.</p>
 <label><b>Full name</b></label><input type="text" id="sn" maxlength="60" autocomplete="name" style="width:100%;padding:10px;margin:4px 0 10px;font-size:16px" dir="ltr">
 <label><b>Class</b> (for example 12/1)</label><input type="text" id="sc2" maxlength="30" style="width:100%;padding:10px;margin:4px 0 10px;font-size:16px" dir="ltr"></div>
 <div class="card" id="chkCard"><h2>Already submitted? Check your result</h2><input type="text" id="tk" maxlength="12" placeholder="Receipt code" style="padding:10px;font-size:16px;text-transform:uppercase" dir="ltr"> <button class="btn" id="tkb" type="button">Check my result</button><div id="tkr" style="margin-top:10px"></div></div>`;
}
function attachBox(id){return `<div class="attachbox" style="margin:8px 0 12px;padding:12px;border:2px dashed #c9a24a;border-radius:10px"><b>Or write on paper and attach a photo</b><div class="note" style="margin:4px 0 8px">Take a clear photo of your paper answer, or choose one from your phone (up to 4 photos in all).</div><label class="btn ghost" style="display:inline-block;padding:12px 18px;font-size:16px;cursor:pointer;min-height:44px">\ud83d\udcf7 Attach photo<input type="file" accept="image/*" multiple data-wp="${id}" style="display:none"></label><div class="note" data-wpn="${id}" style="margin-top:6px"></div><div data-wpt="${id}" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px"></div></div>`}
function photoInputs(){return [...document.querySelectorAll('input[data-wp],#ph')]}
function updPh(){let tot=0;photoInputs().forEach(x=>tot+=x.files.length);
 const msg=tot?(tot>4?'You chose '+tot+' photos. Only the first 4 will be sent.':tot+' photo(s) selected.'):'';
 const p=document.getElementById('phn');if(p)p.textContent=msg;
 document.querySelectorAll('[data-wpn]').forEach(n=>{n.textContent=msg});
 document.querySelectorAll('[data-wpt]').forEach(t=>{t.innerHTML='';const i=document.querySelector('input[data-wp="'+t.dataset.wpt+'"]');if(i)[...i.files].forEach(f=>{const im=document.createElement('img');im.src=URL.createObjectURL(f);im.style.cssText='width:72px;height:72px;object-fit:cover;border-radius:8px;border:1px solid #ccc';t.appendChild(im)})})}
function readImg(f){return new Promise((ok,no)=>{const r=new FileReader();r.onerror=no;r.onload=()=>{const im=new Image();im.onerror=no;im.onload=()=>{const m=1400,k=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);ok(c.toDataURL('image/jpeg',0.72).split(',')[1])};im.src=r.result};r.readAsDataURL(f)})}
function jsonp(u){return new Promise(function(ok,no){var n='jcb'+Math.floor(Math.random()*1e9),s=document.createElement('script'),done=false;function fin(){if(done)return;done=true;clearTimeout(t);try{delete window[n]}catch(e){}s.remove()}var t=setTimeout(function(){fin();no(new Error('timeout'))},20000);window[n]=function(d){fin();ok(d)};s.onerror=function(){fin();no(new Error('net'))};s.src=u+(u.indexOf('?')<0?'?':'&')+'callback='+n;document.head.appendChild(s)})}
async function post(o){if(o&&o.a==='result'){return await jsonp(API+'?a=result&token='+encodeURIComponent(o.token||''))}await fetch(API,{method:'POST',mode:'no-cors',body:JSON.stringify(o)});for(var i=0;i<8;i++){await new Promise(function(r){setTimeout(r,1500)});var d=await jsonp(API+'?cid='+encodeURIComponent(o.cid||''));if(d&&d.ok&&d.token)return d}throw new Error('not sent')}
function sendBox(h){let b=document.getElementById('sendBox');if(!b){b=document.createElement('div');b.id='sendBox';b.className='card';document.getElementById('result').after(b)}b.innerHTML=h;return b}
async function startSend(by){
 sendBox('<h2>Sending your writing…</h2><p>Please wait. Do not close this page.</p>');
 let photos=[];
 const ptask=[];try{const fs=[];photoInputs().forEach(x=>[...x.files].forEach(f=>fs.push([x.dataset.wp||'extra',f])));for(const [k,f] of fs.slice(0,4)){photos.push(await readImg(f));ptask.push(k)}}catch(e){photos=[];ptask.length=0}
 const answers=items().map(({i})=>({n:i.n,a:getAns(i)}));
 const writing=[...document.querySelectorAll('textarea[data-w]')].map(x=>({id:x.dataset.w,text:x.value.trim()}));
 document.querySelectorAll('textarea[data-w]').forEach(x=>x.readOnly=true);
 window.__payload={a:'submit',cid:CID,exam:T.id,name:document.getElementById('sn').value.trim(),cls:document.getElementById('sc2').value.trim(),objScore:OBJ[0],objTotal:OBJ[1],answers,writing,photos,photoTasks:ptask,manual:manualItems().map(({s,i})=>({n:i.n,sec:s.title,stem:i.stem,ans:getAns(i),key:i.answerText||(i.accept||[])[0]||''}))};
 doSend();
}
async function doSend(){
 try{
  const r=await post(window.__payload);
  if(r&&r.ok&&r.token){try{localStorage.setItem('tok-'+T.id,r.token)}catch(e){}try{localStorage.setItem('sheet-'+T.id+'-'+r.token,JSON.stringify((window.__payload&&window.__payload.answers)||[]))}catch(e){}
   sendBox(`<h2>Your submission arrived ✅</h2><p><b>${esc(window.__payload.name)}</b> · Class <b>${esc(window.__payload.cls)}</b></p><p>Your teacher has received your answers for this test. Your receipt code:</p><div style="font-size:34px;font-weight:800;letter-spacing:4px;text-align:center;direction:ltr;margin:10px 0">${esc(r.token)}</div><p>Save this code (take a screenshot). Come back to this page later, type the code in the box <b>Check your result</b>, and you will see your mark and feedback from your teacher.</p><p><b>Best wishes,<br>Mr.Mahmoud Fouad</b></p>`);
   const tk=document.getElementById('tk');if(tk)tk.value=r.token;
  }else if(r&&r.err==='limit'){sendBox('<h2>Too many submissions</h2><p>You have already sent this test several times. Please ask your teacher.</p>')}
  else throw new Error('x');
 }catch(e){
  sendBox('<h2>Not sent yet ⚠️</h2><p>Your writing was <b>not</b> sent. Check your internet and press the button. Your answers stay on this page, so do not close it.</p><button class="btn" id="rsend" type="button">Send again</button>');
  document.getElementById('rsend').onclick=()=>{sendBox('<h2>Sending your writing…</h2>');doSend()};
 }
}
function ansSheet(tk){try{const v=localStorage.getItem('sheet-'+T.id+'-'+tk);if(v)return JSON.parse(v)}catch(e){}return null}
function mistakesHTML(ans){
 if(!ans||!ans.length)return `<p class="note">The question-by-question list appears on the phone or computer you used to submit this test. On another device, ask your teacher for it.</p>`;
 const map={};ans.forEach(x=>{if(x)map[x.n]=x.a});let h='';
 for(const {i} of items()){
  const v=map[i.n];
  if(i.type==='short'){const y=(v===null||v===undefined||String(v).trim()==='')?t('unans'):v;
   h+=`<div style="margin:6px 0;padding:8px 0;border-bottom:1px solid rgba(128,128,128,.35)"><b>${i.n}.</b> ${esc(String(i.stem||''))}<br>\u23f3 ${t('yourAns')}: <b>${esc(y)}</b> \u00b7 marked by your teacher${i.explanation?`<div class="why"><b>${t('why')}:</b> ${esc(i.explanation)}</div>`:''}</div>`;continue}
  const ok=v===i.answer,y=(v===null||v===undefined||v==='')?t('unans'):(i.options?i.options[v]:v);
  h+=`<div style="margin:6px 0;padding:8px 0;border-bottom:1px solid rgba(128,128,128,.35)"><b>${i.n}.</b> ${esc(String(i.stem||''))}<br>${ok?'\u2705 '+t('correct'):'\u274c '+t('wrong')} \u00b7 ${t('yourAns')}: <b>${esc(y)}</b>${ok?'':` \u00b7 ${t('answer')}: <b>${esc(i.answerText||i.options[i.answer])}</b>`}${i.explanation?`<div class="why">${esc(i.explanation)}</div>`:''}</div>`;
 }
 return h}
function resHTML(r,tk){
 const wr=T.sections.filter(x=>x.type==='writing');
 if(r.status!=='reviewed')return `<p><b>${esc(r.name)}</b>: objective score ${r.objScore} of ${r.objTotal}.</p><p>Your teacher has not marked your writing yet. Please come back later and press the button again.</p>`;
 const m=[Number(r.m1)||0,Number(r.m2)||0],wm=wr.map(x=>x.marks),mm=Number(r.mm)||0,mn=manualItems().length,tot=(Number(r.objScore)||0)+mm+m[0]+m[1];
 const gno=(T.id.match(/^g(\d+)/)||[])[1]||'',pct=T.totalMarks?Math.round(tot/T.totalMarks*100):0;
 const ans=(Array.isArray(r.answers)&&r.answers.length)?r.answers:ansSheet(tk);
 return `<h3>${esc(r.name)}</h3><div style="margin:10px 0 14px;padding:14px;border:2px solid #c9a24a;border-radius:12px;text-align:center"><div style="font-size:13px;letter-spacing:1px;text-transform:uppercase"><b>Final grade</b></div><div style="font-size:36px;font-weight:800;line-height:1.15">${tot} / ${T.totalMarks}</div><div style="font-size:15px">${pct}% \u00b7 Grade ${gno}</div></div><table class="tbl"><tr><td>Auto-marked questions</td><td>${r.objScore} / ${r.objTotal}</td></tr>${mn?`<tr><td>Short written answers</td><td>${mm} / ${mn}</td></tr>`:''}${wr.map((x,k)=>`<tr><td>${esc(x.title)}</td><td>${m[k]} / ${wm[k]}</td></tr>`).join('')}<tr><td><b>Total</b></td><td><b>${tot} / ${T.totalMarks}</b></td></tr></table><h3>Your answers</h3>${mistakesHTML(ans)}<div class="passage ltr" style="margin:10px 0;white-space:pre-line">${esc(r.feedback||'')}</div>${wr.map(x=>`<div class="model"><b>${t('model')} (${esc(x.title)})</b><div class="passage ltr">${esc(x.model||'')}</div></div>`).join('')}<p><b>Mr.Mahmoud Fouad</b></p>`;
}
async function checkResult(){
 const v=document.getElementById('tk').value.toUpperCase().replace(/[^A-Z0-9]/g,''),o=document.getElementById('tkr');
 if(v.length!==10){o.textContent='Please type your 10-character receipt code.';return}
 o.textContent='Checking…';
 try{const r=await post({a:'result',token:v});if(r&&r.ok&&r.exam===T.id){o.innerHTML=resHTML(r,v);var sb=document.getElementById('sub');if(sb)sb.classList.add('hide');var sc2=document.getElementById('sc');if(sc2)sc2.textContent=''}else if(r&&r.ok){o.textContent='This code belongs to a different test.'}else if(r&&r.err==='busy'){o.textContent='Too many tries. Wait a few minutes.'}else{o.textContent='Code not found. Check it and try again.'}}catch(e){o.textContent='Could not check now. Check your internet and try again.'}
}
function itemsHTML(s,key){let h='';
  for(const it of s.items){
   if(it.divider){h+=`<p class="dv"><b>${esc(it.divider)}</b></p>`;continue}
   if(it.passage)h+=`<div class="passage">${esc(it.passage)}</div>`;
   const mark=k=>key&&it.answer===k?'●':'○';
   const gapN=/^Gap \((\d+)\)$/.exec(it.stem||'')||(/^g12-s1-mock/.test(T.id)&&/^Choose the correct option\.?$/.test(it.stem||'')?[0,'']:null);
   if(gapN&&it.options&&!it.imgOptions&&it.type!=='tf'){h+=`<div class="q gapq"><b>${it.n}.</b> ${/^g12-s1-mock/.test(T.id)?'':'('+gapN[1]+') '}<span class="gapo">${it.options.map((o,k)=>`<span class="${key&&it.answer===k?'key':''}">${mark(k)} ${esc(o)}</span>`).join(' ')}</span></div>`;continue}
   const gapIn=T.inlineGaps&&it.options&&!it.imgOptions&&it.type!=='tf'&&(/_{3,}/.test(it.stem||'')||!it.stem);
   if(gapIn){const os=it.options.map((o,k)=>`<span class="${key&&it.answer===k?'key':''}">${mark(k)} ${esc(o)}</span>`).join('');
    h+=`<div class="q gapq"><b>${it.n}.</b> ${it.stem?esc(it.stem).replace(/_{3,}/,`<span class="gapo">${os}</span>`):`<span class="gapo">${os}</span>`}</div>`;continue}
   h+=`<div class="q"><b>${it.n}.</b> ${/^[^\w\s]{1,6}$/u.test(it.stem)?`<span class="bigE">${emo(it.stem)}</span>`:esc(it.stem)}${it.star&&key?' ★':''}${/^g5-s1-/.test(T.id)&&it.img?`<br><img src="${it.img}" alt="" style="max-height:110px">`:''}`;
   if(it.type==='tf')h+=`<div class="opts">${it.options.map((o,k)=>`<span>${key&&it.answer===k?'☑':'☐'} ${o}</span>`).join('')}</div>`;
   else if(it.imgOptions&&/^g5-s1-/.test(T.id)&&s.pictures&&s.pictures.length===it.imgOptions.length)h+=`<div class="opts">${it.imgOptions.map((src,k)=>`<span class="${key&&it.answer===k?'key':''}">${mark(k)} ${esc(it.options?it.options[k]:'')}</span>`).join('')}</div>`;else if(it.imgOptions&&/^g5-s1-/.test(T.id)&&s.pictures&&s.pictures.length===it.imgOptions.length)h+=`<div class="opts">${it.imgOptions.map((src,k)=>`<span class="${key&&it.answer===k?'key':''}">${mark(k)} ${esc(it.options?it.options[k]:'')}</span>`).join('')}</div>`;else if(it.imgOptions&&/^g5-s1-/.test(T.id)&&s.pictures&&s.pictures.length===it.imgOptions.length)h+=`<div class="opts">${it.imgOptions.map((src,k)=>`<span class="${key&&it.answer===k?'key':''}">${mark(k)} ${esc(it.options?it.options[k]:'')}</span>`).join('')}</div>`;else if(it.imgOptions&&/^g5-s1-/.test(T.id)&&s.pictures&&s.pictures.length===it.imgOptions.length)h+=`<div class="opts">${it.imgOptions.map((src,k)=>`<span class="${key&&it.answer===k?'key':''}">${mark(k)} ${esc(it.options?it.options[k]:'')}</span>`).join('')}</div>`;else if(it.imgOptions&&/^g5-s1-/.test(T.id)&&s.pictures&&s.pictures.length===it.imgOptions.length)h+=`<div class="opts">${it.imgOptions.map((src,k)=>`<span class="${key&&it.answer===k?'key':''}">${mark(k)} ${esc(it.options?it.options[k]:'')}</span>`).join('')}</div>`;else if(it.imgOptions&&/^g5-s1-/.test(T.id)&&s.pictures&&s.pictures.length===it.imgOptions.length)h+=`<div class="opts">${it.imgOptions.map((src,k)=>`<span class="${key&&it.answer===k?'key':''}">${mark(k)} ${esc(it.options?it.options[k]:'')}</span>`).join('')}</div>`;else if(it.imgOptions&&/^g5-s1-/.test(T.id)&&s.pictures&&s.pictures.length===it.imgOptions.length)h+=`<div class="opts">${it.imgOptions.map((src,k)=>`<span class="${key&&it.answer===k?'key':''}">${mark(k)} ${esc(it.options?it.options[k]:'')}</span>`).join('')}</div>`;else if(it.imgOptions&&/^g5-s1-/.test(T.id)&&s.pictures&&s.pictures.length===it.imgOptions.length)h+=`<div class="opts">${it.imgOptions.map((src,k)=>`<span class="${key&&it.answer===k?'key':''}">${mark(k)} ${esc(it.options?it.options[k]:'')}</span>`).join('')}</div>`;else if(it.imgOptions&&/^g5-s1-/.test(T.id)&&s.pictures&&s.pictures.length===it.imgOptions.length)h+=`<div class="opts">${it.imgOptions.map((src,k)=>`<span class="${key&&it.answer===k?'key':''}">${mark(k)} ${esc(it.options?it.options[k]:'')}</span>`).join('')}</div>`;else if(it.imgOptions&&/^g5-s1-/.test(T.id)&&s.pictures&&s.pictures.length===it.imgOptions.length)h+=`<div class="opts">${it.imgOptions.map((src,k)=>`<span class="${key&&it.answer===k?'key':''}">${mark(k)} ${esc(it.options?it.options[k]:'')}</span>`).join('')}</div>`;else if(it.imgOptions&&/^g5-s1-/.test(T.id)&&s.pictures&&s.pictures.length===it.imgOptions.length)h+=`<div class="opts">${it.imgOptions.map((src,k)=>`<span class="${key&&it.answer===k?'key':''}">${mark(k)} ${esc(it.options?it.options[k]:'')}</span>`).join('')}</div>`;else if(it.imgOptions)h+=`<div class="opts imgs">${it.imgOptions.map((src,k)=>`<span class="ip ${key&&it.answer===k?'key':''}">${mark(k)} <img src="${src}" alt=""> ${esc(it.options?it.options[k]:'')}</span>`).join('')}</div>`;
   else if(it.options)h+=`<div class="opts">${it.options.map((o,k)=>`<span class="${key&&it.answer===k?'key':''}">${mark(k)} ${esc(o)}</span>`).join('')}</div>`;
   else h+=key?`<div class="opts"><span class="key">${esc(it.answerText)}</span></div>`:'<div class="line"></div>';
   h+='</div>';
  }
return h}
function paperG12(key){
 const S=id=>T.sections.find(x=>x.id===id);
 const hd=s=>`<div class="sechead"><span>${esc(s.header||s.title)}</span></div>`;
 const pre=s=>{let h='';
  if(s.audio&&!s.audioPending)h+=`<div class="qr"><img src="qr/${T.id}-${s.id}.svg"><br>Scan to listen</div>`;
  if(s.type!=='writing'&&s.intro)h+=`<p>${s.intro.map(esc).join('<br>')}</p>`;
  if(s.passageTitle&&!/^(grammar|vocabulary)$/.test(s.id))h+=`<p><b>${esc(s.passageTitle)}</b></p>`;
  h+=picGridPaper(s.pictures);h+=textsBox(s.texts);
  if(s.passage)h+=`<div class="passage">${esc(s.passage)}</div>`;return h};
 const writ=(s,N)=>{let h=`<p>${s.intro.filter(l=>!/^Mark (on|with)/i.test(l)).map(esc).join('<br>')}</p>`;if(s.img)h+=`<div style="text-align:center"><img src="${s.img}" style="max-width:100%"></div>`;for(let k=0;k<N;k++)h+='<div class="line wl"></div>';if(key)h+=`<div class="passage"><b>${t('model')}:</b>\n${esc(s.model||'')}</div>`;return h};
  const foot=N=>`<div class="foot">Mr. Mahmoud Fouad \u00b7 Abdullah bin Omar School \u00b7 ${esc((/Mock Exam \d+/.exec(T.title)||[T.title])[0])} \u00b7 2026/2027 \u00b7 Page ${N}</div>`;
 const pg=(b,i)=>`<div class="pg pg${i+1}"><div class="wm">Mr. Mahmoud Fouad</div><div class="pgb">${b}</div>${foot(i+1)}</div>`;
 const top=`<div class="head"><div>Abdullah bin Omar School</div><div class="c">Mr. Mahmoud Fouad<br>English Language</div><div style="grid-row:2;grid-column:1/-1;text-align:center;font-size:8.5pt;color:#000">Interactive test: <a href="https://mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}" style="color:#000;text-decoration:none"><b>mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}</b></a></div><div style="grid-row:2;grid-column:1/-1;text-align:center;font-size:8.5pt;color:#000">Interactive test: <a href="https://mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}" style="color:#000;text-decoration:none"><b>mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}</b></a></div><div style="grid-row:2;grid-column:1/-1;text-align:center;font-size:8.5pt;color:#000">Interactive test: <a href="https://mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}" style="color:#000;text-decoration:none"><b>mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}</b></a></div><div style="grid-row:2;grid-column:1/-1;text-align:center;font-size:8.5pt;color:#000">Interactive test: <a href="https://mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}" style="color:#000;text-decoration:none"><b>mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}</b></a></div><div style="grid-row:2;grid-column:1/-1;text-align:center;font-size:8.5pt;color:#000">Interactive test: <a href="https://mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}" style="color:#000;text-decoration:none"><b>mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}</b></a></div><div style="grid-row:2;grid-column:1/-1;text-align:center;font-size:8.5pt;color:#000">Interactive test: <a href="https://mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}" style="color:#000;text-decoration:none"><b>mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}</b></a></div><div style="grid-row:2;grid-column:1/-1;text-align:center;font-size:8.5pt;color:#000">Interactive test: <a href="https://mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}" style="color:#000;text-decoration:none"><b>mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}</b></a></div><div style="grid-row:2;grid-column:1/-1;text-align:center;font-size:8.5pt;color:#000">Interactive test: <a href="https://mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}" style="color:#000;text-decoration:none"><b>mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}</b></a></div><div style="grid-row:2;grid-column:1/-1;text-align:center;font-size:8.5pt;color:#000">Interactive test: <a href="https://mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}" style="color:#000;text-decoration:none"><b>mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}</b></a></div><div style="grid-row:2;grid-column:1/-1;text-align:center;font-size:8.5pt;color:#000">Interactive test: <a href="https://mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}" style="color:#000;text-decoration:none"><b>mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}</b></a></div><div style="grid-row:2;grid-column:1/-1;text-align:center;font-size:8.5pt;color:#000">Interactive test: <a href="https://mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}" style="color:#000;text-decoration:none"><b>mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}</b></a></div><div class="r">\u0645\u062f\u0631\u0633\u0629 \u0639\u0628\u062f\u0627\u0644\u0644\u0647 \u0628\u0646 \u0639\u0645\u0631</div></div>
 <h1>${esc(T.title)}${key?' \u2014 '+t('answerKey'):''}</h1>
 <div class="info"><div>Student name: ...............................................</div><div>Class: ........................</div><div>Date: ........................</div><div>Time allowed: ${T.durationMin} minutes</div></div>
 <p><i>${esc(T.paperInstructions||'Answer ALL questions. For multiple-choice items choose ONE option and shade the bubble (\u25cb). For short answers write not more than FOUR WORDS or a NUMBER.')}</i></p>`;
 const full=s=>hd(s)+pre(s)+itemsHTML(s,key);
 const l1=S('listening1'),l2=S('listening2'),g=S('grammar'),v=S('vocabulary'),r1=S('reading1'),r2=S('reading2'),r3=S('reading3'),w1=S('writing1'),w2=S('writing2');
 const pages=[top+full(l1),full(l2),full(g)+full(v),full(r1),hd(r2)+pre(r2),itemsHTML(r2,key),hd(r3)+pre(r3),itemsHTML(r3,key),hd(w1)+writ(w1,key?3:25),hd(w2)+writ(w2,key?3:23)];
 if(!document.getElementById('g12css')){const st=document.createElement('style');st.id='g12css';st.textContent='@page{size:A4;margin:14mm 14mm 10mm}@media print{.paper.g12ref .pg{position:relative;height:272mm;display:flex;flex-direction:column;break-after:page;overflow:hidden}.paper.g12ref .pg:last-child{break-after:auto}.paper.g12ref .pg>.foot{margin-top:auto;font-size:8pt;border-top:1px solid #000;padding-top:3px}.paper.g12ref .pgb{flex:0 0 auto;position:relative;z-index:1}.paper.g12ref .wm{position:absolute;left:0;right:0;top:40%;text-align:center;transform:rotate(-35deg);font-size:62pt;color:rgba(0,0,0,.07);white-space:nowrap;z-index:0;pointer-events:none}.paper.g12ref .sechead{margin:0 0 8px;padding:5px 8px}.paper.g12ref .passage{border-radius:8px;padding:6px 10px;line-height:1.7;margin:6px 0 10px}.paper.g12ref .q{padding:6px 0 8px}.paper.g12ref .q .opts{margin:4px 0 0 22px;gap:0 26px}.paper.g12ref .gapq{padding:8px 0;display:flex;gap:0}.paper.g12ref .gapq>b{min-width:36px}.paper.g12ref .pg>.sechead:first-child{margin-top:0}.paper.g12ref .pgb>.sechead~.sechead,.paper.g12ref .pgb>div+.sechead{margin-top:14px}.paper.g12ref .gapq .gapo{margin:0;display:inline-flex;gap:26px;font-weight:normal}.paper.g12ref .line{border-bottom:1px dashed #000;height:28px;margin:0}.paper.g12ref p{margin:6px 0}.paper.g12ref .q~.dv{margin-top:26px}.paper.g12ref .line.wl{height:33px}.paper.g12ref .pg9 .wl:first-of-type,.paper.g12ref .pg10 .wl:first-of-type{margin-top:0}.paper.g12ref .pg9 p,.paper.g12ref .pg10 p{margin-bottom:10px}.paper.g12ref .pg1 .q{padding:7px 0 8px}.paper.g12ref .pg2 .q{padding:16px 0 17px}.paper.g12ref .pg2 .q .line{margin-top:0}.paper.g12ref .pg8 .q .line{height:17px}.paper.g12ref .pg8 .q{padding:17px 0 18px}.paper.g12ref .pg4 .passage{line-height:1.4;margin:2px 0 4px;padding:4px 8px}.paper.g12ref .pg4 .q{padding:3px 0 6px}.paper.g12ref .pg6 .pgb{flex:1;display:flex;flex-direction:column;justify-content:space-around;margin-bottom:6px}.paper.g12ref .info{margin:10px 0}.paper.g12ref .info div{padding:3px 0}}';document.head.appendChild(st)}
 return `<div class="paper g12ref" id="paper">${pages.map((b,i)=>pg(b,i)).join('')}</div>`;
}
function paperHTML(key){
 if(/^g12-s1-mock\d+$/.test(T.id))return paperG12(key);
 const L=(a,b)=>`<span>${a}</span>`;
 let h=`<div class="paper ${T.pageBreaks?'pb':''}" id="paper"><div class="head"><div>Abdullah bin Omar School</div><div class="c">Mr. Mahmoud Fouad<br>English Language</div><div style="grid-row:2;grid-column:1/-1;text-align:center;font-size:8.5pt;color:#000">Interactive test: <a href="https://mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}" style="color:#000;text-decoration:none"><b>mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}</b></a></div><div style="grid-row:2;grid-column:1/-1;text-align:center;font-size:8.5pt;color:#000">Interactive test: <a href="https://mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}" style="color:#000;text-decoration:none"><b>mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}</b></a></div><div style="grid-row:2;grid-column:1/-1;text-align:center;font-size:8.5pt;color:#000">Interactive test: <a href="https://mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}" style="color:#000;text-decoration:none"><b>mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}</b></a></div><div style="grid-row:2;grid-column:1/-1;text-align:center;font-size:8.5pt;color:#000">Interactive test: <a href="https://mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}" style="color:#000;text-decoration:none"><b>mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}</b></a></div><div style="grid-row:2;grid-column:1/-1;text-align:center;font-size:8.5pt;color:#000">Interactive test: <a href="https://mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}" style="color:#000;text-decoration:none"><b>mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}</b></a></div><div style="grid-row:2;grid-column:1/-1;text-align:center;font-size:8.5pt;color:#000">Interactive test: <a href="https://mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}" style="color:#000;text-decoration:none"><b>mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}</b></a></div><div style="grid-row:2;grid-column:1/-1;text-align:center;font-size:8.5pt;color:#000">Interactive test: <a href="https://mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}" style="color:#000;text-decoration:none"><b>mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}</b></a></div><div style="grid-row:2;grid-column:1/-1;text-align:center;font-size:8.5pt;color:#000">Interactive test: <a href="https://mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}" style="color:#000;text-decoration:none"><b>mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}</b></a></div><div style="grid-row:2;grid-column:1/-1;text-align:center;font-size:8.5pt;color:#000">Interactive test: <a href="https://mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}" style="color:#000;text-decoration:none"><b>mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}</b></a></div><div style="grid-row:2;grid-column:1/-1;text-align:center;font-size:8.5pt;color:#000">Interactive test: <a href="https://mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}" style="color:#000;text-decoration:none"><b>mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}</b></a></div><div style="grid-row:2;grid-column:1/-1;text-align:center;font-size:8.5pt;color:#000">Interactive test: <a href="https://mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}" style="color:#000;text-decoration:none"><b>mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/test.html?id=${T.id}</b></a></div><div class="r">مدرسة عبدالله بن عمر</div></div>
 <h1>${esc(T.title)}${key?' — '+t('answerKey'):''}</h1>
 <div class="info"><div>Student name: ...............................................</div><div>Class: ........................</div><div>Date: ........................</div><div>Time allowed: ${T.durationMin} minutes</div></div>
 <table><tr><th>Section</th><th>Items</th><th>Marks</th><th>Score</th></tr>${T.sections.map(s=>`<tr><td>${esc(s.title)}</td><td>${s.range?s.range[0]+' – '+s.range[1]:'–'}</td><td>${s.marks}</td><td></td></tr>`).join('')}<tr><th colspan="2">TOTAL</th><th>${T.totalMarks}</th><th></th></tr></table>
 <p><i>${esc(T.paperInstructions||'Answer ALL questions. For multiple-choice items choose ONE option and shade the bubble (○). For short answers write not more than FOUR WORDS or a NUMBER.')}</i></p>`;
 for(const s of T.sections){
  h+=`<div data-sid="${s.id}" class="sec ${T.pageBreaks||(s.id==='listening1'&&!T.unit)||(s.id==='writing2'&&T.grade==8)?'pagebreak':''}"><div class="sechead"><span>${esc(s.header||s.title)}</span></div>`;
  if(s.audio&&!s.audioPending)h+=`<div class="qr"><img src="qr/${T.id}-${s.id}.svg"><br>Scan to listen</div>`;
  if(s.type!=='writing'&&s.intro)h+=`<p>${s.intro.map(esc).join('<br>')}</p>`;
  if(s.passageTitle)h+=`<p><b>${esc(s.passageTitle)}</b></p>`;
  h+=picGridPaper(s.pictures);
  h+=textsBox(s.texts);
  if(s.passage)h+=`<div class="passage">${esc(s.passage)}</div>`;
  if(s.type==='writing'){const N=key?3:(s.marks>5?12:8);h+=`<p>${s.intro.filter(l=>!/^Mark (on|with)/i.test(l)).map(esc).join('<br>')}</p>`;if(s.img)h+=`<div style="text-align:center"><img src="${s.img}" style="max-width:100%"></div>`;for(let k=0;k<N;k++)h+='<div class="line wl"></div>';if(key)h+=`<div class="passage"><b>${t('model')}:</b>\n${esc(s.model||'')}</div>`}
  for(const it of s.items){
   if(it.divider){h+=`<p class="dv"><b>${esc(it.divider)}</b></p>`;continue}
   if(it.passage)h+=`<div class="passage">${esc(it.passage)}</div>`;
   const mark=k=>key&&it.answer===k?'●':'○';
   const gapN=/^Gap \((\d+)\)$/.exec(it.stem||'')||(/^g12-s1-mock/.test(T.id)&&/^Choose the correct option\.?$/.test(it.stem||'')?[0,'']:null);
   if(gapN&&it.options&&!it.imgOptions&&it.type!=='tf'){h+=`<div class="q gapq"><b>${it.n}.</b> ${/^g12-s1-mock/.test(T.id)?'':'('+gapN[1]+') '}<span class="gapo">${it.options.map((o,k)=>`<span class="${key&&it.answer===k?'key':''}">${mark(k)} ${esc(o)}</span>`).join(' ')}</span></div>`;continue}
   const gapIn=T.inlineGaps&&it.options&&!it.imgOptions&&it.type!=='tf'&&(/_{3,}/.test(it.stem||'')||!it.stem);
   if(gapIn){const os=it.options.map((o,k)=>`<span class="${key&&it.answer===k?'key':''}">${mark(k)} ${esc(o)}</span>`).join('');
    h+=`<div class="q gapq"><b>${it.n}.</b> ${it.stem?esc(it.stem).replace(/_{3,}/,`<span class="gapo">${os}</span>`):`<span class="gapo">${os}</span>`}</div>`;continue}
   h+=`<div class="q"><b>${it.n}.</b> ${/^[^\w\s]{1,6}$/u.test(it.stem)?`<span class="bigE">${emo(it.stem)}</span>`:esc(it.stem)}${it.star&&key?' ★':''}${/^g5-s1-/.test(T.id)&&it.img?`<br><img src="${it.img}" alt="" style="max-height:110px">`:''}`;
   if(it.type==='tf')h+=`<div class="opts">${it.options.map((o,k)=>`<span>${key&&it.answer===k?'☑':'☐'} ${o}</span>`).join('')}</div>`;
   else if(it.imgOptions&&/^g5-s1-/.test(T.id)&&s.pictures&&s.pictures.length===it.imgOptions.length)h+=`<div class="opts">${it.imgOptions.map((src,k)=>`<span class="${key&&it.answer===k?'key':''}">${mark(k)} ${esc(it.options?it.options[k]:'')}</span>`).join('')}</div>`;else if(it.imgOptions&&/^g5-s1-/.test(T.id)&&s.pictures&&s.pictures.length===it.imgOptions.length)h+=`<div class="opts">${it.imgOptions.map((src,k)=>`<span class="${key&&it.answer===k?'key':''}">${mark(k)} ${esc(it.options?it.options[k]:'')}</span>`).join('')}</div>`;else if(it.imgOptions&&/^g5-s1-/.test(T.id)&&s.pictures&&s.pictures.length===it.imgOptions.length)h+=`<div class="opts">${it.imgOptions.map((src,k)=>`<span class="${key&&it.answer===k?'key':''}">${mark(k)} ${esc(it.options?it.options[k]:'')}</span>`).join('')}</div>`;else if(it.imgOptions&&/^g5-s1-/.test(T.id)&&s.pictures&&s.pictures.length===it.imgOptions.length)h+=`<div class="opts">${it.imgOptions.map((src,k)=>`<span class="${key&&it.answer===k?'key':''}">${mark(k)} ${esc(it.options?it.options[k]:'')}</span>`).join('')}</div>`;else if(it.imgOptions&&/^g5-s1-/.test(T.id)&&s.pictures&&s.pictures.length===it.imgOptions.length)h+=`<div class="opts">${it.imgOptions.map((src,k)=>`<span class="${key&&it.answer===k?'key':''}">${mark(k)} ${esc(it.options?it.options[k]:'')}</span>`).join('')}</div>`;else if(it.imgOptions&&/^g5-s1-/.test(T.id)&&s.pictures&&s.pictures.length===it.imgOptions.length)h+=`<div class="opts">${it.imgOptions.map((src,k)=>`<span class="${key&&it.answer===k?'key':''}">${mark(k)} ${esc(it.options?it.options[k]:'')}</span>`).join('')}</div>`;else if(it.imgOptions&&/^g5-s1-/.test(T.id)&&s.pictures&&s.pictures.length===it.imgOptions.length)h+=`<div class="opts">${it.imgOptions.map((src,k)=>`<span class="${key&&it.answer===k?'key':''}">${mark(k)} ${esc(it.options?it.options[k]:'')}</span>`).join('')}</div>`;else if(it.imgOptions&&/^g5-s1-/.test(T.id)&&s.pictures&&s.pictures.length===it.imgOptions.length)h+=`<div class="opts">${it.imgOptions.map((src,k)=>`<span class="${key&&it.answer===k?'key':''}">${mark(k)} ${esc(it.options?it.options[k]:'')}</span>`).join('')}</div>`;else if(it.imgOptions&&/^g5-s1-/.test(T.id)&&s.pictures&&s.pictures.length===it.imgOptions.length)h+=`<div class="opts">${it.imgOptions.map((src,k)=>`<span class="${key&&it.answer===k?'key':''}">${mark(k)} ${esc(it.options?it.options[k]:'')}</span>`).join('')}</div>`;else if(it.imgOptions&&/^g5-s1-/.test(T.id)&&s.pictures&&s.pictures.length===it.imgOptions.length)h+=`<div class="opts">${it.imgOptions.map((src,k)=>`<span class="${key&&it.answer===k?'key':''}">${mark(k)} ${esc(it.options?it.options[k]:'')}</span>`).join('')}</div>`;else if(it.imgOptions&&/^g5-s1-/.test(T.id)&&s.pictures&&s.pictures.length===it.imgOptions.length)h+=`<div class="opts">${it.imgOptions.map((src,k)=>`<span class="${key&&it.answer===k?'key':''}">${mark(k)} ${esc(it.options?it.options[k]:'')}</span>`).join('')}</div>`;else if(it.imgOptions)h+=`<div class="opts imgs">${it.imgOptions.map((src,k)=>`<span class="ip ${key&&it.answer===k?'key':''}">${mark(k)} <img src="${src}" alt=""> ${esc(it.options?it.options[k]:'')}</span>`).join('')}</div>`;
   else if(it.options)h+=`<div class="opts">${it.options.map((o,k)=>`<span class="${key&&it.answer===k?'key':''}">${mark(k)} ${esc(o)}</span>`).join('')}</div>`;
   else h+=key?`<div class="opts"><span class="key">${esc(it.answerText)}</span></div>`:'<div class="line"></div>';
   h+='</div>';
  }
  h+='</div>';
 }
 return h+`<div class="foot">Mr. Mahmoud Fouad · Abdullah bin Omar School · ${esc(T.title)}</div></div>`;
}
function doPrint(key){document.body.setAttribute('data-g',(T.id.match(/^g(\d+)/)||[])[1]),document.body.setAttribute('data-t',T.id),document.body.setAttribute('data-g',(T.id.match(/^g(\d+)/)||[])[1]),document.body.setAttribute('data-t',T.id),document.body.setAttribute('data-g',(T.id.match(/^g(\d+)/)||[])[1]),document.body.setAttribute('data-t',T.id),document.body.setAttribute('data-g',(T.id.match(/^g(\d+)/)||[])[1]),document.body.setAttribute('data-t',T.id),document.body.setAttribute('data-g',(T.id.match(/^g(\d+)/)||[])[1]),document.body.setAttribute('data-t',T.id),document.body.setAttribute('data-g',(T.id.match(/^g(\d+)/)||[])[1]),document.body.setAttribute('data-t',T.id),document.body.setAttribute('data-g',(T.id.match(/^g(\d+)/)||[])[1]),document.body.setAttribute('data-t',T.id),document.body.setAttribute('data-g',(T.id.match(/^g(\d+)/)||[])[1]),document.body.setAttribute('data-t',T.id),document.body.setAttribute('data-g',(T.id.match(/^g(\d+)/)||[])[1]),document.body.setAttribute('data-t',T.id),document.body.setAttribute('data-g',(T.id.match(/^g(\d+)/)||[])[1]),document.body.setAttribute('data-t',T.id),document.body.setAttribute('data-g',(T.id.match(/^g(\d+)/)||[])[1]),document.body.setAttribute('data-t',T.id),document.getElementById('paperbox').innerHTML=paperHTML(key);setTimeout(()=>print(),150)}

function shuffleSafe(){
 for(const s of T.sections){
  if(s.type==='writing'||s.passage||s.texts||s.pictures||s.passageTitle)continue;
  if(s.items.some(i=>i.passage||i.divider||!i.n))continue;
  for(let i=s.items.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)),t=s.items[i];s.items[i]=s.items[j];s.items[j]=t}
 }
}
function shareQR(app){
 const hero=app.querySelector('.hero');if(!hero)return;
 const d=document.createElement('details');d.style.marginTop='6px';
 d.innerHTML='<summary style="cursor:pointer;font-size:13px;color:#555">'+(LANG==='ar'?'رابط الاختبار والباركود':'Test link and QR code')+'</summary><div style="text-align:center;margin-top:8px"><img alt="QR" src="qr/'+T.id+'.svg" width="170" height="170" style="max-width:100%"><div class="note" style="word-break:break-all">'+location.origin+location.pathname+'?id='+T.id+'</div></div>';
 hero.appendChild(d);
}
function examBar(){
 const mins=Math.max(1,(T.durationMin||30)),bar=document.createElement('div');
 let left=mins*60,iv=null,started=false;
 bar.style.cssText='position:sticky;top:0;z-index:999;background:#111c33;color:#fff;padding:10px 14px;border-radius:0 0 12px 12px;font-size:16px;font-weight:700';
 bar.innerHTML='<div style="display:flex;gap:10px;justify-content:space-between;align-items:center;flex-wrap:wrap"><span>\u23f1 وضع الامتحان \u00b7 '+mins+' دقيقة</span><span style="font-size:13px;font-weight:400">الترتيب عشوائي \u00b7 الاختيار بيتقفل بعد ما تختار</span></div><p style="margin:10px 0 0"><button class="btn gold" id="exstart">ابدأ الامتحان</button></p>';
 document.body.insertBefore(bar,document.body.firstChild);
 const app=document.getElementById('app');
 app.querySelectorAll('input,textarea').forEach(x=>x.disabled=true);
 document.getElementById('exstart').onclick=()=>{
  started=true;
  app.querySelectorAll('input,textarea').forEach(x=>x.disabled=false);
  const b=document.getElementById('exstart');if(b)b.remove();
  const draw=()=>{const m=Math.floor(left/60),s=left%60;bar.innerHTML='<div style="display:flex;gap:10px;justify-content:space-between;align-items:center;flex-wrap:wrap"><span>\u23f1 باقي '+m+':'+String(s).padStart(2,'0')+'</span><span style="font-size:13px;font-weight:400">'+(left<=300?'\u26a0\ufe0f الوقت بيخلص، راجع اللي فاضل':'الاختيار بيتقفل بعد ما تختار')+'</span></div>'};
  draw();
  iv=setInterval(()=>{left--;if(left<=0){clearInterval(iv);bar.innerHTML='<span>\u23f1 خلص الوقت \u2014 التسليم تلقائي</span>';submit();return}draw()},1000);
 };
 app.addEventListener('change',e=>{
  if(!started)return;
  const q=e.target.closest('[data-q]');if(!q||e.target.type!=='radio')return;
  q.querySelectorAll('input').forEach(x=>x.disabled=true);
 });
}
function streakDays(days){
 if(!days||!days.length)return 0;
 const set=new Set(days),D=new Date(),key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 if(!set.has(key(D))){D.setDate(D.getDate()-1);if(!set.has(key(D)))return 0}
 let c=0;while(set.has(key(D))){c++;D.setDate(D.getDate()-1)}
 return c;
}
function badgesFor(pctv,tot,wrongN){
 const out=[];
 if(tot&&pctv===100)out.push('🥇 درجة كاملة');
 if(tot&&pctv>=80&&pctv<100)out.push('🎯 '+pctv+'%');
 if(tot&&wrongN===0)out.push('✨ كل حاجة صح');
 try{
  const p=JSON.parse(localStorage.getItem('portal-progress-v1')||'{}');
  const best=p.best||{},done=Object.keys(best).length,sc=Object.values(best);
  if(done>=5)out.push('📚 ٥ اختبارات');
  if(done>=10)out.push('📚 ١٠ اختبارات');
  const st=streakDays(p.days||[]);
  if(st>=3)out.push('🔥 '+st+' أيام ورا بعض');
  if(sc.length>=5&&sc.reduce((a,b)=>a+b,0)/sc.length>=80)out.push('⭐ متوسط عالي');
 }catch(e){}
 return out;
}
function startDrill(wrong){
 const old=document.getElementById('drillbox');if(old)old.remove();
 const box=document.createElement('div');box.id='drillbox';box.className='card';
 box.innerHTML='<h2>تدرّب على اللي غلطت فيه</h2><p class="note">'+wrong.length+' سؤال. اختار إجابتك وهتعرف صح ولا غلط على طول، والشرح تحت كل سؤال.</p><div id="dprog" class="note"></div>'
  +wrong.map(w=>'<div class="note" style="margin:16px 0 4px;font-weight:700">'+esc(w.s.title)+'</div>'+qHTML(w.i,0).replace(/data-q="/g,'data-dq="').replace(/name="q/g,'name="dq')).join('')
  +'<p style="margin-top:14px"><button class="btn ghost" id="dagain">ابدأ التمرين من جديد</button></p>';
 document.getElementById('result').after(box);
 box.scrollIntoView({behavior:'smooth'});
 const stat={};
 box.addEventListener('change',e=>{
  const q=e.target.closest('[data-dq]');if(!q)return;
  const it=(wrong.find(w=>w.i.n===+q.dataset.dq)||{}).i;if(!it)return;
  let ok=false,vv='';
  if(it.type==='short'){vv=(q.querySelector('input')||{}).value||'';vv=vv.trim();if(!vv)return;ok=shortOK(it,vv);q.querySelectorAll('input').forEach(x=>x.disabled=true)}
  else{const c=q.querySelector('input:checked');if(!c)return;ok=+c.value===it.answer;vv=it.options[+c.value]}
  stat[it.n]=ok?1:0;
  const r=q.querySelector('.res');r.classList.remove('hide');
  r.innerHTML=(ok?'✅ صح':'❌ غلط')+' · إجابتك: <b>'+esc(vv)+'</b>'+(ok?'':' · الصح: <b>'+esc(it.answerText||it.options[it.answer])+'</b>'+(it.explanation?'<div class="why"><b>ليه:</b> '+esc(it.explanation)+'</div>':''))
   +' <button class="btn ghost" data-retry="'+it.n+'" style="padding:4px 10px;font-size:13px">جرّب تاني</button>';
  q.classList.add(ok?'ok':'no');
  const done=Object.keys(stat).length,right=Object.values(stat).reduce((a,b)=>a+b,0);
  document.getElementById('dprog').textContent='خلصت '+done+' من '+wrong.length+' · صح '+right;
 });
 box.addEventListener('click',e=>{
  const b=e.target.closest('[data-retry]');if(!b)return;
  const q=b.closest('[data-dq]');q.classList.remove('ok','no');
  q.querySelectorAll('input').forEach(x=>{if(x.type==='radio')x.checked=false;x.disabled=false});
  q.querySelector('.res').classList.add('hide');delete stat[+q.dataset.dq];
  document.getElementById('dprog').textContent='خلصت '+Object.keys(stat).length+' من '+wrong.length;
 });
 document.getElementById('dagain').onclick=()=>startDrill(wrong);
}


function privacyGate(){
 try{if(localStorage.getItem('privacy-ok-v1')==='1')return}catch(e){}
 if(qs.get('paper')||document.body.hasAttribute('data-g'))return;
 const d=document.createElement('div');
 d.id='privacyGate';
 d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 d.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(4,10,30,.82);display:flex;align-items:center;justify-content:center;padding:16px';
 d.innerHTML='<div style="max-width:640px;width:100%;background:#0c2346;color:#f4f7ff;border:2px solid #c9a24a;border-radius:14px;padding:18px 18px 14px;box-shadow:0 10px 40px rgba(0,0,0,.5);max-height:88vh;overflow:auto">'
 +'<h2 style="margin:0 0 10px;font-size:20px">قبل ما تبدأ · Before you start</h2>'
 +'<div dir="rtl" lang="ar" style="font-size:15px;line-height:1.7;margin-bottom:10px">'
 +'<b>بنجمع إيه:</b> اسمك، صفك، إجاباتك، وصور كتابتك لو رفعتها.<br>'
 +'<b>ليه:</b> عشان نصمّح الاختبار ونبعت نتيجتك للمعلم.<br>'
 +'<b>مين بيشوفها:</b> المستر محمود فقط.<br>'
 +'<span style="opacity:.85">الإجابات الاختيارية بتتصحح على الصفحة، والكتابة بيصححها المعلم.</span></div>'
 +'<div dir="ltr" lang="en" style="font-size:14px;line-height:1.6;margin-bottom:14px;border-top:1px solid rgba(255,255,255,.18);padding-top:10px">'
 +'<b>What we collect:</b> your name, your class, your answers and photos of your writing if you attach them.<br>'
 +'<b>Why:</b> to mark the test and send your result to your teacher.<br>'
 +'<b>Who sees it:</b> Mr Mahmoud only.<br>'
 +'<span style="opacity:.85">Multiple-choice answers are marked on this page; writing is marked by the teacher.</span></div>'
 +'<button class="btn gold" id="privacyOk" type="button" style="width:100%;padding:14px;font-size:17px">موافق وأبدأ · Agree and start</button></div>';
 document.body.appendChild(d);
 const b=document.getElementById('privacyOk');
 b.onclick=()=>{try{localStorage.setItem('privacy-ok-v1','1')}catch(e){}d.remove()};
 b.focus();
}

(async()=>{
 topbar();await arReady;
 T=await getJSON(`data/tests/${qs.get('id')}.json`);
 for(const s of T.sections){const ns=s.items.filter(i=>i.n).map(i=>i.n);if(ns.length){const lo=Math.min(...ns),hi=Math.max(...ns);s.range=[lo,hi];if(s.header)s.header=s.header.replace(/\(Items\s*\d+\s*([\u2013-])\s*\d+\)/,(m,d)=>'(Items '+lo+' '+d+' '+hi+')')}}
 COLLECT=false;SEND=true;
 if(EXAM)shuffleSafe();
 document.title=T.title+' | Mahmoud Fouad Portal';
 const app=document.getElementById('app');
 app.innerHTML=`<div class="screen">${screenHTML()}</div><div id="paperbox"></div>`;
 shareQR(app);
 if(EXAM)examBar();
 document.getElementById('sub').onclick=submit;
 document.getElementById('rt').onclick=()=>location.reload();
 if(SEND){document.getElementById('tkb').onclick=checkResult;photoInputs().forEach(x=>x.onchange=updPh);let sv=null;try{sv=localStorage.getItem('tok-'+T.id)}catch(e){}if(sv)document.getElementById('tk').value=sv}
 footer();privacyGate();
 if(qs.get('paper'))document.body.setAttribute('data-g',(T.id.match(/^g(\d+)/)||[])[1]),document.body.setAttribute('data-t',T.id),document.body.setAttribute('data-g',(T.id.match(/^g(\d+)/)||[])[1]),document.body.setAttribute('data-t',T.id),document.body.setAttribute('data-g',(T.id.match(/^g(\d+)/)||[])[1]),document.body.setAttribute('data-t',T.id),document.body.setAttribute('data-g',(T.id.match(/^g(\d+)/)||[])[1]),document.body.setAttribute('data-t',T.id),document.body.setAttribute('data-g',(T.id.match(/^g(\d+)/)||[])[1]),document.body.setAttribute('data-t',T.id),document.body.setAttribute('data-g',(T.id.match(/^g(\d+)/)||[])[1]),document.body.setAttribute('data-t',T.id),document.body.setAttribute('data-g',(T.id.match(/^g(\d+)/)||[])[1]),document.body.setAttribute('data-t',T.id),document.body.setAttribute('data-g',(T.id.match(/^g(\d+)/)||[])[1]),document.body.setAttribute('data-t',T.id),document.body.setAttribute('data-g',(T.id.match(/^g(\d+)/)||[])[1]),document.body.setAttribute('data-t',T.id),document.body.setAttribute('data-g',(T.id.match(/^g(\d+)/)||[])[1]),document.body.setAttribute('data-t',T.id),document.body.setAttribute('data-g',(T.id.match(/^g(\d+)/)||[])[1]),document.body.setAttribute('data-t',T.id),document.getElementById('paperbox').innerHTML=paperHTML(false);
})();
