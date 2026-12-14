const toggle=document.querySelector('.navbar-toggler');
const nav=document.querySelector('.header-nav');
const submenus=[...nav.querySelectorAll('a[aria-expanded]')];
function collapse(){
  submenus.forEach(a=>a.setAttribute('aria-expanded','false'));
}
function hideMenu(){
  collapse();
  toggle.setAttribute('aria-expanded','false');
  nav.classList.remove('open');
}
toggle.onclick=()=>{
  collapse();
  toggle.setAttribute('aria-expanded',String(nav.classList.toggle('open')));
};
submenus.forEach(a=>a.onclick=e=>{
  e.preventDefault();
  const open=a.getAttribute('aria-expanded')==='true';
  collapse();
  a.setAttribute('aria-expanded',String(!open));
});
document.addEventListener('click',e=>{if(!e.target.closest('header'))hideMenu()});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    const active=submenus.find(a=>a.getAttribute('aria-expanded')==='true');
    if(active){collapse();active.focus()}
    else if(nav.classList.contains('open')){hideMenu();toggle.focus()}
  }
});
const invitation=document.querySelector('dialog.popup');
if(invitation){
  invitation.querySelector('.close-btn').onclick=()=>invitation.close();
  invitation.setAttribute('aria-label','Invitation');
  invitation.show();
}
const wa=document.createElement('a');
wa.className='wa';
wa.href='https://wa.me/919867510745';
wa.setAttribute('aria-label','WhatsApp');
wa.innerHTML='<svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><path d="M6 23A12 12 0 1 1 11 27L4 29Z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 10q-2 3 3 8t8 3l1-3-4-2-2 2-3-4 1-1-2-4Z" fill="currentColor"/></svg>';
document.body.append(wa);
const form=document.querySelector('form');
if(form){
  const display=document.querySelector('#captchaimg');
  const field=form.elements.captcha_input;
  const refresh=()=>{
    display.textContent=String(Math.floor(10000+Math.random()*90000));
    field.value='';
    field.pattern=display.textContent;
  };
  refresh();
  form.querySelector('a[href="#captchaimg"]').onclick=e=>{e.preventDefault();refresh();field.focus()};
  const button=document.createElement('button');
  button.type='submit';
  button.className='enquiry-wa';
  button.textContent='WhatsApp';
  form.querySelector('button[type=submit]').after(button);
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const f=Object.fromEntries(new FormData(form));
    const message=encodeURIComponent([f.name,f.phone,f.email,f.msg].join('\n'));
    location.href=(event.submitter===button?wa.href+'?text=':'mailto:udlysales@gmail.com?subject=Enquiry&body=')+message;
  });
}

/* ===== Udly motion layer: scroll reveal, count-up, progress bar, button ripple =====
   Visual only. Wrapped so a failure here can never break the menu, form or WhatsApp button. */
(function(){
  try{
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const vh=()=>innerHeight||document.documentElement.clientHeight;

    /* 1. Scroll progress bar */
    const bar=document.createElement('div');
    bar.className='udly-progress';bar.setAttribute('aria-hidden','true');
    document.body.append(bar);
    let ticking=false;
    const paint=()=>{
      const max=document.documentElement.scrollHeight-vh();
      bar.style.transform='scaleX('+(max>0?Math.min(1,scrollY/max):0)+')';
      ticking=false;
    };
    addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(paint)}},{passive:true});
    paint();

    /* 2. Scroll reveal. Only elements still below the fold are hidden, so nothing flashes. */
    const groups=[
      ['.about-ser-carousel>.item,.service-box,.dlab-team1,.expertise,.section-head',''],
      ['.our-story','rv-l'],['.our-story-thum','rv-r'],
      ['.counter-style-5,.client-logo','rv-z'],
      ['.content .row>.col-md-7','rv-l'],['.content .row>.col-md-5','rv-r'],
      ['.content .row>.col-md-12,.content .row>.col-md-6,.content .row>.col-md-4,.content .row>.col-md-3',''],
      ['.about-us-section-new .row>*,.contact-page-8 .row>*',''],
      ['.footer2 .widget,.ft-contact-bx','']
    ];
    const seen=new Set(),targets=[];
    groups.forEach(([sel,dir])=>document.querySelectorAll(sel).forEach(el=>{
      if(seen.has(el)||el.closest('dialog')||el.matches('.col-md-1')) return;
      seen.add(el);
      const r=el.getBoundingClientRect();
      if(r.height===0||r.top<vh()*.96) return;           // already on screen (or hidden): leave visible
      if(dir) el.classList.add(dir);
      el.classList.add('rv');targets.push(el);
    }));
    if('IntersectionObserver' in window){
      const io=new IntersectionObserver(entries=>{
        let k=0;
        entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top||a.boundingClientRect.left-b.boundingClientRect.left)
          .forEach(e=>{
            const el=e.target;io.unobserve(el);
            el.style.setProperty('--d',Math.min(k++,6)*.09+'s');
            el.classList.add('in');
            const clean=()=>el.classList.remove('rv','in','rv-l','rv-r','rv-z','rv-d');
            el.addEventListener('animationend',()=>{clean();el.style.removeProperty('--d')},{once:true});
            setTimeout(()=>{clean();el.style.removeProperty('--d')},2200);   // safety net
          });
      },{threshold:.12,rootMargin:'0px 0px -6% 0px'});
      targets.forEach(el=>io.observe(el));
    }else targets.forEach(el=>el.classList.remove('rv','rv-l','rv-r','rv-z'));

    /* 3. Count-up for the statistic numbers (final value is exactly the original text) */
    const nums=[...document.querySelectorAll('.counter-style-5 h2')].filter(h=>/^\s*\d+\s*$/.test(h.textContent));
    if(nums.length&&'IntersectionObserver' in window){
      const co=new IntersectionObserver(es=>es.forEach(e=>{
        if(!e.isIntersecting) return;
        const h=e.target;co.unobserve(h);
        const end=h.dataset.end|0,t0=performance.now(),dur=1700;
        const step=t=>{
          const p=Math.min(1,(t-t0)/dur),eased=1-Math.pow(1-p,4);
          h.textContent=Math.round(end*eased);
          if(p<1) requestAnimationFrame(step);else h.textContent=end;
        };
        requestAnimationFrame(step);
      }),{threshold:.6});
      nums.forEach(h=>{
        h.dataset.end=parseInt(h.textContent,10);
        const r=h.getBoundingClientRect();
        if(r.top>vh()) h.textContent='0';
        co.observe(h);
      });
    }

    /* 4. Button ripple (mouse, touch and pen) */
    document.addEventListener('pointerdown',e=>{
      const b=e.target.closest&&e.target.closest('.site-button,.enquiry-wa');
      if(!b) return;
      const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height)*2.2,d=document.createElement('span');
      d.className='udly-ripple';d.setAttribute('aria-hidden','true');
      d.style.cssText='--s:'+s+'px;--x:'+(e.clientX-r.left)+'px;--y:'+(e.clientY-r.top)+'px';
      b.append(d);
      setTimeout(()=>d.remove(),700);
    },{passive:true});
  }catch(err){/* animation is decoration only; ignore */}
})();
