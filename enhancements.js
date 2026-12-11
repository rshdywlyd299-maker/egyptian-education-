/* Egyptian Education: reliable course opening and resume */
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
  /* Keep the original button in the DOM; replacing it breaks handlers attached by app.js. */
  button.onclick=()=>{try{localStorage.setItem('ee_last_lesson',JSON.stringify({title,index:next}))}catch{};openCourse(title,next)};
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
 let dark=localStorage.getItem('ee_theme')==='dark';
 applyTheme(dark);
 button.addEventListener('click',()=>{
  dark=!document.body.classList.contains('dark-mode');
  localStorage.setItem('ee_theme',dark?'dark':'light');
  applyTheme(dark);
 });
})();
