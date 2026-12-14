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
