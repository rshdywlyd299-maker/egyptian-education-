/* Egyptian Education Plus — certificates, timed exams, paths, study coach, community and local insights */
(() => {
 'use strict';
 const $=(s,r=document)=>r.querySelector(s);
 const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}};
 const write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
 const safe=(s)=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const allCourses=()=>courses;
 const progress=()=>read('ee_progress',{});
 const completed=(c)=>c.lessons.filter((_,i)=>progress()[c.title+'_'+i]).length;
 const totalDone=()=>Object.values(progress()).filter(Boolean).length;
 const points=()=>Number(localStorage.getItem('ee_points')||0);
 const toast=(m)=>{const t=$('#toast');if(t){t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600)}};
 const section=document.createElement('section');
 section.id='academy-plus';section.className='section academy-plus';
 section.innerHTML=`
 <div class="heading"><small class="eyebrow">مركز التطوير</small><h2>كل أدوات رحلتك التعليمية <em>في مكان واحد</em></h2><p>اختبر نفسك، احصل على شهادتك، واتبع مساراً واضحاً حتى تحقق هدفك.</p></div>
 <div class="plus-grid">
  <article class="plus-card"><span>🎓</span><h3>شهادات الإتمام</h3><p>أنشئ شهادة قابلة للطباعة بعد إكمال أي كورس بالكامل.</p><button data-action="certificates">عرض شهاداتي</button></article>
  <article class="plus-card"><span>⏱️</span><h3>الامتحان الشامل</h3><p>اختبار بوقت محدد ونتيجة نهائية وتقييم لمستواك.</p><button data-action="exam">ابدأ امتحاناً</button></article>
  <article class="plus-card"><span>🧭</span><h3>المسارات الذكية</h3><p>خطط تعلم مرتبة تربط الكورسات بهدف واضح.</p><button data-action="paths">استكشف المسارات</button></article>
  <article class="plus-card"><span>🤖</span><h3>مساعد المذاكرة</h3><p>يساعدك في تنظيم المذاكرة وصياغة أسئلة ومراجعات من محتوى الكورسات.</p><button data-action="coach">افتح المساعد</button></article>
  <article class="plus-card"><span>👥</span><h3>مجتمع الطلاب</h3><p>اكتب إنجازاتك وأسئلتك واحتفظ بها على جهازك.</p><button data-action="community">افتح المجتمع</button></article>
  <article class="plus-card"><span>📊</span><h3>تقارير التعلم</h3><p>ملخص إنجازك والكورسات التي بدأت بها وما تبقى عليك.</p><button data-action="reports">عرض التقارير</button></article>
  <article class="plus-card"><span>🧑‍🏫</span><h3>أدوات المعلم</h3><p>أنشئ خطة درس ونقاط مراجعة قابلة للنسخ.</p><button data-action="teacher">أدوات المعلم</button></article>
  <article class="plus-card"><span>🛠️</span><h3>لوحة الإدارة المحلية</h3><p>إحصاءات المحتوى والتقدم المسجل على هذا الجهاز.</p><button data-action="admin">فتح الإحصاءات</button></article>
 </div>
 <div id="plus-workspace" class="plus-workspace" aria-live="polite"></div>`;
 const dashboard=$('#student-dashboard');
 (dashboard||$('.stats')).insertAdjacentElement('afterend',section);
 const workspace=$('#plus-workspace');
 function show(title,html){workspace.innerHTML='<div class="plus-work-head"><h3>'+title+'</h3><button type="button" data-action="close" aria-label="إغلاق">إغلاق ×</button></div>'+html;workspace.scrollIntoView({behavior:'smooth',block:'start'})}
 function certificates(){
  const done=allCourses().filter(c=>completed(c)===c.lessons.length);
  const html=done.length?'<div class="plus-list">'+done.map(c=>'<article><b>'+safe(c.title)+'</b><span>اكتمل '+c.lessons.length+' درساً</span><button data-cert="'+safe(c.title)+'">إنشاء شهادة</button></article>').join('')+'</div>':'<p class="plus-empty">أكمل جميع دروس أحد الكورسات لتظهر شهادتك هنا. تقدمك الحالي: '+totalDone()+' درس.</p>';
  show('شهادات الإتمام',html);
 }
 function certificate(title){
  const c=allCourses().find(x=>x.title===title);if(!c||completed(c)!==c.lessons.length){toast('يجب إكمال كل دروس الكورس أولاً');return}
  const student=read('ee_student_name','طالب Egyptian Education');
  const w=window.open('','_blank');if(!w){toast('اسمح بفتح النوافذ المنبثقة لطباعة الشهادة');return}
  w.document.write('<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>شهادة إتمام</title><style>body{font-family:Arial,sans-serif;background:#f4f2ff;padding:35px;color:#202344}.cert{max-width:850px;margin:30px auto;background:white;border:12px double #6556d9;padding:65px 35px;text-align:center}.cert h1{color:#6556d9;font-size:42px}.cert h2{font-size:30px}.cert p{font-size:20px;line-height:2}.line{margin:45px auto 0;border-top:1px solid #999;width:260px;padding-top:12px}</style><div class="cert"><h1>Egyptian Education</h1><h2>شهادة إتمام كورس</h2><p>تشهد المنصة بأن</p><h2>'+safe(student)+'</h2><p>قد أتم بنجاح كورس<br><b>'+safe(c.title)+'</b></p><p>عدد الدروس: '+c.lessons.length+' · تاريخ الإصدار: '+new Date().toLocaleDateString('ar-EG')+'</p><div class="line">Egyptian Education</div></div><script>window.onload=()=>window.print()</script></html>');
  w.document.close();
 }
 let examTimer=null;
 function startExam(){
  const bank=allCourses().flatMap(c=>(quizBank[c.title]||[]).map(q=>({...q,course:c.title})));
  const questions=bank.sort(()=>Math.random()-.5).slice(0,Math.min(12,bank.length));
  if(!questions.length){show('الامتحان الشامل','<p>لا توجد أسئلة متاحة حالياً.</p>');return}
  let remaining=600,answers={};
  const render=()=>{
   show('الامتحان الشامل',`<div class="exam-meta"><b>12 سؤالاً كحد أقصى</b><strong id="exam-clock">10:00</strong></div><div class="exam-progress"><i style="width:${Object.keys(answers).length/questions.length*100}%"></i></div><form id="exam-form">${questions.map((q,i)=>'<fieldset class="exam-q"><legend>'+(i+1)+'. '+safe(q.q)+'</legend>'+q.a.map((a,j)=>'<label><input type="radio" name="q'+i+'" value="'+j+'" '+(answers[i]===j?'checked':'')+'> '+safe(a)+'</label>').join('')+'</fieldset>').join('')}<button class="plus-primary" type="submit">إنهاء الامتحان وتصحيح الإجابات</button></form>`);
   $('#exam-form',workspace).addEventListener('change',e=>{if(e.target.matches('input[type=radio]')){answers[Number(e.target.name.slice(1))]=Number(e.target.value);const bar=$('.exam-progress i',workspace);if(bar)bar.style.width=Object.keys(answers).length/questions.length*100+'%'}});
   $('#exam-form',workspace).addEventListener('submit',e=>{e.preventDefault();finish()});
  };
  const finish=()=>{
   clearInterval(examTimer);let score=questions.reduce((n,q,i)=>n+(answers[i]===q.c?1:0),0);
   const pct=Math.round(score/questions.length*100);const passed=pct>=70;
   if(passed){localStorage.setItem('ee_points',String(points()+20));write('ee_exam_history',[{date:new Date().toISOString(),score,total:questions.length,pct},...read('ee_exam_history',[])].slice(0,20))}
   show('نتيجة الامتحان','<div class="exam-result"><b>'+score+' / '+questions.length+'</b><h3>'+pct+'%</h3><p>'+(passed?'🎉 ممتاز! اجتزت الامتحان وحصلت على 20 نقطة.':'تحتاج إلى 70% على الأقل للنجاح. راجع الدروس وحاول مجدداً.')+'</p><button class="plus-primary" data-action="exam">إعادة الامتحان</button></div>');
  };
  render();
  examTimer=setInterval(()=>{remaining--;const clock=$('#exam-clock',workspace);if(clock)clock.textContent=Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0');if(remaining<=0)finish()},1000);
 }
 const paths=[
  ['مطور الويب','ابدأ بـ HTML وCSS ثم JavaScript','أساسيات HTML و CSS','JavaScript وتفاعل المواقع'],
  ['مستكشف الذكاء الاصطناعي','افهم الأساسيات ثم تعلم كتابة الأوامر','مدخل إلى الذكاء الاصطناعي','هندسة الأوامر للذكاء الاصطناعي'],
  ['مصمم المحتوى','تعلم التصميم ثم نفذ إعلاناً متكاملاً','أساسيات التصميم باستخدام Canva','تصميم إعلانات السوشيال ميديا'],
  ['مهارات المستقبل','طور الإنجليزية ثم تعلم البرمجة','الإنجليزية من البداية','تعلم Python من الصفر']
 ];
 function showPaths(){show('المسارات التعليمية',paths.map((p,i)=>'<article class="path-row"><span>المسار '+(i+1)+'</span><h4>'+p[0]+'</h4><p>'+p[1]+'</p>'+p.slice(2).map(t=>'<button data-open-course="'+safe(t)+'">'+safe(t)+' ←</button>').join('')+'</article>').join(''))}
 function coach(){
  show('مساعد المذاكرة','<p>مساعد تنظيمي يعمل داخل الموقع دون إرسال بياناتك إلى خدمة خارجية. اختر كورساً واكتب ما تريد فهمه.</p><label>الكورس<select id="coach-course">'+allCourses().map(c=>'<option>'+safe(c.title)+'</option>').join('')+'</select></label><label>سؤالك أو هدفك<textarea id="coach-question" rows="3" placeholder="مثلاً: اشرح لي المتغيرات ببساطة أو جهز لي خطة مراجعة"></textarea></label><button class="plus-primary" data-action="coach-answer">ساعدني</button><div id="coach-answer" class="coach-answer"></div>');
 }
 function answerCoach(){
  const title=$('#coach-course',workspace).value,q=$('#coach-question',workspace).value.trim(),c=allCourses().find(x=>x.title===title);
  if(!q){toast('اكتب سؤالك أولاً');return}
  const topics=c.lessons.map((l,i)=>(i+1)+'. '+l[0]+' — '+l[1]).join('\n');
  $('#coach-answer',workspace).textContent='خطة مساعدة لك في '+title+':\n\n'+(q.includes('خطة')?'1) راجع درساً واحداً.\n2) نفذ التطبيق العملي.\n3) اكتب ملخصاً من 3 نقاط.\n4) اختبر نفسك من أسئلة الكورس.':'ابدأ بفهم الفكرة الأساسية، ثم اربطها بمثال عملي واكتب ما لم يتضح لك لتراجعه.')+'\n\nموضوعات الكورس:\n'+topics;
 }
 function community(){
  const posts=read('ee_community_posts',[]);
  show('مجتمع الطلاب','<p class="plus-note">المشاركات حالياً محفوظة على هذا الجهاز فقط وليست منشورة للطلاب الآخرين.</p><form id="community-form"><input id="community-name" maxlength="40" placeholder="اسم العرض (اختياري)" value="'+safe(read('ee_student_name',''))+'"><textarea id="community-text" maxlength="500" rows="3" placeholder="شارك سؤالاً أو إنجازاً أو نصيحة..."></textarea><button class="plus-primary">نشر المشاركة على جهازي</button></form><div class="plus-list">'+(posts.length?posts.map(p=>'<article><b>'+safe(p.name||'طالب')+'</b><p>'+safe(p.text)+'</p><span>'+safe(new Date(p.date).toLocaleString('ar-EG'))+'</span></article>').join(''):'<p class="plus-empty">لا توجد مشاركات بعد. كن أول من يشارك.</p>')+'</div>');
  $('#community-form',workspace).addEventListener('submit',e=>{e.preventDefault();const text=$('#community-text',workspace).value.trim();if(!text)return;write('ee_community_posts',[{name:$('#community-name',workspace).value.trim()||'طالب',text,date:new Date().toISOString()},...read('ee_community_posts',[])].slice(0,30));community()});
 }
 function reports(){
  const rows=allCourses().map(c=>'<tr><td>'+safe(c.title)+'</td><td>'+completed(c)+' / '+c.lessons.length+'</td><td>'+Math.round(completed(c)/c.lessons.length*100)+'%</td></tr>').join('');
  show('تقارير التعلم','<div class="report-stats"><b>'+totalDone()+'<small>درس مكتمل</small></b><b>'+points()+'<small>نقطة</small></b><b>'+allCourses().filter(c=>completed(c)===c.lessons.length).length+'<small>كورس مكتمل</small></b></div><div class="table-scroll"><table><thead><tr><th>الكورس</th><th>التقدم</th><th>النسبة</th></tr></thead><tbody>'+rows+'</tbody></table></div><button class="plus-primary" data-action="export-report">تنزيل تقرير CSV</button>');
 }
 function exportReport(){
  const rows=[['الكورس','الدروس المكتملة','إجمالي الدروس','النسبة'],...allCourses().map(c=>[c.title,completed(c),c.lessons.length,Math.round(completed(c)/c.lessons.length*100)+'%'])];
  const csv='\ufeff'+rows.map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(',')).join('\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download='egyptian-education-report.csv';a.click();URL.revokeObjectURL(a.href);
 }
 function teacher(){
  show('أدوات المعلم','<label>عنوان الدرس<input id="teacher-title" placeholder="مثلاً: مقدمة في المتغيرات"></label><label>المادة أو المجال<input id="teacher-subject" placeholder="برمجة / تصميم / لغة..."></label><label>مستوى الطلاب<select id="teacher-level"><option>مبتدئ</option><option>متوسط</option><option>متقدم</option></select></label><button class="plus-primary" data-action="teacher-plan">إنشاء خطة درس</button><pre id="teacher-output" class="coach-answer"></pre>');
 }
 function teacherPlan(){
  const title=$('#teacher-title',workspace).value.trim(),subject=$('#teacher-subject',workspace).value.trim(),level=$('#teacher-level',workspace).value;
  if(!title||!subject){toast('اكتب عنوان الدرس والمادة');return}
  $('#teacher-output',workspace).textContent='خطة درس: '+title+'\nالمادة: '+subject+' | المستوى: '+level+'\n\n1. تمهيد وسؤال افتتاحي (5 دقائق)\n2. شرح الهدف والمفاهيم الأساسية (10 دقائق)\n3. مثال تطبيقي يقدمه المعلم (10 دقائق)\n4. نشاط فردي أو جماعي (10 دقائق)\n5. تقويم سريع وأسئلة ختامية (5 دقائق)\n\nواجب: تطبيق عملي قصير مع شرح خطوات الحل.';
 }
 function admin(){show('لوحة الإحصاءات المحلية','<p class="plus-note">هذه لوحة إحصاءات للجهاز الحالي وليست لوحة إدارة سحابية أو صلاحيات مدير.</p><div class="report-stats"><b>'+allCourses().length+'<small>كورس</small></b><b>'+allCourses().reduce((n,c)=>n+c.lessons.length,0)+'<small>درس</small></b><b>'+totalDone()+'<small>درس مكتمل محلياً</small></b><b>'+read('ee_community_posts',[]).length+'<small>مشاركة محلية</small></b></div><p>لإدارة الطلاب والمحتوى لجميع المستخدمين نحتاج صلاحيات مدير موثقة وخدمات خلفية آمنة؛ لن نضع مفاتيح إدارية في المتصفح.</p>')}
 section.addEventListener('click',e=>{
  const b=e.target.closest('[data-action],[data-cert],[data-open-course]');if(!b)return;
  if(b.dataset.cert){certificate(b.dataset.cert);return}
  if(b.dataset.openCourse){openCourse(b.dataset.openCourse);return}
  const a=b.dataset.action;
  if(a==='close'){clearInterval(examTimer);workspace.innerHTML='';return}
  if(a==='certificates')certificates();
  if(a==='exam')startExam();
  if(a==='paths')showPaths();
  if(a==='coach')coach();
  if(a==='coach-answer')answerCoach();
  if(a==='community')community();
  if(a==='reports')reports();
  if(a==='export-report')exportReport();
  if(a==='teacher')teacher();
  if(a==='teacher-plan')teacherPlan();
  if(a==='admin')admin();
 });
 // Profile name setting and local learning rank are deliberately opt-in and device-scoped.
 window.EgyptianEducationPlus={refresh:reports};
})();
