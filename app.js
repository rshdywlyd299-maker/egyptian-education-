const nav=document.querySelector('#nav');
document.querySelector('#menu').onclick=()=>nav.classList.toggle('open');
nav.querySelectorAll('a').forEach(a=>a.onclick=()=>nav.classList.remove('open'));

const courses=[
 {title:'أساسيات HTML و CSS',cat:'برمجة',lessons:[
  ['مقدمة في بناء المواقع','الموقع الإلكتروني يتكون غالباً من HTML لبناء الهيكل وCSS لتنسيق الشكل. فكر في HTML كهيكل الصفحة، وCSS كالألوان والمسافات والخطوط.','افتح محرر الأكواد واكتب صفحة HTML بسيطة تحتوي على عنوان وفقرة.'],
  ['بنية صفحة HTML','تبدأ الصفحة بـ <!doctype html> ثم html وhead وbody. نضع معلومات الصفحة داخل head والمحتوى الظاهر داخل body.','أنشئ ملف index.html وأضف عنواناً وفقرة داخل body.'],
  ['العناوين والفقرات والروابط','استخدم h1 للعنوان الرئيسي وh2 للعناوين الفرعية وp للفقرات وa للروابط. اجعل لكل صفحة عنواناً واضحاً.','أضف عنواناً وفقرة ورابطاً لموقع تعليمي.'],
  ['إضافة الصور والقوائم','تستخدم img لعرض صورة مع وصف alt، وتستخدم ul وli لإنشاء قائمة غير مرتبة.','أضف صورة مناسبة وقائمة من ثلاث مهارات تريد تعلمها.'],
  ['مقدمة CSS','يمكن كتابة CSS داخل ملف منفصل وربطه باستخدام link. تحدد القواعد العنصر والخصائص والقيم.','غيّر لون العنوان وحجم الخط باستخدام CSS.'],
  ['الألوان والمسافات والتخطيط','تتحكم color وbackground في الألوان، وmargin في المسافة الخارجية، وpadding في المسافة الداخلية.','صمم بطاقة بسيطة لها خلفية ومسافة داخلية وحدود مستديرة.']
 ]},
 {title:'مدخل إلى الذكاء الاصطناعي',cat:'ذكاء اصطناعي',lessons:[
  ['ما هو الذكاء الاصطناعي؟','الذكاء الاصطناعي مجال يطوّر أنظمة تنفذ مهاماً مثل فهم اللغة والتعرف على الصور والتنبؤ. لا يعني ذلك أن النظام يفهم العالم مثل الإنسان.','اكتب ثلاثة أمثلة لأدوات تستخدم الذكاء الاصطناعي في حياتك.'],
  ['كيف تتعلم النماذج؟','تتعلم نماذج كثيرة من أمثلة وبيانات، وتضبط معاييرها لتقليل الأخطاء. جودة البيانات تؤثر في جودة النتائج.','فكر في مثال بيانات جيدة وأخرى متحيزة قد تؤثر في نتيجة نموذج.'],
  ['كتابة الأوامر بوضوح','الأمر الجيد يحدد الدور والمهمة والسياق والشكل المطلوب. أضف مثالاً أو قيوداً عندما تحتاج نتيجة دقيقة.','اطلب من مساعد ذكي إعداد خطة مذاكرة أسبوعية مع تحديد المواد والوقت.'],
  ['التحقق من النتائج','قد تنتج الأدوات معلومات غير صحيحة أو قديمة. تحقق من الحقائق المهمة بالرجوع إلى مصادر موثوقة ولا تشارك بياناتك الخاصة.','اختر إجابة من أداة ذكاء اصطناعي وتحقق من معلومة واحدة فيها.'],
  ['مشروعك الأول','اختر مشكلة صغيرة، وحدد كيف يمكن لأداة ذكية مساعدتك، ثم اختبر النتيجة وعدّل طلبك.','اكتب فكرة مشروع بسيط يستفيد من الذكاء الاصطناعي.']
 ]},
 {title:'أساسيات التصميم باستخدام Canva',cat:'تصميم',lessons:[
  ['مبادئ التصميم','التصميم الجيد يوصل رسالة واحدة بوضوح. ابدأ بهدف التصميم والجمهور ثم اختر العناصر المناسبة.','حدد رسالة إعلان تريد تصميمه والجمهور المستهدف.'],
  ['الألوان والتباين','استخدم لوحة ألوان محدودة وتأكد من وضوح النص على الخلفية. التباين يساعد القارئ على معرفة الأهم.','اختر لوناً أساسياً ولوناً مساعداً ولوناً للنص.'],
  ['الخطوط والتسلسل البصري','استخدم خطين كحد أقصى غالباً، واجعل العنوان أوضح من التفاصيل. رتّب العناصر حسب أهميتها.','اكتب عنواناً ووصفاً وزر دعوة لاتخاذ إجراء بتدرج واضح.'],
  ['إنشاء تصميم في Canva','ابدأ بمقاس مناسب للمنصة، ثم أضف الخلفية والنص والصور مع ترك مساحات فارغة مريحة.','أنشئ مسودة منشور ترويجي بمقاس مربع.'],
  ['تصميم إعلان متكامل','اجعل العرض واضحاً، وأبرز الفائدة، وأضف دعوة مباشرة لاتخاذ إجراء. راجع المحاذاة والأخطاء قبل التصدير.','صمم إعلاناً لدورة تعليمية مع عنوان وفائدة وزر واضح.'],
  ['تصدير ومراجعة العمل','اختر PNG للتصميمات التي تحتاج وضوحاً، وPDF للمستندات. راجع التصميم على شاشة هاتف قبل النشر.','صدّر تصميمك وافحص وضوح النص على الهاتف.'],
  ['مشروع تطبيقي','اجمع ما تعلمته في تصميم نهائي، واطلب ملاحظات محددة ثم نفذ تحسيناً واحداً على الأقل.','أنشئ إعلاناً نهائياً لدورة من اختيارك.']
 ]},
 {title:'الإنجليزية من البداية',cat:'لغات',lessons:[
  ['التحية والتعارف','من العبارات الأساسية: Hello (مرحباً)، Good morning (صباح الخير)، My name is… (اسمي…).','اكتب تعريفاً قصيراً بنفسك باللغة الإنجليزية.'],
  ['الضمائر وفعل be','الضمائر I وyou وhe وshe وwe وthey. نستخدم am مع I، وis مع he/she/it، وare مع you/we/they.','أكمل: I __ a student. They __ friends.'],
  ['مفردات يومية','تعلم كلمات من حياتك اليومية مثل book وschool وfriend وwater وtoday. ضع الكلمة في جملة لتتذكرها.','اكتب خمس جمل قصيرة باستخدام كلمات يومية.'],
  ['تكوين جملة بسيطة','الترتيب الشائع للجملة الإنجليزية هو الفاعل ثم الفعل ثم المفعول أو بقية الجملة. مثال: I study English.','اكتب ثلاث جمل عن يومك.'],
  ['الأسئلة البسيطة','تبدأ أسئلة كثيرة بـ What وWhere وWhen وWho وHow. استخدم نبرة السؤال وعلامة الاستفهام.','اكتب سؤالين تبدأ بهما محادثة.'],
  ['الاستماع والتكرار','استمع إلى مقطع قصير مناسب لمستواك، ثم أعد الجمل بصوت واضح. ركز على المعنى والنطق معاً.','اختر جملة قصيرة واستمع إليها وكررها خمس مرات.'],
  ['محادثة قصيرة','اجمع التحية والتعريف والسؤال في محادثة قصيرة. لا تقلق من الأخطاء؛ المهم الممارسة المنتظمة.','اكتب حواراً من أربعة أسطر بين شخصين.'],
  ['مراجعة وتطبيق','راجع الكلمات والقواعد السابقة، واستخدمها في تقديم نفسك وشرح ما تحب تعلمه.','سجل لنفسك تعريفاً مدته 30 ثانية بالإنجليزية.']
 ]}
];

