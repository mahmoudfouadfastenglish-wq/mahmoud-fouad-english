/* Listening recordings play twice with a 6-second gap. No audio file is changed. */
(function(){
 if(window.__audioTwice)return; window.__audioTwice=1;
 var GAP=6000, ONCE=[], CACHE='data/audio-once.json';
 function base(u){try{return new URL(u,location.href).pathname.split('/').pop().replace(/\.mp3$/i,'')}catch(e){return ''}}
 function bind(el){
  if(el.dataset.twiceBound)return; el.dataset.twiceBound='1';
  var id=base(el.getAttribute('src')||'');
  if(ONCE.indexOf(id)>=0)return;
  var note=document.createElement('div');
  note.className='twice';
  note.style.cssText='visibility:hidden;text-align:center;font-size:15px;font-weight:600;margin:8px 0 0;line-height:1.4;min-height:1.4em;flex:1 0 100%;order:9';
  if(el.insertAdjacentElement)el.insertAdjacentElement('afterend',note);else if(el.parentNode)el.parentNode.appendChild(note);
  var armed=true,timer=null,tick=null,replaying=false,endedAt=0;
  function stop(){if(timer){clearTimeout(timer);timer=null}if(tick){clearInterval(tick);tick=null}note.style.visibility='hidden'}
  function say(n){note.textContent='Playing again in '+n+'…'}
  el.addEventListener('play',function(){if(replaying)return;if(el.currentTime<0.5){armed=true;stop()}});
  el.addEventListener('seeked',function(){if(!replaying&&el.currentTime<0.5){armed=true;stop()}});
  el.addEventListener('pause',function(){if(replaying)return;if(Date.now()-endedAt<400)return;if(timer){armed=true;stop()}});
  el.addEventListener('ended',function(){
   endedAt=Date.now();
   if(!armed)return;
   armed=false;
   var left=Math.round(GAP/1000);
   note.style.visibility='visible';say(left);
   tick=setInterval(function(){left--;if(left>0)say(left)},1000);
   timer=setTimeout(function(){
    stop();replaying=true;
    try{el.currentTime=0}catch(e){}
    var p=null;try{p=el.play()}catch(e){}
    if(p&&p.catch)p.catch(function(){note.style.visibility='visible';note.textContent='Press play to hear it again'});
    setTimeout(function(){replaying=false},500);
   },GAP);
  });
 }
 function scan(root){
  var els=(root||document).querySelectorAll?root.querySelectorAll('audio[src]'):[];
  for(var i=0;i<els.length;i++)bind(els[i]);
 }
 fetch(CACHE,{cache:'no-cache'}).then(function(r){return r.ok?r.json():[]}).then(function(j){ONCE=Array.isArray(j)?j:(j&&j.once||[])}).catch(function(){ONCE=[]}).then(function(){
  scan(document);
  if(window.MutationObserver)new MutationObserver(function(ms){
   for(var k=0;k<ms.length;k++){var a=ms[k].addedNodes;
    for(var i=0;i<a.length;i++){var n=a[i];if(n.nodeType!==1)continue;
     if(n.tagName==='AUDIO'&&n.getAttribute('src'))bind(n);else scan(n);}}
  }).observe(document.body,{childList:true,subtree:true});
 });
})();
