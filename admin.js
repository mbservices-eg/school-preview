(()=>{
injectSprite();
const DEMO=location.search.includes('demo');
const $=s=>document.querySelector(s);
let S=JSON.parse(localStorage.getItem('rh_s')||'null'),D=null,tab='general',dirty=false;
const api=async(p,o={})=>{const h={apikey:KEY,'Content-Type':'application/json',Authorization:'Bearer '+((S&&S.at)||KEY),...(o.h||{})};const r=await fetch(SB+p,{method:o.m||'GET',headers:h,body:o.b?JSON.stringify(o.b):undefined});const t=await r.text();let j;try{j=JSON.parse(t)}catch(e){j=t}if(!r.ok)throw new Error((j&&(j.msg||j.error_description||j.message))||'خطأ');return j};
async function refresh(){if(!S||!S.rt)return;if(S.exp&&Date.now()<S.exp-60000)return;const j=await api('/auth/v1/token?grant_type=refresh_token',{m:'POST',b:{refresh_token:S.rt}});S={...S,at:j.access_token,rt:j.refresh_token,exp:Date.now()+j.expires_in*1000};localStorage.setItem('rh_s',JSON.stringify(S))}
const TABS=[['general','عام والرئيسية','home'],['news','الأخبار','mega'],['gallery','معرض الصور','img'],['staff','الإدارة','users'],['teachers','هيئة التدريس','grad'],['stats','الأرقام','chart'],['ticker','شريط الأخبار','mega'],['sched','الجداول','cal'],['qual','الجودة','check'],['results','النتائج والأكواد','chart'],['docs','الملفات والنماذج','doc'],['acts','الأنشطة','trophy'],['adm','خطوات التقديم','check'],['parents','أولياء الأمور','heart'],['contact','التواصل والموقع','phone']];
const ICOPTS=[['ball','رياضة'],['mask','فنون ومسرح'],['flask','علوم'],['book','قراءة وثقافة'],['heart','خدمة مجتمع'],['award','تكريم'],['pc','حاسب آلي'],['star','نجمة'],['users','أشخاص'],['trophy','كأس']];
const fld=(label,val,path,type,extra)=>{const id='f'+Math.random().toString(36).slice(2,8);
 if(type==='check')return `<div class="fld chk"><label><input type="checkbox" data-p="${path}" ${val?'checked':''}>${label}</label></div>`;
 if(type==='area')return `<div class="fld"><label>${label}</label><textarea rows="${extra||3}" data-p="${path}">${esc(val)}</textarea></div>`;
 if(type==='select')return `<div class="fld"><label>${label}</label><select data-p="${path}">${extra.map(o=>{const[v,t]=Array.isArray(o)?o:[o,o];return `<option value="${esc(v)}" ${v===val?'selected':''}>${esc(t)}</option>`}).join('')}</select></div>`;
 if(type==='img')return `<div class="fld"><label>${label}</label><div class="imgf"><div class="pv" style="${val?`background-image:url(${val})`:''}">${val?'':ic('img')}</div><label class="up">${ic('up')} اختر صورة<input type="file" accept="image/*" data-img="${path}" data-w="${extra||1000}"></label>${val?`<button class="rm" data-clr="${path}">${ic('trash')} حذف الصورة</button>`:''}</div></div>`;
 return `<div class="fld"><label>${label}</label><input type="text" data-p="${path}" value="${esc(val)}" ${type==='ltr'?'dir="ltr" style="text-align:left"':''}></div>`};
const get=(p)=>p.split('.').reduce((o,k)=>o&&o[k],D);
const set=(p,v)=>{const ks=p.split('.');let o=D;ks.slice(0,-1).forEach(k=>o=o[k]);o[ks.at(-1)]=v;mark()};
const mark=()=>{dirty=true;const m=$('#msg');if(m){m.className='msg';m.textContent='يوجد تعديلات لم تُحفظ'}};
function list(key,title,fieldsFn,blank,opts={}){const L=D[key];return `<div id="l-${key}">`+L.map((it,i)=>`<div class="item"><div class="hd"><span>${title(it,i)}</span>${it.sample?'<span class="tag">نموذج</span>':''}<span class="sp"></span>${i>0?`<button class="mini" data-mv="${key}:${i}:-1" title="أعلى">${ic('up')}</button>`:''}<button class="rm" data-del="${key}:${i}">${ic('trash')} حذف</button></div><div class="grid2">${fieldsFn(it,`${key}.${i}`)}</div></div>`).join('')+(L.length?'':'<p class="hint">لا يوجد شيء بعد. اضغط الزر بالأسفل للإضافة.</p>')+`<button class="addb" data-add="${key}">${ic('plus')} ${opts.add||'إضافة'}</button></div>`}
const BLANK={news:()=>({id:'n'+Date.now(),title:'',body:'',date:new Date().toLocaleDateString('ar-EG',{day:'numeric',month:'long'}),img:''}),staff:()=>({name:'',role:'',photo:''}),teachers:()=>({name:'',subject:SUBJECTS[0],line:'',photo:''}),stats:()=>({n:'',l:''}),docs:()=>({title:'',url:'',note:''}),tickeritems:()=>({t:'',url:'#news'}),schedules:()=>({title:'',note:'',img:''}),qstandards:()=>({t:'',d:''}),qdocs:()=>({title:'',url:'',note:''}),acts:()=>({i:'star',t:'',d:''}),adm:()=>({t:'',d:''}),gallery:()=>({img:'',cap:''})};
const KEYMAP={acts:'activities',adm:'admission'};
const PANES={
 results:()=>resPane(),
 ticker:()=>`<h2>${ic('mega')} شريط الأخبار المتحرك</h2><p class="hint">الشريط يظهر أعلى الموقع. اكتب جملة قصيرة لكل خبر. الرابط اختياري (مثلاً #news أو رابط صفحة).</p>`+fld('عنوان الشريط',(D.ticker||{}).label,'ticker.label')+fld('سرعة الحركة',(D.ticker||{}).speed||'normal','ticker.speed','select',[['vslow','بطيئة جداً'],['slow','بطيئة'],['normal','متوسطة'],['fast','سريعة'],['vfast','سريعة جداً']])+fld('اتجاه الحركة',(D.ticker||{}).dir||'right','ticker.dir','select',[['right','لليمين (الافتراضي)'],['left','لليسار']])+fld('تشغيل الشريط',D.ticker&&D.ticker.on!==false,'ticker.on','check')+list('tickeritems',(it,i)=>it.t||'خبر '+(i+1),(it,p)=>fld('نص الخبر',it.t,p+'.t')+fld('الرابط (اختياري)',it.url,p+'.url','ltr'),0,{add:'إضافة خبر للشريط'}),
 sched:()=>`<h2>${ic('cal')} الجداول</h2><p class="hint">أضف صورة كل جدول (حصص، اختبارات...). الصور تُصغّر تلقائياً.</p>`+list('schedules',(it,i)=>it.title||'جدول '+(i+1),(it,p)=>fld('اسم الجدول',it.title,p+'.title')+fld('ملاحظة (اختياري)',it.note,p+'.note')+fld('صورة الجدول',it.img,p+'.img','img',1600),0,{add:'إضافة جدول'}),
 qual:()=>`<h2>${ic('check')} وحدة الجودة</h2><p class="hint">اكتب نصوص الوحدة. أي حقل فارغ يظهر بعلامة «تُضاف من إدارة المدرسة».</p>`+fld('الرؤية',(D.quality||{}).vision,'quality.vision','area')+fld('الرسالة',(D.quality||{}).mission,'quality.mission','area')+fld('المتابعة والتحسين',(D.quality||{}).followup,'quality.followup','area')+`<h3>معايير الجودة</h3>`+list('qstandards',(it,i)=>it.t||'معيار '+(i+1),(it,p)=>fld('اسم المعيار',it.t,p+'.t')+fld('الوصف',it.d,p+'.d'),0,{add:'إضافة معيار'})+`<h3>وثائق الجودة</h3>`+list('qdocs',(it,i)=>it.title||'وثيقة '+(i+1),(it,p)=>fld('اسم الوثيقة',it.title,p+'.title')+fld('الرابط',it.url,p+'.url','ltr')+fld('ملاحظة',it.note,p+'.note'),0,{add:'إضافة وثيقة'}),

 general:()=>`<h2>${ic('home')} عام والرئيسية</h2><p class="hint">النصوص التي تظهر في أعلى الموقع وقسم عن المدرسة.</p>
 <div class="grid2">${fld('عنوان الصفحة الرئيسية',D.hero.title,'hero.title')}${fld('العام الدراسي',D.hero.year,'hero.year')}${fld('المرحلة',D.hero.stage,'hero.stage')}</div>
 ${fld('نص ترحيبي تحت العنوان',D.hero.lead,'hero.lead','area',3)}${fld('صورة خلفية للصفحة الرئيسية (اختياري)',D.hero.image,'hero.image','img',1600)}
 ${fld('نص عن المدرسة',D.about.text,'about.text','area',5)}${fld('صورة المدرسة (قسم عن المدرسة)',D.about.image,'about.image','img',1200)}
 <h2 style="margin-top:22px">${ic('mega')} شريط إعلان عاجل</h2><p class="hint">يظهر شريطاً ذهبياً أعلى كل صفحات الموقع.</p>${fld('إظهار الإعلان',D.announcement.on,'announcement.on','check')}${fld('نص الإعلان',D.announcement.text,'announcement.text','area',2)}`,
 news:()=>`<h2>${ic('mega')} الأخبار</h2><p class="hint">أضف خبراً جديداً أو عدّل أو احذف. أحدث خبر يكون في الأعلى بترتيبك.</p>`+list('news',(it,i)=>it.title||'خبر '+(i+1),(it,p)=>fld('العنوان',it.title,p+'.title')+fld('التاريخ (مثال: 5 ديسمبر)',it.date,p+'.date')+fld('نص الخبر',it.body,p+'.body','area',3)+fld('صورة الخبر',it.img,p+'.img','img',900),0,{add:'إضافة خبر'}),
 gallery:()=>`<h2>${ic('img')} معرض الصور</h2><p class="hint">اختر عدة صور مرة واحدة من الموبايل أو الكمبيوتر. الصور تُصغّر تلقائياً.</p><label class="up" style="margin-bottom:16px">${ic('plus')} إضافة صور<input type="file" accept="image/*" multiple data-multi="gallery"></label>`+list('gallery',(it,i)=>'صورة '+(i+1),(it,p)=>fld('الصورة',it.img,p+'.img','img',1000)+fld('تعليق (اختياري)',it.cap,p+'.cap'),0,{add:'إضافة صورة فارغة'}),
 staff:()=>`<h2>${ic('users')} الهيئة الإدارية</h2><p class="hint">المدير والوكلاء وشؤون الطلاب.</p>`+list('staff',(it,i)=>it.name||it.role||'عضو '+(i+1),(it,p)=>fld('الاسم',it.name,p+'.name')+fld('الوظيفة',it.role,p+'.role')+fld('الصورة',it.photo,p+'.photo','img',400),0,{add:'إضافة عضو'}),
 teachers:()=>`<h2>${ic('grad')} هيئة التدريس</h2><p class="hint">كل معلم يظهر تحت مادته في صفحة هيئة التدريس.</p>`+list('teachers',(it,i)=>it.name||'معلم '+(i+1),(it,p)=>fld('الاسم',it.name,p+'.name')+fld('المادة',it.subject,p+'.subject','select',SUBJECTS)+fld('سطر قصير عنه',it.line,p+'.line')+fld('الصورة',it.photo,p+'.photo','img',400),0,{add:'إضافة معلم'}),
 stats:()=>`<h2>${ic('chart')} الأرقام</h2><p class="hint">الأرقام الأربعة تحت الصفحة الرئيسية (مثال: 850 طالب).</p>`+list('stats',(it,i)=>it.l||'رقم '+(i+1),(it,p)=>fld('الرقم',it.n,p+'.n')+fld('الوصف',it.l,p+'.l'),0,{add:'إضافة رقم'}),
 docs:()=>`<h2>${ic('doc')} الجداول والملفات</h2><p class="hint">ضع رابط الملف (من جوجل درايف مثلاً) واسماً له: جدول الحصص، النتيجة، نموذج...</p>`+list('docs',(it,i)=>it.title||'ملف '+(i+1),(it,p)=>fld('اسم الملف',it.title,p+'.title')+fld('الرابط',it.url,p+'.url','ltr')+fld('ملاحظة قصيرة (اختياري)',it.note,p+'.note'),0,{add:'إضافة ملف'}),
 acts:()=>`<h2>${ic('trophy')} الأنشطة</h2>`+list('acts',(it,i)=>it.t||'نشاط '+(i+1),(it,p)=>fld('اسم النشاط',it.t,p+'.t')+fld('الأيقونة',it.i,p+'.i','select',ICOPTS)+fld('الوصف',it.d,p+'.d','area',2),0,{add:'إضافة نشاط'}),
 adm:()=>`<h2>${ic('check')} خطوات التقديم</h2>`+list('adm',(it,i)=>'خطوة '+(i+1),(it,p)=>fld('عنوان الخطوة',it.t,p+'.t')+fld('الشرح',it.d,p+'.d','area',2),0,{add:'إضافة خطوة'}),
 parents:()=>`<h2>${ic('heart')} أولياء الأمور</h2>${fld('خدمات الأسرة (كل خدمة في سطر)',D.parents.services.join('\n'),'parents.services','area',6)}${fld('نص مجلس الآباء والمعلمين',D.parents.council,'parents.council','area',4)}`,
 contact:()=>`<h2>${ic('phone')} التواصل والموقع</h2><div class="grid2">${fld('العنوان',D.contact.address,'contact.address')}${fld('رقم الهاتف',D.contact.phone,'contact.phone','ltr')}${fld('رقم واتساب لاستقبال الرسائل (مثال 0100xxxxxxx)',D.contact.whatsapp,'contact.whatsapp','ltr')}${fld('البريد الإلكتروني',D.contact.email,'contact.email','ltr')}${fld('مواعيد العمل',D.contact.hours,'contact.hours')}${fld('رابط صفحة فيسبوك',D.contact.fb,'contact.fb','ltr')}</div>${fld('رابط خريطة جوجل المضمّن (من جوجل ماب: مشاركة ثم تضمين خريطة، انسخ الرابط الذي بعد src)',D.contact.map,'contact.map','ltr')}`
};
/* ===== results / student codes ===== */
const RS={rows:null,hdr:[],map:{},list:null,fresh:null,q:'',pending:null,lastConf:null};
const rpc=async(fn,b)=>{await refresh();return api('/rest/v1/rpc/'+fn,{m:'POST',b:b||{}})};
const norm=s=>String(s||'').replace(/[\u064B-\u065F\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/\s+/g,' ').trim().toLowerCase();
const esc2=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const loadX=()=>window.XLSX?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='xlsx.min.js';s.onload=ok;s.onerror=()=>no(new Error('تعذر تحميل مكتبة Excel'));document.head.appendChild(s)});
const REASON={dup_in_file:'مكرر داخل نفس الملف',sid_name_diff:'نفس رقم الطالب لكن الاسم مختلف',ambiguous_name:'أكثر من طالب بنفس الاسم في نفس الصف والشعبة'};
const keyOf=o=>[norm(o.name),norm(o.grade||''),norm(o.track||''),String(o.sid||'').toUpperCase()].join('|');
const PW='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const rnd=n=>{const a=new Uint32Array(n);crypto.getRandomValues(a);return a};
const genPass=()=>Array.from(rnd(6)).map(x=>PW[x%PW.length]).join('');
const genCode=(taken)=>{let c;do{c='RH'+String(10000+rnd(1)[0]%90000)}while(taken.has(c));taken.add(c);return c};
function resPane(){return `<h2>${ic('chart')} النتائج وأكواد الطلاب</h2>
<p class="hint">ارفع ملف النتائج (Excel أو CSV). يولّد النظام لكل طالب كوداً وكلمة سر، ويدخل الطالب من صفحة <b>نتيجة الطالب</b> ويرى نتيجته فقط.</p>
<div class="item" style="background:#fffaf0"><b>ملف Access؟</b><div class="hint" style="margin:6px 0 0">المتصفح لا يقدر يفتح ملفات Access (mdb / accdb). من برنامج Access اختر: بيانات خارجية ثم تصدير ثم Excel، واحفظ الملف ثم ارفعه هنا. أول صف في الملف لازم يكون عناوين الأعمدة.</div></div>
<div class="item" style="background:#f4f7fb"><b>كيف يتعرّف النظام على الطالب؟</b><div class="hint" style="margin:6px 0 0">الأساس هو <b>رقم الطالب في المدرسة</b> (كود المدرسة أو الرقم القومي) لو موجود في الملف: به تُحدَّث نتيجة الترم الثاني على نفس الحساب حتى لو تغيّر الاسم أو ترتيب الصفوف. لو الملف بدون رقم طالب، يطابق بالاسم + الصف + الشعبة، وإذا وُجد أكثر من طالب بنفس الاسم في نفس الصف والشعبة يتوقف ويطلب منك التحديد، ولا يدمج أو ينشئ حساباً بالنيابة عنك.</div></div>
<div class="fld"><label class="up btn gold" style="display:inline-flex">${ic('up')} اختر ملف النتائج<input type="file" id="rsfile" accept=".xlsx,.xls,.csv" style="display:none"></label> <span id="rsfn" class="hint"></span></div>
<div id="rsmap"></div><div id="rsrev"></div><div id="rsfresh"></div>
<h3 style="margin:26px 0 8px">الطلاب المسجّلون <span id="rscount" class="tag"></span></h3>
<div class="fld"><input type="text" id="rsq" placeholder="بحث بالاسم أو الكود أو رقم الطالب"></div><div id="rslist"><p class="hint">جاري التحميل...</p></div>
<h3 style="margin:26px 0 8px">${ic('users')} صلاحيات الوصول</h3>
<p class="hint">رفع النتائج وتصدير الأكواد متاح فقط للحسابات المصرّح لها هنا. الطالب لا يصل إلى هذه الشاشات، ولا يرى إلا نتيجته بكوده وكلمة سره.</p>
<div id="rsstaff" class="hint">جاري التحميل...</div>
<button class="addb" id="rsdelall" style="border-color:#c8564f;color:#a4302b;background:#fff5f4;margin-top:22px">حذف كل الطلاب والنتائج</button>`}
async function resInit(){
 RS.rows=null;RS.fresh=null;RS.q='';RS.pending=null;RS.lastConf=null;
 const $f=$('#rsfile');if($f)$f.onchange=async e=>{const f=e.target.files[0];if(!f)return;$('#rsfn').textContent=f.name;try{await loadX();const wb=XLSX.read(await f.arrayBuffer(),{type:'array'});const ws=wb.Sheets[wb.SheetNames[0]];let a=XLSX.utils.sheet_to_json(ws,{header:1,raw:false,defval:''});a=a.filter(r=>r.some(c=>String(c).trim()!==''));if(a.length<2)throw new Error('الملف فارغ أو بدون صفوف');const w=Math.max(...a.map(r=>r.length));RS.hdr=a[0].concat(Array(w-a[0].length).fill('')).map((h,i)=>String(h).trim()||('عمود '+(i+1)));RS.rows=a.slice(1);
  const find=(...k)=>{const i=RS.hdr.findIndex(h=>k.some(x=>h.includes(x)));return i};
  RS.map={name:find('اسم','الاسم'),grade:find('الصف','الفصل'),track:find('تخصص','شعبة','الشعبة','المسار','القسم'),sid:find('رقم الطالب','الرقم القومي','كود المدرسة','كود الطالب','رقم المدرسة','student id','national id')};
  if(RS.map.name<0)RS.map.name=0;
  $('#rsrev').innerHTML='';
  drawMap()}catch(er){$('#rsmap').innerHTML=`<p class="rs-err" style="color:#a4302b">تعذر قراءة الملف: ${esc2(er.message)}</p>`}};
 const q=$('#rsq');if(q)q.oninput=()=>{RS.q=q.value;drawList()};
 const d=$('#rsdelall');if(d)d.onclick=async()=>{if(!confirm('حذف كل الطلاب ونتائجهم وأكوادهم؟ لا يمكن التراجع.'))return;if(!confirm('تأكيد أخير: حذف الجميع؟'))return;try{await rpc('school_delete_all');RS.fresh=null;$('#rsfresh').innerHTML='';$('#rsrev').innerHTML='';await loadList()}catch(er){alert('تعذر الحذف: '+er.message)}};
 await loadList();await loadStaff()}
function drawMap(){const o=RS.hdr.map((h,i)=>`<option value="${i}">${esc2(h)}</option>`).join('');
 const sel=(id,v,none)=>`<select id="${id}">${none?'<option value="-1">بدون</option>':''}${o}</select>`;
 $('#rsmap').innerHTML=`<div class="item"><div class="hd"><span>ضبط الأعمدة</span></div><div class="grid2"><div class="fld"><label>عمود اسم الطالب</label>${sel('mname',0)}</div><div class="fld"><label>عمود رقم الطالب في المدرسة (الأساس للمطابقة)</label>${sel('msid',0,1)}</div><div class="fld"><label>عمود الصف / الفصل (اختياري)</label>${sel('mgrade',0,1)}</div><div class="fld"><label>عمود الشعبة / التخصص (اختياري)</label>${sel('mtrack',0,1)}</div></div>
 <div class="grid2"><div class="fld"><label>الصف لهذا الملف</label><select id="mgfix"><option value="">من عمود الصف في الملف</option><option>الصف الأول الثانوي</option><option>الصف الثاني الثانوي</option><option>الصف الثالث الثانوي</option></select></div><div class="fld"><label>الترم</label><select id="mterm"><option>الترم الأول</option><option>الترم الثاني</option></select></div></div>
 <p class="hint">كل رفع يُحفظ تحت الصف والترم المختارين. رفع ترم ثانٍ لنفس الطلاب يحدّث الترم الثاني على نفس الحساب ولا يمسح الأول ولا يغيّر الأكواد. رفع بلا رقم طالب يعتمد على الاسم والشعبة، فأي اختلاف في الكتابة قد يُنشئ حساباً جديداً.</p>
 <div class="fld"><label>الأعمدة التي تظهر للطالب في نتيجته</label><div id="mcols" style="display:flex;flex-wrap:wrap;gap:8px">${RS.hdr.map((h,i)=>`<label class="tag" style="cursor:pointer;font-size:14px;padding:4px 12px"><input type="checkbox" data-col="${i}" ${/^(م|مسلسل|#|\u0645\.?)$/.test(h.trim())?'':'checked'}> ${esc2(h)}</label>`).join('')}</div></div>
 <p class="hint">عدد الصفوف في الملف: <b>${RS.rows.length}</b>. اضغط «معاينة المطابقة» أولاً: تعرض لك الجديد والمحدَّث والصفوف التي تحتاج مراجعة قبل حفظ أي شيء.</p>
 <div style="overflow:auto;border:1px solid var(--line);border-radius:12px;margin-bottom:14px"><table style="border-collapse:collapse;font-size:14px;width:100%"><tr>${RS.hdr.map(h=>`<th style="padding:6px 10px;background:#f4efe0;white-space:nowrap">${esc2(h)}</th>`).join('')}</tr>${RS.rows.slice(0,4).map(r=>`<tr>${RS.hdr.map((h,i)=>`<td style="padding:6px 10px;border-top:1px solid var(--line);white-space:nowrap">${esc2(r[i])}</td>`).join('')}</tr>`).join('')}</table></div>
 <button class="btn gold" id="rsgo">${ic('search')} معاينة المطابقة</button><span id="rsst" class="hint" style="margin-right:12px"></span></div>`;
 $('#mname').value=RS.map.name;$('#mgrade').value=RS.map.grade;$('#mtrack').value=RS.map.track;$('#msid').value=RS.map.sid;
 $('#rsgo').onclick=doPreview}
async function buildRows(){const nI=+$('#mname').value,gI=+$('#mgrade').value,tI=+$('#mtrack').value,sI=+$('#msid').value;
 const cols=[...document.querySelectorAll('[data-col]:checked')].map(x=>+x.dataset.col).filter(i=>i!==nI&&i!==gI&&i!==tI&&i!==sI);
 const GF=$('#mgfix').value,TERM=$('#mterm').value;const out=[];
 for(const r of RS.rows){const name=String(r[nI]||'').trim();if(!name)continue;
  out.push({name,grade:GF||(gI>=0?String(r[gI]||'').trim():''),track:tI>=0?String(r[tI]||'').trim():'',sid:sI>=0?String(r[sI]||'').trim():'',term:TERM,
   results:cols.map(i=>({k:RS.hdr[i],v:String(r[i]==null?'':r[i]).trim()})).filter(x=>x.v!==''&&!/^[-–—_.]+$/.test(x.v))})}
 return out}
async function doPreview(){const b=$('#rsgo'),st=$('#rsst');b.disabled=true;st.textContent='جاري المطابقة...';
 try{const rows=await buildRows();if(!rows.length)throw new Error('لا توجد أسماء في العمود المختار');RS.pending=rows;
  const rep=await rpc('school_import',{rows,p_dry:true});
  st.textContent='';RS.fresh=null;renderReport(rep,true)
 }catch(er){b.disabled=false;st.textContent='';alert('تعذرت المطابقة: '+er.message)}}
function renderReport(rep,dry){
 const nAdd=rep.added||0,nUpd=rep.updated||0,cf=rep.conflicts||[];RS.lastConf=cf;
 const rows=cf.map((c,i)=>`<tr><td style="padding:6px 10px;border-top:1px solid var(--line)">${esc2(c.name)}</td>
  <td style="padding:6px 10px;border-top:1px solid var(--line)">${esc2([c.grade,c.track].filter(Boolean).join(' - '))}</td>
  <td dir="ltr" style="padding:6px 10px;border-top:1px solid var(--line)">${esc2(c.sid||'-')}</td>
  <td style="padding:6px 10px;border-top:1px solid var(--line);font-size:13px;color:#a4302b">${esc2(REASON[c.reason]||c.reason)}</td>
  <td style="padding:6px 10px;border-top:1px solid var(--line)"><select data-cf="${i}" style="min-width:210px;max-width:260px"><option value="">تخطي</option>${(c.candidates||[]).map(x=>`<option value="link:${esc2(x.code)}">هو: ${esc2(x.code)} — ${esc2(x.name)}</option>`).join('')}${c.reason==='sid_name_diff'?'':'<option value="new">طالب جديد بكود جديد</option>'}</select></td></tr>`).join('');
 $('#rsrev').innerHTML=`<div class="item" style="border-color:var(--gold)"><div class="hd"><span>${dry?'معاينة المطابقة — لم يُحفظ شيء بعد':'نتيجة الاستيراد'}</span></div>
 <p class="hint" style="font-size:15px">جديد: <b>${nAdd}</b> · تحديث نتيجة: <b>${nUpd}</b> · يحتاج مراجعة: <b style="color:#a4302b">${cf.length}</b></p>
 ${cf.length?`<div style="overflow:auto;margin-bottom:10px"><table style="border-collapse:collapse;width:100%;font-size:14px"><tr><th style="padding:6px 10px;background:#f4efe0;text-align:right">الاسم</th><th style="padding:6px 10px;background:#f4efe0;text-align:right">الصف / الشعبة</th><th style="padding:6px 10px;background:#f4efe0;text-align:right">رقم الطالب</th><th style="padding:6px 10px;background:#f4efe0;text-align:right">السبب</th><th style="padding:6px 10px;background:#f4efe0;text-align:right">القرار</th></tr>${rows}</table></div>
 <p class="hint" style="color:#a4302b">هذه الصفوف لن تُستورد إلا بعد أن تحدد لكل واحد منها: هو أي طالب، أم طالب جديد، أم تخطٍّ. الافتراضي تخطي.</p>`:''}
 <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px">${dry?`<button class="btn gold" id="rsgo2">${ic('check')} تنفيذ الاستيراد</button>`:''}<button class="btn line" id="rscancel" style="color:var(--navy2);border-color:var(--navy2)">إغلاق</button></div></div>`;
 const c=$('#rscancel');if(c)c.onclick=()=>{$('#rsrev').innerHTML=''};
 const g=$('#rsgo2');if(g)g.onclick=doCommit}
async function doCommit(){const g=$('#rsgo2');g.disabled=true;g.textContent='جاري الحفظ...';
 const cf=RS.lastConf||[];const choices=[...document.querySelectorAll('[data-cf]')].map(s=>s.value);
 const used=new Set(),idxOf=cf.map(c=>{const k=keyOf(c);const i=RS.pending.findIndex((p,j)=>!used.has(j)&&keyOf(p)===k);if(i>=0)used.add(i);return i});
 const skip=new Set();
 cf.forEach((c,i)=>{const v=choices[i],j=idxOf[i];if(!v){if(j>=0)skip.add(j);return}if(j<0)return;
  if(v.startsWith('link:'))RS.pending[j].code=v.slice(5);else if(v==='new')RS.pending[j].force_new='true'});
 const rows=RS.pending.filter((p,i)=>!skip.has(i));
 try{const rep=await rpc('school_import',{rows});
  RS.fresh=(rep.created||[]);renderReport(rep,false);drawFresh('الأكواد الجديدة');await loadList();await loadStaff()}
 catch(er){g.disabled=false;g.textContent='تنفيذ الاستيراد';alert('تعذر الاستيراد: '+er.message)}}
function drawFresh(title){const f=RS.fresh||[];if(!f.length){$('#rsfresh').innerHTML='';return}
 $('#rsfresh').innerHTML=`<div class="item" style="border-color:var(--gold)"><div class="hd"><span>${title}</span></div><p class="hint" style="color:#a4302b;font-weight:600">احفظ أو اطبع هذه القائمة الآن. كلمات السر تظهر هنا مرة واحدة فقط ولا تُحفظ في النظام بشكل يمكن قراءته. لو ضاعت كلمة سر، اضغط «كود جديد» للطالب.</p>
 <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px"><button class="btn gold" id="rsprint">طباعة (ورقة لكل طالب)</button><button class="btn line" id="rslistp" style="color:var(--navy2);border-color:var(--navy2)">طباعة كجدول</button><button class="btn line" id="rscsv" style="color:var(--navy2);border-color:var(--navy2)">تحميل CSV</button></div>
 <div style="overflow:auto"><table style="border-collapse:collapse;width:100%;font-size:15px"><tr><th style="padding:6px 10px;background:#f4efe0">الاسم</th><th style="padding:6px 10px;background:#f4efe0">الصف / الشعبة</th><th style="padding:6px 10px;background:#f4efe0">رقم الطالب</th><th style="padding:6px 10px;background:#f4efe0">الكود</th><th style="padding:6px 10px;background:#f4efe0">كلمة السر</th></tr>${f.map(x=>`<tr><td style="padding:6px 10px;border-top:1px solid var(--line)">${esc2(x.name)}</td><td style="padding:6px 10px;border-top:1px solid var(--line)">${esc2([x.grade,x.track].filter(Boolean).join(' - '))}</td><td dir="ltr" style="padding:6px 10px;border-top:1px solid var(--line)">${esc2(x.sid||'')}</td><td dir="ltr" style="padding:6px 10px;border-top:1px solid var(--line);font-weight:700">${x.code}</td><td dir="ltr" style="padding:6px 10px;border-top:1px solid var(--line);font-weight:700">${x.pass}</td></tr>`).join('')}</table></div></div>`;
 $('#rsprint').onclick=()=>printSlips(f,true);$('#rslistp').onclick=()=>printSlips(f,false);$('#rscsv').onclick=()=>{const t='\ufeff'+['الاسم,الصف,الشعبة,رقم الطالب,الكود,كلمة السر'].concat(f.map(x=>[x.name,x.grade,x.track||'',x.sid||'',x.code,x.pass].map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(','))).join('\r\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/csv;charset=utf-8'}));a.download='student-codes.csv';a.click()};
 $('#rsfresh').scrollIntoView({behavior:'smooth'})}
function printSlips(f,slips){const w=window.open('','_blank');if(!w){alert('اسمح بالنوافذ المنبثقة ثم أعد المحاولة');return}
 const url=location.origin+location.pathname.replace(/admin\.html.*$/,'')+'results.html';
 const css='body{font-family:"IBM Plex Sans Arabic",Tahoma,sans-serif;margin:16px;color:#14213d}h1{font-size:18px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #bbb;padding:7px 10px;text-align:right}.slip{display:inline-block;width:46%;margin:1.5%;border:2px dashed #999;border-radius:10px;padding:12px;vertical-align:top;page-break-inside:avoid}.slip b{font-size:15px}.cd{font:700 22px monospace;direction:ltr;text-align:left;letter-spacing:2px}.sm{font-size:12px;color:#555}';
 const body=slips?f.map(x=>`<div class="slip"><b>مدرسة الرحاب الثانوية المشتركة ببرشوم</b><div>${esc2(x.name)}${[x.grade,x.track].filter(Boolean).map(v=>' - '+esc2(v)).join('')}</div><div class="sm">الكود</div><div class="cd">${x.code}</div><div class="sm">كلمة السر</div><div class="cd">${x.pass}</div><div class="sm">لمعرفة نتيجتك ادخل: ${esc2(url)}</div></div>`).join(''):`<h1>أكواد الطلاب - مدرسة الرحاب الثانوية المشتركة ببرشوم</h1><table><tr><th>الاسم</th><th>الصف</th><th>رقم الطالب</th><th>الكود</th><th>كلمة السر</th></tr>${f.map(x=>`<tr><td>${esc2(x.name)}</td><td>${esc2([x.grade,x.track].filter(Boolean).join(' - '))}</td><td dir="ltr">${esc2(x.sid||'')}</td><td dir="ltr">${x.code}</td><td dir="ltr">${x.pass}</td></tr>`).join('')}</table>`;
 w.document.write(`<!doctype html><html dir="rtl" lang="ar"><meta charset="utf-8"><title>أكواد الطلاب</title><style>${css}</style><body>${body}</body></html>`);w.document.close();setTimeout(()=>w.print(),400)}
async function loadList(){try{RS.list=await rpc('school_list');drawList()}catch(er){const l=$('#rslist');if(l)l.innerHTML=`<p class="rs-err" style="color:#a4302b">تعذر تحميل القائمة: ${esc2(er.message)}${/function|schema|not exist/i.test(er.message)?' (قاعدة البيانات غير مجهزة بعد)':''}</p>`}}
function drawList(){const l=$('#rslist');if(!l||!RS.list)return;const q=norm(RS.q);const L=RS.list.filter(x=>!q||norm(x.name).includes(q)||norm(x.track).includes(q)||norm(x.grade).includes(q)||x.code.toLowerCase().includes(q)||norm(x.sid||'').includes(q));$('#rscount').textContent=RS.list.length;
 l.innerHTML=L.length?L.slice(0,200).map(x=>`<div class="item" style="padding:10px 12px"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><div style="flex:1;min-width:150px"><b>${esc2(x.name)}</b> <small style="color:var(--mut)">${esc2([x.grade,x.track].filter(Boolean).join(' - '))}</small> ${(x.terms||[]).map(t=>`<span class="tag">${esc2(t)}</span>`).join('')}<div style="display:flex;gap:10px;flex-wrap:wrap;font-weight:700;color:var(--navy2)"><span dir="ltr">${esc2(x.code)}</span>${x.sid?`<span dir="ltr" style="color:var(--mut);font-weight:500">رقم: ${esc2(x.sid)}</span>`:''}</div></div><button class="mini" style="width:auto;padding:0 12px" data-rn="${esc2(x.code)}">كود جديد</button><button class="rm" data-rd="${esc2(x.code)}">${ic('trash')}</button></div></div>`).join('')+(L.length>200?'<p class="hint">يظهر أول 200. استخدم البحث.</p>':''):'<p class="hint">لا يوجد طلاب بعد. ارفع ملف النتائج للبدء.</p>';
 l.querySelectorAll('[data-rn]').forEach(b=>b.onclick=async()=>{const c=b.dataset.rn;const s=RS.list.find(x=>x.code===c);if(!confirm('إصدار كود وكلمة سر جديدين للطالب '+s.name+'؟ القديمان سيتوقفان فوراً.'))return;try{const taken=new Set(RS.list.map(x=>x.code));const nc=genCode(taken),np=genPass();await rpc('school_set_access',{old_code:c,new_code:nc,new_pass:np});RS.fresh=[{code:nc,pass:np,name:s.name,grade:s.grade,sid:s.sid}];drawFresh('الكود الجديد للطالب');await loadList()}catch(er){alert('تعذر: '+er.message)}});
 l.querySelectorAll('[data-rd]').forEach(b=>b.onclick=async()=>{const s=RS.list.find(x=>x.code===b.dataset.rd);if(!confirm('حذف الطالب '+s.name+' ونتيجته؟'))return;try{await rpc('school_delete',{p_code:s.code});await loadList()}catch(er){alert('تعذر الحذف: '+er.message)}})}
async function loadStaff(){const el=$('#rsstaff');if(!el)return;try{const L=await rpc('school_staff_list');
 el.innerHTML=`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">${L.map(x=>`<span class="tag" data-mail="${esc2(x.email)}" style="font-size:14px;padding:5px 12px;cursor:pointer">${esc2(x.email)} — ${x.role==='owner'?'مسؤول المدرسة':'موظف'}${x.active?'':' (موقوف)'}</span>`).join('')||'<span class="hint">لا يوجد أحد بعد.</span>'}</div>
 <div class="grid2"><div class="fld"><label>إضافة حساب مصرّح له (بالبريد الإلكتروني)</label><input id="stfmail" dir="ltr" placeholder="name@example.com"></div><div class="fld"><label>الاسم (اختياري)</label><input id="stflabel"></div></div>
 <button class="btn line" id="stfadd" style="color:var(--navy2);border-color:var(--navy2)">${ic('plus')} إضافة صلاحية</button><span id="stfst" class="hint" style="margin-right:10px"></span>
 <p class="hint">الحساب يجب أن يكون موجوداً أولاً (بريد وكلمة سر). لإيقاف صلاحية حساب اضغط عليه في القائمة أعلاه.</p>`;
 el.querySelectorAll('.tag[data-mail]').forEach(t=>t.onclick=async()=>{const m=t.dataset.mail;if(!confirm('إيقاف صلاحية '+m+'؟'))return;try{await rpc('school_staff_remove',{p_email:m});await loadStaff()}catch(er){alert('تعذر: '+(/cannot remove/.test(er.message)?'لا يمكن إيقاف حساب مسؤول المدرسة':er.message))}});
 const a=$('#stfadd');if(a)a.onclick=async()=>{const m=($('#stfmail').value||'').trim();if(!m)return;a.disabled=true;try{await rpc('school_staff_add',{p_email:m,p_label:($('#stflabel').value||'').trim()});$('#stfst').textContent='تمت الإضافة';await loadStaff()}catch(er){a.disabled=false;$('#stfst').textContent='';alert('تعذر: '+(/no account/.test(er.message)?'لا يوجد حساب بهذا البريد. أنشئ الحساب أولاً ثم أضفه.':er.message))}}}catch(er){el.innerHTML=`<p class="hint" style="color:#a4302b">تعذر تحميل الصلاحيات: ${esc2(er.message)}</p>`}}
function draw(){const staffOnly=!!(S&&S.admin===false);if(staffOnly&&tab!=='results')tab='results';
 const tabs=staffOnly?TABS.filter(t=>t[0]==='results'):TABS;
 const bar=`<div class="bar"><div class="in"><img src="crest.jpg" alt=""><div><b>لوحة إدارة الموقع</b><small>مدرسة الرحاب الثانوية المشتركة ببرشوم</small></div><span class="sp"></span><a href="index.html" target="_blank">${ic('eye')} الموقع</a>${DEMO?'':`<button class="sm" id="out">${ic('logout')} خروج</button>`}</div></div>${DEMO?'<div class="demo">وضع المعاينة: الحفظ غير مفعل</div>':''}`;
 $('#app').innerHTML=bar+`<div class="shellg"><div class="tabs">${tabs.map(([k,t,i])=>`<button data-tab="${k}" class="${k===tab?'on':''}">${ic(i)}${t}</button>`).join('')}</div><div class="pane">${PANES[tab]()}</div></div><div style="height:90px"></div>${staffOnly?'':`<div class="savebar"><span class="msg" id="msg"></span><button class="btn gold" id="save">${ic('save')} حفظ التعديلات</button></div>`}`;
 if(tab==='results')resInit();
 const o=$('#out');if(o)o.onclick=()=>{localStorage.removeItem('rh_s');S=null;start()}}
function resize(file,w){return new Promise(res=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,w/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.74))};im.src=r.result};r.readAsDataURL(file)})}
const clean=it=>{if(it&&it.sample)delete it.sample};
document.addEventListener('click',async e=>{const t=e.target.closest('[data-tab],[data-add],[data-del],[data-mv],[data-clr],#save');if(!t||!D)return;
 if(t.dataset.tab){tab=t.dataset.tab;draw();return}
 if(t.dataset.add){const k=t.dataset.add;D[KEYMAP[k]||k].push(BLANK[k]());mark();draw();return}
 if(t.dataset.del){const[k,i]=t.dataset.del.split(':');if(confirm('تأكيد الحذف؟')){D[KEYMAP[k]||k].splice(+i,1);mark();draw()}return}
 if(t.dataset.mv){const[k,i,d]=t.dataset.mv.split(':');const L=D[KEYMAP[k]||k];const j=+i+ +d;[L[i],L[j]]=[L[j],L[i]];mark();draw();return}
 if(t.dataset.clr){set(t.dataset.clr,'');draw();return}
 if(t.id==='save'){const m=$('#msg');if(DEMO){m.textContent='الحفظ غير مفعل في المعاينة';return}m.className='msg';m.textContent='جاري الحفظ...';try{await refresh();const out=JSON.parse(JSON.stringify(D));await api('/rest/v1/app_data',{m:'POST',h:{Prefer:'resolution=merge-duplicates'},b:{key:DKEY,value:out,updated_at:new Date().toISOString()}});dirty=false;m.className='msg ok';m.textContent='تم الحفظ. التعديلات ظاهرة الآن في الموقع'}catch(er){m.className='msg err';m.textContent='تعذر الحفظ: '+er.message}}});