let active='الكل';
const search=document.querySelector('#search');
const cards=[...document.querySelectorAll('.course')];
const saved=JSON.parse(localStorage.getItem('ee_progress')||'{}');
function save(){localStorage.setItem('ee_progress',JSON.stringify(saved));renderProgress()}
function renderProgress(){
 const total=courses.reduce((n,c)=>n+c.lessons.length,0);
 const done=Object.values(saved).filter(Boolean).length;
 let box=document.querySelector('#learning-progress');
 if(!box){box=document.createElement('section');box.id='learning-progress';box.className='progress-panel';document.querySelector('#courses').insertBefore(box,document.querySelector('#courseGrid'))}
 box.innerHTML='<div><div><small class="eyebrow">مسيرتك التعليمية</small><h3>تقدمك في التعلم</h3></div><strong>'+done+' / '+total+' درس</strong></div><div class="overall"><i style="width:'+(total?done/total*100:0)+'%"></i></div><small>يتم حفظ تقدمك على هذا الجهاز تلقائياً.</small>';
 courses.forEach(c=>{const card=cards.find(x=>x.dataset.name===c.title);if(card){const count=c.lessons.filter((_,i)=>saved[c.title+'_'+i]).length;const f=card.querySelector('footer');if(f)f.innerHTML='◷ '+c.lessons.length+' دروس <span>'+count+'/'+c.lessons.length+' مكتمل</span>'}})
}
function apply(){let n=0;cards.forEach(c=>{let ok=(active==='الكل'||c.dataset.cat===active)&&c.dataset.name.toLowerCase().includes(search.value.trim().toLowerCase());c.hidden=!ok;if(ok)n++});document.querySelector('#empty').hidden=n!==0}
document.querySelectorAll('#filters button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#filters button').forEach(x=>x.classList.remove('active'));b.classList.add('active');active=b.dataset.cat;apply()});
search.oninput=apply;

