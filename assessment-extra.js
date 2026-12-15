/* المحور – إضافة التقييم حسب المنطقة + تعديل الهاتف + ملخص واتساب
   تُحمَّل بعد السكربت الرئيسي مباشرة (قبل </body>) */
(function(){
function init(){if(window.__mihwarExtra)return;window.__mihwarExtra=2;try{
function sv(b){return '<svg viewBox="0 0 120 72" width="170" height="102" style="background:#eef4f3;border-radius:8px;display:block;margin:6px 0"><g fill="none" stroke="#0f766e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+b+'</g></svg>'}
function ar(d){return '<path stroke="#d33" d="'+d+'"/>'}
var STD='<circle cx="50" cy="14" r="8"/><path d="M50 22V50M50 50L40 68M50 50L60 68"/>',TB='<path stroke="#aaa" stroke-width="2" d="M4 64H116"/>';
var RG=[['الركبة','kn',[['kfx','تورم الركبة (Effusion)',['لا يوجد','خفيف','متوسط','شديد']],['kinst','عدم استقرار / انحباس',['لا','عدم استقرار','انحباس','كلاهما']]],[
['Lachman','Lachman (الرباط الصليبي الأمامي ACL)','المريض مستلقٍ والركبة 20–30° ثني؛ ثبّت الفخذ واسحب الظنبوب للأمام. الإيجابي: إزاحة زائدة ونهاية لينة.',TB+'<path d="M12 54L55 40L98 54"/>'+ar('M78 36L92 26M92 26H84M92 26V34')],
['McMurray','McMurray (الغضروف الهلالي)','ثني كامل للركبة مع تدوير الساق ثم بسطها. الإيجابي: ألم أو طقطقة على خط المفصل.',TB+'<path d="M15 54L58 30L35 42"/>'+ar('M72 12a10 10 0 1 1-3 12')],
['Clarke','Clarke (الرضفة الفخذية)','الركبة ممدودة؛ اضغط الرضفة للأسفل واطلب شد الرباعية. الإيجابي: ألم يمنع الانقباض.',TB+'<path d="M8 56H112"/><circle cx="60" cy="50" r="5"/>'+ar('M60 12V38M60 38l-4-5M60 38l4-5')]]],
['الكتف','sh',[['spa','قوس مؤلم (Painful arc)',['لا','60–120°','فوق 120°']],['shn','ملاحظات الكتف','tx']],[
['Neer','Neer (انحشار الكتف)','ارفع الذراع سلبيًا للأمام مع تدوير داخلي. الإيجابي: ألم في الكتف.',STD+'<path d="M50 28L88 12M50 28L36 46"/>'+ar('M96 30V16M96 16l-4 5M96 16l4 5')],
['Hawkins','Hawkins-Kennedy','الذراع والمرفق 90° ثم تدوير داخلي. الإيجابي: ألم الكتف.',STD+'<path d="M50 28H74V12M50 28L36 46"/>'+ar('M82 14V30M82 30l-4-5M82 30l4-5')],
['Jobe','Empty Can (العضلة فوق الشوكة)','الذراع 90° في مستوى اللوح والإبهام للأسفل؛ قاوم الضغط للأسفل. الإيجابي: ضعف أو ألم.',STD+'<path d="M50 28H86M50 28H14"/>'+ar('M96 14V34M96 34l-4-5M96 34l4-5')]]],
['أسفل الظهر','lb',[['lrad','انتشار الألم للساق (الجهة / المنطقة)','in'],['lrf','علامات تحذيرية Red flags','tx']],[
['SLR','SLR (توتر الجذر العصبي)','مستلقٍ؛ ارفع الساق ممدودة. الإيجابي: ألم ممتد للساق عند 30–70°.',TB+'<path d="M10 58H112M80 58L108 22"/>'+ar('M104 44L114 32M114 32h-7M114 32v7')],
['Slump','Slump (توتر الجهاز العصبي)','جلوس منحنٍ وثني الرقبة، بسط الركبة وثني ظهري للكاحل. الإيجابي: إعادة الأعراض.','<circle cx="30" cy="22" r="7"/><path d="M34 29L38 50H72L98 42M38 50V66"/>'+ar('M104 50L110 38M110 38h-6M110 38v6')],
['Kemp','Kemp (المفاصل الفاسيتية)','وقوف؛ بسط وتدوير الجذع للجهة المصابة. الإيجابي: ألم موضعي أو منتشر.','<circle cx="60" cy="16" r="8"/><path d="M52 66L50 50L54 26M50 50L44 66"/>'+ar('M80 30a14 14 0 0 1 0 22')]]]];
function p(d){return '<path d="'+d+'"/>'}function c(x,y,r){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>'}
var N3=['طبيعي','ضعيف','غائب'],EY=c(49,34,2)+c(71,34,2),HD=c(60,38,27),UP='M104 30V16M104 16l-4 4M104 16l4 4';
RG.push(['الرقبة','nk',[['nka','نمط الألم',['ميكانيكي','عصبي (تنميل/إشعاع)','صداع رقبي']],['nkb','الحركة المؤلمة','in']],[
['Spurling','Spurling (انضغاط الجذر)','الرقبة مائلة ومبسوطة نحو الجهة المصابة ثم اضغط على الرأس. الإيجابي: إشعاع للذراع.',c(56,24,8)+p('M54 32L52 68')+ar('M56 4V14M56 14l-3-4M56 14l3-4')],
['Distraction','Distraction (الشد)','اسحب الرأس للأعلى. الإيجابي: تخفّ الأعراض.',c(50,32,8)+p('M50 40V68')+ar('M50 22V8M50 8l-3 4M50 8l3 4')],
['Sharp-Purser','Sharp-Purser (ثبات C1-C2)','الرقبة مثنية قليلًا؛ ادفع المحور للخلف من الجبهة. الإيجابي: كلنك أو تحسن الأعراض.',c(60,24,8)+p('M54 32L50 68')+ar('M92 24H76M76 24l5-3M76 24l5 3')]]],
['المرفق','el',[['ela','موقع الألم',['وحشي','إنسي','خلفي','أمامي']],['elb','ملاحظات','tx']],[
['Cozen','Cozen (مرفق التنس)','الساعد مقلوب، اطلب بسط الرسغ ضد المقاومة. الإيجابي: ألم المرفق الوحشي.',p('M10 40H60L90 34')+ar('M96 16V30M96 30l-4-5M96 30l4-5')],
['Golfer','Golfer (مرفق لاعب الغولف)','الساعد مقلوب، اطلب ثني الرسغ ضد المقاومة. الإيجابي: ألم المرفق الإنسي.',p('M10 40H60L90 46')+ar('M96 62V48M96 48l-4 5M96 48l4 5')],
['Valgus','Valgus Stress (الرباط الإنسي)','المرفق 20–30° ثني؛ ادفع الساعد للخارج. الإيجابي: ألم أو ارتخاء.',p('M10 30L60 38L100 56')+ar('M60 10V28M60 28l-4-5M60 28l4-5')]]],
['المعصم واليد','wr',[['wra','مكان التنميل','in'],['wrb','قوة القبضة (كغم)','in']],[
['Phalen','Phalen (النفق الرسغي)','ثني الرسغين وضم ظهر اليدين 60 ثانية. الإيجابي: تنميل الأصابع.',p('M30 18L52 38M90 18L68 38M52 38H68')+ar('M60 56V46M60 46l-3 4M60 46l3 4')],
['Tinel','Tinel (العصب المتوسط)','انقر على العصب فوق الرسغ. الإيجابي: وخز في الأصابع.',p('M10 44H80')+c(88,44,8)+ar('M72 12V34M72 34l-4-5M72 34l4-5')],
['Finkelstein','Finkelstein (دي كيرفان)','الإبهام داخل القبضة؛ انحراف زندي للرسغ. الإيجابي: ألم فوق الإبهام.',p('M20 52H64')+c(76,46,10)+ar('M82 28L98 20M98 20h-7M98 20l-2 7')]]],
['الورك','hp',[['hpa','موقع الألم',['الأربية','الجانب','الإلية']],['hpb','ملاحظات','tx']],[
['FABER','FABER (الورك / SIJ)','مستلقٍ؛ القدم على الركبة المقابلة، اضغط الركبة للأسفل. الإيجابي: ألم.',TB+p('M10 58H110M70 58L85 34L100 56')+ar('M85 14V28M85 28l-3-4M85 28l3-4')],
['Thomas','Thomas (قصر ثانيات الورك)','ثني ركبة واحدة للصدر؛ راقب رفع الفخذ الأخرى. الإيجابي: ارتفاع الفخذ.',TB+p('M10 58H78M78 58L60 36L40 56M78 58L108 50')+ar('M98 36V46M98 46l-3-4M98 46l3-4')],
['Trendelenburg','Trendelenburg (عضلات الورك)','الوقوف على ساق واحدة 30 ثانية. الإيجابي: هبوط الحوض المقابل.',c(60,14,8)+p('M60 22V46M60 46V68M60 46L78 56V66')+'<path stroke="#d33" d="M40 42L80 50"/>']]],
['الكاحل والقدم','an',[['ana','تورم / كدمة',['لا','خفيف','واضح']],['anb','آلية الإصابة','tx']],[
['Anterior Drawer','Anterior Drawer (الرباط الشظوي الأمامي)','ثبّت الظنبوب واسحب الكعب للأمام. الإيجابي: إزاحة زائدة.',p('M40 10V50H88')+ar('M34 58H16M16 58l5-3M16 58l5 3')],
['Talar Tilt','Talar Tilt (الرباط العقبي الشظوي)','قلب الكاحل للداخل مع تثبيت الظنبوب. الإيجابي: ميلان زائد.',p('M40 10V50H88')+ar('M72 62L90 62M90 62l-5-3M90 62l-5 3')],
['Thompson','Thompson (وتر أخيل)','مستلقٍ على بطنه؛ اضغط عضلة السمانة. الإيجابي: لا يتحرك الكاحل للأسفل.',TB+p('M10 58H70M70 58V26L90 26')+ar('M54 42H64M86 42H76')]]]);
RG.push(['الفك (TMJ)','tm',[['tma','طقطقة / ألم المفصل',['لا','يمين','يسار','الجهتان']],['tmb','ملاحظات','tx']],[
['Mouth Opening','فتح الفم','اطلب فتح الفم أقصى ما يمكن وقِس بين القواطع (الطبيعي 35–50 مم).',HD+EY+c(60,54,6)+ar('M104 40V56M104 56l-4-4M104 56l4-4'),['طبيعي','محدود','مؤلم / انحراف']],
['TMJ Palpation','جس المفصل أثناء الحركة','ضع إصبعك أمام الأذن واطلب فتح وإغلاق الفم؛ اسمع الطقطقة.',HD+EY+p('M44 54H76')+c(30,40,4)+ar('M16 30L26 36'),['لا شيء','طقطقة','Crepitus']]]],
['الظهر العلوي والصدر','th',[['tha','ألم عند التنفس العميق',['لا','نعم']],['thb','ملاحظات','tx']],[
['Chest Expansion','توسع الصدر','قِس محيط الصدر عند الشهيق والزفير (الطبيعي 2.5 سم أو أكثر).',c(50,14,8)+p('M50 22V50M36 28Q50 22 64 28V46H36Z')+ar('M30 36H18M70 36H82'),['طبيعي','محدود']],
['Thoracic Rotation','دوران الصدر جلوسًا','جلوس والذراعان متقاطعتان؛ اطلب تدوير الجذع لكل جهة.',c(40,18,7)+p('M40 25V48H70V66M40 48V66')+ar('M62 22a12 12 0 0 1 8 14'),['طبيعي','محدود','مؤلم']]]],
['الحوض (SIJ)','sj',[['sja','موقع الألم',['فوق PSIS','العجز','الأرداف']],['sjb','ملاحظات','tx']],[
['Thigh Thrust','Thigh Thrust (P4)','مستلقٍ والورك 90°؛ اضغط على الفخذ للأسفل. الإيجابي: ألم في المفصل العجزي الحرقفي.',TB+p('M10 58H70M70 58V30L100 30')+ar('M84 10V24M84 24l-3-4M84 24l3-4')],
['SIJ Compression','ضغط الحوض (Compression)','مستلقٍ على الجنب؛ اضغط على قمة الحرقفة للأسفل. الإيجابي: ألم موضعي.',TB+p('M10 58H110')+c(60,48,8)+ar('M60 12V30M60 30l-4-5M60 30l4-5')]]]);
RG.unshift(['التهاب العصب السابع','be',[['bes','الجهة المصابة',['يمين','يسار','الجهتان']],['beo','مدة الأعراض (أيام)','in'],['bhb','درجة House-Brackmann',['I طبيعي','II خفيف','III متوسط','IV متوسط-شديد','V شديد','VI شلل كامل']],['bsy','أعراض مصاحبة (ألم خلف الأذن، جفاف العين، التذوق، حساسية للصوت)','tx']],[
['Frontalis','رفع الحاجبين (الجبهية)','اطلب رفع الحاجبين وقارن الجهتين.',HD+EY+p('M40 22Q49 14 57 22M63 22Q71 14 80 22')+ar(UP),N3],
['Orbicularis oculi','إغلاق العين بقوة','اطلب إغلاق العينين بقوة؛ لاحظ الفتحة المتبقية.',HD+p('M43 35Q49 40 55 35M65 35Q71 40 77 35')+ar('M20 36h10M100 36h-10'),N3],
['Zygomaticus','الابتسام (الوجنية)','اطلب ابتسامة واسعة؛ لاحظ انحراف زاوية الفم.',HD+EY+p('M44 52Q60 66 76 52')+ar(UP),N3],
['Buccinator','نفخ الخدين','اطلب نفخ الخدين؛ لاحظ تسرب الهواء.',HD+EY+c(42,52,7)+c(78,52,7),N3],
['Orbicularis oris','الصفير / زم الشفتين','اطلب الصفير؛ لاحظ تناسق الشفتين.',HD+EY+c(60,54,4),N3]],'c']);
RG.unshift(['الجلطة الدماغية','sk',[['sks','الجهة المصابة',['يمين','يسار']],['skty','نوع السكتة',['إقفارية (جلطة)','نزفية']],['sko','تاريخ / مدة الإصابة','in'],['ska','Brunnstrom – الذراع',['1','2','3','4','5','6']],['skh','Brunnstrom – اليد',['1','2','3','4','5','6']],['skl','Brunnstrom – الساق',['1','2','3','4','5','6']],['skn','إهمال الجهة المصابة (Neglect)',['لا','نعم']],['sksp','الكلام',['طبيعي','Aphasia','Dysarthria','كلاهما']],['sksw','البلع',['طبيعي','صعوبة','أنبوب تغذية']],['sksh','الكتف المصاب',['سليم','ألم','Subluxation']],['skb','Barthel / FIM (الدرجة)','in'],['skg','TUG (بالثواني)','in']],[
['Pronator Drift','انجراف الذراع (Pronator Drift)','الذراعان للأمام والكفان للأعلى وعيناه مغمضتان 10 ثوانٍ. الإيجابي: هبوط أو تدوير الذراع.',STD+p('M50 28H90')+ar('M96 20V34M96 34l-4-5M96 34l4-5')],
['Sit to Stand','الجلوس إلى الوقوف','اطلب الوقوف من كرسي بدون استخدام اليدين.',c(40,18,7)+p('M40 25V48H68V66M40 48V66')+ar('M84 56V30M84 30l-4 5M84 30l4 5'),['مستقل','بمساعدة','لا يستطيع']],
['Heel-Shin','كعب-ساق (التناسق)','مستلقٍ؛ مرّر الكعب على الساق الأخرى من الركبة للكاحل.',TB+p('M10 58H70M70 58L92 34')+ar('M98 44L104 56'),['سليم','خلل خفيف','خلل واضح']]],'c']);
function rg(v){document.querySelector('[data-k="region"]').value=v;document.querySelectorAll('.rgb').forEach(function(e){e.style.display=e.dataset.r===v?'block':'none'});document.querySelectorAll('.chp').forEach(function(e){e.classList.toggle('on',e.dataset.c===v)})}
function regSec(){LB.region='المنطقة المفحوصة';var h='<label>المنطقة المفحوصة</label><style>.chp{border:1px solid #0f766e;background:#fff;color:#0f766e;border-radius:20px;padding:6px 12px;margin:3px;font:inherit}.chp.on{background:#0f766e;color:#fff}.chp.cn{border-color:#b45309;color:#b45309}.chp.cn.on{background:#b45309;color:#fff}</style><input type="hidden" data-k="region"><div>'+RG.map(function(r){return '<button type="button" class="chp'+(r[4]?' cn':'')+'" data-c="'+r[0]+'" onclick="rg(\''+r[0]+'\')">'+r[0]+'</button>'}).join('')+'</div>';
 RG.forEach(function(r){h+='<div class="rgb" data-r="'+r[0]+'" style="display:none"><h3 style="margin:12px 0 4px">تقييم '+r[0]+'</h3>';
  r[2].forEach(function(f){h+=f[2]==='tx'?tx(f[0],f[1]):f[2]==='in'?inp(f[0],f[1]):sl(f[0],f[1],f[2])});
  h+='<h3 style="margin:14px 0 4px">الاختبارات الخاصة</h3>';
  r[3].forEach(function(t,i){var k=r[1]+'t'+i,w=sl(k,'النتيجة',t[4]||['موجب','سالب','لم يُجرَ']);LB[k]=r[0]+' · '+t[0];h+='<div style="margin:10px 0;padding:10px;border:1px solid #d9e2e0;border-radius:10px"><b>'+t[1]+'</b>'+sv(t[3])+'<small>'+t[2]+'</small>'+w+'</div>'});
  h+='</div>'});return h}

var PAIRS=[['١٠) التشخيص','١١) التشخيص'],['٩) المشي','١٠) المشي'],['٨) التناسق','٩) التناسق'],['٧) الحس','٨) الحس'],['٦) المنعكسات','٧) المنعكسات'],['٥) التوتر','٦) التوتر'],['٤) القوة','٥) القوة'],['٣) مدى','٤) مدى'],['٢) المعاينة','٣) المعاينة']];
var F2=FORM;PAIRS.forEach(function(x){F2=F2.replace('<summary>'+x[0],'<summary>'+x[1])});
var SPEC=sec('٢) الفحص الخاص (اختر الحالة أو المنطقة)',regSec(),1),MK='<details class="sec"><summary>٣) المعاينة',ix=F2.indexOf(MK);
FORM=ix>-1?F2.slice(0,ix)+SPEC+F2.slice(ix):F2+SPEC;
window.rg=rg;
var _pv=putVals;putVals=function(m){_pv(m);var r=document.querySelector('#af [data-k="region"]');if(r&&r.value)rg(r.value)};
var _se=startEditA;startEditA=function(id){_se(id);setTimeout(function(){var r=document.querySelector('#af [data-k="region"]');if(r&&r.value)rg(r.value)},150)};
editP=function(){var p=P.find(function(x){return x.id===cur});if(!p)return;
 var ph=prompt('رقم الهاتف (يُستخدم أيضًا لدخول المريض)',p.phone||'');if(ph===null)return;
 var a=prompt('السكن',p.addr||'');if(a===null)return;
 var t=prompt('اسم المعالج',p.th||'');if(t===null)return;
 var pl=prompt('خطة العلاج والتمارين للمريض',p.plan||'');if(pl===null)return;
 col('patients').doc(cur).update({phone:ph.trim(),addr:a.trim(),th:t.trim(),plan:pl.trim()}).catch(fail)};
window.sendP=function(){var p=P.find(function(x){return x.id===cur});if(!p)return;var n=String(p.phone||'').replace(/\D/g,'');if(!n){alert('أضف رقم المريض أولًا');return}if(n[0]==='0')n='964'+n.slice(1);
 var ns=S.filter(function(s){return s.pid===cur}).length,m='مرحبًا '+p.name+'، من مركز المحور للعلاج الطبيعي.\nعدد جلساتك المسجلة: '+ns+'\nلمتابعة ملفك ومواعيدك ادخل بوابة المريض:\n'+location.href.split('#')[0]+'\nرقم الهاتف: '+(p.phone||'')+(p.pin?'\nكود الدخول: '+p.pin:'');
 window.open('https://wa.me/'+n+'?text='+encodeURIComponent(m),'_blank')};
var _dt=detail;detail=function(){var h=_dt(),p=P.find(function(x){return x.id===cur});if(!p)return h;
 var ns=S.filter(function(s){return s.pid===cur}).length;
 return h.replace('<button class="btn sec sm" onclick="editP()">','<p style="margin:0 0 6px">عدد الجلسات: <b>'+ns+'</b></p><button class="btn sec sm" onclick="sendP()">إرسال ملخص واتساب</button> <button class="btn sec sm" onclick="editP()">')};
var mk=document.createElement('div');mk.style.cssText='text-align:center;color:#58727c;font-size:12px;padding:8px';mk.textContent='إضافة التقييم v2 مفعّلة';document.body.appendChild(mk);
}catch(e){alert('خطأ في إضافة التقييم: '+(e&&e.message))}}
if(document.readyState==='complete')init();else window.addEventListener('load',init);
})();
