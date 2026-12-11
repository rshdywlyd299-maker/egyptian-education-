/* Egyptian Education account system — Supabase Auth + cloud sync */
(() => {
  const SUPABASE_URL = 'https://vchntsphcfqmbbslcuun.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_XvaMrx2e_sfFKZP-9M5DHw_aRAaoGbN';
  const $ = (s, root=document) => root.querySelector(s);
  const safeRead = (key, fallback) => { try { const v=localStorage.getItem(key); return v===null?fallback:JSON.parse(v); } catch { return fallback; } };
  const safeWrite = (key, value) => localStorage.setItem(key, JSON.stringify(value));
  const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  let currentUser = null, syncing = false, syncTimer = null;

  const style = document.createElement('style');
  style.textContent = '.account-modal{position:fixed;inset:0;z-index:10001;background:#07101dcc;display:none;align-items:center;justify-content:center;padding:18px;backdrop-filter:blur(8px)}.account-modal.open{display:flex}.account-card{width:min(100%,440px);background:var(--card,#fff);color:var(--text,#172033);border:1px solid var(--line,#e5e7eb);border-radius:24px;padding:26px;box-shadow:0 24px 80px #0004;position:relative}.account-card h2{margin:0 0 8px;font-size:25px}.account-card p{color:var(--muted,#6b7280);margin:0 0 20px}.account-close{position:absolute;left:16px;top:12px;border:0;background:transparent;font-size:28px;cursor:pointer;color:inherit}.account-card label{display:block;font-weight:700;margin:12px 0 6px}.account-card input{width:100%;padding:13px 14px;border:1px solid var(--line,#ddd);border-radius:12px;background:transparent;color:inherit;font:inherit;box-sizing:border-box}.account-submit{width:100%;margin-top:18px;padding:13px;border:0;border-radius:12px;background:#635bff;color:white;font:inherit;font-weight:800;cursor:pointer}.account-switch{display:flex;gap:8px;margin:18px 0 10px}.account-switch button{flex:1;padding:10px;border:1px solid var(--line,#ddd);border-radius:10px;background:transparent;color:inherit;font:inherit;cursor:pointer}.account-switch button.active{background:#635bff;color:white;border-color:#635bff}.account-message{font-size:13px;min-height:22px;margin-top:12px!important}.account-profile{display:none;align-items:center;gap:8px}.account-profile.show{display:inline-flex}.account-profile button{border:1px solid var(--line,#ddd);background:transparent;color:inherit;border-radius:10px;padding:9px 12px;cursor:pointer;font:inherit}';
  document.head.appendChild(style);

  const modal = document.createElement('div');
  modal.className = 'account-modal';
  modal.innerHTML = '<section class="account-card" dir="rtl" role="dialog" aria-modal="true" aria-labelledby="account-title"><button class="account-close" type="button" aria-label="إغلاق">×</button><h2 id="account-title">حسابك في Egyptian Education</h2><p id="account-subtitle">أنشئ حساباً لحفظ تقدمك ومزامنته بين أجهزتك.</p><div class="account-switch"><button type="button" data-mode="login" class="active">تسجيل الدخول</button><button type="button" data-mode="signup">حساب جديد</button></div><form id="account-form"><div id="display-name-wrap" hidden><label for="account-name">اسم الطالب</label><input id="account-name" autocomplete="name" maxlength="60" placeholder="اسمك"></div><label for="account-email">البريد الإلكتروني</label><input id="account-email" type="email" required autocomplete="email" placeholder="name@example.com"><label for="account-password">كلمة المرور</label><input id="account-password" type="password" required minlength="6" autocomplete="current-password" placeholder="6 أحرف على الأقل"><button class="account-submit" type="submit">دخول</button></form><button id="account-forgot" type="button" style="border:0;background:none;color:#635bff;cursor:pointer;margin-top:12px;font:inherit">نسيت كلمة المرور؟</button><p class="account-message" id="account-message" role="status"></p></section>';
  document.body.appendChild(modal);

  const profile = document.createElement('span');
  profile.className = 'account-profile';
  profile.innerHTML = '<span id="account-greeting"></span><button type="button" id="account-dashboard">حسابي</button><button type="button" id="account-logout">خروج</button>';
  const loginButton = $('#login');
  loginButton.insertAdjacentElement('afterend', profile);

  let mode = 'login';
  const message = (text, error=false) => { const el=$('#account-message'); el.textContent=text; el.style.color=error?'#dc2626':'#16a34a'; };
  const openModal = (nextMode='login') => { setMode(nextMode); modal.classList.add('open'); $('#account-email').focus(); };
  const closeModal = () => modal.classList.remove('open');
  function setMode(next) {
    mode=next;
    modal.querySelectorAll('[data-mode]').forEach(b=>b.classList.toggle('active',b.dataset.mode===mode));
    $('#display-name-wrap').hidden=mode!=='signup';
    $('#account-password').autocomplete=mode==='signup'?'new-password':'current-password';
    $('#account-title').textContent=mode==='signup'?'إنشاء حساب طالب جديد':'تسجيل الدخول';
    $('#account-subtitle').textContent=mode==='signup'?'ابدأ حسابك واحفظ تقدمك على كل أجهزتك.':'سجّل دخولك لاستعادة تقدمك وملاحظاتك.';
    $('.account-submit').textContent=mode==='signup'?'إنشاء الحساب':'دخول';
    $('#account-forgot').hidden=mode==='signup';
    message('');
  }
  modal.querySelector('.account-close').onclick=closeModal;
  modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
  modal.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
  loginButton.onclick=()=>openModal('login');

  const localState = () => ({
    progress:safeRead('ee_progress',{}), quiz:safeRead('ee_quiz_done',{}),
    points:Number(localStorage.getItem('ee_points')||0),
    favorites:safeRead('ee_favorite_lessons',[]), notes:safeRead('ee_lesson_notes',{}),
    recent:safeRead('ee_recent_lessons',[])
  });
  const keyParts = key => { const i=key.lastIndexOf('_'); return i>0?{course_id:key.slice(0,i),lesson_id:key.slice(i+1)}:null; };
  async function uploadState() {
    if(!currentUser||syncing)return;
    syncing=true;
    try {
      const uid=currentUser.id, s=localState(), lessonKeys=new Set([...Object.keys(s.progress),...Object.keys(s.quiz)]);
      const progressRows=[...lessonKeys].map(k=>{const p=keyParts(k);return p?{user_id:uid,...p,completed:!!s.progress[k],score:s.quiz[k]?10:0,completed_at:s.progress[k]?new Date().toISOString():null,updated_at:new Date().toISOString()}:null}).filter(Boolean);
      if(progressRows.length){const r=await client.from('lesson_progress').upsert(progressRows,{onConflict:'user_id,course_id,lesson_id'});if(r.error)throw r.error;}
      const noteRows=Object.entries(s.notes).filter(([,v])=>String(v||'').trim()).map(([k,note])=>{const p=keyParts(k);return p?{user_id:uid,...p,note:String(note),updated_at:new Date().toISOString()}:null}).filter(Boolean);
      if(noteRows.length){const r=await client.from('lesson_notes').upsert(noteRows,{onConflict:'user_id,course_id,lesson_id'});if(r.error)throw r.error;}
      const favRows=s.favorites.map(k=>{const p=keyParts(k);return p?{user_id:uid,...p}:null}).filter(Boolean);
      if(favRows.length){const r=await client.from('lesson_favorites').upsert(favRows,{onConflict:'user_id,course_id,lesson_id',ignoreDuplicates:true});if(r.error)throw r.error;}
      const historyRows=s.recent.map(k=>{const p=keyParts(k);return p?{user_id:uid,...p,viewed_at:new Date().toISOString()}:null}).filter(Boolean);
      if(historyRows.length){const r=await client.from('learning_history').upsert(historyRows,{onConflict:'user_id,course_id,lesson_id'});if(r.error)throw r.error;}
      const stats=await client.from('student_stats').upsert({user_id:uid,points:s.points,level:Math.floor(s.points/50)+1,updated_at:new Date().toISOString()},{onConflict:'user_id'});
      if(stats.error)throw stats.error;
      const done=Object.values(s.progress).filter(Boolean).length, quizzes=Object.values(s.quiz).filter(Boolean).length;
      const badges=[['first_lesson',done>=1],['five_lessons',done>=5],['hundred_points',s.points>=100],['ten_quizzes',quizzes>=10],['twenty_lessons',done>=20]];
      const achieved=badges.filter(x=>x[1]).map(x=>({user_id:uid,achievement_id:x[0]}));
      if(achieved.length){const r=await client.from('student_achievements').upsert(achieved,{onConflict:'user_id,achievement_id',ignoreDuplicates:true});if(r.error)throw r.error;}
      message('تمت مزامنة تقدمك بأمان.');
    } catch(e) { console.error('Education sync:',e); message('تعذرت مزامنة بعض البيانات: '+(e.message||'خطأ اتصال'),true); }
    finally { syncing=false; }
  }
  async function downloadAndMerge() {
    const uid=currentUser.id;
    const [pr,st,nr,fr,hr]=await Promise.all([
      client.from('lesson_progress').select('course_id,lesson_id,completed,score').eq('user_id',uid),
      client.from('student_stats').select('points,level').eq('user_id',uid).maybeSingle(),
      client.from('lesson_notes').select('course_id,lesson_id,note').eq('user_id',uid),
      client.from('lesson_favorites').select('course_id,lesson_id').eq('user_id',uid),
      client.from('learning_history').select('course_id,lesson_id,viewed_at').eq('user_id',uid).order('viewed_at',{ascending:false}).limit(20)
    ]);
    for(const r of [pr,st,nr,fr,hr])if(r.error)throw r.error;
    const local=localState(), remoteProgress={},remoteQuiz={},remoteNotes={},remoteFav=[],remoteHistory=[];
    (pr.data||[]).forEach(x=>{const k=x.course_id+'_'+x.lesson_id;if(x.completed)remoteProgress[k]=true;if(x.score>=10)remoteQuiz[k]=true});
    (nr.data||[]).forEach(x=>remoteNotes[x.course_id+'_'+x.lesson_id]=x.note);
    (fr.data||[]).forEach(x=>remoteFav.push(x.course_id+'_'+x.lesson_id));
    (hr.data||[]).forEach(x=>remoteHistory.push(x.course_id+'_'+x.lesson_id));
    safeWrite('ee_progress',{...remoteProgress,...local.progress});
    safeWrite('ee_quiz_done',{...remoteQuiz,...local.quiz});
    safeWrite('ee_lesson_notes',{...remoteNotes,...local.notes});
    safeWrite('ee_favorite_lessons',[...new Set([...remoteFav,...local.favorites])]);
    safeWrite('ee_recent_lessons',[...new Set([...local.recent,...remoteHistory])].slice(0,5));
    localStorage.setItem('ee_points',String(Math.max(local.points,Number(st.data?.points||0))));
    await uploadState();
    document.dispatchEvent(new CustomEvent('ee-account-updated'));
  }
  function showSignedIn(user) {
    currentUser=user; loginButton.hidden=true; profile.classList.add('show');
    $('#account-greeting').textContent='أهلاً، '+(user.user_metadata?.display_name||user.email?.split('@')[0]||'طالب');
  }
  function showSignedOut() { currentUser=null;loginButton.hidden=false;profile.classList.remove('show'); }
  $('#account-form').addEventListener('submit',async e=>{
    e.preventDefault();
    const email=$('#account-email').value.trim(),password=$('#account-password').value;
    $('.account-submit').disabled=true;message('جاري التنفيذ…');
    try{
      if(mode==='signup'){
        const displayName=$('#account-name').value.trim();
        const {data,error}=await client.auth.signUp({email,password,options:{data:{display_name:displayName}}});
        if(error)throw error;
        if(data.session){showSignedIn(data.user);await downloadAndMerge();closeModal();}
        else message('تم إنشاء الحساب. افتح رسالة البريد لتأكيد الحساب ثم سجّل الدخول.');
      }else{
        const {data,error}=await client.auth.signInWithPassword({email,password});
        if(error)throw error;
        showSignedIn(data.user);await downloadAndMerge();closeModal();
      }
    }catch(err){message(err.message||'حدث خطأ، حاول مرة أخرى.',true);}
    finally{$('.account-submit').disabled=false;}
  });
  $('#account-forgot').onclick=async()=>{
    const email=$('#account-email').value.trim();if(!email){message('اكتب بريدك الإلكتروني أولاً.',true);return;}
    const {error}=await client.auth.resetPasswordForEmail(email,{redirectTo:location.origin});
    message(error?error.message:'لو البريد مسجل، هتوصلك رسالة لاستعادة كلمة المرور.',!!error);
  };
  $('#account-logout').onclick=async()=>{await uploadState();const {error}=await client.auth.signOut();if(error)message(error.message,true);};
  $('#account-dashboard').onclick=()=>{document.querySelector('#student-dashboard')?.scrollIntoView({behavior:'smooth',block:'start'});};
  const originalSetItem=Storage.prototype.setItem;
  Storage.prototype.setItem=function(key,value){originalSetItem.call(this,key,value);if(this===localStorage&&String(key).startsWith('ee_')&&currentUser&&!syncing){clearTimeout(syncTimer);syncTimer=setTimeout(uploadState,1200);}};
  client.auth.onAuthStateChange((event,session)=>{
    if(session?.user){showSignedIn(session.user);if(event==='SIGNED_IN')setTimeout(()=>downloadAndMerge().catch(e=>message(e.message,true)),0);}
    else showSignedOut();
  });
  client.auth.getSession().then(({data})=>{if(data.session){showSignedIn(data.session.user);downloadAndMerge().catch(e=>message(e.message,true));}});
  window.EducationAccount={client,getUser:()=>currentUser,sync:uploadState,open:openModal};
})();