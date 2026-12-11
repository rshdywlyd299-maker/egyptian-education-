/* Egyptian Education: smart course resume */
(function(){
 const buttons=[...document.querySelectorAll('.inside button[data-title]')];
 buttons.forEach(button=>{
  const fresh=button.cloneNode(true);
  button.replaceWith(fresh);
  const title=fresh.dataset.title;
  const raw=localStorage.getItem('ee_last_lesson');
  let last=null;
  try{last=raw?JSON.parse(raw):null}catch{}
  const saved=JSON.parse(localStorage.getItem('ee_progress')||'{}');
  const course=(window.courses||[]).find(c=>c.title===title);
  let next=0;
  if(course){
   const firstMissing=course.lessons.findIndex((_,i)=>!saved[title+'_'+i]);
   next=firstMissing>=0?firstMissing:0;
  }
  if(last&&last.title===title&&course&&last.index<course.lessons.length&&!saved[title+'_'+last.index])next=last.index;
  fresh.textContent=next===0?'ابدأ التعلم ←':'استكمل من الدرس '+(next+1)+' ←';
  fresh.addEventListener('click',()=>{localStorage.setItem('ee_last_lesson',JSON.stringify({title,index:next}));openCourse(title,next)});
 });
 const modal=document.querySelector('#lesson-modal');
 if(modal){
  modal.addEventListener('click',()=>{
   if(!window.currentCourse)return;
   try{localStorage.setItem('ee_last_lesson',JSON.stringify({title:window.currentCourse.title,index:window.currentIndex}))}catch{}
  });
 }
})();
