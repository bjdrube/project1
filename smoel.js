(() => {
  const root = document.querySelector('.smoel');
  const dialog = root.querySelector('dialog');
  const sheet = dialog.querySelector('.sheet');
  const print = root.querySelector('.print');
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const draft = {};
  function show(view) {
    sheet.textContent = '';
    sheet.append(root.querySelector('#'+view).content.cloneNode(true));
    sheet.dataset.view = view;
    sheet.querySelector('h2').id = 'dialog-title';
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    dialog.querySelector('.bar button').focus({preventScroll:true});
    const form = sheet.querySelector('form');
    if (!form) return;
    for (const [name,value] of Object.entries(draft)) form.elements[name].value = value;
    form.oninput = e => { draft[e.target.name] = e.target.value; };
    form.onsubmit = e => {
      e.preventDefault();
      const {project,email,idea} = Object.fromEntries(new FormData(form));
      const body = 'Hoi Bjorn,\n\nIk wil een gratis concept aanvragen voor '+project+'.\n\n'+idea+'\n\nMijn e-mailadres: '+email;
      location.href = 'mailto:info@drub.nl?subject=Gratis%20concept&body='+encodeURIComponent(body);
    };
  }
  root.addEventListener('click', e => {
    const trigger = e.target.closest('[data-panel]');
    if (trigger) show(trigger.dataset.panel);
    else if (e.target.closest('.bar button') || (e.target === dialog && e.clientX < dialog.getBoundingClientRect().left)) dialog.close();
  });
  const drift = (x,y) => {
    print.style.setProperty('--dx',x*0.55+'%');
    print.style.setProperty('--dy',y*1.1+'%');
    print.style.setProperty('--angle',x*1.35+y*.6+'deg');
  };
  print.addEventListener('pointermove', e => {
    if (!motion.matches || e.pointerType !== 'mouse') return;
    const r = print.getBoundingClientRect();
    drift(2*(e.clientX-r.left)/r.width-1,2*(e.clientY-r.top)/r.height-1);
  });
  print.addEventListener('pointerleave',()=>drift(0,0));
})();