const modal=document.createElement('div');modal.className='lesson-modal';modal.id='lesson-modal';modal.innerHTML='<div class="lesson-window"><button class="close" aria-label="إغلاق">×</button><div id="lesson-content"></div></div>';document.body.appendChild(modal);
let currentCourse=null,currentIndex=0;
function openCourse(title,index=0){currentCourse=courses.find(c=>c.title===title);if(!currentCourse)return;currentIndex=index;renderLesson();modal.classList.add('visible');document.body.style.overflow='hidden'}
function renderLesson(){const c=currentCourse,l=c.lessons[currentIndex],key=c.title+'_'+currentIndex,done=!!saved[key];const pct=Math.round(c.lessons.filter((_,i)=>saved[c.title+'_'+i]).length/c.lessons.length*100);document.querySelector('#lesson-content').innerHTML='<small class="eyebrow">'+c.cat+' · '+(currentIndex+1)+' من '+c.lessons.length+'</small><h2>'+c.title+'</h2><div class="lesson-layout"><aside><b>محتويات الكورس</b>'+c.lessons.map((x,i)=>'<button class="lesson-link '+(i===currentIndex?'selected':'')+'" data-i="'+i+'"><span>'+(saved[c.title+'_'+i]?'✓':'○')+'</span> '+(i+1)+'. '+x[0]+'</button>').join('')+'</aside><article><div class="lesson-progress"><i style="width:'+pct+'%"></i></div><h3>'+l[0]+'</h3><p>'+l[1]+'</p><div class="task"><b>✍️ طبّق بنفسك</b><p>'+l[2]+'</p></div><button class="complete '+(done?'is-done':'')+'" id="mark">'+(done?'✓ تم إكمال الدرس':'علّم الدرس كمكتمل ✓')+'</button><div class="lesson-nav"><button id="prev" '+(currentIndex===0?'disabled':'')+'>→ السابق</button><button id="next" '+(currentIndex===c.lessons.length-1?'disabled':'')+'>الدرس التالي ←</button></div></article></div>';}
modal.querySelector('.close').onclick=()=>{modal.classList.remove('visible');document.body.style.overflow=''};
modal.addEventListener('click',e=>{if(e.target===modal){modal.classList.remove('visible');document.body.style.overflow=''}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){modal.classList.remove('visible');document.body.style.overflow=''}});
document.querySelector('#lesson-content').addEventListener('click',e=>{const link=e.target.closest('[data-i]');if(link){currentIndex=Number(link.dataset.i);renderLesson();return}if(e.target.id==='mark'){saved[currentCourse.title+'_'+currentIndex]=true;save();renderLesson()}if(e.target.id==='prev'&&currentIndex>0){currentIndex--;renderLesson()}if(e.target.id==='next'&&currentIndex<currentCourse.lessons.length-1){currentIndex++;renderLesson()}});
document.querySelectorAll('.inside button').forEach(b=>b.onclick=()=>openCourse(b.dataset.title));
document.querySelector('#login').onclick=()=>alert('ميزة حساب الطالب وتسجيل الدخول ستكون ضمن المرحلة التالية. حالياً يتم حفظ تقدمك على هذا الجهاز.');
renderProgress();