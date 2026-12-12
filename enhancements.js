/* Egyptian Education: course resume labels without replacing click handlers */
(function(){
 const buttons=[...document.querySelectorAll('.inside button[data-title]')];
 buttons.forEach(button=>{
  const title=button.dataset.title;
  let last=null,saved={};
  try{last=JSON.parse(localStorage.getItem('ee_last_lesson')||'null')}catch{}
  try{saved=JSON.parse(localStorage.getItem('ee_progress')||'{}')}catch{}
  const course=courses.find(c=>c.title===title);
  let next=0;
  if(course){
   const firstMissing=course.lessons.findIndex((_,i)=>!saved[title+'_'+i]);
   next=firstMissing>=0?firstMissing:0;
  }
  if(last&&last.title===title&&course&&Number.isInteger(last.index)&&last.index>=0&&last.index<course.lessons.length&&!saved[title+'_'+last.index])next=last.index;
  button.textContent=next===0?'ابدأ التعلم ←':'استكمل من الدرس '+(next+1)+' ←';
 });
 const modal=document.querySelector('#lesson-modal');
 if(modal){
  modal.addEventListener('click',()=>{
   if(!currentCourse)return;
   try{localStorage.setItem('ee_last_lesson',JSON.stringify({title:currentCourse.title,index:currentIndex}))}catch{}
  });
 }
})();

/* Persistent light/dark theme */
(function(){
 const button=document.querySelector('#theme-toggle');
 if(!button)return;
 const meta=document.querySelector('meta[name="theme-color"]');
 function applyTheme(dark){
  document.body.classList.toggle('dark-mode',dark);
  button.textContent=dark?'☀️ الوضع الفاتح':'🌙 الوضع الليلي';
  button.setAttribute('aria-label',dark?'تفعيل الوضع الفاتح':'تفعيل الوضع الداكن');
  if(meta)meta.setAttribute('content',dark?'#0d1220':'#10172b');
 }
 let dark=false;
 try{dark=localStorage.getItem('ee_theme')==='dark'}catch{}
 applyTheme(dark);
 button.addEventListener('click',()=>{
  dark=!document.body.classList.contains('dark-mode');
  try{localStorage.setItem('ee_theme',dark?'dark':'light')}catch{}
  applyTheme(dark);
 });
})();

/* Real hero progress + learning streak, clickable tracks, certificate name, accessible lesson dialog */
(function(){
 const $=(s,r=document)=>r.querySelector(s);
 const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}};
 const dayKey=d=>d.toLocaleDateString('en-CA');
 const daysLabel=n=>n===1?'يوم':n===2?'يومين':n<=10?n+' أيام':n+' يوماً';

 function streak(){
  const days=new Set(read('ee_activity',[]));
  const d=new Date();
  if(!days.has(dayKey(d)))d.setDate(d.getDate()-1);
  let n=0;
  while(days.has(dayKey(d))){n++;d.setDate(d.getDate()-1)}
  return {n,today:days.has(dayKey(new Date()))};
 }
 function updateHero(){
  const total=courses.reduce((n,c)=>n+c.lessons.length,0);
  const done=Object.values(read('ee_progress',{})).filter(Boolean).length;
  const pct=total?Math.round(done/total*100):0;
  const pctEl=$('#hero-pct'),bar=$('#hero-bar'),note=$('#hero-streak'),lessons=$('#stat-lessons');
  if(lessons)lessons.textContent=total;
  if(pctEl)pctEl.textContent=pct+'%';
  if(bar)bar.style.setProperty('--p',pct+'%');
  if(note){
   const s=streak();
   note.textContent=s.n?(s.today?'🔥 سلسلة '+daysLabel(s.n)+' متتالية':'🔥 كمّل النهارده عشان تحافظ على سلسلة '+daysLabel(s.n)):done?'كمّل درس النهارده وابدأ سلسلتك':'ابدأ أول درس النهارده';
  }
 }
 if(typeof renderProgress==='function'){
  const original=renderProgress;
  renderProgress=function(){const r=original.apply(this,arguments);updateHero();return r};
 }

 // Record a learning day only when a lesson is newly completed (capture phase = before it is marked).
 const lessonContent=$('#lesson-content');
 if(lessonContent){
  lessonContent.addEventListener('click',e=>{
   const mark=e.target.closest('#mark');
   if(!mark||mark.disabled||!currentCourse)return;
   if(read('ee_progress',{})[currentCourse.title+'_'+currentIndex])return;
   const days=new Set(read('ee_activity',[]));days.add(dayKey(new Date()));
   try{localStorage.setItem('ee_activity',JSON.stringify([...days].sort().slice(-60)))}catch{}
  },true);
 }

 // Track tiles filter the course list.
 document.querySelectorAll('.tile[data-track]').forEach(tile=>{
  const go=()=>{
   const btn=document.querySelector('#filters button[data-cat="'+tile.dataset.track+'"]');
   if(btn)btn.click();
   const search=$('#search');if(search&&search.value){search.value='';search.dispatchEvent(new Event('input'))}
   $('#courses').scrollIntoView({behavior:'smooth',block:'start'});
  };
  tile.addEventListener('click',go);
  tile.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}});
  tile.style.cursor='pointer';
 });

 // Use the signed-in student's name on certificates.
 document.addEventListener('ee-account-updated',()=>{
  try{
   const user=window.EducationAccount&&window.EducationAccount.getUser();
   const name=user&&user.user_metadata&&String(user.user_metadata.display_name||'').trim();
   if(name&&read('ee_student_name','')!==name)localStorage.setItem('ee_student_name',JSON.stringify(name));
  }catch{}
 });

 // Accessible lesson dialog: role, focus in, focus trap, focus restore.
 const modal=$('#lesson-modal');
 if(modal){
  const win=modal.querySelector('.lesson-window');
  if(win){win.setAttribute('role','dialog');win.setAttribute('aria-modal','true');win.setAttribute('aria-label','نافذة الدرس')}
  let opener=null,wasOpen=false;
  const focusables=()=>[...modal.querySelectorAll('button:not([disabled]),textarea,input,[href],select')].filter(el=>el.offsetParent!==null);
  new MutationObserver(()=>{
   const open=modal.classList.contains('visible');
   if(open&&!wasOpen){opener=document.activeElement;const c=modal.querySelector('.close');if(c)c.focus()}
   if(!open&&wasOpen&&opener&&document.contains(opener))opener.focus();
   wasOpen=open;
  }).observe(modal,{attributes:true,attributeFilter:['class']});
  modal.addEventListener('keydown',e=>{
   if(e.key!=='Tab'||!modal.classList.contains('visible'))return;
   const items=focusables();if(!items.length)return;
   const first=items[0],last=items[items.length-1];
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  });
 }

 updateHero();
})();
