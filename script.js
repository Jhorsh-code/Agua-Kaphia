const $ = (s,sc=document)=>sc.querySelector(s);
const $$ = (s,sc=document)=>[...sc.querySelectorAll(s)];
const hamb = $('#hamb');
const menu = $('#menu');
if(hamb && menu){
  hamb.addEventListener('click', ()=>{
    const open = menu.classList.toggle('open');
    hamb.setAttribute('aria-expanded', String(open));
  });

  $$('#menu a').forEach(a => a.addEventListener('click', ()=>{
    if(menu.classList.contains('open')){
      menu.classList.remove('open');
      hamb.setAttribute('aria-expanded', 'false');
    }
  }));
}

const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('show');
      io.unobserve(e.target);
    }
  });
},{threshold:.12});

$$('.hero, .section, .cards .card, .gallery img, form, footer').forEach(el=>{
  el.classList.add('reveal');
  io.observe(el);
});

const sectionIds = ['inicio','about','productos','galeria','contacto'];
const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);
const links = $$('#menu a');

const spy = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      const id = e.target.getAttribute('id');
      links.forEach(a=> a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
    }
  });
},{rootMargin:'-45% 0px -50% 0px', threshold:0});
sections.forEach(sec=> spy.observe(sec));

function tilt(el){
  const r = 12; 
  const rect = el.getBoundingClientRect();
  const cx = rect.width/2, cy = rect.height/2;
  function onMove(e){
    const x = (e.clientX - rect.left) - cx;
    const y = (e.clientY - rect.top) - cy;
    const rx = (-y / cy) * r;
    const ry = (x / cx) * r;
    el.style.transform = `perspective(800px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  }
  function reset(){ el.style.transform = 'perspective(800px) rotateX(0) rotateY(0)'; }
  el.addEventListener('mousemove', onMove);
  el.addEventListener('mouseleave', reset);
}
$$('.card').forEach(tilt);

const form = $('#form-contacto');
const estado = $('#form-estado');
if(form){
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    if(!form.checkValidity()){
      if(estado){ estado.textContent = 'Revisa los campos, por favor.'; estado.style.color = '#ef4444'; }
      form.reportValidity();
      return;
    }
    if(estado){ estado.textContent = '¡Gracias! Te contactaremos hoy mismo.'; estado.style.color = '#34d399'; }
    form.reset();
  });
}

const yearSpan = $('#year');
if(yearSpan){ yearSpan.textContent = new Date().getFullYear(); }
