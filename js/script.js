const menu=document.querySelector('.menu'),nav=document.querySelector('.nav');if(menu&&nav){menu.addEventListener('click',()=>{nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(nav.classList.contains('open')))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')))}
const modal=document.querySelector('#leadModal'),close=document.querySelector('.modal-close'),title=document.querySelector('#modalTitle'),route=document.querySelector('#routeValue');function openForm(kind){route.value=kind;title.textContent=kind==='consignatie'?'Verkoop via consignatie':'Ik wil mijn auto verkopen';modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}document.querySelectorAll('[data-route]').forEach(btn=>btn.addEventListener('click',()=>openForm(btn.dataset.route)));function closeForm(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow=''}close.addEventListener('click',closeForm);modal.addEventListener('click',e=>{if(e.target===modal)closeForm()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeForm()});document.querySelector('#leadForm').addEventListener('submit',e=>{e.preventDefault();document.querySelector('#demoNote').textContent='Dank u. Dit is een demonstratie: uw aanvraag is niet opgeslagen of doorgestuurd.';document.querySelector('.submit').textContent='Demo-aanvraag ingevuld ✓';});

// Subtle scroll reveals (respects the user's reduced-motion preference).
if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver'in window){
  const revealTargets=document.querySelectorAll('.intro>div,.section-title,.route-card,.process-head,.steps>div,.network-photo,.network-copy,.partners>div,.final-cta');
  revealTargets.forEach((el,i)=>{el.classList.add('reveal');el.style.transitionDelay=(i%3)*90+'ms'});
  document.documentElement.classList.add('reveal-ready');
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}
  }),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
  revealTargets.forEach(el=>revealObserver.observe(el));
}


// Scroll-driven journey progress: highlights the step currently in view.
const journeySteps=[...document.querySelectorAll('.journey-step')];
const journeyNumber=document.querySelector('.journey-big-number');
const journeyProgress=document.querySelector('.journey-progress span');
const journeyTitle=document.querySelector('.journey-active-title');
const journeyCounter=document.querySelector('.journey-counter');
function activateJourneyStep(step){
  const index=journeySteps.indexOf(step);
  if(index<0)return;
  journeySteps.forEach(item=>item.classList.toggle('is-active',item===step));
  if(journeyNumber){journeyNumber.textContent=step.dataset.step;journeyNumber.animate?.([{opacity:.35,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:320,easing:'ease-out'});}
  if(journeyProgress)journeyProgress.style.width=((index+1)/journeySteps.length*100)+'%';
  if(journeyTitle)journeyTitle.textContent=step.dataset.title;
  if(journeyCounter)journeyCounter.textContent='STAP '+(index+1)+' VAN '+journeySteps.length;
}
if(journeySteps.length&&'IntersectionObserver'in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  const journeyObserver=new IntersectionObserver(entries=>{
    const visible=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio);
    if(visible[0])activateJourneyStep(visible[0].target);
  },{threshold:[.25,.5,.75],rootMargin:'-18% 0px -28% 0px'});
  journeySteps.forEach(step=>journeyObserver.observe(step));
}else if(journeySteps.length){
  journeySteps.forEach((step,index)=>{step.classList.toggle('is-active',index===0)});
}
