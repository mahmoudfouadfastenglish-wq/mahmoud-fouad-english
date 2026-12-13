(async()=>{
 topbar();await arReady;
 const p=new URLSearchParams(location.search);const id=p.get('t'),s=p.get('s');
 const test=await getJSON(`data/tests/${id}.json`);
 const sec=test.sections.find(x=>x.id===s);
 document.getElementById('app').innerHTML=`<div class="hero"><h1>${esc(test.title)}</h1><p>${t('listen')}: ${esc(sec.title)}</p></div><div class="card"><audio controls preload="auto" style="width:100%" src="${sec.audio}"></audio><p><button class="btn" id="sv">${t('save')}</button></p></div>${sec.intro&&sec.intro.length?insBlock(sec.intro):''}`;
 document.getElementById('sv').onclick=async e=>{try{await saveAudio(sec.audio);e.target.textContent=t('saved')}catch(_){}};
 footer();
})();
async function saveAudio(u){const c=await caches.open('audio-v1');const r=await fetch(u);await c.put(new URL(u,location.href).href,r)}
