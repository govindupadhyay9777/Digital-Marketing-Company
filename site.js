document.documentElement.classList.add('js');
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('#primary-nav');
function closeMenu(){toggle.setAttribute('aria-expanded','false');nav.classList.remove('is-open');toggle.textContent='Menu'}
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open);toggle.textContent=open?'Close':'Menu'});
nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){closeMenu();toggle.focus()}});
const links=[...document.querySelectorAll('.toc a')];
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){links.forEach(a=>{const current=a.hash==='#'+entry.target.id;a.classList.toggle('active',current);if(current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}}},{rootMargin:'-15% 0px -60% 0px'});document.querySelectorAll('section[id]').forEach(section=>observer.observe(section))}

// Progressive enhancement: content remains visible without animation support.
const motionPreference=window.matchMedia('(prefers-reduced-motion: reduce)');
if('IntersectionObserver' in window && !motionPreference.matches){
  const revealObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}});
  },{threshold:0.08,rootMargin:'0px 0px -24px 0px'});
  document.querySelectorAll('.growth-visual,.directory-intro,.section-head,.connection,.guide,.why,.faq,.final-cta').forEach(element=>{
    element.classList.add('fade-ready');revealObserver.observe(element);
  });
  motionPreference.addEventListener('change',event=>{if(event.matches){revealObserver.disconnect();document.querySelectorAll('.fade-ready').forEach(element=>element.classList.add('is-visible'))}});
}
