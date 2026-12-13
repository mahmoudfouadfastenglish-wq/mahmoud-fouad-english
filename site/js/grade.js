(async()=>{
 topbar();
 const g=+new URLSearchParams(location.search).get('g')||12;
 const cat=await getJSON('data/catalog.json');
 const list=cat.tests.filter(x=>x.grade===g);
 let h=`<h1>${t('grade')} ${g}</h1>`;
 document.title=`Grade ${g} | Mahmoud Fouad Portal`;
 if(g>=7&&list.length)h+=`<p><a class="btn gold" style="font-weight:700;padding:12px 20px" href="pilot.html?g=${g}">Practice: skills, random test, daily challenge</a><br><small>Saved on this device only.</small></p>`;
 if(!list.length)h+=`<div class="card">${t('noTests')}</div>`;
 const groups={};list.forEach(x=>(groups[x.group||('S'+x.sem)]??=[]).push(x));
 for(const k in groups){
  const f=groups[k][0];
  h+=`<h2>${f.groupEn}</h2>`;
  groups[k].forEach(x=>{h+=`<a class="card gcard" style="margin:8px 0" href="test.html?id=${x.id}"><b>${x.title}</b><small>${x.items} · ${x.marks} ${t('marks')} ${x.audio?'· 🎧':''}</small></a>`});
 }
 document.getElementById('app').innerHTML=h;footer();
})();
