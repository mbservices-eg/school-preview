(()=>{
const box=document.getElementById('rs');if(!box)return;
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const AD='٠١٢٣٤٥٦٧٨٩',PD='۰۱۲۳۴۵۶۷۸۹';
const base=s=>String(s==null?'':s).replace(/[٠-٩۰-۹]/g,c=>{let i=AD.indexOf(c);if(i<0)i=PD.indexOf(c);return i}).replace(/[\s\u0640\u200b-\u200f\u202a-\u202e\ufeff]+/g,'').replace(/[＀-｟]/g,c=>String.fromCharCode(c.charCodeAt(0)-0xfee0)).toUpperCase();
const normCode=s=>{s=base(s).replace(/[^A-Z0-9]/g,'');let m=s.match(/^R?H?(.*)$/);let d=(m?m[1]:s).replace(/O/g,'0').replace(/[IL]/g,'1');return /^\d+$/.test(d)?'RH'+d:s};
function loginView(msg){
 box.innerHTML=`<form class="rs-card" id="rf" autocomplete="off"><div class="rs-ic">${ic('chart')}</div><h2>تسجيل دخول الطالب</h2><p class="rs-sub">اكتب الكود وكلمة السر كما هما في الورقة المسلّمة لك.</p>
 <label>كود الطالب</label><input id="rc" inputmode="latin" autocapitalize="characters" autocomplete="off" dir="ltr" placeholder="RH12345" required>
 <label>كلمة السر</label><input id="rp" type="password" autocapitalize="characters" autocomplete="off" dir="ltr" placeholder="••••••" required>
 <div class="rs-err" id="re">${msg||''}</div><button class="btn gold" id="rb" type="submit">عرض النتيجة</button>
 <p class="rs-note">لا تعطِ الكود وكلمة السر لأحد. كل طالب يرى نتيجته فقط.</p></form>`;
 document.getElementById('rf').onsubmit=async ev=>{ev.preventDefault();const b=document.getElementById('rb');b.disabled=true;b.textContent='جاري التحقق...';
  try{const r=await fetch(SB+'/rest/v1/rpc/student_login',{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+KEY,'Content-Type':'application/json'},body:JSON.stringify({p_code:normCode(document.getElementById('rc').value),p_pass:base(document.getElementById('rp').value)})});
   if(!r.ok)throw 0;const j=await r.json();
   if(j&&j.error==='locked')return loginView('تم إيقاف المحاولات مؤقتاً بعد عدة محاولات خاطئة. حاول بعد 15 دقيقة أو راجع إدارة المدرسة.');
   if(!j||j.error)return loginView('الكود أو كلمة السر غير صحيحة. اكتب الكود بالأرقام (مثل RH12345) وكلمة السر كما في الورقة، وتأكد أن لوحة المفاتيح إنجليزية.');
   resultView(j)}catch(e){loginView('تعذر الاتصال. تأكد من الإنترنت وحاول مرة أخرى.')}}}
function resultView(j,tsel){
 let T=j.results;if(Array.isArray(T))T={'النتيجة':T};else T=(T&&T.terms)||{};
 const order=['الترم الأول','الترم الثاني'];const names=Object.keys(T).sort((a,b)=>{const ia=order.indexOf(a),ib=order.indexOf(b);return (ia<0?9:ia)-(ib<0?9:ib)});
 const cur=tsel&&T[tsel]?tsel:names[names.length-1];
 const rows=(T[cur]||[]).filter(x=>x&&x.k&&String(x.v).trim()!=='');
 const d=j.updated_at?new Date(j.updated_at).toLocaleDateString('ar-EG',{day:'numeric',month:'long',year:'numeric'}):'';
 box.innerHTML=`<div class="rs-card rs-res"><div class="rs-hd"><img src="crest.jpg" alt=""><div><small>نتيجة الطالب</small><h2>${E(j.name)}</h2>${[j.grade,j.track].filter(Boolean).map(v=>`<span class="rs-grade">${E(v)}</span>`).join(' ')}</div></div>
 <p class="rs-disc">هذه النتيجة استرشادية وليست رسمية. النتيجة الرسمية تُستلم من المدرسة.</p>
 ${names.length>1?`<div class="rs-terms">${names.map(n=>`<button class="${n===cur?'on':''}" data-t="${E(n)}">${E(n)}</button>`).join('')}</div>`:(cur&&cur!=='النتيجة'?`<div class="rs-terms"><button class="on">${E(cur)}</button></div>`:'')}
 ${rows.length?`<div class="rs-tbl">${rows.map(x=>`<div class="rs-row"><span>${E(x.k)}</span><b>${E(x.v)}</b></div>`).join('')}</div>`:'<p class="rs-sub">لا توجد نتيجة منشورة لهذا الترم بعد.</p>'}
 ${d?`<p class="rs-note">آخر تحديث: ${d}</p>`:''}
 <div class="rs-act"><button class="btn gold" onclick="window.print()">طباعة</button><button class="btn line" id="lo">تسجيل خروج</button></div></div>`;
 box.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>resultView(j,b.dataset.t));
 document.getElementById('lo').onclick=()=>loginView();if(!tsel)window.scrollTo(0,0)}
loginView();
})();