(function(){
  var q=new URLSearchParams(location.search), id=q.get('id')||'';
  if(/-v2$/.test(id)){
    function strip(){
      var acts=document.querySelector('.actions');
      if(!acts) return false;
      var a=acts.querySelectorAll('a[href*="pdfs/"]');
      for(var i=0;i<a.length;i++){ a[i].parentNode.removeChild(a[i]); }
      return true;
    }
    if(!strip()){var n=0,t=setInterval(function(){ if(strip()||++n>40) clearInterval(t); },150);}
    return;
  }
  if(q.get('paper')==='1') return;
  if(!/^g10-s1-test[1-8]$/.test(id)) return;
  function add(){
    var acts=document.querySelector('.hero .actions')||document.querySelector('.actions');
    if(!acts) return false;
    if(acts.querySelector('a[href$=".pdf"]')) return true;
    var a=document.createElement('a');
    a.className='btn gold no-print';
    a.setAttribute('href','pdfs/'+id+'.pdf');
    a.setAttribute('download','');
    a.textContent='Download PDF (test paper)';
    acts.appendChild(document.createTextNode(' '));
    acts.appendChild(a);
    return true;
  }
  if(add()) return;
  var n=0,t=setInterval(function(){ if(add()||++n>60) clearInterval(t); },150);
})();