document.addEventListener('input',e=>{const p=e.target.dataset&&e.target.dataset.p;if(!p||!D)return;let v=e.target.type==='checkbox'?e.target.checked:e.target.value;if(p==='parents.services')v=v.split('\n').map(s=>s.trim()).filter(Boolean);set(p,v);const m=p.match(/^(\w+)\.(\d+)\./);if(m)clean(D[m[1]][+m[2]])});
document.addEventListener('change',async e=>{const el=e.target;if(!D)return;
 if(el.dataset.img&&el.files[0]){const v=await resize(el.files[0],+el.dataset.w||1000);set(el.dataset.img,v);const m=el.dataset.img.match(/^(\w+)\.(\d+)\./);if(m)clean(D[m[1]][+m[2]]);draw()}
 if(el.dataset.multi){for(const f of el.files)D.gallery.push({img:await resize(f,1000),cap:''});mark();draw()}});
function loginView(msg){$('#app').innerHTML=`<div class="login"><img src="crest.jpg" alt=""><h1>لوحة إدارة الموقع</h1><p>مدرسة الرحاب الثانوية المشتركة ببرشوم<br>ادخل بحساب الإدارة</p><div class="fld"><label>البريد الإلكتروني</label><input type="email" id="em" dir="ltr" style="text-align:left" autocomplete="username"></div><div class="fld"><label>كلمة المرور</label><input type="password" id="pw" dir="ltr" style="text-align:left" autocomplete="current-password"></div><p id="lm" style="color:#a4302b;margin:0 0 10px">${msg||''}</p><button class="btn gold" id="go" style="width:100%;justify-content:center">دخول</button></div>`;
 $('#go').onclick=async()=>{try{const j=await api('/auth/v1/token?grant_type=password',{m:'POST',b:{email:$('#em').value.trim(),password:$('#pw').value}});S={at:j.access_token,rt:j.refresh_token,uid:j.user.id,exp:Date.now()+j.expires_in*1000};
  let adm=false;try{const p=await api('/rest/v1/profiles?id=eq.'+S.uid+'&select=is_admin');adm=!!(p[0]&&p[0].is_admin)}catch(e){}
  let stf=false;try{stf=!!(await rpc('school_is_staff'))}catch(e){}
  S.admin=adm;S.staff=stf;
  if(!adm&&!stf){S=null;return loginView('هذا الحساب غير مصرّح له بالدخول. راجع مسؤول المدرسة.')}
  localStorage.setItem('rh_s',JSON.stringify(S));start()}catch(er){loginView('بيانات الدخول غير صحيحة')}}}
async function start(){if(!DEMO&&!S)return loginView();D=await loadData();D.news.forEach(n=>{});draw()}
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}});
start();
})();
