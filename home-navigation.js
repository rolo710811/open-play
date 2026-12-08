/* OPEN PLAY — standalone homepage navigation controller */
(()=>{
 const header=document.querySelector('body[data-op-home="true"]>header.topbar');
 if(!header)return;
 const nav=header.querySelector('.main-nav');
 if(!nav)return;
 const brand=header.querySelector('.brand');
 let toggle=header.querySelector('.mobile-nav-toggle');
 if(!toggle){
  toggle=document.createElement('button');toggle.type='button';toggle.className='mobile-nav-toggle';
  toggle.setAttribute('aria-controls',nav.id||'open-play-main-nav');toggle.setAttribute('aria-expanded','false');
  toggle.innerHTML='<span aria-hidden="true" class="menu-glyph">☰</span><span>Menú</span>';
  if(brand)brand.insertAdjacentElement('afterend',toggle);else header.insertBefore(toggle,nav);
 }
 const groups=[...nav.querySelectorAll('details.nav-group')];
 const closeGroups=except=>groups.forEach(group=>{if(group!==except)group.open=false});
 groups.forEach(group=>group.addEventListener('toggle',()=>{if(group.open)closeGroups(group)}));
 const closeMobile=()=>{nav.classList.remove('is-mobile-open');toggle.setAttribute('aria-expanded','false');toggle.querySelector('.menu-glyph').textContent='☰'};
 toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';nav.classList.toggle('is-mobile-open',open);toggle.setAttribute('aria-expanded',String(open));toggle.querySelector('.menu-glyph').textContent=open?'×':'☰'});
 nav.addEventListener('click',event=>{if(event.target.closest('a')){closeGroups();if(matchMedia('(max-width:1000px)').matches)closeMobile()}});
 document.addEventListener('click',event=>{if(!header.contains(event.target))closeGroups()});
 document.addEventListener('keydown',event=>{if(event.key==='Escape'){closeGroups();closeMobile();toggle.focus()}});
 window.addEventListener('resize',()=>{if(!matchMedia('(max-width:1000px)').matches)closeMobile()},{passive:true});
})();
