(async()=>{
injectSprite();
const D=await loadData();window.D=D;
const $=id=>document.getElementById(id);
$('shell').outerHTML=shell(document.getElementById('depts')?'t':'');
$('foot').outerHTML=footer(D);
const C=D.contact;
if($('h-title')){
 const t=D.hero.title;$('h-title').innerHTML=esc(t).replace('الرحاب','<span class="goldtxt">الرحاب</span>').replace('الثانوية','الثانوية<br>');
 $('h-lead').textContent=D.hero.lead;$('h-year').textContent=D.hero.year;$('h-stage').textContent=D.hero.stage;
 if(D.hero.image)$('heroimg').style.backgroundImage=`url(${D.hero.image})`;
 $('h-fb').href=C.fb||FB;$('h-fb').innerHTML=ic('fb')+' صفحتنا على فيسبوك';
 if(D.announcement.on&&D.announcement.text){$('alert').outerHTML=`<div class="alert" style="position:fixed;top:74px;right:0;left:0">${ic('mega')}${esc(D.announcement.text)}</div>`}
 $('stats').innerHTML=D.stats.map(s=>`<div class="stat"><b class="${s.n?'':'ph'}">${esc(s.n||'—')}</b><span>${esc(s.l)}</span></div>`).join('');
 const ap=$('a-photo');if(D.about.image){ap.style.backgroundImage=`linear-gradient(rgba(6,26,67,.1),rgba(6,26,67,.1)),url(${D.about.image})`;ap.innerHTML=''}else ap.innerHTML=`<img class="wm" src="crest.jpg" alt=""><b class="disp" style="font-size:24px">مدرسة الرحاب</b><small style="color:var(--gold2)">تربية · تعليم · تميز</small>`;
 $('a-text').textContent=D.about.text;
 [['v1','grad','تربية'],['v2','book','تعليم'],['v3','trophy','تميز'],['v4','users','شراكة']].forEach(([i,n,t])=>$(i).innerHTML=ic(n)+t);
 $('steps').innerHTML=D.admission.map(s=>`<div class="step"><div><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></div></div>`).join('');

 (function(){const T=D.ticker||{},it=(D.tickeritems||[]).filter(x=>x.t);if(T.on===false||!it.length)return;const sp={vslow:140,slow:95,normal:60,fast:38,vfast:24}[T.speed]||60;
 const row=it.map(x=>`<a href="${esc(x.url||'#news')}">${esc(x.t)}</a>`).join('<i class="dot"></i>')+'<i class="dot"></i>';
 const el=document.createElement('div');el.className='tick';el.setAttribute('role','region');el.setAttribute('aria-label','شريط الأخبار');
 el.innerHTML=`<div class="wrap tk"><span class="tl">${ic('mega')} ${esc(T.label||'آخر الأخبار')}</span><div class="tm"><div class="tt" style="--d:${sp}s;animation-direction:${T.dir==='left'?'normal':'reverse'}"><div class="tr">${row}</div><div class="tr" aria-hidden="true">${row}</div></div></div></div>`;
 document.querySelector('header.top').appendChild(el);document.body.classList.add('hastick')})();
 $('schg').innerHTML=(D.schedules||[]).length?D.schedules.map(d=>`<figure class="sc" onclick="lbi.src='${esc(d.img)}';lb.classList.add('open')"><div class="im"><img src="${esc(d.img)}" alt="${esc(d.title)}" loading="lazy"></div><figcaption><b>${esc(d.title)}</b><small>${esc(d.note||'')}</small></figcaption></figure>`).join(''):'<p class="hint" style="text-align:center"><span class="tag">تُضاف الجداول من إدارة المدرسة</span></p>';
 const q=D.quality||{},ph=(t)=>`<span class="tag">${t}</span>`;
 $('qv').innerHTML=q.vision?esc(q.vision):ph('تُضاف رؤية وحدة الجودة من إدارة المدرسة');$('qm').innerHTML=q.mission?esc(q.mission):ph('تُضاف الرسالة من إدارة المدرسة');$('qf').innerHTML=q.followup?esc(q.followup):ph('تُضاف آلية المتابعة والتحسين من إدارة المدرسة');
 $('qst').innerHTML=(D.qstandards||[]).length?D.qstandards.map((x,i)=>`<div class="card"><div class="ic">${ic('check')}</div><h3>${esc(x.t)}</h3><p>${esc(x.d||'')}</p></div>`).join(''):['معيار القيادة والإدارة','معيار التعليم والتعلم','معيار المشاركة المجتمعية'].map(t=>`<div class="card" style="opacity:.8"><div class="ic">${ic('check')}</div><h3>${t}</h3><p>${ph('نموذج · يُعدَّل من إدارة المدرسة')}</p></div>`).join('');
 $('qdc').innerHTML=(D.qdocs||[]).length?D.qdocs.map(d=>`<a class="doc" href="${esc(d.url)}" target="_blank" rel="noopener"><div class="ic">${ic('doc')}</div><div><b>${esc(d.title)}</b><small>${esc(d.note||'')}</small></div><span class="go">${ic('download')}</span></a>`).join(''):`<div class="doc"><div class="ic">${ic('doc')}</div><div><b>وثائق وحدة الجودة</b><small>${ph('تُضاف من إدارة المدرسة')}</small></div></div>`;
 $('docs').innerHTML=D.docs.length?D.docs.map(d=>`<a class="doc" href="${esc(d.url)}" target="_blank" rel="noopener"><div class="ic">${ic('doc')}</div><div><b>${esc(d.title)}</b><small>${esc(d.note||'')}</small></div><span class="go">${ic('download')}</span></a>`).join(''):['نتيجة الفصل الدراسي','نماذج وطلبات'].map((t,i)=>`<div class="doc"><div class="ic">${ic(['chart','doc'][i])}</div><div><b>${t}</b><small><span class="tag">يُضاف من إدارة المدرسة</span></small></div></div>`).join('');
 $('acts').innerHTML=D.activities.map(a=>`<div class="card"><div class="ic">${ic(a.i||'star')}</div><h3>${esc(a.t)}</h3><p>${esc(a.d)}</p></div>`).join('');
 $('gal').innerHTML=D.gallery.length?D.gallery.map(g=>`<figure onclick="lbi.src='${esc(g.img)}';lb.classList.add('open')"><img src="${esc(g.img)}" alt="${esc(g.cap||'')}" loading="lazy">${g.cap?`<figcaption>${esc(g.cap)}</figcaption>`:''}</figure>`).join(''):Array(5).fill(0).map((_,i)=>`<figure>${ic('img')}<figcaption>${i?'':'صور المدرسة تُضاف من إدارة المدرسة'}</figcaption></figure>`).join('');
 $('staffg').innerHTML=D.staff.map(p=>`<div class="person">${avatar(p.photo)}<b class="${p.name?'':'ph'}">${esc(p.name||'يُضاف الاسم')}</b><small>${esc(p.role)}</small></div>`).join('');
 $('newsg').innerHTML=D.news.map(n=>`<article class="nw"><div class="im" ${n.img?`style="background-image:url(${esc(n.img)})"`:''}>${n.img?'':ic('mega')}${n.date?`<span class="dt">${esc(n.date)}</span>`:''}</div><div class="tx"><h3>${esc(n.title)}</h3><p>${esc(n.body)}</p>${n.sample?'<span class="tag">نموذج</span>':''}</div></article>`).join('');
 $('pser').innerHTML=D.parents.services.map(s=>`<li>${ic('check')}<span>${esc(s)}</span></li>`).join('');$('pcou').textContent=D.parents.council;
 const rows=[['pin','العنوان',C.address],['phone','الهاتف',C.phone],['clock','مواعيد العمل',C.hours],['mail','البريد الإلكتروني',C.email]].map(([i,t,v])=>`<div class="row"><div class="ic">${ic(i)}</div><div><b>${t}</b><span class="${v?'':'ph'}">${esc(v||'يُضاف من إدارة المدرسة')}</span></div></div>`).join('');
 $('cinfo').innerHTML=rows+`<div class="row"><div class="ic">${ic('fb')}</div><div><b>صفحة المدرسة على فيسبوك</b><span>تابعنا لآخر الأخبار</span><br><a class="btn fb" style="margin-top:8px;padding:6px 20px;font-size:15px" href="${esc(C.fb||FB)}" target="_blank" rel="noopener">${ic('fb')} افتح الصفحة</a></div></div>`;
 $('cmap').innerHTML=C.map?`<iframe src="${esc(C.map)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`:`${ic('pin')}<b class="disp" style="font-size:24px">موقع المدرسة على الخريطة</b><span style="color:#c6d4f1">تُضاف الخريطة من لوحة الإدارة</span>`;
 const cf=$('cform');
 if(C.whatsapp){cf.onsubmit=e=>{e.preventDefault();const m=`الاسم: ${fn.value}\nالموبايل: ${fp.value}\n${fm.value}`;location.href='https://wa.me/'+C.whatsapp.replace(/\D/g,'').replace(/^0/,'20')+'?text='+encodeURIComponent(m)}}
 else{const tel=(C.phone||'').replace(/[^\d+]/g,'');const bs=[];if(tel)bs.push(`<a class="btn gold" style="justify-content:center" href="tel:${esc(tel)}">${ic('phone')} اتصل بالمدرسة</a>`);if(C.email)bs.push(`<a class="btn" style="justify-content:center;border:1px solid rgba(255,255,255,.35);color:#fff" href="mailto:${esc(C.email)}">${ic('mail')} راسلنا بالبريد</a>`);bs.push(`<a class="btn fb" style="justify-content:center" href="${esc(C.fb||FB)}" target="_blank" rel="noopener">${ic('fb')} راسلنا على فيسبوك</a>`);cf.outerHTML=`<div class="f" id="cform" style="display:flex;flex-direction:column;align-items:stretch;gap:12px"><b class="disp" style="font-size:22px;color:#fff">تواصل معنا مباشرة</b>${bs.join('')}</div>`}
}
if($('depts')){
 const T=D.teachers;const groups=SUBJECTS.slice();T.forEach(t=>{if(!groups.includes(t.subject))groups.push(t.subject)});
 $('depts').innerHTML=groups.map(g=>{const L=T.filter(t=>t.subject===g);const cards=L.length?L:[{},{},{}];
  return `<div class="dept"><h3>${ic(SUBJ_ICON[g]||'book')}${esc(g)}</h3><div class="tg">${cards.map(t=>`<div class="tc">${avatar(t.photo)}<b class="${t.name?'':'ph'}">${esc(t.name||'اسم المعلم / المعلمة')}</b><span class="tag g">${esc(g)}</span><p class="${t.line||t.name?'':'ph'}">${esc(t.line||(t.name?'':'سطر قصير عن المعلم'))}</p></div>`).join('')}</div></div>`}).join('');
}
})();
