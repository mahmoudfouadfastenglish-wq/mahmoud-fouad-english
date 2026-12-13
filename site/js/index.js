(async()=>{
 topbar();
 const cat=await getJSON('data/catalog.json');
 const app=document.getElementById('app');
 let h=`<div class="hero"><p style="margin:6px 0 0">${t('heroP')}</p></div><div class="grades">`;
 for(const g of cat.grades){
  const n=cat.tests.filter(x=>x.grade===g).length;
  h+=`<a class="gcard" href="grade.html?g=${g}"><div class="n">${g}</div><b>${t('grade')} ${g}</b><small>${n?n+' '+(n===1?'test':t('tests')):t('soon')}</small></a>`;
 }
 h+='</div>';

 let pr={};try{pr=JSON.parse(localStorage.getItem('portal-progress-v1'))||{}}catch(e){}
 const dk=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 const ds=new Set(pr.days||[]);let sk=0,dd=new Date();if(!ds.has(dk(dd)))dd.setDate(dd.getDate()-1);while(ds.has(dk(dd))){sk++;dd.setDate(dd.getDate()-1)}
 const bv=Object.values(pr.best||{}),top=Math.max(0,...bv);
 const stat=(bv.length||sk)?'<p class="stat" style="margin:12px 0 0;color:#f3f7ff"><b style="color:#e8c777">Your progress:</b> '+sk+' day'+(sk===1?'':'s')+' streak · best mark '+(top?top+'%':'-')+' · '+bv.length+' mock test'+(bv.length===1?'':'s')+' done</p>':'';
 h+='<div style="margin:20px 0;text-align:center"><label for="pg" style="font-size:14px;color:#8fe3d8;font-weight:800">'+(LANG==='ar'?'تدريب المهارات والاختبار العشوائي':'Skills practice and random test')+'</label> <select id="pg" style="padding:8px 10px;border-radius:10px;border:2px solid #e8c777;background:#0f2b48;color:#fff;font-weight:800;font-family:inherit">'+[5,6,7,8,9,10,11,12].map(x=>'<option value="'+x+'">'+(LANG==='ar'?'الصف ':'Grade ')+x+'</option>').join('')+'</select><br><small style="color:#9fb3d1">Grades 5-12. Saved on this device only.</small>'+stat+'</div>';
 app.innerHTML=h;footer();const pg=document.getElementById('pg');if(pg)pg.onchange=e=>{location.href='pilot.html?g='+e.target.value};
})();
