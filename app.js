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
 ]},
 {title:'تعلم Python من الصفر',cat:'برمجة',lessons:[
  ['ما هي Python؟','Python لغة برمجة سهلة القراءة وتستخدم في الأتمتة وتحليل البيانات والذكاء الاصطناعي.','اكتب ثلاثة استخدامات تتمنى تجربة Python فيها.'],
  ['المتغيرات وأنواع البيانات','المتغير يخزن قيمة يمكن استخدامها لاحقاً. من الأنواع الشائعة النصوص والأرقام والقيم المنطقية.','أنشئ متغيراً للاسم وآخر للعمر، وحدد نوع كل قيمة.'],
  ['الشروط والحلقات','تسمح if باتخاذ قرار حسب شرط، وتكرر for وwhile مجموعة تعليمات وفق قواعد محددة.','اكتب خطوات برنامج يحدد هل الرقم زوجي أم فردي.'],
  ['مشروع آلة حاسبة','قسّم المشروع إلى استقبال رقمين، واختيار العملية، ثم عرض النتيجة مع التعامل مع القسمة على صفر.','خطط لآلة حاسبة بسيطة باستخدام أربع عمليات حسابية.']
 ]},
 {title:'JavaScript وتفاعل المواقع',cat:'برمجة',lessons:[
  ['دور JavaScript','تضيف JavaScript التفاعل للمواقع مثل الأزرار والقوائم والتحقق من النماذج.','اكتب ثلاثة أمثلة لتفاعلات تراها في المواقع.'],
  ['المتغيرات والدوال','استخدم const وlet لتخزين القيم، والدوال لتجميع تعليمات قابلة لإعادة الاستخدام.','اكتب تصوراً لدالة تعرض رسالة ترحيب باسم المستخدم.'],
  ['الأحداث والتفاعل','يمكن الاستجابة للنقر والكتابة وأحداث أخرى باستخدام مستمعي الأحداث.','صمم فكرة زر يغير نصاً عند الضغط عليه.'],
  ['مشروع قائمة مهام','اجمع إدخال مهمة جديدة وعرضها وإمكانية تعليمها كمكتملة.','ارسم شكل قائمة مهام صغيرة وحدد وظائفها الأساسية.']
 ]},
 {title:'هندسة الأوامر للذكاء الاصطناعي',cat:'ذكاء اصطناعي',lessons:[
  ['بناء أمر واضح','ابدأ بتحديد الهدف والسياق والجمهور والشكل المطلوب بدلاً من طلب عام ومبهم.','اكتب أمراً يطلب شرح مفهوم علمي لطالب مبتدئ.'],
  ['تحديد الدور والجمهور','تحديد دور مناسب ومستوى الجمهور يساعد على ضبط اللغة وعمق الشرح.','حوّل طلباً عاماً إلى طلب موجه لمعلم يشرح لطالب ثانوي.'],
  ['الأمثلة والقيود','أضف نموذجاً للنتيجة المطلوبة وحدد الطول والنبرة والقيود المهمة.','اطلب تلخيص موضوع في خمس نقاط مع مثال واحد.'],
  ['تقييم وتحسين النتائج','راجع الدقة والاكتمال والوضوح، ثم غيّر جزءاً واحداً من الأمر في كل تجربة.','جرّب تحسين أمر سابق وسجل الفرق بين النتيجتين.']
 ]},
 {title:'تصميم إعلانات السوشيال ميديا',cat:'تصميم',lessons:[
  ['فهم هدف الإعلان','حدد المنتج والجمهور والهدف قبل اختيار الألوان والصور؛ الإعلان الناجح يبدأ برسالة واضحة.','اختر منتجاً وحدد جمهوره والنتيجة التي تريدها من الإعلان.'],
  ['كتابة عنوان جذاب','العنوان الجيد يوضح فائدة أو يحل مشكلة، ويظل قصيراً وسهل القراءة.','اكتب ثلاثة عناوين مختلفة لإعلان واحد.'],
  ['توزيع عناصر التصميم','رتب العنوان والصورة والعرض وزر الدعوة حسب الأهمية واترك مساحة مريحة حول العناصر.','ارسم تخطيطاً أولياً لإعلان هاتف.'],
  ['مراجعة وتصدير الإعلان','افحص وضوح النص والتباين والمحاذاة، ثم صدّر المقاس المناسب للمنصة.','جهز قائمة مراجعة من خمس نقاط قبل نشر الإعلان.']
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

/* Gamification: quizzes, points and levels */
const quizBank={
 'أساسيات HTML و CSS':[
  {q:'ما اللغة المستخدمة لبناء هيكل صفحة الويب؟',a:['HTML','Python','SQL'],c:0},
  {q:'أي وسم يُستخدم لإنشاء عنوان رئيسي؟',a:['<p>','<h1>','<img>'],c:1},
  {q:'أي وسم يُستخدم لإضافة رابط؟',a:['<a>','<ul>','<br>'],c:0},
  {q:'ما الخاصية التي تغيّر لون النص في CSS؟',a:['margin','padding','color'],c:2},
  {q:'كيف نربط ملف CSS خارجي بصفحة HTML؟',a:['باستخدام وسم link','باستخدام وسم img','باستخدام وسم title'],c:0},
  {q:'ما الفرق بين margin وpadding؟',a:['لا يوجد فرق','margin خارج العنصر وpadding داخله','padding خارج العنصر وmargin داخله'],c:1}
 ],
 'مدخل إلى الذكاء الاصطناعي':[
  {q:'ما المقصود بالذكاء الاصطناعي؟',a:['أنظمة تنفذ مهاماً تتطلب قدرات ذكية','نوع من الشاشات','لغة تنسيق صفحات'],c:0},
  {q:'ما الذي تتعلم منه نماذج الذكاء الاصطناعي غالباً؟',a:['البيانات والأمثلة','حجم الجهاز','ألوان الواجهة فقط'],c:0},
  {q:'ما العنصر المهم في الأمر الجيد؟',a:['الغموض','تحديد المهمة والسياق','حذف التفاصيل الضرورية'],c:1},
  {q:'ماذا تفعل للتحقق من إجابة الذكاء الاصطناعي؟',a:['تقبلها دائماً','تتأكد من مصدر موثوق','تنشرها دون مراجعة'],c:1},
  {q:'ما أفضل بداية لمشروع ذكاء اصطناعي بسيط؟',a:['تحديد مشكلة واضحة','شراء جهاز عشوائي','نسخ نتائج دون اختبار'],c:0}
 ],
 'أساسيات التصميم باستخدام Canva':[
  {q:'ما أول خطوة قبل بدء التصميم؟',a:['اختيار الزخارف','تحديد الهدف والجمهور','إضافة أكبر عدد من الصور'],c:1},
  {q:'لماذا نستخدم لوحة ألوان محدودة؟',a:['لتحقيق تناسق بصري','لإخفاء المحتوى','لزيادة حجم الملف'],c:0},
  {q:'ما الذي يحقق تسلسلاً بصرياً واضحاً؟',a:['جعل كل النص بالحجم نفسه','إبراز العنوان وترتيب العناصر','تكديس العناصر'],c:1},
  {q:'ما الخطوة الأولى داخل Canva؟',a:['اختيار مقاس مناسب للتصميم','إغلاق الصفحة','تصدير ملف فارغ'],c:0},
  {q:'ما العنصر الذي يوضح للمشاهد الإجراء المطلوب؟',a:['دعوة لاتخاذ إجراء','خلفية عشوائية','صورة بلا علاقة'],c:0},
  {q:'أي صيغة مناسبة غالباً لتصدير تصميم صورة؟',a:['MP3','PNG','TXT'],c:1},
  {q:'لماذا نراجع التصميم على الهاتف؟',a:['للتأكد من وضوحه على الشاشة الصغيرة','لتغيير اسم الملف فقط','لزيادة عدد الألوان'],c:0}
 ],
 'الإنجليزية من البداية':[
  {q:'ما معنى Hello؟',a:['وداعاً','شكراً','مرحباً'],c:2},
  {q:'أكمل: I __ a student.',a:['am','is','are'],c:0},
  {q:'أي كلمة تعني كتاب؟',a:['Water','Book','Friend'],c:1},
  {q:'اختر الجملة الصحيحة.',a:['I English study','Study I English','I study English'],c:2},
  {q:'أي أداة سؤال تسأل عن المكان؟',a:['Where','When','Who'],c:0},
  {q:'ما أفضل طريقة لتحسين الاستماع والنطق؟',a:['تجنب الاستماع','الاستماع والتكرار','حفظ الحروف فقط'],c:1},
  {q:'أي عبارة مناسبة للتعريف بنفسك؟',a:['My name is Ali','Good night فقط','Where is it?'],c:0},
  {q:'ما أفضل طريقة لمراجعة ما تعلمته؟',a:['عدم استخدام الكلمات','ممارسة الكلمات والقواعد في جمل','قراءة العناوين فقط'],c:1}
 ],
 'تعلم Python من الصفر':[
  {q:'أي أمر يطبع نصاً على الشاشة في Python؟',a:['echo()','print()','writeLine()'],c:1},
  {q:'كيف تنشئ متغيراً باسم age وقيمته 16؟',a:['age = 16','int age(16)','let age := 16'],c:0},
  {q:'أي نوع بيانات يناسب النصوص في Python؟',a:['int','str','bool'],c:1},
  {q:'ما الكلمة المستخدمة لبدء شرط في Python؟',a:['when','if','check'],c:1}
 ],
 'JavaScript وتفاعل المواقع':[
  {q:'أي كلمة تُستخدم لتعريف متغير ثابت في JavaScript؟',a:['const','print','define'],c:0},
  {q:'أي رمز يُستخدم غالباً لاستدعاء دالة؟',a:['{}','()','[]'],c:1},
  {q:'ما الحدث الشائع عند الضغط على زر؟',a:['hover','click','loadtext'],c:1},
  {q:'ما المقصود بـ DOM؟',a:['نموذج كائنات المستند','قاعدة بيانات','لغة تنسيق'],c:0}
 ],
 'هندسة الأوامر للذكاء الاصطناعي':[
  {q:'ما أول عنصر يجب توضيحه في الأمر؟',a:['الهدف أو المهمة','لون الشاشة','اسم الملف فقط'],c:0},
  {q:'لماذا نحدد دوراً للمساعد؟',a:['لإرباكه','لتوجيه أسلوب وخبرة الإجابة','لمنع تقديم إجابة'],c:1},
  {q:'متى تكون الأمثلة والقيود مفيدة؟',a:['عندما نريد تنسيقاً ونتيجة محددين','عندما نريد حذف السياق','لا تكون مفيدة أبداً'],c:0},
  {q:'كيف تحسّن نتيجة الأمر؟',a:['تراجعها وتعدّل الطلب بناءً عليها','تكرر نفس الطلب دون قراءة','تضيف تفاصيل متناقضة'],c:0}
 ],
 'تصميم إعلانات السوشيال ميديا':[
  {q:'ما الذي يجب تحديده قبل تصميم الإعلان؟',a:['الجمهور والهدف','نوع الخط فقط','مكان حفظ الصورة فقط'],c:0},
  {q:'ما صفة العنوان الإعلاني الجيد؟',a:['طويل وغامض','قصير ويوضح الفائدة','بلا علاقة بالمنتج'],c:1},
  {q:'كيف ترتب عناصر الإعلان؟',a:['حسب الأهمية مع مساحة مريحة','بعشوائية','تضع كل شيء في زاوية واحدة'],c:0},
  {q:'ما الذي تراجعه قبل نشر الإعلان؟',a:['وضوح النص والتباين والمقاس','اسم الجهاز فقط','عدد الملفات المفتوحة'],c:0}
 ]
};

function getLessonQuiz(course,index){
 const bank=quizBank[course.title]||quizBank[course.cat]||[{q:'ما أفضل طريقة للتعلم؟',a:['التطبيق والممارسة','تجاهل الدرس','عدم المراجعة'],c:0}];
 return bank[index%bank.length];
}

let quizSelection=null;
function levelFor(points){return Math.floor(points/50)+1}
function renderProgress(){
 const total=courses.reduce((n,c)=>n+c.lessons.length,0);
 const done=Object.values(saved).filter(Boolean).length;
 const points=Number(localStorage.getItem('ee_points')||0);
 let box=document.querySelector('#learning-progress');
 if(!box){box=document.createElement('section');box.id='learning-progress';box.className='progress-panel';document.querySelector('#courses').insertBefore(box,document.querySelector('#courseGrid'))}
 box.innerHTML='<div><div><small class="eyebrow">مسيرتك التعليمية</small><h3>تقدمك وإنجازاتك</h3></div><strong>'+done+' / '+total+' درس</strong></div><div class="overall"><i style="width:'+(total?done/total*100:0)+'%"></i></div><div class="gamify-stats"><span>⭐ '+points+' نقطة</span><span>🏅 المستوى '+levelFor(points)+'</span><span>🎯 '+(total?Math.round(done/total*100):0)+'% إنجاز</span></div><small>تقدمك ونقاطك محفوظة على هذا الجهاز.</small>';
 courses.forEach(c=>{const card=cards.find(x=>x.dataset.name===c.title);if(card){const count=c.lessons.filter((_,i)=>saved[c.title+'_'+i]).length;const f=card.querySelector('footer');if(f)f.innerHTML='◷ '+c.lessons.length+' دروس <span>'+count+'/'+c.lessons.length+' مكتمل</span>'}})
}
renderLesson=function(){
 const c=currentCourse,l=c.lessons[currentIndex],key=c.title+'_'+currentIndex,done=!!saved[key],pct=Math.round(c.lessons.filter((_,i)=>saved[c.title+'_'+i]).length/c.lessons.length*100);
 const q=getLessonQuiz(c,currentIndex);
 const completedQuiz=!!JSON.parse(localStorage.getItem('ee_quiz_done')||'{}')[key];
 document.querySelector('#lesson-content').innerHTML='<small class="eyebrow">'+c.cat+' · '+(currentIndex+1)+' من '+c.lessons.length+'</small><h2>'+c.title+'</h2><div class="lesson-layout"><aside><b>محتويات الكورس</b>'+c.lessons.map((x,i)=>'<button class="lesson-link '+(i===currentIndex?'selected':'')+'" data-i="'+i+'"><span>'+(saved[c.title+'_'+i]?'✓':'○')+'</span> '+(i+1)+'. '+x[0]+'</button>').join('')+'</aside><article><div class="lesson-progress"><i style="width:'+pct+'%"></i></div><h3>'+l[0]+'</h3><p>'+l[1]+'</p><div class="task"><b>✍️ طبّق بنفسك</b><p>'+l[2]+'</p></div><section class="quiz-card"><small class="eyebrow">اختبر فهمك · 10 نقاط</small><h3>'+q.q+'</h3>'+q.a.map((a,i)=>'<button class="quiz-option" data-answer="'+i+'">'+a.replaceAll('<','&lt;').replaceAll('>','&gt;')+'</button>').join('')+'<p class="quiz-feedback" id="quiz-feedback">'+(completedQuiz?'✓ اجتزت اختبار هذا الدرس وحصلت على نقاطه.':'اختر إجابة واحدة صحيحة لإكمال التحدي.')+'</p></section><button class="complete '+(done?'is-done':'')+'" id="mark" '+(!completedQuiz?'disabled':'')+'>'+(done?'✓ تم إكمال الدرس':completedQuiz?'علّم الدرس كمكتمل ✓':'أجب عن الاختبار أولاً')+'</button><div class="lesson-nav"><button id="prev" '+(currentIndex===0?'disabled':'')+'>→ السابق</button><button id="next" '+(currentIndex===c.lessons.length-1?'disabled':'')+'>الدرس التالي ←</button></div></article></div>';
};
document.querySelector('#lesson-content').addEventListener('click',e=>{
 const option=e.target.closest('[data-answer]');if(!option||!currentCourse)return;
 const key=currentCourse.title+'_'+currentIndex,q=getLessonQuiz(currentCourse,currentIndex),feedback=document.querySelector('#quiz-feedback');
 if(JSON.parse(localStorage.getItem('ee_quiz_done')||'{}')[key]){feedback.textContent='✓ تم احتساب نقاط هذا الاختبار مسبقاً.';return}
 if(Number(option.dataset.answer)===q.c){
  const done=JSON.parse(localStorage.getItem('ee_quiz_done')||'{}');done[key]=true;localStorage.setItem('ee_quiz_done',JSON.stringify(done));
  localStorage.setItem('ee_points',String(Number(localStorage.getItem('ee_points')||0)+10));
  feedback.textContent='🎉 إجابة صحيحة! حصلت على 10 نقاط.';renderProgress();renderLesson();
 }else{feedback.textContent='❌ مش دي الإجابة الصحيحة. حاول مرة تانية!';}
});
function showToast(message){const toast=document.querySelector('#toast');if(!toast)return;toast.textContent=message;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2600)}
/* PWA installation */
let installPrompt=null;
const installBtn=document.querySelector('#install-app');
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;installBtn.hidden=false});
installBtn.addEventListener('click',async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;installBtn.hidden=true});
window.addEventListener('appinstalled',()=>{installBtn.hidden=true;showToast('تم تثبيت Egyptian Education بنجاح')});
const offlineLabel=document.querySelector('#offline-indicator');
function updateNetwork(){const online=navigator.onLine;offlineLabel.textContent=online?'● متصل بالإنترنت':'● وضع عدم الاتصال — المحتوى المحفوظ متاح';offlineLabel.classList.toggle('is-offline',!online)}
window.addEventListener('online',updateNetwork);window.addEventListener('offline',updateNetwork);updateNetwork();
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}))}
