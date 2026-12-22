'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const icon = name => '<svg class="icon" aria-hidden="true"><use href="#'+name+'"/></svg>';
const photoURL = name => 'images/'+name+'.jpg';
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const mobile = matchMedia('(max-width: 860px)');
const small = matchMedia('(max-width: 680px)');
const hero = $('#home');
const compare = $('#compare');
const header = $('#header');
const menu = $('.menu');
const cleanView = $('.clean-view');
const project = $('#project');
const credits = $('#credits');
const lang = { current:'el' };
const local = value => Array.isArray(value) ? value[lang.current === 'el' ? 0 : 1] : value;
const t = (el,en) => local([el,en]);
const staticTranslations = $$('[data-en],[data-aria-en],[data-alt-en]').map(el => ({
  el, content:el.dataset.en ? [el.textContent,el.dataset.en] : null,
  aria:el.dataset.ariaEn ? [el.getAttribute('aria-label'),el.dataset.ariaEn] : null,
  alt:el.dataset.altEn ? [el.getAttribute('alt'),el.dataset.altEn] : null
}));

let view = 'featured', category = 'all', selected = null, photoIndex = 0;
let dragging = null, sliderFrame = 0, touched = false, autoDone = false;
const defaultSplit = () => small.matches ? 81 : 73;
let split = defaultSplit();
const limit = (x,lo=0,hi=100) => Math.min(hi,Math.max(lo,x));
function setSplit(value) {
  split = limit(value);
  hero.style.setProperty('--split', split+'%');
  const edge = split < 6 ? 'left' : split > 94 ? 'right' : '';
  if (hero.dataset.edge !== edge) hero.dataset.edge = edge;
  const x = hero.clientWidth * split / 100;
  const radius = Math.max(small.matches ? 32 : 37, Math.min(50,hero.clientWidth*.036));
  const offset = limit(x,radius,hero.clientWidth-radius) - x;
  compare.style.setProperty('--bias',offset+'px');
  if(!dragging) hero.classList.toggle('parked', touched && split < (mobile.matches ? 61 : 54));
  hero.classList.toggle('hide-legend', x < 320 || hero.clientWidth-x < 213);
  const pct = Math.round(split);
  compare.setAttribute('aria-valuenow',pct);
  compare.setAttribute('aria-valuetext',t(pct+'% κατασκευή, '+(100-pct)+'% σχέδιο',pct+'% built, '+(100-pct)+'% drawing'));
}
function animateSplit(end, duration=750) {
  cancelAnimationFrame(sliderFrame);
  if (motion.matches) {setSplit(end);return}
  const from = split, start = performance.now();
  function frame(now) {
    const x = limit((now-start)/duration,0,1);
    setSplit(from + (end-from)*(1-Math.pow(1-x,4)));
    if (x<1) sliderFrame = requestAnimationFrame(frame);
  }
  sliderFrame = requestAnimationFrame(frame);
}
function intro() {
  if (autoDone || touched || motion.matches || window.scrollY>50) return;
  autoDone = true;
  setSplit(small.matches ? 53 : 39);
  animateSplit(defaultSplit(),1550);
}
function stopSlide() {
  touched = true;
  cancelAnimationFrame(sliderFrame);
}
function toggleCompare(){
  stopSlide();
  animateSplit(split>=95 || split<=5 ? defaultSplit() : split > 50 ? 0 : 100);
}
compare.addEventListener('pointerdown', e => {
  if (e.button!==0 || !e.isPrimary || dragging) return;
  stopSlide();
  const bounds = hero.getBoundingClientRect();
  compare.setPointerCapture(e.pointerId);
  dragging = {id:e.pointerId,x:e.clientX, start:split, width:bounds.width, moved:false};
});
compare.addEventListener('pointermove', e => {
  if (!dragging || dragging.id!==e.pointerId) return;
  const dx = e.clientX-dragging.x;
  if (Math.abs(dx)<3 && !dragging.moved) return;
  dragging.moved = true;
  hero.classList.add('dragging');
  setSplit(dragging.start+100*dx/dragging.width);
});
function endDrag(e) {
  if(!dragging || dragging.id!==e.pointerId) return;
  const click = !dragging.moved && e.type==='pointerup';
  dragging=null;
  hero.classList.remove('dragging');
  if(compare.hasPointerCapture(e.pointerId))compare.releasePointerCapture(e.pointerId);
  if(click) toggleCompare();
  else if(split<6||split>94) animateSplit(split<6?0:100,230);
  else setSplit(split);
}
['pointerup','pointercancel','lostpointercapture'].forEach(name => compare.addEventListener(name,endDrag));
compare.addEventListener('keydown', e => {
  const step = e.shiftKey?10:2;
  const keys={ArrowLeft:split-step, ArrowRight:split+step, ArrowUp:split+step, ArrowDown:split-step, Home:0, End:100, PageUp:split+10, PageDown:split-10};
  if(Object.hasOwn(keys,e.key)){e.preventDefault();stopSlide();setSplit(keys[e.key])}
  else if(e.key==='Enter'||e.key===' '){e.preventDefault();toggleCompare()}
});
$$('[data-side]').forEach(button => button.addEventListener('click',()=>{stopSlide();animateSplit(Number(button.dataset.side))}));
function setClean(clean){
  document.body.classList.toggle('clean',clean);
  cleanView.setAttribute('aria-pressed',String(clean));
  const label=clean?t('Εμφάνιση κειμένου','Show text'):t('Προβολή χωρίς κείμενο','View without text');
  cleanView.setAttribute('aria-label',label);
  cleanView.title=label;
  $('use', cleanView).setAttribute('href',clean?'#x':'#frame');
  [header,$('.hero-content'),$('.scroll-link'),$('#projects'),$('#company'),$('#services'),$('footer')].forEach(el => {el.inert=clean});
  if (clean) window.scrollTo({top:0,behavior:'instant'});
}
cleanView.addEventListener('click',()=>setClean(!document.body.classList.contains('clean')));
function toggleMenu(show) {
  document.body.classList.toggle('menu-open',show);
  menu.setAttribute('aria-expanded',String(show));
  $('main').inert=show;
  $('footer').inert=show;
}
menu.addEventListener('click',()=>toggleMenu(menu.getAttribute('aria-expanded')!=='true'));
$$('#nav a,.logo').forEach(el=>el.addEventListener('click',()=>toggleMenu(false)));
mobile.addEventListener('change',()=>toggleMenu(false));
const links = $$('#nav>a');
const sections = links.map(a=> $(a.hash));
let current = 0;
function detectSection(){
  header.classList.toggle('solid',window.scrollY>54);
  let index=sections.findLastIndex(section=>section.getBoundingClientRect().top<=Math.min(window.innerHeight*.36,330));
  if(window.scrollY+innerHeight+6>=document.documentElement.scrollHeight) index=sections.length-1;
  if(index!==current){
    current=index;
    links.forEach((a,i)=>{a.classList.toggle('current',i===current);if(i===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
  }
}
let scrollFrame=0;
window.addEventListener('scroll',()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(()=>{detectSection();scrollFrame=0})},{passive:true});
window.addEventListener('resize',()=>{
  detectSection();
  if(!dragging){
    if(!touched)cancelAnimationFrame(sliderFrame);
    setSplit(touched?split:defaultSplit());
  }
},{passive:true});

// A common data source drives the visual selection, archive and reader.
const roundAdd = '<span class="round">'+icon('plus')+'</span>';
function renderFeatured(){
  $('#featured').innerHTML = projects.filter(p=>p.photos).map(p=>`
    <button class="project-card" type="button" data-project="${p.id}" aria-haspopup="dialog">
      <span class="card-image"><img src="${photoURL(p.photos[0][0])}" loading="lazy" decoding="async" alt="${p.photos[0][lang.current==='el'?1:2]}"></span>
      <span class="card-foot"><span class="card-copy"><strong>${local(p.title)}</strong><span class="project-meta">${local(p.type)} · ${local(p.place)}</span></span>${roundAdd}</span>
    </button>`).join('');
}
function renderArchive(){
  $('.filters').innerHTML = Object.entries(categories).map(([k,label])=>`<button data-cat="${k}" type="button" aria-pressed="${category===k}">${local(label)}</button>`).join('');
  $('.project-list').innerHTML = projects.filter(p=>category==='all'||category===p.tag).map(p=>`
    <button type="button" class="project-row" data-project="${p.id}" aria-haspopup="dialog">
    <strong>${local(p.title)}</strong><span>${local(p.type)}</span><span>${local(p.place)}</span>${roundAdd}</button>`).join('');
}
function changeView(next){
  view = next;
  $$('[data-view]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.view===view)));
  $('#featured').hidden=view!=='featured';
  $('#archive').hidden=view!=='archive';
  if(view==='archive')renderArchive();
  detectSection();
}
$$('[data-view]').forEach(button => button.addEventListener('click',()=>changeView(button.dataset.view)));
$('.filters').addEventListener('click',e=>{
  const button = e.target.closest('[data-cat]');
  if(!button) return;
  category = button.dataset.cat;
  renderArchive();
  $('[data-cat="'+category+'"]').focus({preventScroll:true});
});
function renderProject(p){
  photoIndex=0;
  selected=p;
  project.classList.remove('zoomed');
  project.classList.toggle('text-only',!p.photos);
  const gallery = !p.photos ? '' : `<div class="gallery">
    <button type="button" class="main-photo" aria-label="${t('Μεγέθυνση εικόνας','Enlarge image')}"><img alt=""></button>
    <div class="thumbs">${p.photos.map((ph,i)=>`<button type="button" data-index="${i}" aria-label="${ph[lang.current==='el'?1:2]}"><img src="${photoURL(ph[0])}" alt=""></button>`).join('')}<span class="counter" aria-live="polite"></span></div>
  </div>`;
  $('#project-body').innerHTML = gallery+`
    <div class="project-text">
      <div class="eyebrow"><i></i>${local(p.type)}</div>
      <h2 id="project-title">${local(p.title)}</h2>
      <p>${local(p.about)}</p>
      <dl>
        <div><dt>${t('Τοποθεσία','Location')}</dt><dd>${local(p.location||p.place)}</dd></div>
        <div><dt>${t('Αντικείμενο της DGN','DGN’s scope')}</dt><dd>${local(p.role)}</dd></div>
      </dl>
      <div class="project-actions">${p.photos?'<button type="button" class="next-photo">'+t('Επόμενη φωτογραφία','Next photo')+'</button>':''}<button type="button" class="next-project">${t('Επόμενο έργο','Next project')}</button></div>
    </div>`;
  if(p.photos) changePhoto(0);
  $('#project-body').scrollTop=0;
}
function changePhoto(index){
  if(!selected?.photos) return;
  const photos=selected.photos;
  photoIndex=(index+photos.length)%photos.length;
  const next=photos[photoIndex];
  const img=$('.main-photo img');
  img.src=photoURL(next[0]);
  img.alt=next[lang.current==='el'?1:2];
  $$('.thumbs button').forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===photoIndex)));
  $('.counter').textContent=(photoIndex+1)+' / '+photos.length;
}
let collection=[];
function projectFromUrl(){
  const id = /^#project\/([a-z0-9-]+)$/.exec(location.hash)?.[1];
  return projects.find(p=>p.id===id);
}
function readProject(id,fromService,fromUrl=false){
  const next=projects.find(p=>p.id===id);
  if(!next)return;
  collection=fromService?projects:projects.filter(p=>view==='featured'?p.photos:category==='all'||p.tag===category);
  if(collection.length<2 || !collection.includes(next))collection=projects;
  if(!fromUrl) history.pushState({dgnReader:true},'', '#project/'+next.id);
  renderProject(next);
  if(!project.open)project.showModal();
}
document.addEventListener('click', event=>{
  const button=event.target.closest('[data-project]');
  if(button)readProject(button.dataset.project,!!button.closest('#services'));
});
function zoomPhoto(value){
  project.classList.toggle('zoomed',value);
  $('.main-photo').setAttribute('aria-label',value?t('Σμίκρυνση εικόνας','Reduce image'):t('Μεγέθυνση εικόνας','Enlarge image'));
  $('#project-body').scrollTop=0;
}
let swipe=null, ignorePhotoClick=false;
project.addEventListener('pointerdown',e=>{
  if(e.target.closest('.main-photo')&&e.pointerType!=='mouse'){swipe=[e.clientX,e.clientY];ignorePhotoClick=false}
});
project.addEventListener('pointerup',e=>{
  if(!swipe)return;
  const dx=e.clientX-swipe[0],dy=e.clientY-swipe[1];swipe=null;
  if(Math.abs(dx)>40 && Math.abs(dx)>Math.abs(dy)*1.3){
    ignorePhotoClick=true;changePhoto(photoIndex+(dx<0?1:-1));
    setTimeout(()=>{ignorePhotoClick=false},375);
  }
});
project.addEventListener('pointercancel',()=>{swipe=null});
project.addEventListener('click',e=>{
  const thumb=e.target.closest('[data-index]');
  if(thumb)changePhoto(Number(thumb.dataset.index));
  if(e.target.closest('.main-photo')&&!ignorePhotoClick)zoomPhoto(!project.classList.contains('zoomed'));
  if(e.target.closest('.next-photo'))changePhoto(photoIndex+1);
  if(e.target.closest('.next-project')) {
    renderProject(collection[(collection.indexOf(selected)+1)%collection.length]);
    history.replaceState(history.state,'','#project/'+selected.id);
    $('.dismiss',project).focus({preventScroll:true});
  }
});
project.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();changePhoto(photoIndex+(e.key==='ArrowRight'?1:-1))}
});
project.addEventListener('cancel',e=>{
  if(project.classList.contains('zoomed')){e.preventDefault();zoomPhoto(false)}
});
project.addEventListener('close',()=>{
  selected=null;
  $('#project-body').replaceChildren();
  project.classList.remove('zoomed');
  if(projectFromUrl()) {
    if(history.state?.dgnReader)history.back();
    else {
      history.replaceState(null,'','#projects');
      $('#projects').scrollIntoView({behavior:'instant'});
    }
  }
});
function syncReader(){
  const match=projectFromUrl();
  if(match && match!==selected)readProject(match.id,false,true);
  else if(!match && project.open)project.close();
}
window.addEventListener('hashchange',syncReader);
$$('dialog').forEach(d=>{
  $('.dismiss',d).addEventListener('click',()=>{if(d.classList.contains('zoomed'))zoomPhoto(false);else d.close()});
  d.addEventListener('click',e=>{
    if(e.target!==d)return;
    const r=d.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
  });
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(document.body.classList.contains('menu-open')){toggleMenu(false);menu.focus()}
    if(document.body.classList.contains('clean')){setClean(false);cleanView.focus()}
  }
});
$('.credits-open').addEventListener('click',()=>credits.showModal());
const servicePanels=$$('.service-list details');
servicePanels.forEach((details,i)=>{
  details.addEventListener('toggle',()=>{
    if(!details.open)return;
    servicePanels.forEach(other=>{if(other!==details)other.open=false});
    $('#drawing').dataset.step=i;
  });
});
let messageTimer;
$('.copy').addEventListener('click',async ()=>{
  const status=$('#copy-status');
  clearTimeout(messageTimer);
  try{
    await navigator.clipboard.writeText($('#email').textContent);
    status.textContent=t('Το email αντιγράφηκε','Email copied');
  }catch{
    const range=document.createRange();range.selectNodeContents($('#email'));
    const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
    status.textContent=t('Επιλέχθηκε για αντιγραφή','Selected for copying');
  }
  messageTimer=setTimeout(()=>{status.textContent=''},2600);
});
function setLanguage(code){
  lang.current=code;
  document.documentElement.lang=code;
  document.title=t('DGN Constructions — Οικοδομικά & Ηλεκτρομηχανολογικά Έργα','DGN Constructions — Building & Electromechanical Engineering');
  for(const entry of staticTranslations){
    if(entry.content)entry.el.textContent=local(entry.content);
    if(entry.aria)entry.el.setAttribute('aria-label',local(entry.aria));
    if(entry.alt)entry.el.alt=local(entry.alt);
  }
  $$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===code)));
  $('#copy-status').textContent='';
  setSplit(split);
  cleanView.title=cleanView.getAttribute('aria-label');
  renderFeatured();if(view==='archive')renderArchive();
}
$$('[data-lang]').forEach(b=>b.addEventListener('click',()=>{
  setLanguage(b.dataset.lang);
  try{localStorage.setItem('dgn-language',lang.current)}catch{}
}));
$('#itemCount').textContent=projects.length;
$('#year').textContent=new Date().getFullYear();
$('#drawing').dataset.step='0';
let initial='el';
try{if(localStorage.getItem('dgn-language')==='en')initial='en'}catch{}
setLanguage(initial);detectSection();syncReader();
Promise.all($$('.scene-img').map(el=>el.decode())).then(intro).catch(()=>setSplit(defaultSplit()));

