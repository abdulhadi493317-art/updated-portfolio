const DATA=window.PORTFOLIO_DATA;
const grid=document.querySelector('#project-grid');
const modal=document.querySelector('#project-modal');
const modalContent=document.querySelector('#modal-content');
const projects=DATA.projects;
function renderProjects(filter='all'){
  grid.innerHTML='';
  projects.forEach((p,i)=>{
    const category=p.type.toLowerCase().includes('guideline')?'guidelines':'identity';
    if(filter!=='all'&&filter!==category)return;
    const card=document.createElement('article');card.className='project-card';card.tabIndex=0;card.setAttribute('role','button');card.setAttribute('aria-label',`View ${p.title} project`);
    card.innerHTML=`<div class="project-image"><img src="${p.cover}" alt="${p.title} project preview" loading="lazy"><span class="project-open">↗</span>${p.status.includes('IN PROGRESS')?'<span class="project-status">In progress</span>':''}</div><div class="project-info"><div><h3>${p.title}</h3><p>${p.type}</p></div><span class="project-year">${p.year}</span></div>`;
    card.addEventListener('click',()=>openProject(p));
    card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openProject(p)}});
    grid.appendChild(card);if(window.observeReveal)window.observeReveal(card);
  });
}
function openProject(p){
  modalContent.innerHTML=`<div class="modal-meta">${p.type.toUpperCase()} &nbsp; / &nbsp; ${p.year}</div><h2 id="modal-title">${p.title}</h2><p>${p.desc}</p><div class="modal-meta preview-note">${p.status}</div><div class="modal-gallery">${p.images.map((src,i)=>`<img src="${src}" alt="${p.title} project image ${i+1}" loading="lazy">`).join('')}</div>`;
  modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
}
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow=''}
document.querySelector('.modal-close').addEventListener('click',closeModal);
modal.addEventListener('click',e=>{if(e.target.hasAttribute('data-close'))closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');renderProjects(btn.dataset.filter);
}));
const gallery=document.querySelector('#extra-gallery');
function renderGallery(type){
  const list=DATA[type]||[];gallery.innerHTML='';
  list.forEach((src,i)=>{const item=document.createElement('div');item.className='gallery-item';item.innerHTML=`<img src="${src}" alt="${type} creative work ${i+1}" loading="lazy">`;item.addEventListener('click',()=>{modalContent.innerHTML=`<div class="modal-meta">${type.toUpperCase()} / SELECTED WORK</div><h2 id="modal-title">Creative exploration</h2><div class="modal-gallery"><img src="${src}" alt="Selected ${type} design"></div>`;modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'});gallery.appendChild(item);if(window.observeReveal)window.observeReveal(item)});
}
document.querySelectorAll('.gallery-tab').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.gallery-tab').forEach(b=>b.classList.remove('active'));btn.classList.add('active');renderGallery(btn.dataset.gallery)}));
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open?'true':'false')});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
document.querySelector('#year').textContent=new Date().getFullYear();
const glow=document.querySelector('.cursor-glow');
window.addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'},{passive:true});
// Reveal sections and cards as they enter the viewport.
const revealTargets=document.querySelectorAll('.intro-grid,.stats-row,.work-heading,.filter-row,.project-card,.gallery-heading,.gallery-tabs,.gallery-item,.services-heading,.service-list article,.contact-panel');
revealTargets.forEach(el=>el.classList.add('reveal'));
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver((entries,obs)=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');obs.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
  window.observeReveal=el=>{el.classList.add('reveal');observer.observe(el)};
  revealTargets.forEach(el=>observer.observe(el));
}else{window.observeReveal=el=>el.classList.add('is-visible');revealTargets.forEach(el=>el.classList.add('is-visible'))}
renderProjects();renderGallery('social');


// Branded opening screen: wait for the page assets, then reveal the portfolio.
(()=>{
  const loader=document.getElementById('site-loader');
  if(!loader)return;
  let hidden=false;
  const hide=()=>{if(hidden)return;hidden=true;loader.classList.add('is-done');window.setTimeout(()=>loader.remove(),850)};
  window.addEventListener('load',()=>window.setTimeout(hide,1500),{once:true});
  // Safety fallback for unusually slow or interrupted asset loads.
  window.setTimeout(hide,4500);
})();
