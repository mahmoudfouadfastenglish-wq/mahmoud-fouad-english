(async()=>{
 document.documentElement.lang='ar';document.documentElement.dir='rtl';
 topbar();
 const q=+new URLSearchParams(location.search).get('g')||12;
 const cat=await getJSON('data/catalog.json');
 const grade=cat.grades.includes(q)?q:12;
 const list=cat.tests.filter(x=>x.grade===grade);
 const mocks=list.filter(x=>/mock/i.test(x.groupEn||''));
 document.title=`ابدأ من هنا — الصف ${grade} | Mahmoud Fouad Portal`;

 const lessons={
  5:[['Starter','starter',['1','2','3','4']],['الوحدة 1','unit1',['1','2','3','4']],['الوحدة 2','unit2',['1','2','3','4']],['الوحدة 3','unit3',['1','2','3','4']],['الوحدة 4','unit4',['1','2','3','4']]],
  6:[['Starter','starter',['1','2']],['الوحدة 1','u1',['1a','1b','2a','2b']],['الوحدة 2','u2',['1a','1b','2a','2b']],['الوحدة 3','u3',['1a','1b','2a','2b']]]
 };

 const stp=[];if(lessons[grade])stp.push('ذاكر');stp.push('جرب');if(mocks.length||grade!==12)stp.push('راجع');
 const stpWord=stp.length===1?'خطوة واحدة':stp.length===2?'خطوتان':'ثلاث خطوات';
 const stpLine=stp.length===1?'خطوة واحدة: <b>'+stp[0]+'</b>.':`${stpWord} بالترتيب: ${stp.map((x,i)=>(i?'ثم ':'')+'<b>'+x+'</b>').join('، ')}. ابدأ من الخطوة ١.`;
 let h=`<div class="hero"><h1>ابدأ من هنا — الصف ${grade}</h1><p>${stpLine}</p></div>`;
 h+=`<div class="gpick">${cat.grades.map(x=>`<a class="${x===grade?'cur':''}" href="start.html?g=${x}">${x}</a>`).join('')}</div>`;

 /* ---------- 1. ذاكر ---------- */
 const NUM=['','١','٢','٣'];
 let stepNo=0;
 if(lessons[grade]){
  stepNo++;
  h+=`<section class="step one"><h2><span class="num">${NUM[stepNo]}</span> ذاكر <small>المذكرات والشرح</small></h2>`;
  const n=lessons[grade].reduce((a,u)=>a+u[2].length,0);
  h+=`<p class="lead">دروس الاستماع والشرح للصف ${grade} — ${n} درساً. افتح الدرس، اسمع التسجيل، واقرأ الشرح قبل ما تجرب أي اختبار.</p>`;
  for(const [label,slug,ns] of lessons[grade]){
   h+=`<div class="unitrow"><b>${label}</b>${ns.map(k=>`<a href="g${grade}-${slug}-listening-${k}.html" title="درس ${k}">${k}</a>`).join('')}</div>`;
  }
  h+=`</section>`;
 }

 /* ---------- 2. جرب ---------- */
 stepNo++;
 h+=`<section class="step"><h2><span class="num">${NUM[stepNo]}</span> جرب <small>الاختبارات التفاعلية</small></h2>`;
 h+=`<p class="lead">${list.length} اختباراً تفاعلياً للصف ${grade}. حلّ الاختبار، سلّم، وتشوف درجتك فوراً مع الدرجة لكل قسم، والشرح تحت كل إجابة غير صحيحة.</p>`;
 h+=`<p class="links"><a class="btn gold" href="grade.html?g=${grade}">افتح اختبارات الصف ${grade} (${list.length})</a>`;
 if(grade>=7)h+=`<a class="btn" href="pilot.html?g=${grade}">مهارات + اختبار عشوائي + تحدّي اليوم</a>`;
 h+=`</p></section>`;

 /* ---------- 3. راجع ---------- */
 if(mocks.length||grade!==12){
  stepNo++;
  h+=`<section class="step"><h2><span class="num">${NUM[stepNo]}</span> راجع <small>الاختبارات الشاملة</small></h2>`;
  if(mocks.length){
   h+=`<p class="lead">${mocks.length} اختبارات شاملة بنفس شكل الامتحان (تسمع التسجيل مرتين، والزمن محسوب). خلّصها قبل الامتحان، وراجع كل غلطة في الاختبار.</p>`;
   h+=`<p class="mocklist">${mocks.map((x,i)=>`<a href="test.html?id=${x.id}" title="${esc(x.title)}">${i+1}</a>`).join('')}</p>`;
  }else{
   h+=`<p class="lead">راجع بالورق: افتح صفحة الصف ونزّل ورقة الاختبار (PDF) اللي متاحة، حلّها في وقت محدد، وبعدين صحّح لنفسك من البوابة.</p>`;
   h+=`<p class="links"><a class="btn gold" href="grade.html?g=${grade}">اختبارات الصف ${grade} — ورق وطباعة</a></p>`;
  }
  h+=`</section>`;
 }

 h+=`<p class="tip">لو خلصت ${stp.length===3?'الثلاث خطوات':stp.length===2?'الخطوتين':'الخطوة'} ولسه فيه وقت: أعِد الاختبار اللي جبت فيه أقل درجة، وابدأ بيه من الأول. الدرجة الأقل هي أهم اختبار تراجعه.</p>`;

 document.getElementById('app').innerHTML=h;
 footer();
})();
