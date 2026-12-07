(function(){
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* the flourish draws itself once, 1.2s, on entry */
  var path=$('#flourishPath');
  if(path&&!reduce&&path.getTotalLength){
    var len=path.getTotalLength();
    path.style.strokeDasharray=len+' '+len;
    path.style.strokeDashoffset=String(len);
    path.style.transition='stroke-dashoffset 1.2s cubic-bezier(.4,.1,.2,1)';
    setTimeout(function(){ path.style.strokeDashoffset='0'; },120);
  }

  /* consultation panel */
  var panel=$('#panel'), open=$('#openForm'), close=$('#closeForm'), frm=$('#frm'), msg=$('#frmMsg');
  open.addEventListener('click',function(){
    panel.hidden=false;
    panel.scrollIntoView({block:'start',behavior:reduce?'auto':'smooth'});
    var f=$('input[name=name]',frm); if(f) setTimeout(function(){f.focus()},400);
  });
  close.addEventListener('click',function(){ panel.hidden=true; open.focus(); });
  frm.addEventListener('submit',function(e){
    e.preventDefault();
    var d=new FormData(frm);
    var name=(d.get('name')||'').toString().trim();
    var phone=(d.get('phone')||'').toString().trim();
    if(!name||!phone){ msg.textContent='اكتب الاسم والموبايل الأول.'; return; }
    var text='طلب استشارة — أ.د. وسام أبو الغار\nالاسم: '+name+'\nالموبايل: '+phone+'\nالخدمة: '+(d.get('service')||'')+'\nملاحظات: '+((d.get('note')||'').toString().trim()||'لا يوجد');
    msg.textContent='الرسالة جاهزة، وهنفتح واتساب على رقم العيادة المنشور. مفيش حاجة اتبعتت من الصفحة.';
    window.open('https://wa.me/201062144408?text='+encodeURIComponent(text),'_blank','noopener');
  });

  /* fades */
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    },{rootMargin:'0px 0px -8% 0px',threshold:.05});
    $$('.hero .col,.care .col,.svc__i,.preg .col,.hrs__c,.addr .col').forEach(function(e){ e.classList.add('rv'); io.observe(e); });
  }
})();
